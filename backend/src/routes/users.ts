import { Router, Request, Response } from 'express';
import { authService } from '../services/AuthService';
import { teamService } from '../services/TeamService';
import { authMiddleware, AuthenticatedRequest, authenticateToken } from '../middleware/auth';
import { validateRequest } from '../middleware/validation';
import { userSchemas, leaderboardSchemas } from '../utils/validators';
import { asyncHandler } from '../middleware/errorHandler';
import { AppDataSource } from '../config/database';
import { Leaderboard } from '../models/Leaderboard';

const router = Router();
const leaderboardRepo = AppDataSource.getRepository(Leaderboard);

/**
 * @route GET /api/users/:id
 * @access Public
 * @description Get user profile
 * @params { id: UUID }
 * @returns { user }
 */
router.get(
  '/:id',
  asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const user = await authService.getUserProfile(id);

    res.json({
      success: true,
      data: user
    });
  })
);

/**
 * @route PUT /api/users/:id
 * @access Protected
 * @description Update user profile
 * @params { id: UUID }
 * @body { firstName, lastName, bio, avatar_url }
 * @returns { user }
 */
router.put(
  '/:id',
  authMiddleware,
  validateRequest({ body: userSchemas.updateProfile }),
  asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
    const { id } = req.params;

    // Users can only update their own profile
    if (req.userId !== id) {
      return res.status(403).json({
        success: false,
        error: { message: 'Unauthorized' }
      });
    }

    const updatedUser = await authService.updateUserProfile(id, req.body);

    res.json({
      success: true,
      message: 'Profile updated successfully',
      data: updatedUser
    });
  })
);

/**
 * @route GET /api/users/:id/stats
 * @access Public
 * @description Get user game statistics
 * @params { id: UUID }
 * @query { page, limit }
 * @returns { stats, leaderboard }
 */
router.get(
  '/:id/stats',
  validateRequest({ query: leaderboardSchemas.query }),
  asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 50;

    // First verify user exists
    const user = await authService.getUserProfile(id);

    // Get user's leaderboard entries
    const [entries, total] = await leaderboardRepo.findAndCount({
      where: { user_id: id },
      order: { updated_at: 'DESC' },
      skip: (page - 1) * limit,
      take: limit
    });

    // Calculate stats
    const stats = {
      totalGames: entries.length,
      gamesPlayed: new Set(entries.map(e => e.game_id)).size,
      totalScore: entries.reduce((sum, e) => sum + e.score, 0),
      averageScore: entries.length > 0 ? Math.round(entries.reduce((sum, e) => sum + e.score, 0) / entries.length) : 0,
      bestGame: entries.length > 0 ? entries.reduce((max, e) => e.score > max.score ? e : max) : null,
      topScoreGames: entries.slice(0, 5)
    };

    res.json({
      success: true,
      data: {
        user,
        stats,
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit)
        }
      }
    });
  })
);

/**
 * @route GET /api/users/:id/teams
 * @access Protected
 * @description Get teams for a user
 * @params { id: UUID }
 * @query { limit, offset }
 * @returns { teams, pagination }
 */
router.get(
  '/:id/teams',
  authenticateToken,
  asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const limit = Math.min(parseInt(req.query.limit as string) || 50, 100);
    const offset = parseInt(req.query.offset as string) || 0;

    const result = await teamService.listUserTeams(id, limit, offset);

    res.json({
      success: true,
      data: result.teams,
      pagination: {
        total: result.total,
        limit: result.limit,
        offset: result.offset
      }
    });
  })
);

/**
 * @route DELETE /api/users/:id
 * @access Protected
 * @description Delete user account
 * @params { id: UUID }
 * @returns { message }
 */
router.delete(
  '/:id',
  authMiddleware,
  asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
    const { id } = req.params;

    // Users can only delete their own account
    if (req.userId !== id) {
      return res.status(403).json({
        success: false,
        error: { message: 'Unauthorized' }
      });
    }

    const result = await authService.deleteUser(id);

    res.json({
      success: true,
      message: result.message
    });
  })
);

export default router;
