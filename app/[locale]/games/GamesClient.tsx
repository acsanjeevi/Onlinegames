'use client';

import { motion } from "framer-motion";
import {
  Brain,
  Lightbulb,
  HelpCircle,
  BookOpen,
  Grid3X3,
  Dices,
  Search,
  Zap,
  LayoutGrid,
  Heart,
} from "lucide-react";
import Navigation from "@/components/Navigation";
import GameCard from "@/components/GameCard";
import { getMessage } from "@/lib/i18n";

const games: Array<{
  id: string;
  icon: React.ComponentType<{ className: string }>;
  difficulty: "easy" | "medium" | "hard";
}> = [
  { id: "brain-quest", icon: Brain, difficulty: "easy" },
  { id: "memory-masters", icon: Lightbulb, difficulty: "medium" },
  { id: "quiz-arena", icon: HelpCircle, difficulty: "medium" },
  { id: "word-warriors", icon: BookOpen, difficulty: "hard" },
  { id: "sudoku", icon: Grid3X3, difficulty: "hard" },
  { id: "hangman", icon: BookOpen, difficulty: "medium" },
  { id: "word-search", icon: Search, difficulty: "medium" },
  { id: "dice-roller", icon: Dices, difficulty: "easy" },
  { id: "trivia-master", icon: HelpCircle, difficulty: "medium" },
  { id: "speed-clicker", icon: Zap, difficulty: "hard" },
  { id: "concentration", icon: LayoutGrid, difficulty: "easy" },
  { id: "card-flip", icon: Heart, difficulty: "easy" },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

interface GamesClientProps {
  locale: string;
}

export function GamesClient({ locale }: GamesClientProps) {
  const getMsg = (key: string) => getMessage(locale, key);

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
              {getMsg("common.play")}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-xl text-white/90"
            >
              Explore our collection of 12 addictive games
            </motion.p>
          </div>
        </section>

        {/* Games Grid */}
        <section className="py-20 px-6">
          <div className="max-w-6xl mx-auto">
            <motion.div
              variants={container}
              initial="hidden"
              animate="show"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {games.map((game) => {
                const Icon = game.icon;
                return (
                  <motion.div key={game.id} variants={item}>
                    <GameCard
                      id={game.id}
                      title={getMsg(`games.${game.id.replace(/-/g, "")}`) || game.id}
                      description={getMsg(`games.${game.id.replace(/-/g, "")}Desc`) || "Play now"}
                      icon={<Icon className="w-16 h-16" />}
                      locale={locale}
                      difficulty={game.difficulty}
                      players={Math.floor(Math.random() * 1000)}
                    />
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-secondary-600 dark:bg-secondary-900 text-white px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6">
              Ready to Play?
            </h2>
            <p className="text-lg mb-8 text-white/90">
              Join thousands of players in the VortexGames community
            </p>
            <button className="bg-white text-secondary-600 hover:bg-secondary-100 px-10 py-4 rounded-lg font-bold text-lg transition-all hover:scale-105">
              {getMsg("common.play")}
            </button>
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
