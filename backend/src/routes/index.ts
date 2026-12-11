import { Router } from 'express';
import authRoutes from './auth';
import userRoutes from './users';
import teamRoutes from './teams';
import sessionRoutes from './sessions';
import matchmakingRoutes from './matchmaking';
import chatRoutes from './chat';
import achievementRoutes from './achievements';
import lobbyRoutes from './lobbies';

const router = Router();

// Mount routes
router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/teams', teamRoutes);
router.use('/sessions', sessionRoutes);
router.use('/matchmaking', matchmakingRoutes);
router.use('/chat', chatRoutes);
router.use('/achievements', achievementRoutes);
router.use('/lobbies', lobbyRoutes);

// Placeholder routes for Phase 3+
router.use('/leaderboard', (req, res) => {
  res.json({ message: 'Leaderboard routes - use /matchmaking/leaderboard instead' });
});

export default router;
