'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

interface Word {
  word: string;
  hint: string;
  revealed: boolean[];
}

export function WordWarriors() {
  const [score, setScore] = useState(0);
  const [currentWord, setCurrentWord] = useState(0);
  const [gameActive, setGameActive] = useState(false);
  const [revealed, setRevealed] = useState<boolean[]>([]);
  const [guessed, setGuessed] = useState<string>('');

  const words: Word[] = [
    { word: 'JAVASCRIPT', hint: 'Programming language', revealed: [] },
    { word: 'DATABASE', hint: 'Data storage', revealed: [] },
    { word: 'ALGORITHM', hint: 'Step-by-step procedure', revealed: [] },
    { word: 'COMPUTER', hint: 'Electronic device', revealed: [] },
    { word: 'INTERNET', hint: 'Global network', revealed: [] },
  ];

  const handleGuess = (letter: string) => {
    const word = words[currentWord].word;
    if (!revealed.includes(letter)) {
      const newRevealed = [...revealed];
      word.split('').forEach((char, idx) => {
        if (char === letter.toUpperCase()) {
          newRevealed[idx] = true;
        }
      });
      setRevealed(newRevealed);

      if (!word.includes(letter.toUpperCase())) {
        setGuessed(guessed + letter);
      }
    }
  };

  const handleStart = () => {
    setGameActive(true);
    setScore(0);
    setCurrentWord(0);
    setRevealed(Array(words[0].word.length).fill(false));
    setGuessed('');
  };

  if (!gameActive) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex flex-col items-center justify-center gap-6 p-6"
      >
        <div className="text-center">
          <h3 className="text-2xl font-bold text-primary mb-2">Word Warriors</h3>
          <p className="text-sm text-muted-foreground mb-4">Guess the word before you run out of tries</p>
        </div>
        {score > 0 && <p className="text-lg font-semibold">Score: {score}</p>}
        <button onClick={handleStart} className="btn-primary w-32">
          {score > 0 ? 'Play Again' : 'Start Game'}
        </button>
      </motion.div>
    );
  }

  const word = words[currentWord];
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col gap-4 p-6 h-full"
    >
      <div className="flex justify-between">
        <span className="text-sm font-semibold">Word {currentWord + 1}/{words.length}</span>
        <span className="text-sm font-semibold">Score: {score}</span>
      </div>

      <div className="text-center space-y-2">
        <p className="text-sm text-muted-foreground">Hint: {word.hint}</p>
        <div className="text-3xl font-bold tracking-widest">
          {word.word
            .split('')
            .map((char, idx) => (
              <span key={idx}>{revealed[idx] ? char : '_'}</span>
            ))}
        </div>
      </div>

      <div className="text-center text-sm">
        <p className="font-semibold mb-1">Wrong guesses: {guessed.length}/6</p>
        <p className="font-mono">{guessed}</p>
      </div>

      <div className="grid grid-cols-7 gap-1 flex-1">
        {alphabet.map(letter => (
          <motion.button
            key={letter}
            onClick={() => handleGuess(letter)}
            disabled={revealed.includes(letter) || guessed.includes(letter)}
            className={`p-2 rounded text-xs font-bold transition-all ${
              revealed.includes(letter)
                ? 'bg-success/20 text-success'
                : guessed.includes(letter)
                ? 'bg-danger/20 text-danger'
                : 'bg-primary/20 hover:bg-primary/40'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {letter}
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
}
