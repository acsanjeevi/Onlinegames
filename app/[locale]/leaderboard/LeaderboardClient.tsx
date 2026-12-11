'use client';

import { motion } from 'framer-motion';
import Navigation from '@/components/Navigation';
import { LeaderboardDashboard } from '@/components/LeaderboardDashboard';
import { Trophy, Users, Zap, Share2 } from 'lucide-react';

interface LeaderboardClientProps {
  locale: string;
}

export function LeaderboardClient({ locale }: LeaderboardClientProps) {

  return (
    <>
      <Navigation locale={locale} />
      <main className="flex-1 min-h-screen bg-gradient-dark dark:bg-black">
        {/* Page Header with Vortex Background */}
        <section className="relative py-20 px-6 border-b border-white/10">
          {/* Background effects */}
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute -top-40 -right-40 w-96 h-96 bg-accent-500 rounded-full blur-3xl"
            />
          </div>

          <div className="relative z-10 max-w-6xl mx-auto">
            {/* Title with Trophy Icon */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8"
            >
              <div className="flex items-center gap-4 mb-4">
                <Trophy className="w-12 h-12 text-accent-500" />
                <h1 className="text-5xl md:text-7xl font-black bg-gradient-primary bg-clip-text text-transparent">
                  Global Leaderboard
                </h1>
              </div>
              <p className="text-xl text-gray-300 max-w-2xl">
                Track your rank, compete with players worldwide, and earn achievements
              </p>
            </motion.div>

            {/* Quick Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-4"
            >
              {[
                { icon: Users, label: "Players Online", value: "24,832", color: "text-blue-400" },
                { icon: Trophy, label: "Active Competitions", value: "156", color: "text-yellow-400" },
                { icon: Zap, label: "Total Scores", value: "1.2M+", color: "text-purple-400" },
              ].map((stat, idx) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={idx}
                    whileHover={{ scale: 1.05 }}
                    className="p-4 bg-white/10 border border-white/20 rounded-lg hover:border-accent-500/50 transition-all duration-300 backdrop-blur"
                  >
                    <div className="flex items-center gap-3">
                      <Icon className={`w-6 h-6 ${stat.color}`} />
                      <div>
                        <p className="text-xs text-gray-400">{stat.label}</p>
                        <p className="text-2xl font-black text-white">{stat.value}</p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </section>

        {/* Leaderboard Content */}
        <section className="py-20 px-6">
          <div className="max-w-6xl mx-auto">
            <LeaderboardDashboard />
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-primary px-6 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute -bottom-40 -left-40 w-96 h-96 bg-accent-500 rounded-full blur-3xl"
            />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto relative z-10"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="flex flex-col justify-center">
                <h2 className="text-4xl font-black text-white mb-4">
                  Ready to Climb the Ranks?
                </h2>
                <p className="text-lg text-white/80 mb-6">
                  Play your favorite games, earn points, and compete with players around the world on our global leaderboard.
                </p>
                <div className="flex gap-4">
                  <motion.a
                    href={`/${locale}/games`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-8 py-3 bg-white text-primary-600 rounded-lg font-bold hover:bg-secondary-100 transition-all shadow-lg"
                  >
                    Play Games
                  </motion.a>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-8 py-3 border-2 border-white text-white rounded-lg font-bold hover:bg-white/10 transition-all"
                  >
                    <Share2 className="w-5 h-5 inline mr-2" />
                    Share
                  </motion.button>
                </div>
              </div>
              <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="flex items-center justify-center"
              >
                <Trophy className="w-32 h-32 text-white/20" />
              </motion.div>
            </div>
          </motion.div>
        </section>

        {/* Footer */}
        <footer className="bg-black border-t border-white/10 text-gray-400 py-12 px-6">
          <div className="max-w-6xl mx-auto text-center">
            <p className="mb-2">© 2024 VortexGames. All rights reserved.</p>
            <p className="text-sm">Get Pulled Into the Game</p>
          </div>
        </footer>
      </main>
    </>
  );
}
