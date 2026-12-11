'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Trophy, TrendingUp, Share2, Share, Award, Zap } from 'lucide-react';

interface ScoreEntry {
  id: string;
  playerName: string;
  gameId: string;
  score: number;
  timestamp: number;
}

interface PlayerStats {
  playerName: string;
  totalScore: number;
  gamesPlayed: number;
  averageScore: number;
  bestGame: string;
  bestScore: number;
  lastPlayed: number;
}

export function LeaderboardDashboard() {
  const [scores, setScores] = useState<ScoreEntry[]>([]);
  const [playerStats, setPlayerStats] = useState<PlayerStats[]>([]);
  const [currentPlayer, setCurrentPlayer] = useState('');
  const [view, setView] = useState<'global' | 'weekly' | 'daily'>('global');

  useEffect(() => {
    // Load scores from localStorage
    const stored = localStorage.getItem('vortex-scores');
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setScores(parsed);
        calculateStats(parsed);
      } catch (e) {
        console.error('Failed to load scores:', e);
      }
    }

    // Get current player name from localStorage
    const player = localStorage.getItem('vortex-player-name') || 'Anonymous Player';
    setCurrentPlayer(player);
  }, []);

  const calculateStats = (scoreData: ScoreEntry[]) => {
    const statsByPlayer: Record<string, PlayerStats> = {};

    scoreData.forEach(entry => {
      if (!statsByPlayer[entry.playerName]) {
        statsByPlayer[entry.playerName] = {
          playerName: entry.playerName,
          totalScore: 0,
          gamesPlayed: 0,
          averageScore: 0,
          bestGame: '',
          bestScore: 0,
          lastPlayed: 0,
        };
      }

      const stats = statsByPlayer[entry.playerName];
      stats.totalScore += entry.score;
      stats.gamesPlayed += 1;
      stats.lastPlayed = Math.max(stats.lastPlayed, entry.timestamp);

      if (entry.score > stats.bestScore) {
        stats.bestScore = entry.score;
        stats.bestGame = entry.gameId;
      }
    });

    const statsList = Object.values(statsByPlayer).map(stat => ({
      ...stat,
      averageScore: Math.round(stat.totalScore / stat.gamesPlayed),
    }));

    setPlayerStats(statsList.sort((a, b) => b.totalScore - a.totalScore));
  };

  const getMedalIcon = (rank: number) => {
    switch (rank) {
      case 0: return '🥇';
      case 1: return '🥈';
      case 2: return '🥉';
      default: return null;
    }
  };

  const displayStats = playerStats;

  return (
    <div className="space-y-8">
      {/* Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-wrap gap-3 border-b border-white/10 pb-6"
      >
        {['global', 'weekly', 'daily'].map((tabView) => (
          <motion.button
            key={tabView}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setView(tabView as any)}
            className={`px-6 py-3 font-bold rounded-lg transition-all duration-300 capitalize ${
              view === tabView
                ? 'bg-gradient-primary text-white shadow-glow-primary'
                : 'bg-white/10 text-gray-300 hover:bg-white/20 border border-white/20'
            }`}
          >
            {tabView === 'global' && '🌍'} {tabView === 'weekly' && '📅'} {tabView === 'daily' && '⚡'}
            {" "}{tabView}
          </motion.button>
        ))}
      </motion.div>

      {/* Leaderboard Table */}
      {displayStats.length > 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="space-y-3"
        >
          {displayStats.map((stat, idx) => {
            const medal = getMedalIcon(idx);
            const isCurrentPlayer = stat.playerName === currentPlayer;
            
            return (
              <motion.div
                key={stat.playerName}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.05 }}
                whileHover={{ x: 4 }}
                className={`group p-6 rounded-2xl border transition-all duration-300 cursor-pointer overflow-hidden relative ${
                  isCurrentPlayer
                    ? 'border-accent-500/50 bg-gradient-to-r from-accent-500/10 to-primary-500/10 shadow-lg shadow-accent-500/20'
                    : 'border-white/10 bg-white/5 hover:border-accent-500/30 hover:bg-white/10 hover:shadow-lg'
                }`}
              >
                {/* Rank Column */}
                <div className="flex items-start gap-6 h-full">
                  {/* Rank Badge */}
                  <div className="flex flex-col items-center gap-2 min-w-fit">
                    {medal ? (
                      <motion.div
                        animate={{ y: [0, -10, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="text-4xl"
                      >
                        {medal}
                      </motion.div>
                    ) : (
                      <div className="w-12 h-12 rounded-full bg-gradient-primary flex items-center justify-center text-white font-black text-lg">
                        #{idx + 1}
                      </div>
                    )}
                  </div>

                  {/* Player Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-3 flex-wrap">
                      <h3 className="text-xl font-black text-white truncate group-hover:text-accent-300 transition-colors">
                        {stat.playerName}
                      </h3>
                      {isCurrentPlayer && (
                        <motion.span
                          animate={{ scale: [1, 1.1, 1] }}
                          transition={{ duration: 2, repeat: Infinity }}
                          className="text-xs px-3 py-1 bg-gradient-primary text-white rounded-full font-bold"
                        >
                          👤 You
                        </motion.span>
                      )}
                    </div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-sm">
                      <div className="p-3 bg-black/30 rounded-lg">
                        <p className="text-xs text-gray-400 font-semibold uppercase mb-1">Score</p>
                        <p className="text-2xl font-black bg-gradient-primary bg-clip-text text-transparent">
                          {stat.totalScore.toLocaleString()}
                        </p>
                      </div>

                      <div className="p-3 bg-black/30 rounded-lg">
                        <p className="text-xs text-gray-400 font-semibold uppercase mb-1">Games</p>
                        <p className="text-2xl font-black text-blue-400">
                          {stat.gamesPlayed}
                        </p>
                      </div>

                      <div className="p-3 bg-black/30 rounded-lg">
                        <p className="text-xs text-gray-400 font-semibold uppercase mb-1">Avg Score</p>
                        <p className="text-2xl font-black text-purple-400">
                          {stat.averageScore}
                        </p>
                      </div>

                      <div className="p-3 bg-black/30 rounded-lg">
                        <p className="text-xs text-gray-400 font-semibold uppercase mb-1">Best</p>
                        <p className="text-2xl font-black text-yellow-400">
                          {stat.bestScore}
                        </p>
                      </div>

                      <div className="p-3 bg-black/30 rounded-lg">
                        <p className="text-xs text-gray-400 font-semibold uppercase mb-1">Last Played</p>
                        <p className="text-sm font-bold text-green-400">
                          {new Date(stat.lastPlayed).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-col gap-2 min-w-fit ml-auto">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="p-2 rounded-lg bg-gradient-primary text-white hover:shadow-glow-primary transition-all"
                      title="Share this profile"
                    >
                      <Share2 className="w-5 h-5" />
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="p-2 rounded-lg bg-white/10 text-gray-300 hover:bg-white/20 hover:text-accent-400 transition-all"
                      title="Compare scores"
                    >
                      <Award className="w-5 h-5" />
                    </motion.button>
                  </div>
                </div>

                {/* Shine effect on hover */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-30 bg-gradient-to-r from-transparent via-white to-transparent transform -skew-x-12 transition-opacity duration-500 pointer-events-none" />
              </motion.div>
            );
          })}
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-16 bg-white/5 border border-white/10 rounded-2xl"
        >
          <Zap className="w-16 h-16 text-gray-500 mx-auto mb-4" />
          <p className="text-xl text-gray-400 font-semibold">No scores yet</p>
          <p className="text-gray-500 mt-2">Start playing games to appear on the leaderboard!</p>
        </motion.div>
      )}

      {/* Players Online Info */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="p-6 bg-gradient-to-r from-accent-500/10 to-primary-500/10 border border-accent-500/20 rounded-2xl"
      >
        <div className="flex items-center gap-4">
          <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
          <div>
            <p className="text-sm text-gray-400 font-semibold">Players Online Now</p>
            <p className="text-2xl font-black text-white">
              24,832 <span className="text-sm text-gray-400">players competing</span>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
