'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

export function Hangman() {
  const [score, setScore] = useState(0);
  const [currentWord, setCurrentWord] = useState(0);
  const [gameActive, setGameActive] = useState(false);
  const [revealed, setRevealed] = useState<boolean[]>([]);
  const [wrong, setWrong] = useState<string>('');

  const words = ['HANGMAN', 'JAVASCRIPT', 'DEVELOPER', 'PROGRAMMING', 'COMPUTER'];

  const handleStart = () => {
    setGameActive(true);
    setScore(0);
    setCurrentWord(0);
    setRevealed(Array(words[0].length).fill(false));
    setWrong('');
  };

  const handleGuess = (letter: string) => {
    const word = words[currentWord];
    if (revealed.includes(letter) || wrong.includes(letter)) return;

    const newRevealed = [...revealed];
    let found = false;
    word.split('').forEach((char, idx) => {
      if (char === letter.toUpperCase()) {
        newRevealed[idx] = true;
        found = true;
      }
    });

    if (found) {
      setRevealed(newRevealed);
      if (newRevealed.every(r => r)) {
        setScore(score + 20);
        if (currentWord + 1 < words.length) {
          setCurrentWord(currentWord + 1);
          setRevealed(Array(words[currentWord + 1].length).fill(false));
        }
      }
    } else {
      setWrong(wrong + letter);
      if (wrong.length >= 5) {
        setGameActive(false);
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
          <h3 className="text-2xl font-bold text-primary mb-2">Hangman</h3>
          <p className="text-sm text-muted-foreground mb-4">Guess the word letter by letter</p>
        </div>
        {score > 0 && <p className="text-lg font-semibold">Score: {score}</p>}
        <button onClick={handleStart} className="btn-primary w-32">
          {score > 0 ? 'Play Again' : 'Start Game'}
        </button>
      </motion.div>
    );
  }

  const word = words[currentWord];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col gap-4 p-6 h-full"
    >
      <div className="flex justify-between">
        <span className="text-sm font-semibold">Score: {score}</span>
        <span className={`text-sm font-semibold ${wrong.length > 3 ? 'text-danger' : ''}`}>
          Wrong: {wrong.length}/6
        </span>
      </div>

      <div className="text-center space-y-4 flex-1">
        <div className="text-4xl font-bold tracking-widest">
          {word.split('').map((char, idx) => (
            <span key={idx}>{revealed[idx] ? char : '_'}</span>
          ))}
        </div>
        <div className="font-mono text-sm text-danger">{wrong}</div>
      </div>

      <div className="grid grid-cols-7 gap-1">
        {Array.from('ABCDEFGHIJKLMNOPQRSTUVWXYZ').map(letter => (
          <motion.button
            key={letter}
            onClick={() => handleGuess(letter)}
            disabled={revealed.includes(letter) || wrong.includes(letter)}
            className={`p-2 rounded text-xs font-bold ${
              revealed.includes(letter)
                ? 'bg-success/20 text-success'
                : wrong.includes(letter)
                ? 'bg-danger/20 text-danger'
                : 'bg-primary/20 hover:bg-primary/40'
            }`}
            whileHover={{ scale: 1.05 }}
          >
            {letter}
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
}
