'use client';

import { motion } from 'framer-motion';
import { useParams } from 'next/navigation';
import Navigation from '@/components/Navigation';
import { LeaderboardDashboard } from '@/components/LeaderboardDashboard';

export default function LeaderboardPage() {
  const params = useParams();
  const locale = (params?.locale as string) || "en";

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
              🏆 Leaderboard & Stats
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-xl text-white/90"
            >
              Track your progress and compete with players worldwide
            </motion.p>
          </div>
        </section>

        {/* Leaderboard Content */}
        <section className="py-12 px-6">
          <div className="max-w-6xl mx-auto">
            <LeaderboardDashboard />
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-gray-900 dark:bg-black text-gray-400 py-12 px-6">
          <div className="max-w-6xl mx-auto text-center">
            <p className="mb-4">© 2024 VortexGames. All rights reserved.</p>
            <p className="text-sm">Get Pulled Into the Game</p>
          </div>
        </footer>
      </main>
    </>
  );
}
