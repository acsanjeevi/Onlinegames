import express, { Express, Request, Response, NextFunction } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import { config, validateConfig } from './config/env';
import { initializeDatabase } from './config/database';
import { errorHandler, asyncHandler } from './middleware/errorHandler';
import apiRoutes from './routes';

const app: Express = express();

// Initialize configuration
validateConfig();

// Security middleware
app.use(helmet());
app.use(cors({
  origin: config.cors.origin,
  credentials: config.cors.credentials,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Rate limiting
const limiter = rateLimit({
  windowMs: config.rateLimit.windowMs,
  max: config.rateLimit.maxRequests,
  message: 'Too many requests from this IP, please try again later.',
  standardHeaders: true,
  legacyHeaders: false
});

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5,
  message: 'Too many login attempts, please try again later.'
});

app.use('/api/', limiter);
app.use('/api/auth/login', authLimiter);
app.use('/api/auth/register', authLimiter);

// Body parsing
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));

// Logging
app.use(morgan(config.nodeEnv === 'development' ? 'dev' : 'combined'));

// Health check endpoint
app.get('/health', (req: Request, res: Response) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: config.nodeEnv
  });
});

// API documentation placeholder
app.get('/api-docs', (req: Request, res: Response) => {
  res.json({
    message: 'API Documentation coming soon',
    endpoints: {
      auth: '/api/auth/*',
      users: '/api/users/*',
      teams: '/api/teams/*',
      sessions: '/api/sessions/*',
      leaderboard: '/api/leaderboard/*',
      chat: '/api/chat/*'
    }
  });
});

// API Routes
app.use('/api', apiRoutes);

// API status endpoint
app.get('/api/status', (req: Request, res: Response) => {
  res.json({
    message: 'VortexGames Backend API',
    version: '1.0.0',
    status: 'online',
    features: {
      authentication: 'JWT-based',
      database: 'PostgreSQL',
      realtime: 'Socket.io'
    },
    endpoints: {
      auth: 'POST /api/auth/register, /login, /refresh',
      users: 'GET /api/users/:id, PUT /api/users/:id, GET /api/users/:id/stats',
      teams: 'Coming in Phase 2.4',
      sessions: 'Coming in Phase 2.4',
      leaderboard: 'Coming in Phase 2.4',
      chat: 'Coming in Phase 2.5'
    }
  });
});

// 404 handler
app.use((req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    error: {
      message: `Route not found: ${req.method} ${req.path}`
    }
  });
});

// Error handling middleware
app.use(errorHandler);

// Server startup
async function startServer() {
  try {
    // Initialize database
    await initializeDatabase();

    // Start server
    const server = app.listen(config.port, config.host, () => {
      console.log('');
      console.log('════════════════════════════════════════');
      console.log('🎮 VortexGames Backend Server');
      console.log('════════════════════════════════════════');
      console.log(`📡 Server running on http://${config.host}:${config.port}`);
      console.log(`🌍 Environment: ${config.nodeEnv}`);
      console.log(`📊 Database: ${config.database.host}:${config.database.port}/${config.database.name}`);
      console.log(`🔐 JWT Secret: ${config.jwt.secret.substring(0, 10)}...`);
      console.log('════════════════════════════════════════');
      console.log('✅ All systems ready!');
      console.log('');
    });

    // Graceful shutdown
    process.on('SIGTERM', () => {
      console.log('SIGTERM signal received: closing HTTP server');
      server.close(() => {
        console.log('HTTP server closed');
        process.exit(0);
      });
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
}

// Start server if not in test environment
if (config.nodeEnv !== 'test') {
  startServer();
}

export default app;
export { startServer };
