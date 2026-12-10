'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import {
  BrainQuest,
  MemoryMasters,
  QuizArena,
  WordWarriors,
  Sudoku,
  Hangman,
  WordSearch,
  DiceRoller,
  TriviaMaster,
  SpeedClicker,
  Concentration,
  CardFlip,
} from './index';

type GameKey = 
  | 'brain-quest'
  | 'memory-masters'
  | 'quiz-arena'
  | 'word-warriors'
  | 'sudoku'
  | 'hangman'
  | 'word-search'
  | 'dice-roller'
  | 'trivia-master'
  | 'speed-clicker'
  | 'concentration'
  | 'card-flip';

const GAME_COMPONENTS: Record<GameKey, React.ComponentType> = {
  'brain-quest': BrainQuest,
  'memory-masters': MemoryMasters,
  'quiz-arena': QuizArena,
  'word-warriors': WordWarriors,
  'sudoku': Sudoku,
  'hangman': Hangman,
  'word-search': WordSearch,
  'dice-roller': DiceRoller,
  'trivia-master': TriviaMaster,
  'speed-clicker': SpeedClicker,
  'concentration': Concentration,
  'card-flip': CardFlip,
};

interface GameLauncherProps {
  gameId: GameKey;
}

export function GameLauncher({ gameId }: GameLauncherProps) {
  const [isOpen, setIsOpen] = useState(true);
  const GameComponent = GAME_COMPONENTS[gameId];

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col"
        >
          <div className="flex justify-between items-center p-4 border-b border-muted">
            <h2 className="text-xl font-bold text-primary">{gameId.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}</h2>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 hover:bg-muted rounded-lg transition-colors"
            >
              <X size={24} />
            </button>
          </div>

          <div className="flex-1 overflow-auto">
            {GameComponent && <GameComponent />}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
