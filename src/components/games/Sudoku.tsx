'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

export function Sudoku() {
  const [score, setScore] = useState(0);
  const [gameActive, setGameActive] = useState(false);
  const [cellValues, setCellValues] = useState<(number | null)[]>([]);

  const handleStart = () => {
    setGameActive(true);
    setScore(0);
    setCellValues(Array(81).fill(null));
  };

  const handleCellChange = (idx: number, value: number | null) => {
    const newValues = [...cellValues];
    newValues[idx] = value;
    setCellValues(newValues);
  };

  if (!gameActive) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex flex-col items-center justify-center gap-6 p-6"
      >
        <div className="text-center">
          <h3 className="text-2xl font-bold text-primary mb-2">Sudoku</h3>
          <p className="text-sm text-muted-foreground mb-4">Classic 9x9 puzzle game</p>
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
        <button onClick={() => setGameActive(false)} className="text-sm text-primary hover:underline">
          End Game
        </button>
      </div>

      <div className="grid grid-cols-9 gap-0 border-2 border-primary p-2 flex-1 bg-muted rounded">
        {Array(81)
          .fill(0)
          .map((_, idx) => (
            <motion.input
              key={idx}
              type="number"
              min="1"
              max="9"
              value={cellValues[idx] ?? ''}
              onChange={e => handleCellChange(idx, e.target.value ? parseInt(e.target.value) : null)}
              className={`w-full h-full aspect-square border border-muted-foreground/30 text-center font-bold text-sm bg-white dark:bg-slate-800 ${
                Math.floor(idx / 9) % 3 === 2 ? 'border-b-2' : ''
              } ${idx % 9 === 8 ? 'border-r-2' : ''}`}
              whileFocus={{ scale: 1.05 }}
            />
          ))}
      </div>

      <div className="flex gap-2">
        <button onClick={() => setScore(score + 10)} className="btn-primary flex-1">
          Verify
        </button>
        <button
          onClick={() => {
            setGameActive(false);
          }}
          className="btn-secondary flex-1"
        >
          Submit
        </button>
      </div>
    </motion.div>
  );
}
