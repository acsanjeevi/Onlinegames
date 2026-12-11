import { gameSessionService } from './GameSessionService';
import { socketManager } from './SocketManager';

export interface GameStateUpdate {
  session_id: string;
  player_id: string;
  event_type: 'move' | 'score_update' | 'powerup' | 'achievement';
  data: any;
  timestamp: Date;
}

export class GameManager {
  private gameStates: Map<string, any> = new Map(); // sessionId -> game state
  private playerStates: Map<string, any> = new Map(); // playerId -> player state
  private reconnectionBuffer: Map<string, GameStateUpdate[]> = new Map(); // sessionId -> buffered updates

  constructor() {
    setInterval(() => this.cleanupOldBuffers(), 60000); // Cleanup every minute
  }

  async initializeGameState(sessionId: string) {
    const session = await gameSessionService.getSessionDetails(sessionId);

    const gameState = {
      session_id: sessionId,
      status: 'active',
      game_mode: session.game_mode,
      game_type: session.game_type,
      players: session.player_ids,
      scores: session.scores || {},
      started_at: session.started_at,
      last_update: new Date(),
      moves: []
    };

    this.gameStates.set(sessionId, gameState);
    this.reconnectionBuffer.set(sessionId, []);

    // Broadcast initial state
    socketManager.emitToSession(sessionId, 'game:initialized', gameState);

    return gameState;
  }

  handleGameMove(sessionId: string, playerId: string, moveData: any) {
    const gameState = this.gameStates.get(sessionId);

    if (!gameState) {
      return { success: false, error: 'Game not initialized' };
    }

    const move = {
      player_id: playerId,
      type: moveData.type,
      data: moveData.data,
      timestamp: new Date()
    };

    gameState.moves.push(move);
    gameState.last_update = new Date();

    // Buffer for reconnection
    const update: GameStateUpdate = {
      session_id: sessionId,
      player_id: playerId,
      event_type: 'move',
      data: moveData,
      timestamp: new Date()
    };
    this.reconnectionBuffer.get(sessionId)?.push(update);

    // Broadcast to other players (they may ignore if they already processed it)
    socketManager.emitToSession(sessionId, 'game:move', {
      player_id: playerId,
      move: moveData,
      timestamp: new Date()
    });

    return { success: true, move };
  }

  async handleScoreUpdate(sessionId: string, playerId: string, score: number) {
    const gameState = this.gameStates.get(sessionId);

    if (!gameState) {
      return { success: false, error: 'Game not initialized' };
    }

    gameState.scores[playerId] = score;
    gameState.last_update = new Date();

    // Update in database
    await gameSessionService.updateScore(sessionId, playerId, { player_id: playerId, score });

    // Buffer for reconnection
    const update: GameStateUpdate = {
      session_id: sessionId,
      player_id: playerId,
      event_type: 'score_update',
      data: { score },
      timestamp: new Date()
    };
    this.reconnectionBuffer.get(sessionId)?.push(update);

    // Broadcast
    socketManager.emitToSession(sessionId, 'game:score:update', {
      player_id: playerId,
      score,
      scores: gameState.scores,
      timestamp: new Date()
    });

    return { success: true, scores: gameState.scores };
  }

  handlePowerup(sessionId: string, playerId: string, powerupData: any) {
    const gameState = this.gameStates.get(sessionId);

    if (!gameState) {
      return { success: false, error: 'Game not initialized' };
    }

    // Buffer for reconnection
    const update: GameStateUpdate = {
      session_id: sessionId,
      player_id: playerId,
      event_type: 'powerup',
      data: powerupData,
      timestamp: new Date()
    };
    this.reconnectionBuffer.get(sessionId)?.push(update);

    // Broadcast
    socketManager.emitToSession(sessionId, 'game:powerup', {
      player_id: playerId,
      powerup: powerupData,
      timestamp: new Date()
    });

    return { success: true };
  }

  async endGame(sessionId: string) {
    const gameState = this.gameStates.get(sessionId);

    if (!gameState) {
      return { success: false, error: 'Game not found' };
    }

    // End the session in database (this calculates results)
    // Note: This would need to be called with the creator's ID
    // For now, we just finalize the game state

    gameState.status = 'completed';
    gameState.ended_at = new Date();

    // Broadcast game end
    socketManager.emitToSession(sessionId, 'game:ended', {
      session_id: sessionId,
      scores: gameState.scores,
      timestamp: new Date()
    });

    // Keep state for a bit for client cleanup
    setTimeout(() => {
      this.gameStates.delete(sessionId);
      this.reconnectionBuffer.delete(sessionId);
    }, 30000);

    return { success: true };
  }

  getGameState(sessionId: string) {
    return this.gameStates.get(sessionId);
  }

  getPlayerState(playerId: string) {
    return this.playerStates.get(playerId);
  }

  // Handle player reconnection - return buffered updates
  handleReconnection(sessionId: string, playerId: string) {
    const gameState = this.gameStates.get(sessionId);
    const bufferedUpdates = this.reconnectionBuffer.get(sessionId) || [];

    if (!gameState) {
      return { success: false, error: 'Game not found' };
    }

    // Filter updates since reconnection would only need recent ones
    // Send last 100 updates or updates from last 2 minutes
    const twoMinutesAgo = Date.now() - 2 * 60 * 1000;
    const recentUpdates = bufferedUpdates.filter(
      u => new Date(u.timestamp).getTime() > twoMinutesAgo
    );

    return {
      success: true,
      game_state: gameState,
      recent_updates: recentUpdates.slice(-100)
    };
  }

  private cleanupOldBuffers() {
    const now = new Date();

    for (const [sessionId, updates] of this.reconnectionBuffer.entries()) {
      // Keep only updates from last 10 minutes
      const tenMinutesAgo = new Date(now.getTime() - 10 * 60 * 1000);

      const filteredUpdates = updates.filter(
        u => new Date(u.timestamp) > tenMinutesAgo
      );

      if (filteredUpdates.length === 0) {
        this.reconnectionBuffer.delete(sessionId);
      } else {
        this.reconnectionBuffer.set(sessionId, filteredUpdates);
      }
    }
  }
}

export const gameManager = new GameManager();
