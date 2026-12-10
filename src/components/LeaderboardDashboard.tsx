'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Trophy, TrendingUp, Zap } from 'lucide-react';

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
  const [view, setView] = useState<'global' | 'personal'>('global');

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
    const player = localStorage.getItem('vortex-player-name') || 'Anonymous';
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

  const addScore = (gameId: string, score: number, playerName: string = currentPlayer) => {
    const newEntry: ScoreEntry = {
      id: `${Date.now()}-${Math.random()}`,
      playerName,
      gameId,
      score,
      timestamp: Date.now(),
    };

    const updated = [...scores, newEntry];
    setScores(updated);
    localStorage.setItem('vortex-scores', JSON.stringify(updated));
    calculateStats(updated);
  };

  const personalStats = playerStats.find(s => s.playerName === currentPlayer);
  const displayStats = view === 'global' ? playerStats : [personalStats].filter(Boolean);

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold text-primary flex items-center gap-2">
          <Trophy className="w-8 h-8" />
          Leaderboard & Stats
        </h2>
        <div className="flex gap-2">
          <button
            onClick={() => setView('global')}
            className={`px-4 py-2 rounded-lg font-semibold transition-all ${
              view === 'global' ? 'bg-primary text-white' : 'bg-muted hover:bg-muted-foreground/50'
            }`}
          >
            Global
          </button>
          <button
            onClick={() => setView('personal')}
            className={`px-4 py-2 rounded-lg font-semibold transition-all ${
              view === 'personal' ? 'bg-primary text-white' : 'bg-muted hover:bg-muted-foreground/50'
            }`}
          >
            My Stats
          </button>
        </div>
      </div>

      {/* Top Players / Personal Stats */}
      {displayStats.length > 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="space-y-4"
        >
          {displayStats.map((stat, idx) => (
            <motion.div
              key={stat.playerName}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.05 }}
              className={`p-4 rounded-lg border-2 transition-all ${
                stat.playerName === currentPlayer
                  ? 'border-primary bg-primary/5'
                  : 'border-muted hover:border-primary'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    {idx < 3 && (
                      <span className="text-2xl">
                        {['🥇', '🥈', '🥉'][idx]}
                      </span>
                    )}
                    <h3 className="text-lg font-bold text-primary">{stat.playerName}</h3>
                    {stat.playerName === currentPlayer && (
                      <span className="text-xs px-2 py-1 bg-success/20 text-success rounded">
                        You
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Total Score</p>
                      <p className="text-xl font-bold text-primary">{stat.totalScore}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Games Played</p>
                      <p className="text-xl font-bold">{stat.gamesPlayed}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Average Score</p>
                      <p className="text-xl font-bold">{stat.averageScore}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Best Game</p>
                      <p className="text-lg font-bold text-success">{stat.bestScore}</p>
                    </div>
                  </div>
                </div>

                <div className="ml-4 p-3 bg-primary/10 rounded-lg">
                  <TrendingUp className="w-6 h-6 text-primary" />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      ) : (
        <div className="text-center py-12 bg-muted rounded-lg">
          <Zap className="w-12 h-12 text-muted-foreground mx-auto mb-2 opacity-50" />
          <p className="text-muted-foreground">No scores yet. Start playing to build your stats!</p>
        </div>
      )}

      {/* Hidden score adder (for testing) */}
      <div className="mt-8 p-4 bg-muted rounded-lg text-sm text-muted-foreground">
        <p>💡 Scores are automatically saved to localStorage when you finish a game.</p>
      </div>
    </div>
  );
}
