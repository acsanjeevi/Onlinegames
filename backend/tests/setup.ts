import { DataSource } from 'typeorm';
import { User } from '../../models/User';
import { Team } from '../../models/Team';
import { TeamMember } from '../../models/TeamMember';
import { GameSession } from '../../models/GameSession';
import { Leaderboard } from '../../models/Leaderboard';
import { Achievement } from '../../models/Achievement';
import { ChatMessage } from '../../models/ChatMessage';

export const testDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432', 10),
  username: process.env.DB_USERNAME || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres',
  database: process.env.DB_NAME || 'vortex_games_test',
  entities: [User, Team, TeamMember, GameSession, Leaderboard, Achievement, ChatMessage],
  synchronize: true,
  logging: false
});

beforeAll(async () => {
  if (!testDataSource.isInitialized) {
    await testDataSource.initialize();
  }
});

afterAll(async () => {
  if (testDataSource.isInitialized) {
    await testDataSource.destroy();
  }
});

afterEach(async () => {
  const tables = [
    'chat_messages',
    'achievements',
    'leaderboard',
    'game_sessions',
    'team_members',
    'teams',
    'users'
  ];

  for (const table of tables) {
    await testDataSource.query(`TRUNCATE TABLE "${table}" RESTART IDENTITY CASCADE`);
  }
});
