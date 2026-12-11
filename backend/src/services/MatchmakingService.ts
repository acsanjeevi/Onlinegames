import { AppDataSource } from '../config/database';
import { PlayerRating } from '../models/PlayerRating';
import { User } from '../models/User';
import { AppError } from '../middleware/errorHandler';

export class MatchmakingService {
  private playerRatingRepository = AppDataSource.getRepository(PlayerRating);
  private userRepository = AppDataSource.getRepository(User);

  private readonly ELO_BASE = 1200;
  private readonly ELO_K_FACTOR = 16;

  async getOrCreatePlayerRating(userId: string): Promise<PlayerRating> {
    let rating = await this.playerRatingRepository.findOne({
      where: { user_id: userId }
    });

    if (!rating) {
      // Verify user exists
      const user = await this.userRepository.findOne({ where: { id: userId } });
      if (!user) {
        throw new AppError(404, 'User not found');
      }

      rating = this.playerRatingRepository.create({
        user_id: userId,
        rating: this.ELO_BASE,
        wins: 0,
        losses: 0,
        games_played: 0,
        win_rate: 0,
        tier: 'Bronze'
      });

      rating = await this.playerRatingRepository.save(rating);
    }

    return rating;
  }

  async getPlayerRating(userId: string): Promise<PlayerRating> {
    const rating = await this.playerRatingRepository.findOne({
      where: { user_id: userId }
    });

    if (!rating) {
      return this.getOrCreatePlayerRating(userId);
    }

    return rating;
  }

  async recordMatch(winnerId: string, loserId: string) {
    const winnerRating = await this.getOrCreatePlayerRating(winnerId);
    const loserRating = await this.getOrCreatePlayerRating(loserId);

    // Calculate ELO changes
    const expectedScoreWinner = 1 / (1 + Math.pow(10, (loserRating.rating - winnerRating.rating) / 400));
    const expectedScoreLoser = 1 / (1 + Math.pow(10, (winnerRating.rating - loserRating.rating) / 400));

    const winnerNewRating = Math.round(winnerRating.rating + this.ELO_K_FACTOR * (1 - expectedScoreWinner));
    const loserNewRating = Math.round(loserRating.rating + this.ELO_K_FACTOR * (0 - expectedScoreLoser));

    // Update winner
    winnerRating.rating = winnerNewRating;
    winnerRating.wins++;
    winnerRating.games_played++;
    winnerRating.last_match_at = new Date();
    winnerRating.tier = this.calculateTier(winnerNewRating);
    winnerRating.win_rate = (winnerRating.wins / winnerRating.games_played) * 100;

    // Update loser
    loserRating.rating = loserNewRating;
    loserRating.losses++;
    loserRating.games_played++;
    loserRating.last_match_at = new Date();
    loserRating.tier = this.calculateTier(loserNewRating);
    loserRating.win_rate = (loserRating.wins / loserRating.games_played) * 100;

    await this.playerRatingRepository.save([winnerRating, loserRating]);

    return {
      winner: {
        id: winnerId,
        rating: winnerNewRating,
        change: winnerNewRating - winnerRating.rating,
        tier: winnerRating.tier
      },
      loser: {
        id: loserId,
        rating: loserNewRating,
        change: loserNewRating - loserRating.rating,
        tier: loserRating.tier
      }
    };
  }

  async findOpponent(userId: string, skillRange: number = 200): Promise<string | null> {
    const playerRating = await this.getOrCreatePlayerRating(userId);

    // Find players with similar rating (within skill range)
    const minRating = playerRating.rating - skillRange;
    const maxRating = playerRating.rating + skillRange;

    const opponents = await this.playerRatingRepository
      .createQueryBuilder('rating')
      .where('rating.user_id != :userId', { userId })
      .andWhere('rating.rating >= :minRating', { minRating })
      .andWhere('rating.rating <= :maxRating', { maxRating })
      .andWhere('rating.last_match_at IS NULL OR rating.last_match_at < :oneHourAgo', {
        oneHourAgo: new Date(Date.now() - 60 * 60 * 1000)
      })
      .orderBy('ABS(rating.rating - :playerRating)', 'ASC')
      .setParameter('playerRating', playerRating.rating)
      .limit(1)
      .getMany();

    return opponents.length > 0 ? opponents[0].user_id : null;
  }

  async getPlayerLeaderboard(limit: number = 100, offset: number = 0) {
    const players = await this.playerRatingRepository
      .createQueryBuilder('rating')
      .leftJoinAndSelect('rating.user', 'user')
      .orderBy('rating.rating', 'DESC')
      .skip(offset)
      .take(limit)
      .getManyAndCount();

    return {
      leaderboard: players[0].map((rating, idx) => ({
        rank: offset + idx + 1,
        user: {
          id: rating.user.id,
          username: rating.user.username,
          avatar_url: rating.user.avatar_url
        },
        rating: rating.rating,
        tier: rating.tier,
        wins: rating.wins,
        losses: rating.losses,
        games_played: rating.games_played,
        win_rate: parseFloat(rating.win_rate.toFixed(2))
      })),
      total: players[1]
    };
  }

  async getPlayerStats(userId: string) {
    const rating = await this.getPlayerRating(userId);
    const user = await this.userRepository.findOne({ where: { id: userId } });

    if (!user) {
      throw new AppError(404, 'User not found');
    }

    return {
      user: {
        id: user.id,
        username: user.username,
        avatar_url: user.avatar_url
      },
      rating: rating.rating,
      tier: rating.tier,
      wins: rating.wins,
      losses: rating.losses,
      games_played: rating.games_played,
      win_rate: parseFloat(rating.win_rate.toFixed(2)),
      last_match_at: rating.last_match_at
    };
  }

  async getTierBreakdown() {
    const tiers: Array<'Bronze' | 'Silver' | 'Gold' | 'Diamond' | 'Master'> = ['Bronze', 'Silver', 'Gold', 'Diamond', 'Master'];
    const tierData = [];

    for (const tier of tiers) {
      const count = await this.playerRatingRepository.countBy({ tier });
      tierData.push({ tier, count });
    }

    return tierData;
  }

  private calculateTier(rating: number): 'Bronze' | 'Silver' | 'Gold' | 'Diamond' | 'Master' {
    if (rating < 1200) return 'Bronze';
    if (rating < 1600) return 'Silver';
    if (rating < 2000) return 'Gold';
    if (rating < 2400) return 'Diamond';
    return 'Master';
  }
}

export const matchmakingService = new MatchmakingService();
