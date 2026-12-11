import { Router } from 'express';
import authRoutes from './auth';
import userRoutes from './users';

const router = Router();

// Mount routes
router.use('/auth', authRoutes);
router.use('/users', userRoutes);

// Placeholder routes for Phase 2.4+
router.use('/teams', (req, res) => {
  res.json({ message: 'Team routes coming in Phase 2.4' });
});

router.use('/sessions', (req, res) => {
  res.json({ message: 'Session routes coming in Phase 2.4' });
});

router.use('/leaderboard', (req, res) => {
  res.json({ message: 'Leaderboard routes coming in Phase 2.4' });
});

router.use('/chat', (req, res) => {
  res.json({ message: 'Chat routes coming in Phase 2.5' });
});

export default router;
