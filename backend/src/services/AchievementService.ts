import { AppDataSource } from '../config/database';
import { Achievement } from '../models/Achievement';
import { User } from '../models/User';
import { GameSession } from '../models/GameSession';
import { PlayerRating } from '../models/PlayerRating';
import { AppError } from '../utils/errors';

export interface AchievementCondition {
  type: 'win' | 'streak' | 'score' | 'time' | 'kills' | 'custom';
  value?: number;
  description: string;
}

export class AchievementService {
  private achievementRepository = AppDataSource.getRepository(Achievement);
  private userRepository = AppDataSource.getRepository(User);
  private gameSessionRepository = AppDataSource.getRepository(GameSession);
  private playerRatingRepository = AppDataSource.getRepository(PlayerRating);

  private achievementDefinitions: Record<string, { type: string; value?: number; description: string }> = {
    first_win: { type: 'win', description: 'Win your first game' },
    five_wins: { type: 'win', value: 5, description: 'Win 5 games' },
    ten_wins: { type: 'win', value: 10, description: 'Win 10 games' },
    fifty_wins: { type: 'win', value: 50, description: 'Win 50 games' },
    
    three_streak: { type: 'streak', value: 3, description: 'Win 3 games in a row' },
    five_streak: { type: 'streak', value: 5, description: 'Win 5 games in a row' },
    ten_streak: { type: 'streak', value: 10, description: 'Win 10 games in a row' },
    
    perfect_score: { type: 'score', value: 100, description: 'Score 100+ points in one game' },
    high_score: { type: 'score', value: 500, description: 'Score 500+ points in one game' },
    
    speed_demon: { type: 'time', value: 60, description: 'Complete game in under 60 seconds' },
    fast_hands: { type: 'time', value: 120, description: 'Complete game in under 2 minutes' },
  };

  async checkAndUnlockAchievements(
    userId: string,
    sessionId: string,
    gameResult: { won: boolean; score: number; duration: number }
  ): Promise<Achievement[]> {
    const user = await this.userRepository.findOne({ where: { id: userId } });
    if (!user) {
      throw new AppError('User not found', 404);
    }

    const session = await this.gameSessionRepository.findOne({ where: { id: sessionId } });
    if (!session) {
      throw new AppError('Session not found', 404);
    }

    const unlockedAchievements: Achievement[] = [];

    // Check each achievement condition
    if (gameResult.won) {
      // Win-based achievements
      const playerRating = await this.playerRatingRepository.findOne({ where: { user_id: userId } });
      const wins = playerRating?.wins || 0;

      if (wins === 1) {
        const achievement = await this.unlockAchievement(userId, 'first_win');
        if (achievement) unlockedAchievements.push(achievement);
      }

      if (wins === 5) {
        const achievement = await this.unlockAchievement(userId, 'five_wins');
        if (achievement) unlockedAchievements.push(achievement);
      }

      if (wins === 10) {
        const achievement = await this.unlockAchievement(userId, 'ten_wins');
        if (achievement) unlockedAchievements.push(achievement);
      }

      if (wins === 50) {
        const achievement = await this.unlockAchievement(userId, 'fifty_wins');
        if (achievement) unlockedAchievements.push(achievement);
      }

      // Check streaks
      const streakLength = this.calculateCurrentStreak(user);
      if (streakLength === 3) {
        const achievement = await this.unlockAchievement(userId, 'three_streak');
        if (achievement) unlockedAchievements.push(achievement);
      }

      if (streakLength === 5) {
        const achievement = await this.unlockAchievement(userId, 'five_streak');
        if (achievement) unlockedAchievements.push(achievement);
      }

      if (streakLength === 10) {
        const achievement = await this.unlockAchievement(userId, 'ten_streak');
        if (achievement) unlockedAchievements.push(achievement);
      }
    }

    // Score-based achievements
    if (gameResult.score >= 100) {
      const achievement = await this.unlockAchievement(userId, 'perfect_score');
      if (achievement) unlockedAchievements.push(achievement);
    }

    if (gameResult.score >= 500) {
      const achievement = await this.unlockAchievement(userId, 'high_score');
      if (achievement) unlockedAchievements.push(achievement);
    }

    // Time-based achievements
    if (gameResult.duration < 60) {
      const achievement = await this.unlockAchievement(userId, 'speed_demon');
      if (achievement) unlockedAchievements.push(achievement);
    }

    if (gameResult.duration < 120) {
      const achievement = await this.unlockAchievement(userId, 'fast_hands');
      if (achievement) unlockedAchievements.push(achievement);
    }

    return unlockedAchievements;
  }

  async unlockAchievement(userId: string, achievementKey: string): Promise<Achievement | null> {
    const existing = await this.achievementRepository.findOne({
      where: { user_id: userId, achievement_type: achievementKey },
    });

    if (existing) {
      return null; // Already unlocked
    }

    const definition = this.achievementDefinitions[achievementKey];
    if (!definition) {
      throw new AppError('Achievement not found', 404);
    }

    const achievement = new Achievement();
    achievement.user_id = userId;
    achievement.achievement_type = achievementKey;
    achievement.metadata = {
      title: this.getTitleFromKey(achievementKey),
      description: definition.description,
      icon: this.getIconForAchievement(achievementKey),
      rarity: this.getRarityForAchievement(achievementKey),
    };

    await this.achievementRepository.save(achievement);
    return achievement;
  }

  async getUserAchievements(userId: string): Promise<Achievement[]> {
    return this.achievementRepository.find({
      where: { user_id: userId },
      order: { unlocked_at: 'DESC' },
    });
  }

  async getAchievementStats(userId: string): Promise<{ total: number; rare: number; epic: number }> {
    const achievements = await this.achievementRepository.find({ where: { user_id: userId } });

    return {
      total: achievements.length,
      rare: achievements.filter((a) => a.metadata?.rarity === 'rare').length,
      epic: achievements.filter((a) => a.metadata?.rarity === 'epic').length,
    };
  }

  private calculateCurrentStreak(user: User): number {
    // This would typically calculate from recent game history
    // For now, return 0 as placeholder
    return 0;
  }

  private getTitleFromKey(key: string): string {
    const titles: Record<string, string> = {
      first_win: 'Champion',
      five_wins: 'Rising Star',
      ten_wins: 'Veteran',
      fifty_wins: 'Legend',
      three_streak: 'Hot Hand',
      five_streak: 'On Fire',
      ten_streak: 'Unstoppable',
      perfect_score: 'Precision',
      high_score: 'Master',
      speed_demon: 'Speed Demon',
      fast_hands: 'Fast Hands',
    };
    return titles[key] || 'Achievement';
  }

  private getIconForAchievement(key: string): string {
    // Return emoji or icon identifier
    const icons: Record<string, string> = {
      first_win: '🏆',
      five_wins: '⭐',
      ten_wins: '💫',
      fifty_wins: '👑',
      three_streak: '🔥',
      five_streak: '💥',
      ten_streak: '⚡',
      perfect_score: '🎯',
      high_score: '📈',
      speed_demon: '🚀',
      fast_hands: '✋',
    };
    return icons[key] || '🎖️';
  }

  private getRarityForAchievement(key: string): 'common' | 'rare' | 'epic' | 'legendary' {
    if (key.includes('fifty') || key.includes('ten_streak')) {
      return 'legendary';
    }
    if (key.includes('ten') || key.includes('five_streak')) {
      return 'epic';
    }
    if (key.includes('five') || key.includes('three_streak')) {
      return 'rare';
    }
    return 'common';
  }
}

export const achievementService = new AchievementService();
