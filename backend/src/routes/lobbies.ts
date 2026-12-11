import { Router, Request, Response } from 'express';
import Joi from 'joi';
import { authenticateToken } from '../middleware/auth';
import { lobbyService } from '../services/LobbyService';
import { asyncHandler } from '../utils/asyncHandler';
import { AppError } from '../utils/errors';

const router = Router();

// GET /api/lobbies/:sessionId - Get lobby state
router.get(
  '/:sessionId',
  authenticateToken,
  asyncHandler(async (req: Request, res: Response) => {
    const { sessionId } = req.params;

    const lobby = await lobbyService.getLobbyState(sessionId);

    res.json({
      success: true,
      data: lobby,
    });
  })
);

// POST /api/lobbies/:sessionId/ready - Mark player as ready
router.post(
  '/:sessionId/ready',
  authenticateToken,
  asyncHandler(async (req: Request, res: Response) => {
    const { sessionId } = req.params;
    const userId = (req as any).user?.id;

    const lobby = await lobbyService.setPlayerReady(sessionId, userId, true);

    res.json({
      success: true,
      data: lobby,
    });
  })
);

// POST /api/lobbies/:sessionId/unready - Mark player as not ready
router.post(
  '/:sessionId/unready',
  authenticateToken,
  asyncHandler(async (req: Request, res: Response) => {
    const { sessionId } = req.params;
    const userId = (req as any).user?.id;

    const lobby = await lobbyService.setPlayerReady(sessionId, userId, false);

    res.json({
      success: true,
      data: lobby,
    });
  })
);

// POST /api/lobbies/:sessionId/reset - Reset all player ready states
router.post(
  '/:sessionId/reset',
  authenticateToken,
  asyncHandler(async (req: Request, res: Response) => {
    const { sessionId } = req.params;

    const lobby = await lobbyService.resetPlayerReadyState(sessionId);

    res.json({
      success: true,
      data: lobby,
    });
  })
);

export default router;
