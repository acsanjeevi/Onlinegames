'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, Trophy, Zap, Award, Share2, MessageCircle, User } from 'lucide-react';
import Navigation from '@/components/Navigation';
import { Badge } from '@/components/Badge';
import { ProgressBar } from '@/components/ProgressBar';
import { Button } from '@/components/Button';
import { Tabs } from '@/components/Tabs';

interface ProfileClientProps {
  locale: string;
}

export function ProfileClient({ locale }: ProfileClientProps) {
  const [playerName] = useState('Alex Vortex');
  const [level] = useState(15);
  const [xpCurrent] = useState(12450);
  const [xpMax] = useState(15000);

  const badges = [
    { id: 1, name: 'Speed Master', icon: Zap, earned: true, unlockedDate: '2024-01-15' },
    { id: 2, name: 'Brain Master', icon: Trophy, earned: true, unlockedDate: '2024-02-20' },
    { id: 3, name: 'Explorer', icon: Star, earned: true, unlockedDate: '2024-03-10' },
    { id: 4, name: 'Champion', icon: Award, earned: false, unlockedDate: null },
  ];

  const stats = [
    { label: 'Games Played', value: '487', icon: '🎮' },
    { label: 'Win Rate', value: '64%', icon: '🏆' },
    { label: 'Total Points', value: '12,450', icon: '⭐' },
    { label: 'Level', value: '15', icon: '📊' },
  ];

  const recentGames = [
    { id: 1, name: 'Word Connect', score: 2850, date: '2 hours ago', result: 'win' },
    { id: 2, name: 'Number Puzzle', score: 1920, date: '5 hours ago', result: 'win' },
    { id: 3, name: 'Memory Master', score: 1650, date: '1 day ago', result: 'loss' },
  ];

  const friendsList = [
    { id: 1, name: 'Player123', status: 'online', level: 12 },
    { id: 2, name: 'GamerPro', status: 'online', level: 18 },
    { id: 3, name: 'QuizMaster', status: 'away', level: 14 },
  ];

  return (
    <>
      <Navigation locale={locale} />
      <main className="flex-1 min-h-screen bg-gradient-dark dark:bg-black">
        {/* Hero Section */}
        <section className="relative py-16 px-6 overflow-hidden">
          <div className="absolute inset-0 opacity-20 blur-3xl bg-gradient-primary pointer-events-none" />
          
          <div className="max-w-6xl mx-auto relative z-10">
            <motion.h1
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-6xl font-black mb-4 bg-gradient-primary bg-clip-text text-transparent"
            >
              👤 Player Profile
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-xl text-gray-400"
            >
              View your achievements and game statistics
            </motion.p>
          </div>
        </section>

        {/* Profile Content */}
        <section className="py-12 px-6">
          <div className="max-w-6xl mx-auto space-y-8">
            {/* Profile Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="relative group p-8 rounded-3xl border border-white/10 bg-white/5 overflow-hidden"
            >
              <div className="absolute -inset-0.5 bg-gradient-primary opacity-0 group-hover:opacity-20 rounded-3xl blur transition-opacity" />
              
              <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center gap-8">
                {/* Avatar */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2 }}
                  whileHover={{ scale: 1.05 }}
                  className="flex-shrink-0 w-32 h-32 rounded-full bg-gradient-primary flex items-center justify-center text-white text-5xl font-black shadow-glow-primary cursor-pointer"
                >
                  AV
                </motion.div>

                {/* Profile Info */}
                <div className="flex-1">
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                  >
                    <div className="flex items-center gap-4 mb-2">
                      <h2 className="text-3xl font-black text-white">{playerName}</h2>
                      <Badge variant="accent" size="lg">🌟 Level {level}</Badge>
                    </div>
                    <p className="text-gray-400 mb-4">VortexGames Enthusiast • Premium Member</p>

                    {/* XP Bar */}
                    <div className="mb-6">
                      <div className="flex justify-between text-sm mb-3">
                        <span className="font-bold text-white">Experience Progress</span>
                        <span className="text-accent-300 font-bold">{xpCurrent.toLocaleString()} / {xpMax.toLocaleString()}</span>
                      </div>
                      <ProgressBar value={xpCurrent} max={xpMax} variant="accent" size="lg" />
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-wrap gap-3">
                      <Button variant="primary" size="md" icon={<Share2 className="w-4 h-4" />}>
                        Share Profile
                      </Button>
                      <Button variant="ghost" size="md" icon={<MessageCircle className="w-4 h-4" />}>
                        Message
                      </Button>
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.div>

            {/* Stats Grid */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-4 gap-4"
            >
              {stats.map((stat, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + idx * 0.1 }}
                  className="p-6 rounded-2xl border border-white/10 bg-white/5 hover:border-accent-500/30 hover:bg-white/10 transition-all text-center"
                >
                  <p className="text-3xl mb-2">{stat.icon}</p>
                  <p className="text-xs text-gray-400 uppercase font-bold mb-2">{stat.label}</p>
                  <p className="text-3xl font-black bg-gradient-primary bg-clip-text text-transparent">
                    {stat.value}
                  </p>
                </motion.div>
              ))}
            </motion.div>

            {/* Tabs Section */}
            <Tabs
              defaultTabId="achievements"
              variant="pill"
              tabs={[
                {
                  id: 'achievements',
                  label: 'Achievements',
                  icon: <Trophy className="w-5 h-5" />,
                  content: (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
                    >
                      {badges.map((badge, idx) => {
                        const Icon = badge.icon;
                        return (
                          <motion.div
                            key={badge.id}
                            initial={{ opacity: 0, scale: 0.5 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: idx * 0.1 }}
                            className={`p-6 rounded-2xl border-2 text-center transition-all ${
                              badge.earned
                                ? 'border-accent-500/50 bg-accent-500/10'
                                : 'border-white/10 bg-black/30 opacity-50'
                            }`}
                          >
                            <Icon className={`w-10 h-10 mx-auto mb-3 ${badge.earned ? 'text-accent-300' : 'text-gray-500'}`} />
                            <p className="font-bold text-white mb-2">{badge.name}</p>
                            <p className="text-xs text-gray-400">
                              {badge.earned ? `✓ ${badge.unlockedDate}` : 'Locked'}
                            </p>
                          </motion.div>
                        );
                      })}
                    </motion.div>
                  ),
                },
                {
                  id: 'recent-games',
                  label: 'Recent Games',
                  icon: <Zap className="w-5 h-5" />,
                  content: (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="space-y-3"
                    >
                      {recentGames.map((game, idx) => (
                        <motion.div
                          key={game.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.1 }}
                          className="p-4 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition-all flex items-center justify-between"
                        >
                          <div>
                            <p className="font-bold text-white">{game.name}</p>
                            <p className="text-xs text-gray-400">{game.date}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-xl font-black text-accent-300">{game.score}</p>
                            <Badge variant={game.result === 'win' ? 'success' : 'danger'} size="sm">
                              {game.result.toUpperCase()}
                            </Badge>
                          </div>
                        </motion.div>
                      ))}
                    </motion.div>
                  ),
                },
                {
                  id: 'friends',
                  label: 'Friends',
                  icon: <User className="w-5 h-5" />,
                  content: (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="space-y-3"
                    >
                      {friendsList.map((friend, idx) => (
                        <motion.div
                          key={friend.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.1 }}
                          className="p-4 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition-all flex items-center justify-between"
                        >
                          <div className="flex items-center gap-4">
                            <div className="relative">
                              <div className="w-12 h-12 rounded-full bg-gradient-secondary flex items-center justify-center text-white font-bold">
                                {friend.name[0]}
                              </div>
                              <div className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-black ${friend.status === 'online' ? 'bg-green-500' : 'bg-gray-500'}`} />
                            </div>
                            <div>
                              <p className="font-bold text-white">{friend.name}</p>
                              <p className="text-xs text-gray-400 capitalize">Level {friend.level} • {friend.status}</p>
                            </div>
                          </div>
                          <Button variant="ghost" size="sm">Play</Button>
                        </motion.div>
                      ))}
                    </motion.div>
                  ),
                },
              ]}
            />
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-20 py-12 px-6 border-t border-white/10 bg-black/50">
          <div className="max-w-6xl mx-auto text-center space-y-4">
            <p className="text-gray-400">© 2024 VortexGames. All rights reserved.</p>
            <p className="text-sm text-gray-500">Get Pulled Into the Game</p>
          </div>
        </footer>
      </main>
    </>
  );
}
