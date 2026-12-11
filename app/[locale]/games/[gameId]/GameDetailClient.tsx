'use client';

import { motion } from 'framer-motion';
import { ArrowLeft, Users, Zap } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Navigation from '@/components/Navigation';
import { getMessage } from '@/lib/i18n';
import {
  Brain,
  Lightbulb,
  HelpCircle,
  BookOpen,
  Grid3X3,
  Dices,
  Search,
  LayoutGrid,
  Heart,
} from 'lucide-react';

const gameMetadata: Record<
  string,
  {
    icon: React.ComponentType<{ className: string }>;
    difficulty: 'easy' | 'medium' | 'hard';
    players?: number;
  }
> = {
  'brain-quest': { icon: Brain, difficulty: 'easy' },
  'memory-masters': { icon: Lightbulb, difficulty: 'medium' },
  'quiz-arena': { icon: HelpCircle, difficulty: 'medium' },
  'word-warriors': { icon: BookOpen, difficulty: 'hard' },
  sudoku: { icon: Grid3X3, difficulty: 'hard' },
  hangman: { icon: BookOpen, difficulty: 'medium' },
  'word-search': { icon: Search, difficulty: 'medium' },
  'dice-roller': { icon: Dices, difficulty: 'easy' },
  'trivia-master': { icon: HelpCircle, difficulty: 'medium' },
  'speed-clicker': { icon: Zap, difficulty: 'hard' },
  concentration: { icon: LayoutGrid, difficulty: 'easy' },
  'card-flip': { icon: Heart, difficulty: 'easy' },
};

const difficultyColors: Record<string, string> = {
  easy: 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200',
  medium: 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200',
  hard: 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200',
};

interface GameDetailClientProps {
  locale: string;
  gameId: string;
}

export function GameDetailClient({
  locale,
  gameId,
}: GameDetailClientProps) {
  const router = useRouter();
  const getMsg = (key: string) => getMessage(locale, key);
  const game = gameMetadata[gameId];

  const handlePlayClick = () => {
    router.push(`/${locale}/games/${gameId}/play`);
  };

  if (!game) {
    return (
      <>
        <Navigation locale={locale} />
        <main className="flex-1 min-h-screen bg-white dark:bg-[#0f172a]">
          <div className="max-w-6xl mx-auto px-6 py-20 text-center">
            <h1 className="text-4xl font-bold mb-4 text-gray-900 dark:text-white">
              Game Not Found
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
              The game "{gameId}" doesn't exist.
            </p>
            <Link
              href={`/${locale}/games`}
              className="inline-block bg-primary-600 hover:bg-primary-700 text-white px-8 py-3 rounded-lg font-semibold transition-all"
            >
              Back to Games
            </Link>
          </div>
        </main>
      </>
    );
  }

  const Icon = game.icon;
  const players = Math.floor(Math.random() * 1000);

  return (
    <>
      <Navigation locale={locale} />
      <main className="flex-1 min-h-screen bg-white dark:bg-[#0f172a]">
        {/* Back Button */}
        <div className="bg-gray-50 dark:bg-slate-900 border-b border-gray-200 dark:border-slate-700">
          <div className="max-w-6xl mx-auto px-6 py-4">
            <Link
              href={`/${locale}/games`}
              className="inline-flex items-center gap-2 text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-semibold transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              {getMsg('common.back')}
            </Link>
          </div>
        </div>

        {/* Game Header */}
        <section className="bg-gradient-primary text-white px-6 py-20">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex gap-8 items-start"
            >
              <div className="text-7xl">{<Icon className="w-32 h-32" />}</div>
              <div className="flex-1">
                <h1 className="text-5xl font-bold mb-4">
                  {getMsg(`games.${gameId.replace(/-/g, '')}`) ||
                    gameId.replace(/-/g, ' ')}
                </h1>
                <p className="text-xl text-white/90 mb-6">
                  {getMsg(`games.${gameId.replace(/-/g, '')}Desc`) ||
                    'Play this exciting game'}
                </p>

                {/* Game Stats */}
                <div className="flex gap-6 flex-wrap">
                  <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-lg">
                    <span
                      className={`text-sm font-semibold px-3 py-1 rounded-full ${
                        difficultyColors[game.difficulty]
                      }`}
                    >
                      {game.difficulty.toUpperCase()}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-lg">
                    <Users className="w-5 h-5" />
                    <span className="text-lg font-semibold">{players} players</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Game Details */}
        <section className="py-20 px-6">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="grid md:grid-cols-2 gap-12 items-center"
            >
              {/* Description */}
              <div>
                <h2 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">
                  {getMsg('common.about')}
                </h2>
                <p className="text-lg text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                  {getMsg(`games.${gameId.replace(/-/g, '')}Desc`) ||
                    'Dive into this exciting game and test your skills!'}
                </p>

                {/* Features */}
                <div className="space-y-4 mb-8">
                  <div className="flex gap-3">
                    <div className="text-2xl">🎮</div>
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white">
                        {getMsg('common.gameplay')}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400">
                        Smooth, responsive, and engaging gameplay
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="text-2xl">🏆</div>
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white">
                        {getMsg('common.leaderboard')}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400">
                        Compete with players worldwide
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="text-2xl">⚡</div>
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white">
                        {getMsg('common.instant')}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400">
                        No installation needed, play instantly
                      </p>
                    </div>
                  </div>
                </div>

                {/* CTA Button */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handlePlayClick}
                  className="bg-primary-600 hover:bg-primary-700 text-white px-10 py-4 rounded-lg font-bold text-lg transition-all flex items-center gap-2"
                  data-testid={`play-button-${gameId}`}
                >
                  <Zap className="w-5 h-5" />
                  {getMsg('common.play')}
                </motion.button>
              </div>

              {/* Game Preview */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 }}
                className="bg-gradient-to-br from-primary-500/20 to-secondary-500/20 rounded-2xl p-12 flex items-center justify-center min-h-96"
              >
                <div className="text-center">
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="text-8xl mb-4"
                  >
                    {<Icon className="w-32 h-32 mx-auto" />}
                  </motion.div>
                  <p className="text-gray-600 dark:text-gray-400 text-lg">
                    Ready to play {gameId.replace(/-/g, ' ')}?
                  </p>
                </div>
              </motion.div>
            </motion.div>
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
