import { AppDataSource } from '../config/database';
import { GameSession } from '../models/GameSession';
import { User } from '../models/User';
import { AppError } from '../middleware/errorHandler';
import { v4 as uuidv4 } from 'uuid';

type GameMode = 'solo' | 'coop' | '1v1' | 'team_battle' | 'free_for_all' | 'custom';

interface CreateSessionRequest {
  game_type: string;
  game_mode: GameMode;
  player_ids?: string[];
  max_players?: number;
  time_limit_seconds?: number;
  is_private?: boolean;
  team_assignments?: Record<string, string>;
}

export class GameSessionService {
  private sessionRepository = AppDataSource.getRepository(GameSession);
  private userRepository = AppDataSource.getRepository(User);

  async createSession(createdById: string, request: CreateSessionRequest) {
    // Validate creator exists
    const creator = await this.userRepository.findOne({ where: { id: createdById } });
    if (!creator) {
      throw new AppError(404, 'Creator not found');
    }

    // Validate game mode constraints
    const modeConstraints = this.getGameModeConstraints(request.game_mode);
    if (modeConstraints.minPlayers && modeConstraints.maxPlayers) {
      const playerCount = (request.player_ids?.length || 1) + 1; // +1 for creator
      if (playerCount < modeConstraints.minPlayers) {
        throw new AppError(400, `${request.game_mode} mode requires at least ${modeConstraints.minPlayers} players`);
      }
      if (playerCount > modeConstraints.maxPlayers) {
        throw new AppError(400, `${request.game_mode} mode allows maximum ${modeConstraints.maxPlayers} players`);
      }
    }

    // Create session
    const playerIds = request.player_ids || [];
    if (!playerIds.includes(createdById)) {
      playerIds.push(createdById);
    }

    const joinCode = request.is_private ? this.generateJoinCode() : undefined;

    const session = this.sessionRepository.create({
      game_type: request.game_type,
      game_mode: request.game_mode,
      player_ids: playerIds,
      scores: Object.fromEntries(playerIds.map(id => [id, 0])),
      status: 'waiting',
      join_code: joinCode,
      is_private: request.is_private || false,
      max_players: request.max_players,
      time_limit_seconds: request.time_limit_seconds,
      team_assignments: request.team_assignments,
      created_by_id: createdById
    });

    const savedSession = await this.sessionRepository.save(session);

    return this.getSessionDetails(savedSession.id);
  }

  async getSessionDetails(sessionId: string) {
    const session = await this.sessionRepository.findOne({
      where: { id: sessionId },
      relations: ['created_by']
    });

    if (!session) {
      throw new AppError(404, 'Session not found');
    }

    return {
      id: session.id,
      game_type: session.game_type,
      game_mode: session.game_mode,
      status: session.status,
      player_ids: session.player_ids,
      player_count: session.player_ids.length,
      max_players: session.max_players,
      scores: session.scores,
      team_assignments: session.team_assignments,
      results: session.results,
      created_by: {
        id: session.created_by.id,
        username: session.created_by.username
      },
      is_private: session.is_private,
      join_code: session.join_code,
      time_limit_seconds: session.time_limit_seconds,
      started_at: session.started_at,
      ended_at: session.ended_at,
      created_at: session.created_at,
      updated_at: session.updated_at
    };
  }

  async listSessions(limit: number = 50, offset: number = 0, filters?: { game_type?: string; game_mode?: string; status?: string }) {
    let query = this.sessionRepository.createQueryBuilder('session');

    if (filters?.game_type) {
      query = query.where('session.game_type = :gameType', { gameType: filters.game_type });
    }

    if (filters?.game_mode) {
      query = query.andWhere('session.game_mode = :gameMode', { gameMode: filters.game_mode });
    }

    if (filters?.status) {
      query = query.andWhere('session.status = :status', { status: filters.status });
    }

    query = query
      .andWhere('session.is_private = false')
      .orderBy('session.created_at', 'DESC')
      .skip(offset)
      .take(limit);

    const [sessions, total] = await query.getManyAndCount();

    return {
      sessions: sessions.map(s => ({
        id: s.id,
        game_type: s.game_type,
        game_mode: s.game_mode,
        status: s.status,
        player_count: s.player_ids.length,
        max_players: s.max_players,
        created_at: s.created_at
      })),
      pagination: {
        total,
        limit,
        offset
      }
    };
  }

  async joinSession(sessionId: string, userId: string, joinCode?: string) {
    const session = await this.sessionRepository.findOne({ where: { id: sessionId } });
    if (!session) {
      throw new AppError(404, 'Session not found');
    }

    if (session.status !== 'waiting') {
      throw new AppError(400, 'Cannot join session - game already started or ended');
    }

    if (session.is_private && (!joinCode || joinCode !== session.join_code)) {
      throw new AppError(403, 'Invalid join code');
    }

    if (session.player_ids.includes(userId)) {
      throw new AppError(400, 'Player already in session');
    }

    if (session.max_players && session.player_ids.length >= session.max_players) {
      throw new AppError(400, 'Session is full');
    }

    // Add player
    session.player_ids.push(userId);
    if (!session.scores) {
      session.scores = {};
    }
    session.scores[userId] = 0;

    await this.sessionRepository.save(session);

    return this.getSessionDetails(sessionId);
  }

  async leaveSession(sessionId: string, userId: string) {
    const session = await this.sessionRepository.findOne({ where: { id: sessionId } });
    if (!session) {
      throw new AppError(404, 'Session not found');
    }

    if (!session.player_ids.includes(userId)) {
      throw new AppError(400, 'Player not in session');
    }

    session.player_ids = session.player_ids.filter(id => id !== userId);

    // Remove score
    if (session.scores) {
      delete session.scores[userId];
    }

    // If no players left and not started, delete session
    if (session.player_ids.length === 0 && session.status === 'waiting') {
      await this.sessionRepository.remove(session);
      return { message: 'Session deleted - no players remaining' };
    }

    // If game is running and player leaves, they forfeit
    if (session.status === 'active') {
      session.status = 'paused'; // Pause until player rejoins or session ends
    }

    await this.sessionRepository.save(session);

    return this.getSessionDetails(sessionId);
  }

  async startSession(sessionId: string, userId: string) {
    const session = await this.sessionRepository.findOne({
      where: { id: sessionId },
      relations: ['created_by']
    });

    if (!session) {
      throw new AppError(404, 'Session not found');
    }

    if (session.created_by_id !== userId) {
      throw new AppError(403, 'Only session creator can start the game');
    }

    if (session.status !== 'waiting') {
      throw new AppError(400, 'Cannot start session - invalid status');
    }

    const constraints = this.getGameModeConstraints(session.game_mode);
    if (session.player_ids.length < (constraints.minPlayers || 1)) {
      throw new AppError(400, `Need at least ${constraints.minPlayers} players to start`);
    }

    session.status = 'active';
    session.started_at = new Date();

    await this.sessionRepository.save(session);

    return this.getSessionDetails(sessionId);
  }

  async updateScore(sessionId: string, userId: string, scoreData: { player_id: string; score: number }) {
    const session = await this.sessionRepository.findOne({ where: { id: sessionId } });
    if (!session) {
      throw new AppError(404, 'Session not found');
    }

    if (session.status !== 'active') {
      throw new AppError(400, 'Cannot update scores - game not active');
    }

    if (!session.player_ids.includes(scoreData.player_id)) {
      throw new AppError(400, 'Player not in session');
    }

    if (!session.scores) {
      session.scores = {};
    }

    session.scores[scoreData.player_id] = scoreData.score;

    await this.sessionRepository.save(session);

    return this.getSessionDetails(sessionId);
  }

  async endSession(sessionId: string, userId: string) {
    const session = await this.sessionRepository.findOne({
      where: { id: sessionId },
      relations: ['created_by']
    });

    if (!session) {
      throw new AppError(404, 'Session not found');
    }

    if (session.created_by_id !== userId) {
      throw new AppError(403, 'Only session creator can end the game');
    }

    if (session.status === 'completed') {
      throw new AppError(400, 'Session already completed');
    }

    // Calculate results based on game mode
    const results = this.calculateResults(session);

    session.status = 'completed';
    session.ended_at = new Date();
    session.results = results;

    await this.sessionRepository.save(session);

    return this.getSessionDetails(sessionId);
  }

  async getSessionResults(sessionId: string) {
    const session = await this.sessionRepository.findOne({ where: { id: sessionId } });

    if (!session) {
      throw new AppError(404, 'Session not found');
    }

    if (session.status !== 'completed') {
      throw new AppError(400, 'Session not completed yet');
    }

    return {
      id: session.id,
      game_mode: session.game_mode,
      status: session.status,
      results: session.results,
      scores: session.scores,
      player_count: session.player_ids.length,
      started_at: session.started_at,
      ended_at: session.ended_at
    };
  }

  private calculateResults(session: GameSession) {
    if (!session.scores) {
      return {};
    }

    const rankings = Object.entries(session.scores)
      .map(([playerId, score]) => ({ player_id: playerId, score }))
      .sort((a, b) => b.score - a.score)
      .map((entry, idx) => ({ ...entry, rank: idx + 1 }));

    const winnerId = rankings[0].player_id;

    return {
      winner_id: winnerId,
      rankings
    };
  }

  private getGameModeConstraints(mode: GameMode) {
    const constraints: Record<GameMode, { minPlayers: number; maxPlayers: number }> = {
      solo: { minPlayers: 1, maxPlayers: 1 },
      coop: { minPlayers: 2, maxPlayers: 4 },
      '1v1': { minPlayers: 2, maxPlayers: 2 },
      team_battle: { minPlayers: 2, maxPlayers: 8 },
      free_for_all: { minPlayers: 2, maxPlayers: 6 },
      custom: { minPlayers: 1, maxPlayers: 50 }
    };

    return constraints[mode] || { minPlayers: 1, maxPlayers: 50 };
  }

  private generateJoinCode(): string {
    return Math.random().toString(36).substring(2, 8).toUpperCase();
  }
}

export const gameSessionService = new GameSessionService();
