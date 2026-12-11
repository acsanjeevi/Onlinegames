import { AppDataSource } from '../config/database';
import { GameSession } from '../models/GameSession';
import { User } from '../models/User';
import { PlayerRating } from '../models/PlayerRating';
import { AppError } from '../utils/errors';

export interface PlayerLobbyState {
  user_id: string;
  username: string;
  avatar?: string;
  rating?: number;
  tier?: string;
  ready: boolean;
  joined_at: Date;
}

export interface LobbyState {
  session_id: string;
  status: 'waiting' | 'ready' | 'starting' | 'in_progress' | 'completed';
  players: PlayerLobbyState[];
  countdown?: number;
  created_at: Date;
  started_at?: Date;
  game_mode: string;
}

export class LobbyService {
  private gameSessionRepository = AppDataSource.getRepository(GameSession);
  private userRepository = AppDataSource.getRepository(User);
  private playerRatingRepository = AppDataSource.getRepository(PlayerRating);

  private lobbyStates: Map<string, LobbyState> = new Map();
  private countdownTimers: Map<string, NodeJS.Timeout> = new Map();

  async initializeLobby(sessionId: string): Promise<LobbyState> {
    const session = await this.gameSessionRepository.findOne({ where: { id: sessionId } });
    if (!session) {
      throw new AppError('Session not found', 404);
    }

    const playerLobbyStates: PlayerLobbyState[] = [];

    // Fetch player details
    for (const playerId of session.player_ids) {
      const player = await this.userRepository.findOne({ where: { id: playerId } });
      if (player) {
        const playerRating = await this.playerRatingRepository.findOne({ where: { user_id: playerId } });

        playerLobbyStates.push({
          user_id: playerId,
          username: player.username,
          avatar: player.avatar_url,
          rating: playerRating?.rating || 1200,
          tier: playerRating?.tier || 'Bronze',
          ready: false,
          joined_at: new Date(),
        });
      }
    }

    const lobbyState: LobbyState = {
      session_id: sessionId,
      status: 'waiting',
      players: playerLobbyStates,
      created_at: new Date(),
      game_mode: session.game_mode,
    };

    this.lobbyStates.set(sessionId, lobbyState);
    return lobbyState;
  }

  async getLobbyState(sessionId: string): Promise<LobbyState> {
    const lobby = this.lobbyStates.get(sessionId);
    if (!lobby) {
      return this.initializeLobby(sessionId);
    }
    return lobby;
  }

  async setPlayerReady(sessionId: string, userId: string, ready: boolean): Promise<LobbyState> {
    const lobby = await this.getLobbyState(sessionId);

    const player = lobby.players.find(p => p.user_id === userId);
    if (!player) {
      throw new AppError('Player not in lobby', 404);
    }

    player.ready = ready;

    // Check if all players ready
    const allReady = lobby.players.every(p => p.ready);
    if (allReady && lobby.players.length >= 1) {
      lobby.status = 'ready';
      this.startCountdown(sessionId, lobby);
    }

    this.lobbyStates.set(sessionId, lobby);
    return lobby;
  }

  async addPlayerToLobby(sessionId: string, userId: string): Promise<LobbyState> {
    const lobby = await this.getLobbyState(sessionId);
    const player = await this.userRepository.findOne({ where: { id: userId } });

    if (!player) {
      throw new AppError('User not found', 404);
    }

    // Check if player already in lobby
    if (lobby.players.find(p => p.user_id === userId)) {
      return lobby;
    }

    const playerRating = await this.playerRatingRepository.findOne({ where: { user_id: userId } });

    lobby.players.push({
      user_id: userId,
      username: player.username,
      avatar: player.avatar_url,
      rating: playerRating?.rating || 1200,
      tier: playerRating?.tier || 'Bronze',
      ready: false,
      joined_at: new Date(),
    });

    this.lobbyStates.set(sessionId, lobby);
    return lobby;
  }

  async removePlayerFromLobby(sessionId: string, userId: string): Promise<LobbyState> {
    const lobby = await this.getLobbyState(sessionId);

    lobby.players = lobby.players.filter(p => p.user_id !== userId);

    // Cancel countdown if player count drops
    if (lobby.players.length === 0 || !lobby.players.every(p => p.ready)) {
      this.cancelCountdown(sessionId);
      lobby.status = 'waiting';
      lobby.countdown = undefined;
    }

    this.lobbyStates.set(sessionId, lobby);
    return lobby;
  }

  private startCountdown(sessionId: string, lobby: LobbyState) {
    // Clear existing timer
    this.cancelCountdown(sessionId);

    lobby.countdown = 5;
    lobby.status = 'starting';

    const timer = setInterval(() => {
      if (lobby.countdown === undefined || lobby.countdown <= 0) {
        clearInterval(timer);
        lobby.status = 'in_progress';
        lobby.started_at = new Date();
        lobby.countdown = undefined;
        this.countdownTimers.delete(sessionId);
        return;
      }

      lobby.countdown--;
      this.lobbyStates.set(sessionId, lobby);
    }, 1000);

    this.countdownTimers.set(sessionId, timer);
  }

  private cancelCountdown(sessionId: string) {
    const timer = this.countdownTimers.get(sessionId);
    if (timer) {
      clearInterval(timer);
      this.countdownTimers.delete(sessionId);
    }
  }

  async getPlayerReadyCount(sessionId: string): Promise<number> {
    const lobby = await this.getLobbyState(sessionId);
    return lobby.players.filter(p => p.ready).length;
  }

  async closeLobby(sessionId: string): Promise<void> {
    this.cancelCountdown(sessionId);
    this.lobbyStates.delete(sessionId);
  }

  async resetPlayerReadyState(sessionId: string): Promise<LobbyState> {
    const lobby = await this.getLobbyState(sessionId);
    lobby.players.forEach(p => (p.ready = false));
    lobby.status = 'waiting';
    lobby.countdown = undefined;
    this.cancelCountdown(sessionId);

    this.lobbyStates.set(sessionId, lobby);
    return lobby;
  }
}

export const lobbyService = new LobbyService();
