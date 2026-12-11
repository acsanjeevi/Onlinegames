"use client";

import { ReactNode } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

interface GameCardProps {
  id: string;
  title: string;
  description: string;
  icon: ReactNode;
  locale: string;
  difficulty?: "easy" | "medium" | "hard";
  players?: number;
}

const difficultyColors: Record<string, string> = {
  easy: "bg-green-500/20 dark:bg-green-900/50 text-green-400 border border-green-500/50",
  medium: "bg-yellow-500/20 dark:bg-yellow-900/50 text-yellow-400 border border-yellow-500/50",
  hard: "bg-red-500/20 dark:bg-red-900/50 text-red-400 border border-red-500/50",
};

const difficultyBg: Record<string, string> = {
  easy: "from-green-500/10 to-emerald-500/10",
  medium: "from-yellow-500/10 to-amber-500/10",
  hard: "from-red-500/10 to-orange-500/10",
};

export default function GameCard({
  id,
  title,
  description,
  icon,
  locale,
  difficulty = "medium",
  players = 0,
}: GameCardProps) {
  return (
    <Link href={`/${locale}/games/${id}`}>
      <motion.div
        whileHover={{ y: -12, scale: 1.03 }}
        whileTap={{ scale: 0.98 }}
        className="group cursor-pointer overflow-hidden rounded-2xl h-full relative bg-gradient-to-br from-white/10 to-white/5 dark:from-slate-800/50 dark:to-slate-900/50 border border-white/20 dark:border-white/10 hover:border-accent-500/50 transition-all duration-300 backdrop-blur-sm shadow-lg hover:shadow-2xl hover:shadow-accent-500/20 p-6"
      >
        {/* Premium Glow Effect */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-br from-accent-500/20 via-transparent to-primary-500/20 blur-2xl" />
        </div>

        {/* Difficulty-based gradient background */}
        <div className={`absolute inset-0 bg-gradient-to-br ${difficultyBg[difficulty]} opacity-50 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none`} />

        {/* Content */}
        <div className="relative z-10 h-full flex flex-col">
          {/* Icon Container */}
          <div className="mb-4 h-20 flex items-center justify-center">
            <motion.div
              whileHover={{ scale: 1.15, rotate: 15 }}
              transition={{ type: "spring", stiffness: 400, damping: 15 }}
              className="text-6xl filter drop-shadow-lg"
            >
              {icon}
            </motion.div>
          </div>

          {/* Title and Description */}
          <div className="flex-1">
            <h3 className="text-xl font-black mb-2 text-white group-hover:text-accent-300 transition-colors duration-300">
              {title}
            </h3>
            <p className="text-sm text-gray-300 mb-4 line-clamp-2 group-hover:text-gray-100 transition-colors duration-300">
              {description}
            </p>
          </div>

          {/* Footer - Difficulty Badge and Players */}
          <div className="flex items-center justify-between pt-4 border-t border-white/10">
            <div className="flex gap-2 items-center flex-wrap">
              {difficulty && (
                <motion.span
                  whileHover={{ scale: 1.05 }}
                  className={`text-xs font-bold px-3 py-1 rounded-full ${difficultyColors[difficulty]} transition-all duration-300`}
                >
                  {difficulty === "easy" && "🟢"}
                  {difficulty === "medium" && "🟡"}
                  {difficulty === "hard" && "🔴"}
                  {" "}{difficulty.toUpperCase()}
                </motion.span>
              )}
            </div>
            
            {/* Play Button */}
            <motion.div
              whileHover={{ x: 6, scale: 1.1 }}
              className="p-2 rounded-lg bg-gradient-primary text-white shadow-glow-primary"
            >
              <ArrowRight className="w-5 h-5" />
            </motion.div>
          </div>

          {/* Players Online Indicator */}
          {players > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-2 text-xs text-accent-400 font-semibold flex items-center gap-1"
            >
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              {players.toLocaleString()} playing
            </motion.div>
          )}
        </div>

        {/* Border Animation */}
        <div className="absolute inset-0 rounded-2xl border-2 border-gradient-primary pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{
          borderImage: 'linear-gradient(135deg, #7c3aed, #00d4ff) 1'
        }} />
      </motion.div>
    </Link>
  );
}
