'use client';

import { lazy, Suspense } from 'react';

// Lazy load all game components to avoid hydration during SSG
const BrainQuestLazy = lazy(() =>
  import('@/components/games/BrainQuest').then((m) => ({ default: m.BrainQuest }))
);
const MemoryMastersLazy = lazy(() =>
  import('@/components/games/MemoryMasters').then((m) => ({ default: m.MemoryMasters }))
);
const QuizArenaLazy = lazy(() =>
  import('@/components/games/QuizArena').then((m) => ({ default: m.QuizArena }))
);
const WordWarriorsLazy = lazy(() =>
  import('@/components/games/WordWarriors').then((m) => ({ default: m.WordWarriors }))
);
const SudokuLazy = lazy(() =>
  import('@/components/games/Sudoku').then((m) => ({ default: m.Sudoku }))
);
const HangmanLazy = lazy(() =>
  import('@/components/games/Hangman').then((m) => ({ default: m.Hangman }))
);
const WordSearchLazy = lazy(() =>
  import('@/components/games/WordSearch').then((m) => ({ default: m.WordSearch }))
);
const DiceRollerLazy = lazy(() =>
  import('@/components/games/DiceRoller').then((m) => ({ default: m.DiceRoller }))
);
const TriviaMasterLazy = lazy(() =>
  import('@/components/games/TriviaMaster').then((m) => ({ default: m.TriviaMaster }))
);
const SpeedClickerLazy = lazy(() =>
  import('@/components/games/SpeedClicker').then((m) => ({ default: m.SpeedClicker }))
);
const ConcentrationLazy = lazy(() =>
  import('@/components/games/Concentration').then((m) => ({ default: m.Concentration }))
);
const CardFlipLazy = lazy(() =>
  import('@/components/games/CardFlip').then((m) => ({ default: m.CardFlip }))
);

export const lazygameComponents: Record<string, React.ComponentType<any>> = {
  'brain-quest': BrainQuestLazy,
  'memory-masters': MemoryMastersLazy,
  'quiz-arena': QuizArenaLazy,
  'word-warriors': WordWarriorsLazy,
  sudoku: SudokuLazy,
  hangman: HangmanLazy,
  'word-search': WordSearchLazy,
  'dice-roller': DiceRollerLazy,
  'trivia-master': TriviaMasterLazy,
  'speed-clicker': SpeedClickerLazy,
  concentration: ConcentrationLazy,
  'card-flip': CardFlipLazy,
};

interface LazyGameComponentProps {
  gameId: string;
}

export function LazyGameComponent({ gameId }: LazyGameComponentProps) {
  const GameComponent = lazygameComponents[gameId];

  if (!GameComponent) {
    return <div className="text-center py-8 text-red-600">Game not found: {gameId}</div>;
  }

  return (
    <Suspense fallback={<div className="text-center py-8">Loading game...</div>}>
      <GameComponent />
    </Suspense>
  );
}
