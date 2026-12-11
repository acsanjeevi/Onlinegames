import { Router, Request, Response } from 'express';
import { matchmakingService } from '../services/MatchmakingService';
import { asyncHandler, AppError } from '../middleware/errorHandler';
import { authenticateToken } from '../middleware/auth';

const router = Router();

// All matchmaking routes require authentication
router.use(authenticateToken);

function calculateMatchQuality(rating1: number, rating2: number): string {
  const diff = Math.abs(rating1 - rating2);
  if (diff <= 50) return 'perfect';
  if (diff <= 100) return 'excellent';
  if (diff <= 200) return 'good';
  if (diff <= 300) return 'fair';
  return 'poor';
}

// GET PLAYER RATING
router.get(
  '/player/:userId/rating',
  asyncHandler(async (req: Request, res: Response) => {
    const { userId } = req.params;

    const stats = await matchmakingService.getPlayerStats(userId);

    res.json({
      success: true,
      data: stats
    });
  })
);

// GET LEADERBOARD
router.get(
  '/leaderboard',
  asyncHandler(async (req: Request, res: Response) => {
    const limit = Math.min(parseInt(req.query.limit as string) || 100, 500);
    const offset = parseInt(req.query.offset as string) || 0;

    const result = await matchmakingService.getPlayerLeaderboard(limit, offset);

    res.json({
      success: true,
      data: result.leaderboard,
      pagination: {
        total: result.total,
        limit,
        offset
      }
    });
  })
);

// GET TIER BREAKDOWN
router.get(
  '/tier-breakdown',
  asyncHandler(async (req: Request, res: Response) => {
    const breakdown = await matchmakingService.getTierBreakdown();

    res.json({
      success: true,
      data: breakdown
    });
  })
);

// FIND OPPONENT
router.post(
  '/find-opponent',
  asyncHandler(async (req: Request, res: Response) => {
    const userId = (req as any).user.id;
    const skillRange = parseInt(req.body.skill_range as string) || 200;

    const opponentId = await matchmakingService.findOpponent(userId, skillRange);

    if (!opponentId) {
      return res.status(404).json({
        success: false,
        error: {
          message: 'No opponent found with similar skill level. Try again later.'
        }
      });
    }

    const playerStats = await matchmakingService.getPlayerStats(userId);
    const opponentStats = await matchmakingService.getPlayerStats(opponentId);

    res.json({
      success: true,
      data: {
        opponent_id: opponentId,
        opponent: opponentStats,
        player: playerStats,
        skill_match_quality: calculateMatchQuality(playerStats.rating, opponentStats.rating)
      }
    });
  })
);

// Record match result
router.post(
  '/record-match',
  asyncHandler(async (req: Request, res: Response) => {
    const userId = (req as any).user.id;

    if (!req.body.winner_id || !req.body.loser_id) {
      throw new AppError(400, 'winner_id and loser_id are required');
    }

    if (req.body.winner_id === req.body.loser_id) {
      throw new AppError(400, 'Winner and loser cannot be the same player');
    }

    const result = await matchmakingService.recordMatch(req.body.winner_id, req.body.loser_id);

    res.json({
      success: true,
      data: result
    });
  })
);

export default router;
