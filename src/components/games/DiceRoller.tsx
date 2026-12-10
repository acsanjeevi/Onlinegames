'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

export function DiceRoller() {
  const [score, setScore] = useState(0);
  const [diceValue, setDiceValue] = useState(0);
  const [rolling, setRolling] = useState(false);
  const [gameActive, setGameActive] = useState(false);
  const [rounds, setRounds] = useState(0);
  const [target, setTarget] = useState(0);

  const rollDice = async () => {
    if (rolling) return;
    setRolling(true);

    for (let i = 0; i < 10; i++) {
      setDiceValue(Math.floor(Math.random() * 6) + 1);
      await new Promise(r => setTimeout(r, 50));
    }

    const finalValue = Math.floor(Math.random() * 6) + 1;
    setDiceValue(finalValue);
    setRolling(false);
    setRounds(rounds + 1);

    if (target === 0) {
      setTarget(finalValue > 3 ? 1 : 2);
    } else {
      if ((target === 1 && finalValue > 3) || (target === 2 && finalValue <= 3)) {
        setScore(score + finalValue * 10);
      }
      setTarget(0);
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
          <h3 className="text-2xl font-bold text-primary mb-2">Dice Roller</h3>
          <p className="text-sm text-muted-foreground mb-4">Predict and roll the dice</p>
        </div>
        {score > 0 && <p className="text-lg font-semibold">Score: {score}</p>}
        <button
          onClick={() => {
            setGameActive(true);
            setScore(0);
            setRounds(0);
            setTarget(0);
          }}
          className="btn-primary w-32"
        >
          {score > 0 ? 'Play Again' : 'Start Game'}
        </button>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col items-center justify-center gap-6 p-6 h-full"
    >
      <div className="flex justify-between w-full">
        <span className="text-sm font-semibold">Round: {rounds}/5</span>
        <span className="text-sm font-semibold">Score: {score}</span>
      </div>

      {target === 0 && rounds < 5 ? (
        <div className="text-center space-y-4 flex-1 flex flex-col justify-center">
          <p className="text-muted-foreground">Choose your prediction:</p>
          <div className="flex gap-4">
            <motion.button
              onClick={() => setTarget(1)}
              className="btn-primary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              High (4-6)
            </motion.button>
            <motion.button
              onClick={() => setTarget(2)}
              className="btn-primary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Low (1-3)
            </motion.button>
          </div>
        </div>
      ) : (
        <div className="flex-1 flex flex-col items-center justify-center gap-6">
          <motion.div
            animate={{ rotateX: rolling ? 360 : 0 }}
            transition={{ duration: 0.5, repeat: rolling ? Infinity : 0 }}
            className="w-24 h-24 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center text-5xl font-bold text-white shadow-lg"
          >
            {diceValue}
          </motion.div>

          {!rolling && target > 0 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className={`text-center ${
                (target === 1 && diceValue > 3) || (target === 2 && diceValue <= 3)
                  ? 'text-success'
                  : 'text-danger'
              }`}
            >
              <p className="font-bold text-lg">
                {(target === 1 && diceValue > 3) || (target === 2 && diceValue <= 3)
                  ? '✓ Correct!'
                  : '✗ Wrong'}
              </p>
            </motion.div>
          )}

          {rounds >= 5 ? (
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              onClick={() => setGameActive(false)}
              className="btn-primary"
            >
              Game Over
            </motion.button>
          ) : (
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              onClick={rollDice}
              disabled={rolling}
              className="btn-primary"
            >
              {rolling ? 'Rolling...' : 'Roll Dice'}
            </motion.button>
          )}
        </div>
      )}
    </motion.div>
  );
}
