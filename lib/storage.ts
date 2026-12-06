// lib/storage.ts
export const storageKeys = {
  quizProgress: 'playverse_quiz_progress',
  brainQuestProgress: 'playverse_brainquest_progress',
  memoryProgress: 'playverse_memory_progress',
  wordProgress: 'playverse_word_progress',
  userStats: 'playverse_user_stats',
};

export interface GameProgress {
  gameId: string;
  score: number;
  level: number;
  timestamp: number;
}

export interface UserStats {
  totalGamesPlayed: number;
  totalScore: number;
  favoriteGame: string;
}

export const storage = {
  saveProgress(key: string, progress: GameProgress): void {
    if (typeof window !== 'undefined') {
      localStorage.setItem(key, JSON.stringify(progress));
    }
  },

  getProgress(key: string): GameProgress | null {
    if (typeof window !== 'undefined') {
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : null;
    }
    return null;
  },

  clearProgress(key: string): void {
    if (typeof window !== 'undefined') {
      localStorage.removeItem(key);
    }
  },

  saveStats(stats: UserStats): void {
    if (typeof window !== 'undefined') {
      localStorage.setItem(storageKeys.userStats, JSON.stringify(stats));
    }
  },

  getStats(): UserStats | null {
    if (typeof window !== 'undefined') {
      const data = localStorage.getItem(storageKeys.userStats);
      return data ? JSON.parse(data) : null;
    }
    return null;
  },
};
