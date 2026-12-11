'use client';

import { useState } from "react";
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
  Bell,
  Filter,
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
      staggerChildren: 0.08,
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
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDifficulty, setSelectedDifficulty] = useState<"all" | "easy" | "medium" | "hard">("all");

  const filteredGames = games.filter((game) => {
    const title = (getMsg(`games.${game.id.replace(/-/g, "")}`) ?? game.id).toString();
    const matchesSearch = title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDifficulty = selectedDifficulty === "all" || game.difficulty === selectedDifficulty;
    return matchesSearch && matchesDifficulty;
  });

  return (
    <>
      <Navigation locale={locale} />
      <main className="flex-1 min-h-screen bg-gradient-dark dark:bg-black">
        {/* Page Header with Search */}
        <section className="relative py-16 px-6 border-b border-white/10">
          {/* Background effects */}
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute -top-40 -right-40 w-96 h-96 bg-accent-500 rounded-full blur-3xl"
            />
          </div>

          <div className="relative z-10 max-w-6xl mx-auto">
            {/* Title */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8"
            >
              <h1 className="text-5xl md:text-7xl font-black mb-3 bg-gradient-primary bg-clip-text text-transparent">
                Play & Win
              </h1>
              <p className="text-xl text-gray-300 max-w-2xl">
                Explore our collection of 12 premium games. Search, filter, and find your favorite!
              </p>
            </motion.div>

            {/* Search Bar and Filters */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="space-y-4"
            >
              {/* Search Input */}
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                <input
                  type="text"
                  placeholder="Search games..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-6 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-accent-500 focus:ring-2 focus:ring-accent-500/20 transition-all duration-300"
                />
              </div>

              {/* Difficulty Filters */}
              <div className="flex flex-wrap gap-3 items-center">
                <Filter className="w-5 h-5 text-gray-400" />
                {["all", "easy", "medium", "hard"].map((diff) => (
                  <motion.button
                    key={diff}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedDifficulty(diff as any)}
                    className={`px-4 py-2 rounded-lg font-semibold transition-all duration-300 capitalize ${
                      selectedDifficulty === diff
                        ? "bg-gradient-primary text-white shadow-glow-primary"
                        : "bg-white/10 text-gray-300 hover:bg-white/20 border border-white/20"
                    }`}
                  >
                    {diff === "easy" && "🟢"}
                    {diff === "medium" && "🟡"}
                    {diff === "hard" && "🔴"}
                    {diff === "all" && "✨"}
                    {" "}{diff.charAt(0).toUpperCase() + diff.slice(1)}
                  </motion.button>
                ))}
              </div>

              {/* Results Count */}
              <div className="text-sm text-gray-400">
                Showing {filteredGames.length} of {games.length} games
              </div>
            </motion.div>
          </div>
        </section>

        {/* Games Grid */}
        <section className="py-20 px-6">
          <div className="max-w-6xl mx-auto">
            {filteredGames.length > 0 ? (
              <motion.div
                variants={container}
                initial="hidden"
                animate="show"
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
              >
                {filteredGames.map((game) => {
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
                        players={Math.floor(Math.random() * 1000) + 10}
                      />
                    </motion.div>
                  );
                })}
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-20"
              >
                <Zap className="w-16 h-16 text-gray-500 mx-auto mb-4" />
                <p className="text-xl text-gray-400">No games found matching your criteria</p>
                <button
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedDifficulty("all");
                  }}
                  className="mt-4 px-6 py-2 bg-gradient-primary text-white rounded-lg font-semibold hover:shadow-glow-primary transition-all"
                >
                  Reset Filters
                </button>
              </motion.div>
            )}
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
            className="max-w-4xl mx-auto text-center relative z-10"
          >
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
              Ready to Level Up?
            </h2>
            <p className="text-lg text-white/80 mb-8 max-w-2xl mx-auto">
              Join thousands of players competing on global leaderboards
            </p>
            <motion.a
              href={`/${locale}/leaderboard`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block px-10 py-4 bg-white text-primary-600 hover:bg-secondary-100 rounded-lg font-bold text-lg transition-all shadow-lg hover:shadow-2xl"
            >
              View Rankings
            </motion.a>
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
