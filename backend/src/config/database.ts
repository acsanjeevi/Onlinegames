import { DataSource } from 'typeorm';
import { config } from './env';
import { User } from '../models/User';
import { Team } from '../models/Team';
import { TeamMember } from '../models/TeamMember';
import { GameSession } from '../models/GameSession';
import { Leaderboard } from '../models/Leaderboard';
import { Achievement } from '../models/Achievement';
import { ChatMessage } from '../models/ChatMessage';

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: config.database.host,
  port: config.database.port,
  username: config.database.username,
  password: config.database.password,
  database: config.database.name,
  entities: [User, Team, TeamMember, GameSession, Leaderboard, Achievement, ChatMessage],
  migrations: ['dist/migrations/*.js'],
  synchronize: config.nodeEnv === 'development',
  logging: config.nodeEnv === 'development',
  maxQueryExecutionTime: 1000
});

export async function initializeDatabase() {
  try {
    await AppDataSource.initialize();
    console.log('✅ Database connection established');
    return AppDataSource;
  } catch (error) {
    console.error('❌ Failed to initialize database:', error);
    throw error;
  }
}
