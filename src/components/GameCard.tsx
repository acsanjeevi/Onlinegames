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
  easy: "bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200",
  medium: "bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200",
  hard: "bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200",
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
        whileHover={{ y: -8, scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="game-card group cursor-pointer overflow-hidden h-full"
      >
        {/* Background Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-400/20 to-secondary-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Icon Container */}
        <div className="relative mb-4 h-16 flex items-center justify-center">
          <motion.div
            whileHover={{ scale: 1.1, rotate: 10 }}
            transition={{ type: "spring", stiffness: 300, damping: 10 }}
            className="text-5xl"
          >
            {icon}
          </motion.div>
        </div>

        {/* Content */}
        <div className="relative">
          <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white group-hover:gradient-text transition-all duration-300">
            {title}
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
            {description}
          </p>

          {/* Footer */}
          <div className="flex items-center justify-between">
            <div className="flex gap-2 items-center">
              {difficulty && (
                <span
                  className={`text-xs font-semibold px-2 py-1 rounded-full ${
                    difficultyColors[difficulty]
                  }`}
                >
                  {difficulty.toUpperCase()}
                </span>
              )}
              {players > 0 && (
                <span className="text-xs text-gray-600 dark:text-gray-400">
                  {players} 🎮
                </span>
              )}
            </div>
            <motion.div
              whileHover={{ x: 4 }}
              className="text-primary-600 dark:text-primary-400"
            >
              <ArrowRight className="w-5 h-5" />
            </motion.div>
          </div>
        </div>

        {/* Border Animation */}
        <div className="absolute inset-0 border-2 border-transparent group-hover:border-primary-500 dark:group-hover:border-primary-400 rounded-xl transition-colors duration-300 pointer-events-none" />
      </motion.div>
    </Link>
  );
}
