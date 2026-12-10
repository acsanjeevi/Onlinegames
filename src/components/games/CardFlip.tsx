'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Card {
  id: number;
  value: string;
  matched: boolean;
  flipped: boolean;
}

export function CardFlip() {
  const [cards, setCards] = useState<Card[]>([]);
  const [flipped, setFlipped] = useState<number[]>([]);
  const [matched, setMatched] = useState<number[]>([]);
  const [score, setScore] = useState(0);
  const [gameActive, setGameActive] = useState(false);

  const initializeGame = () => {
    const values = ['🌟', '🎮', '🏆', '🎯', '🚀', '💎', '🌟', '🎮', '🏆', '🎯', '🚀', '💎'];
    const shuffled = values.sort(() => Math.random() - 0.5);
    setCards(shuffled.map((v, i) => ({ id: i, value: v, matched: false, flipped: false })));
    setFlipped([]);
    setMatched([]);
    setScore(0);
    setGameActive(true);
  };

  const handleCardClick = (index: number) => {
    if (!gameActive || flipped.includes(index) || matched.includes(index)) return;
    if (flipped.length >= 2) return;

    const newFlipped = [...flipped, index];
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      if (cards[newFlipped[0]].value === cards[newFlipped[1]].value) {
        setMatched([...matched, ...newFlipped]);
        setScore(score + 15);
        setFlipped([]);
      } else {
        setTimeout(() => setFlipped([]), 600);
      }
    }
  };

  if (!gameActive) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex flex-col items-center justify-center gap-6 p-6"
      >
        <div className="text-center">
          <h3 className="text-2xl font-bold text-primary mb-2">Card Flip</h3>
          <p className="text-sm text-muted-foreground mb-4">Match all pairs before time runs out</p>
        </div>
        {score > 0 && <p className="text-lg font-semibold">Score: {score}</p>}
        <button onClick={initializeGame} className="btn-primary w-32">
          {score > 0 ? 'Play Again' : 'Start Game'}
        </button>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col gap-4 p-6 h-full"
    >
      <div className="flex justify-between">
        <span className="font-semibold">Score: {score}</span>
        <span className="font-semibold">Matched: {matched.length / 2}/6</span>
      </div>

      <div className="grid grid-cols-3 gap-2 flex-1">
        {cards.map((card, idx) => (
          <motion.button
            key={card.id}
            onClick={() => handleCardClick(idx)}
            className={`aspect-square rounded-lg font-2xl transition-all shadow-lg ${
              matched.includes(idx)
                ? 'bg-success/20'
                : flipped.includes(idx)
                ? 'bg-gradient-to-br from-primary to-secondary'
                : 'bg-muted hover:bg-muted-foreground/50 cursor-pointer'
            }`}
            whileHover={{ scale: matched.includes(idx) ? 1 : 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <AnimatePresence>
              {(flipped.includes(idx) || matched.includes(idx)) && (
                <motion.div
                  initial={{ rotateY: 90 }}
                  animate={{ rotateY: 0 }}
                  exit={{ rotateY: 90 }}
                  transition={{ duration: 0.3 }}
                  className="flex items-center justify-center h-full"
                >
                  {card.value}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        ))}
      </div>

      {matched.length === cards.length && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center p-4 bg-success/10 rounded-lg border border-success"
        >
          <p className="font-bold text-success text-lg">🎉 All Matched!</p>
          <p className="text-sm">Total Score: {score}</p>
        </motion.div>
      )}
    </motion.div>
  );
}
