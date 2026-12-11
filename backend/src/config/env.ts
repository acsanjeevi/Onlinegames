import dotenv from 'dotenv';
import path from 'path';

dotenv.config({
  path: path.join(__dirname, '../../.env.local')
});

export const config = {
  nodeEnv: process.env.NODE_ENV || 'development',
  port: parseInt(process.env.PORT || '5000', 10),
  host: process.env.HOST || 'localhost',

  database: {
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '5432', 10),
    username: process.env.DB_USERNAME || 'postgres',
    password: process.env.DB_PASSWORD || 'postgres',
    name: process.env.DB_NAME || 'vortex_games_dev',
    url: process.env.DATABASE_URL || 'postgresql://postgres:postgres@localhost:5432/vortex_games_dev'
  },

  jwt: {
    secret: process.env.JWT_SECRET || 'change-me-in-production-must-be-32-chars-long',
    refreshSecret: process.env.JWT_REFRESH_SECRET || 'change-me-refresh-in-production',
    expiry: process.env.JWT_EXPIRY || '15m',
    refreshExpiry: process.env.JWT_REFRESH_EXPIRY || '7d'
  },

  cors: {
    origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
    credentials: process.env.CORS_CREDENTIALS === 'true'
  },

  rateLimit: {
    windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS || '900000', 10),
    maxRequests: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS || '100', 10)
  },

  logging: {
    level: process.env.LOG_LEVEL || 'debug'
  },

  websocket: {
    port: parseInt(process.env.WEBSOCKET_PORT || '5001', 10),
    corsOrigin: process.env.WEBSOCKET_CORS_ORIGIN || 'http://localhost:3000'
  }
};

export function validateConfig() {
  const requiredKeys = [
    'JWT_SECRET',
    'JWT_REFRESH_SECRET',
    'DB_HOST',
    'DB_USERNAME',
    'DB_PASSWORD'
  ];

  const missingKeys = requiredKeys.filter(key => !process.env[key]);

  if (missingKeys.length > 0) {
    console.warn(`Warning: Missing environment variables: ${missingKeys.join(', ')}`);
    console.warn('Using default values. This is OK for development but NOT for production.');
  }
}
