'use client';

import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import Navigation from '@/components/Navigation';
import { LazyGameComponent } from '@/components/LazyGameLoader';

interface GamePlayClientProps {
  locale: string;
  gameId: string;
}

export function GamePlayClient({
  locale,
  gameId,
}: GamePlayClientProps) {
  const gameIds = [
    'brain-quest',
    'memory-masters',
    'quiz-arena',
    'word-warriors',
    'sudoku',
    'hangman',
    'word-search',
    'dice-roller',
    'trivia-master',
    'speed-clicker',
    'concentration',
    'card-flip',
  ];

  const isValidGame = gameIds.includes(gameId);

  if (!isValidGame) {
    return (
      <>
        <Navigation locale={locale} />
        <main className="flex-1 min-h-screen bg-white dark:bg-[#0f172a] flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4 text-gray-900 dark:text-white">
              Game Not Found
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
              The game "{gameId}" is not available.
            </p>
            <Link
              href={`/${locale}/games/${gameId}`}
              className="inline-block bg-primary-600 hover:bg-primary-700 text-white px-8 py-3 rounded-lg font-semibold transition-all"
            >
              Back to Game Detail
            </Link>
          </div>
        </main>
      </>
    );
  }

  return (
    <>
      <Navigation locale={locale} />
      <main className="flex-1 min-h-screen bg-white dark:bg-[#0f172a]">
        {/* Back Button */}
        <div className="bg-gray-50 dark:bg-slate-900 border-b border-gray-200 dark:border-slate-700">
          <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
            <Link
              href={`/${locale}/games/${gameId}`}
              className="inline-flex items-center gap-2 text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-semibold transition-colors"
              data-testid="play-back-button"
            >
              <ArrowLeft className="w-5 h-5" />
              Back
            </Link>
          </div>
        </div>

        {/* Game Container */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="py-8 px-6"
        >
          <div className="max-w-6xl mx-auto">
            <div
              className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-8"
              data-testid={`game-play-container-${gameId}`}
            >
              <LazyGameComponent gameId={gameId} />
            </div>
          </div>
        </motion.div>
      </main>
    </>
  );
}
