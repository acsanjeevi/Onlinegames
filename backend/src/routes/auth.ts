import { Router, Request, Response } from 'express';
import { authService } from '../services/AuthService';
import { authMiddleware, AuthenticatedRequest } from '../middleware/auth';
import { validateRequest } from '../middleware/validation';
import { authSchemas } from '../utils/validators';
import { asyncHandler, AppError } from '../middleware/errorHandler';

const router = Router();

/**
 * @route POST /api/auth/register
 * @access Public
 * @description Register a new user
 * @body { email, username, password }
 * @returns { user, accessToken, refreshToken }
 */
router.post(
  '/register',
  validateRequest({ body: authSchemas.register }),
  asyncHandler(async (req: Request, res: Response) => {
    const { email, username, password } = req.body;
    const result = await authService.register(email, username, password);

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      data: result
    });
  })
);

/**
 * @route POST /api/auth/login
 * @access Public
 * @description User login
 * @body { email, password }
 * @returns { user, accessToken, refreshToken }
 */
router.post(
  '/login',
  validateRequest({ body: authSchemas.login }),
  asyncHandler(async (req: Request, res: Response) => {
    const { email, password } = req.body;
    const result = await authService.login(email, password);

    res.json({
      success: true,
      message: 'Login successful',
      data: result
    });
  })
);

/**
 * @route POST /api/auth/refresh
 * @access Public
 * @description Refresh access token
 * @body { refreshToken }
 * @returns { user, accessToken, refreshToken }
 */
router.post(
  '/refresh',
  validateRequest({ body: authSchemas.refresh }),
  asyncHandler(async (req: Request, res: Response) => {
    const { refreshToken } = req.body;
    const result = await authService.refreshToken(refreshToken);

    res.json({
      success: true,
      message: 'Token refreshed successfully',
      data: result
    });
  })
);

/**
 * @route POST /api/auth/logout
 * @access Protected
 * @description Logout user (placeholder)
 * @returns { message }
 */
router.post(
  '/logout',
  authMiddleware,
  asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
    // In a full implementation, you would revoke the token here
    res.json({
      success: true,
      message: 'Logged out successfully'
    });
  })
);

export default router;
