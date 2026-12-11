'use client';

import { motion } from 'framer-motion';
import { useParams } from 'next/navigation';
import { Star, Trophy, Shield, Zap, Award, Settings } from 'lucide-react';
import Navigation from '@/components/Navigation';

export default function ProfilePage() {
  const params = useParams();
  const locale = (params?.locale as string) || "en";

  const badges = [
    { id: 1, name: 'Speed Master', icon: Zap, earned: true },
    { id: 2, name: 'Brain Master', icon: Trophy, earned: true },
    { id: 3, name: 'Explorer', icon: Star, earned: true },
    { id: 4, name: 'Champion', icon: Award, earned: false },
  ];

  const stats = [
    { label: 'Games Played', value: '487' },
    { label: 'Win Rate', value: '64%' },
    { label: 'Total Points', value: '12,450' },
    { label: 'Level', value: '15' },
  ];

  return (
    <>
      <Navigation locale={locale} />
      <main className="flex-1 min-h-screen bg-white dark:bg-[#0f172a]">
        {/* Page Header */}
        <section className="py-12 bg-gradient-primary text-white px-6">
          <div className="max-w-6xl mx-auto">
            <motion.h1
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-6xl font-bold mb-4"
            >
              👤 Player Profile
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-xl text-white/90"
            >
              View your achievements and stats
            </motion.p>
          </div>
        </section>

        {/* Profile Content */}
        <section className="py-16 px-6">
          <div className="max-w-4xl mx-auto">
            {/* Profile Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white dark:bg-slate-800 rounded-xl border-2 border-gray-200 dark:border-gray-700 p-8 mb-8"
            >
              <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
                {/* Avatar */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2 }}
                  className="flex-shrink-0"
                >
                  <div className="w-32 h-32 rounded-full bg-gradient-to-br from-primary-400 to-secondary-600 flex items-center justify-center text-white text-4xl font-bold shadow-lg">
                    JP
                  </div>
                </motion.div>

                {/* Profile Info */}
                <div className="flex-1 text-center md:text-left">
                  <motion.h2
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="text-3xl font-bold mb-2"
                  >
                    John Player
                  </motion.h2>
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="text-gray-600 dark:text-gray-400 mb-6"
                  >
                    Level 15 • VortexGames Enthusiast
                  </motion.p>

                  {/* XP Bar */}
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '100%' }}
                    transition={{ delay: 0.5, duration: 1 }}
                    className="mb-6"
                  >
                    <div className="flex justify-between text-sm mb-2">
                      <span className="font-semibold">Experience Points</span>
                      <span className="text-primary-600 dark:text-primary-400 font-bold">
                        12,450 / 15,000
                      </span>
                    </div>
                    <div className="w-full h-4 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full transition-all duration-1000"
                        style={{ width: '83%' }}
                      />
                    </div>
                  </motion.div>

                  <motion.button
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                    className="btn-primary px-6 py-2 text-sm flex items-center gap-2 justify-center md:justify-start"
                  >
                    <Settings className="w-4 h-4" />
                    Edit Profile
                  </motion.button>
                </div>
              </div>
            </motion.div>

            {/* Stats Grid */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8"
            >
              {stats.map((stat, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + idx * 0.1 }}
                  className="bg-white dark:bg-slate-800 rounded-lg border-2 border-gray-200 dark:border-gray-700 p-6 text-center"
                >
                  <p className="text-gray-600 dark:text-gray-400 text-sm font-semibold mb-2">
                    {stat.label}
                  </p>
                  <p className="text-3xl font-bold gradient-text">
                    {stat.value}
                  </p>
                </motion.div>
              ))}
            </motion.div>

            {/* Badges Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-white dark:bg-slate-800 rounded-xl border-2 border-gray-200 dark:border-gray-700 p-8"
            >
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <Trophy className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                Achievements & Badges
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {badges.map((badge, idx) => {
                  const Icon = badge.icon;
                  return (
                    <motion.div
                      key={badge.id}
                      initial={{ opacity: 0, scale: 0.5 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.6 + idx * 0.1 }}
                      className={`p-6 rounded-lg border-2 text-center transition-all ${
                        badge.earned
                          ? 'bg-primary/10 border-primary-400 dark:border-primary-600'
                          : 'bg-gray-100 dark:bg-gray-700 border-gray-300 dark:border-gray-600 opacity-50'
                      }`}
                    >
                      <Icon
                        className={`w-10 h-10 mx-auto mb-3 ${
                          badge.earned
                            ? 'text-primary-600 dark:text-primary-400'
                            : 'text-gray-400'
                        }`}
                      />
                      <p className="font-semibold text-sm">{badge.name}</p>
                      <p className="text-xs mt-2 text-gray-600 dark:text-gray-400">
                        {badge.earned ? '✓ Unlocked' : 'Locked'}
                      </p>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-gray-900 dark:bg-black text-gray-400 py-12 px-6 mt-16">
          <div className="max-w-6xl mx-auto text-center">
            <p className="mb-4">© 2024 VortexGames. All rights reserved.</p>
            <p className="text-sm">Get Pulled Into the Game</p>
          </div>
        </footer>
      </main>
    </>
  );
}
