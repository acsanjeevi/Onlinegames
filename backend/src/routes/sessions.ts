import { Router, Request, Response } from 'express';
import { gameSessionService } from '../services/GameSessionService';
import { asyncHandler, AppError } from '../middleware/errorHandler';
import { authenticateToken } from '../middleware/auth';
import Joi from 'joi';

const router = Router();

// All session routes require authentication
router.use(authenticateToken);

// CREATE SESSION
router.post(
  '/',
  asyncHandler(async (req: Request, res: Response) => {
    const schema = Joi.object({
      game_type: Joi.string().required(),
      game_mode: Joi.string().valid('solo', 'coop', '1v1', 'team_battle', 'free_for_all', 'custom').required(),
      player_ids: Joi.array().items(Joi.string().uuid()).optional(),
      max_players: Joi.number().optional().min(1).max(50),
      time_limit_seconds: Joi.number().optional().min(1),
      is_private: Joi.boolean().optional(),
      team_assignments: Joi.object().optional()
    });

    const { error, value } = schema.validate(req.body);
    if (error) {
      throw new AppError(400, error.details[0].message);
    }

    const userId = (req as any).user.id;
    const session = await gameSessionService.createSession(userId, value);

    res.status(201).json({
      success: true,
      data: session
    });
  })
);

// GET SESSION DETAILS
router.get(
  '/:id',
  asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;

    const session = await gameSessionService.getSessionDetails(id);

    res.json({
      success: true,
      data: session
    });
  })
);

// LIST SESSIONS (with filters)
router.get(
  '',
  asyncHandler(async (req: Request, res: Response) => {
    const limit = Math.min(parseInt(req.query.limit as string) || 50, 100);
    const offset = parseInt(req.query.offset as string) || 0;

    const filters = {
      game_type: req.query.game_type as string,
      game_mode: req.query.game_mode as string,
      status: req.query.status as string
    };

    const result = await gameSessionService.listSessions(limit, offset, filters);

    res.json({
      success: true,
      data: result.sessions,
      pagination: result.pagination
    });
  })
);

// JOIN SESSION
router.post(
  '/:id/join',
  asyncHandler(async (req: Request, res: Response) => {
    const schema = Joi.object({
      join_code: Joi.string().optional()
    });

    const { error, value } = schema.validate(req.body);
    if (error) {
      throw new AppError(400, error.details[0].message);
    }

    const { id } = req.params;
    const userId = (req as any).user.id;

    const session = await gameSessionService.joinSession(id, userId, value.join_code);

    res.json({
      success: true,
      data: session,
      message: 'Joined session successfully'
    });
  })
);

// LEAVE SESSION
router.post(
  '/:id/leave',
  asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const userId = (req as any).user.id;

    const result = await gameSessionService.leaveSession(id, userId);

    res.json({
      success: true,
      data: result
    });
  })
);

// START SESSION
router.post(
  '/:id/start',
  asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const userId = (req as any).user.id;

    const session = await gameSessionService.startSession(id, userId);

    res.json({
      success: true,
      data: session,
      message: 'Game started'
    });
  })
);

// UPDATE SCORE
router.put(
  '/:id/scores',
  asyncHandler(async (req: Request, res: Response) => {
    const schema = Joi.object({
      player_id: Joi.string().uuid().required(),
      score: Joi.number().required()
    });

    const { error, value } = schema.validate(req.body);
    if (error) {
      throw new AppError(400, error.details[0].message);
    }

    const { id } = req.params;
    const userId = (req as any).user.id;

    const session = await gameSessionService.updateScore(id, userId, value);

    res.json({
      success: true,
      data: session
    });
  })
);

// END SESSION
router.post(
  '/:id/end',
  asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const userId = (req as any).user.id;

    const session = await gameSessionService.endSession(id, userId);

    res.json({
      success: true,
      data: session,
      message: 'Game ended'
    });
  })
);

// GET RESULTS
router.get(
  '/:id/results',
  asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;

    const results = await gameSessionService.getSessionResults(id);

    res.json({
      success: true,
      data: results
    });
  })
);

// REMATCH (create new session with same players)
router.post(
  '/:id/rematch',
  asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const userId = (req as any).user.id;

    const originalSession = await gameSessionService.getSessionDetails(id);

    if (originalSession.status !== 'completed') {
      throw new AppError(400, 'Can only rematch completed sessions');
    }

    // Create new session with same players and settings
    const rematchSession = await gameSessionService.createSession(userId, {
      game_type: originalSession.game_type,
      game_mode: originalSession.game_mode as any,
      player_ids: originalSession.player_ids.filter(id => id !== userId),
      max_players: originalSession.max_players,
      time_limit_seconds: originalSession.time_limit_seconds,
      is_private: originalSession.is_private,
      team_assignments: originalSession.team_assignments
    });

    res.status(201).json({
      success: true,
      data: rematchSession,
      message: 'Rematch session created'
    });
  })
);

export default router;
