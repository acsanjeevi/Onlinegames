import { Router } from 'express';
import authRoutes from './auth';
import userRoutes from './users';
import teamRoutes from './teams';
import sessionRoutes from './sessions';
import matchmakingRoutes from './matchmaking';

const router = Router();

// Mount routes
router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/teams', teamRoutes);
router.use('/sessions', sessionRoutes);
router.use('/matchmaking', matchmakingRoutes);

// Placeholder routes for Phase 3+
router.use('/leaderboard', (req, res) => {
  res.json({ message: 'Leaderboard routes - use /matchmaking/leaderboard instead' });
});

router.use('/chat', (req, res) => {
  res.json({ message: 'Chat routes coming in Phase 3' });
});

export default router;
