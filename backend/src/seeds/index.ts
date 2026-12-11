import bcryptjs from 'bcryptjs';
import { AppDataSource } from '../config/database';
import { User } from '../models/User';
import { Team } from '../models/Team';
import { TeamMember } from '../models/TeamMember';
import { Leaderboard } from '../models/Leaderboard';

const games = ['memory-masters', 'quiz-arena', 'word-warriors', 'sudoku', 'hangman', 'word-search', 'dice-roller'];

async function seedDatabase() {
  try {
    console.log('🌱 Starting database seed...');

    // Initialize database
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }

    const userRepo = AppDataSource.getRepository(User);
    const teamRepo = AppDataSource.getRepository(Team);
    const teamMemberRepo = AppDataSource.getRepository(TeamMember);
    const leaderboardRepo = AppDataSource.getRepository(Leaderboard);

    // Check if data already exists
    const existingUsers = await userRepo.count();
    if (existingUsers > 0) {
      console.log('✅ Database already seeded. Skipping.');
      return;
    }

    // Create test users
    const users: User[] = [];
    const testUsers = [
      { email: 'alice@example.com', username: 'alice', password: 'SecurePass123!' },
      { email: 'bob@example.com', username: 'bob', password: 'SecurePass123!' },
      { email: 'charlie@example.com', username: 'charlie', password: 'SecurePass123!' },
      { email: 'diana@example.com', username: 'diana', password: 'SecurePass123!' },
      { email: 'eve@example.com', username: 'eve', password: 'SecurePass123!' }
    ];

    console.log('👤 Creating users...');
    for (const testUser of testUsers) {
      const hashedPassword = await bcryptjs.hash(testUser.password, 10);
      const user = userRepo.create({
        email: testUser.email,
        username: testUser.username,
        password_hash: hashedPassword,
        profile_data: {
          firstName: testUser.username.charAt(0).toUpperCase() + testUser.username.slice(1),
          bio: `I love playing games!`
        }
      });
      const savedUser = await userRepo.save(user);
      users.push(savedUser);
    }
    console.log(`✅ Created ${users.length} users`);

    // Create teams
    console.log('🏆 Creating teams...');
    const teams: Team[] = [];
    const teamNames = [
      { name: 'The Champions', owner: users[0], description: 'Elite gaming team' },
      { name: 'Legends United', owner: users[1], description: 'Competitive gaming squad' },
      { name: 'Pro Gamers', owner: users[2], description: 'Professional gaming group' }
    ];

    for (const teamData of teamNames) {
      const team = teamRepo.create({
        name: teamData.name,
        description: teamData.description,
        owner_id: teamData.owner.id
      });
      const savedTeam = await teamRepo.save(team);
      teams.push(savedTeam);
    }
    console.log(`✅ Created ${teams.length} teams`);

    // Add team members
    console.log('👥 Adding team members...');
    let memberCount = 0;
    for (let i = 0; i < teams.length; i++) {
      for (let j = 0; j < users.length; j++) {
        if (i !== j) {
          const member = teamMemberRepo.create({
            team_id: teams[i].id,
            user_id: users[j].id,
            role: j === 0 ? 'admin' : 'member'
          });
          await teamMemberRepo.save(member);
          memberCount++;
        }
      }
    }
    console.log(`✅ Added ${memberCount} team members`);

    // Create leaderboard entries
    console.log('📊 Creating leaderboard entries...');
    let leaderboardCount = 0;
    for (const user of users) {
      for (const game of games) {
        const score = Math.floor(Math.random() * 1000) + 100;
        const entry = leaderboardRepo.create({
          user_id: user.id,
          game_id: game,
          score: score
        });
        await leaderboardRepo.save(entry);
        leaderboardCount++;
      }
    }
    console.log(`✅ Created ${leaderboardCount} leaderboard entries`);

    console.log('');
    console.log('════════════════════════════════════════');
    console.log('✅ Database seed completed successfully!');
    console.log('════════════════════════════════════════');
    console.log('📊 Summary:');
    console.log(`  • Users: ${users.length}`);
    console.log(`  • Teams: ${teams.length}`);
    console.log(`  • Team Members: ${memberCount}`);
    console.log(`  • Leaderboard Entries: ${leaderboardCount}`);
    console.log('');
    console.log('Test Login Credentials:');
    testUsers.forEach(user => {
      console.log(`  • ${user.username}: ${user.email} / ${user.password}`);
    });
    console.log('════════════════════════════════════════');
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    throw error;
  } finally {
    if (AppDataSource.isInitialized) {
      await AppDataSource.destroy();
    }
  }
}

seedDatabase();
