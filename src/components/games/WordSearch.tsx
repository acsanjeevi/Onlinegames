'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

export function WordSearch() {
  const [score, setScore] = useState(0);
  const [gameActive, setGameActive] = useState(false);
  const [foundWords, setFoundWords] = useState<string[]>([]);

  const words = ['JAVASCRIPT', 'REACT', 'VORTEX', 'GAME', 'NEXT'];
  const grid = [
    ['J', 'A', 'V', 'A', 'S', 'C', 'R', 'I', 'P', 'T'],
    ['R', 'E', 'A', 'C', 'T', 'V', 'O', 'R', 'T', 'E'],
    ['X', 'G', 'A', 'M', 'E', 'N', 'E', 'X', 'T', 'Z'],
  ];

  const handleStart = () => {
    setGameActive(true);
    setScore(0);
    setFoundWords([]);
  };

  const handleWordFound = (word: string) => {
    if (!foundWords.includes(word)) {
      setFoundWords([...foundWords, word]);
      setScore(score + 15);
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
          <h3 className="text-2xl font-bold text-primary mb-2">Word Search</h3>
          <p className="text-sm text-muted-foreground mb-4">Find hidden words in the grid</p>
        </div>
        {score > 0 && <p className="text-lg font-semibold">Score: {score}</p>}
        <button onClick={handleStart} className="btn-primary w-32">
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
        <span className="text-sm font-semibold">Found: {foundWords.length}/{words.length}</span>
      </div>

      <div className="flex gap-4 flex-1">
        <div className="flex-1 space-y-1 bg-muted p-3 rounded-lg">
          {grid.map((row, ridx) => (
            <div key={ridx} className="flex gap-1 justify-center">
              {row.map((cell, cidx) => (
                <div key={cidx} className="w-8 h-8 flex items-center justify-center font-bold border border-primary/30 rounded bg-white dark:bg-slate-800">
                  {cell}
                </div>
              ))}
            </div>
          ))}
        </div>

        <div className="space-y-2 w-32">
          <p className="text-sm font-semibold">Words:</p>
          {words.map(word => (
            <motion.button
              key={word}
              onClick={() => handleWordFound(word)}
              disabled={foundWords.includes(word)}
              className={`w-full p-2 rounded text-sm font-semibold ${
                foundWords.includes(word)
                  ? 'bg-success/20 text-success line-through'
                  : 'bg-primary/20 hover:bg-primary/40 text-primary'
              }`}
              whileHover={{ scale: 1.05 }}
            >
              {word}
            </motion.button>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
