'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export function SpeedClicker() {
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [gameActive, setGameActive] = useState(false);
  const [targetX, setTargetX] = useState(50);
  const [targetY, setTargetY] = useState(50);

  useEffect(() => {
    if (!gameActive) return;

    const timer = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) {
          setGameActive(false);
          return 0;
        }
        return t - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [gameActive]);

  const handleClick = () => {
    if (!gameActive) return;
    setScore(score + 1);
    setTargetX(Math.random() * 80 + 10);
    setTargetY(Math.random() * 70 + 10);
  };

  const handleStart = () => {
    setGameActive(true);
    setScore(0);
    setTimeLeft(30);
  };

  if (!gameActive) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex flex-col items-center justify-center gap-6 p-6"
      >
        <div className="text-center">
          <h3 className="text-2xl font-bold text-primary mb-2">Speed Clicker</h3>
          <p className="text-sm text-muted-foreground mb-4">Click the target as many times as you can</p>
        </div>
        {score > 0 && <p className="text-lg font-semibold">Score: {score} clicks</p>}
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
      <div className="flex justify-between items-center">
        <span className="text-lg font-bold text-primary">Score: {score}</span>
        <span className={`text-lg font-bold ${timeLeft < 10 ? 'text-danger' : 'text-primary'}`}>
          Time: {timeLeft}s
        </span>
      </div>

      <div className="relative flex-1 bg-muted rounded-lg overflow-hidden">
        <motion.button
          onClick={handleClick}
          animate={{
            left: `${targetX}%`,
            top: `${targetY}%`,
          }}
          transition={{
            duration: 0.1,
            type: 'spring',
          }}
          className="absolute w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary text-white font-bold text-lg shadow-lg hover:shadow-xl"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          ✓
        </motion.button>
      </div>

      <motion.button
        onClick={() => setGameActive(false)}
        className="btn-secondary"
      >
        End Game
      </motion.button>
    </motion.div>
  );
}
