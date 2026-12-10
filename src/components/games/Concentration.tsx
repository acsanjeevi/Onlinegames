'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Card {
  id: number;
  value: number;
  flipped: boolean;
  matched: boolean;
}

export function Concentration() {
  const [cards, setCards] = useState<Card[]>([]);
  const [flipped, setFlipped] = useState<number[]>([]);
  const [matched, setMatched] = useState<number[]>([]);
  const [score, setScore] = useState(0);
  const [gameActive, setGameActive] = useState(false);
  const [moves, setMoves] = useState(0);

  const initializeGame = () => {
    const values = [...Array(6).keys()].flatMap(i => [i, i]);
    const shuffled = values.sort(() => Math.random() - 0.5);
    setCards(shuffled.map((v, i) => ({ id: i, value: v, flipped: false, matched: false })));
    setFlipped([]);
    setMatched([]);
    setScore(0);
    setMoves(0);
    setGameActive(true);
  };

  const handleCardClick = (index: number) => {
    if (!gameActive || flipped.includes(index) || matched.includes(index)) return;
    if (flipped.length >= 2) return;

    const newFlipped = [...flipped, index];
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      setMoves(moves + 1);
      if (cards[newFlipped[0]].value === cards[newFlipped[1]].value) {
        setMatched([...matched, ...newFlipped]);
        setScore(score + (60 - moves * 5));
        setFlipped([]);
      } else {
        setTimeout(() => setFlipped([]), 800);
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
          <h3 className="text-2xl font-bold text-primary mb-2">Concentration</h3>
          <p className="text-sm text-muted-foreground mb-4">Test your memory matching skills</p>
        </div>
        {score > 0 && (
          <div className="space-y-1">
            <p className="text-lg font-semibold">Score: {score}</p>
            <p className="text-sm text-muted-foreground">Moves: {moves}</p>
          </div>
        )}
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
      <div className="flex justify-between items-center">
        <span className="font-semibold">Score: {score}</span>
        <span className="text-sm font-semibold">Moves: {moves}</span>
        <button onClick={() => setGameActive(false)} className="text-sm text-primary hover:underline">
          End Game
        </button>
      </div>

      <div className="grid grid-cols-3 gap-3 flex-1 place-content-center">
        {cards.map((card, idx) => (
          <motion.button
            key={card.id}
            onClick={() => handleCardClick(idx)}
            className={`w-20 h-20 rounded-lg font-2xl font-bold transition-all shadow-md ${
              matched.includes(idx)
                ? 'bg-success/20 text-success cursor-default'
                : flipped.includes(idx)
                ? 'bg-gradient-to-br from-primary to-secondary text-white'
                : 'bg-muted hover:bg-muted-foreground/50 cursor-pointer'
            }`}
            whileHover={{ scale: matched.includes(idx) ? 1 : 1.08 }}
            whileTap={{ scale: 0.92 }}
          >
            <AnimatePresence>
              {(flipped.includes(idx) || matched.includes(idx)) && (
                <motion.span
                  initial={{ scale: 0, rotateY: 180 }}
                  animate={{ scale: 1, rotateY: 0 }}
                  exit={{ scale: 0, rotateY: 180 }}
                  transition={{ duration: 0.3 }}
                >
                  {card.value + 1}
                </motion.span>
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
          <p className="font-bold text-success">Perfect Match!</p>
          <p className="text-sm">Score: {score} in {moves} moves</p>
        </motion.div>
      )}
    </motion.div>
  );
}
