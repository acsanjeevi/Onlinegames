import { Router, Request, Response } from 'express';
import { authenticateToken } from '../middleware/auth';
import { achievementService } from '../services/AchievementService';
import { asyncHandler } from '../utils/asyncHandler';

const router = Router();

// GET /api/achievements/:userId - Get user achievements
router.get(
  '/:userId',
  authenticateToken,
  asyncHandler(async (req: Request, res: Response) => {
    const { userId } = req.params;

    const achievements = await achievementService.getUserAchievements(userId);

    res.json({
      success: true,
      data: achievements,
    });
  })
);

// GET /api/achievements/:userId/stats - Get achievement statistics
router.get(
  '/:userId/stats',
  authenticateToken,
  asyncHandler(async (req: Request, res: Response) => {
    const { userId } = req.params;

    const stats = await achievementService.getAchievementStats(userId);

    res.json({
      success: true,
      data: stats,
    });
  })
);

export default router;
