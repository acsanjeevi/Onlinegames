'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface ScoreEntry {
  id: string;
  playerName: string;
  gameId: string;
  score: number;
  timestamp: number;
}

interface Card {
  id: number;
  value: number;
  flipped: boolean;
  matched: boolean;
}

export function MemoryMastersWithScore() {
  const [cards, setCards] = useState<Card[]>([]);
  const [flipped, setFlipped] = useState<number[]>([]);
  const [matched, setMatched] = useState<number[]>([]);
  const [score, setScore] = useState(0);
  const [gameActive, setGameActive] = useState(false);
  const [playerName, setPlayerName] = useState('');
  const [nameSet, setNameSet] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('vortex-player-name');
    if (stored) {
      setPlayerName(stored);
      setNameSet(true);
    }
  }, []);

  const initializeGame = () => {
    const values = [...Array(8).keys()].flatMap(i => [i, i]);
    const shuffled = values.sort(() => Math.random() - 0.5);
    setCards(shuffled.map((v, i) => ({ id: i, value: v, flipped: false, matched: false })));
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
        setScore(score + 10);
        setFlipped([]);
      } else {
        setTimeout(() => setFlipped([]), 600);
      }
    }
  };

  const saveScore = () => {
    if (!nameSet || !playerName) return;

    const scores: ScoreEntry[] = JSON.parse(localStorage.getItem('vortex-scores') || '[]');
    const newScore: ScoreEntry = {
      id: `${Date.now()}-${Math.random()}`,
      playerName,
      gameId: 'memory-masters',
      score,
      timestamp: Date.now(),
    };
    scores.push(newScore);
    localStorage.setItem('vortex-scores', JSON.stringify(scores));
    setGameActive(false);
  };

  const handleSetName = (name: string) => {
    if (name.trim()) {
      setPlayerName(name);
      localStorage.setItem('vortex-player-name', name);
      setNameSet(true);
    }
  };

  if (!nameSet) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex flex-col items-center justify-center gap-6 p-6 h-full"
      >
        <div className="text-center">
          <h3 className="text-2xl font-bold text-primary mb-4">Enter Your Name</h3>
          <input
            type="text"
            placeholder="Your name..."
            defaultValue={playerName}
            onKeyPress={e => {
              if (e.key === 'Enter') {
                handleSetName((e.target as HTMLInputElement).value);
              }
            }}
            className="px-4 py-2 border-2 border-primary rounded-lg mb-4 w-48"
          />
          <button
            onClick={e => {
              const input = (e.currentTarget.previousElementSibling as HTMLInputElement);
              handleSetName(input.value);
            }}
            className="btn-primary w-full"
          >
            Continue
          </button>
        </div>
      </motion.div>
    );
  }

  if (!gameActive) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex flex-col items-center justify-center gap-6 p-6"
      >
        <div className="text-center">
          <h3 className="text-2xl font-bold text-primary mb-2">Memory Masters</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Find matching pairs to earn points
          </p>
          {score > 0 && (
            <div>
              <p className="text-lg font-semibold mb-4">Score: {score}</p>
              <button
                onClick={saveScore}
                className="btn-primary w-32 mb-2"
              >
                Save Score
              </button>
            </div>
          )}
        </div>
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
        <button onClick={saveScore} className="text-sm text-primary hover:underline">
          End & Save
        </button>
      </div>

      <div className="grid grid-cols-4 gap-2 flex-1">
        {cards.map((card, idx) => (
          <motion.button
            key={card.id}
            onClick={() => handleCardClick(idx)}
            className={`aspect-square rounded-lg font-bold text-lg transition-all ${
              matched.includes(idx)
                ? 'bg-success/20 text-success'
                : flipped.includes(idx)
                ? 'bg-primary text-white'
                : 'bg-muted hover:bg-muted-foreground/50'
            }`}
            whileHover={{ scale: matched.includes(idx) ? 1 : 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {flipped.includes(idx) || matched.includes(idx) ? card.value + 1 : '?'}
          </motion.button>
        ))}
      </div>

      {matched.length === cards.length && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center p-4 bg-success/10 rounded-lg"
        >
          <p className="font-bold text-success">Level Complete!</p>
          <p className="text-sm">Total Score: {score}</p>
          <button onClick={saveScore} className="btn-primary mt-2 w-full">
            Save & Continue
          </button>
        </motion.div>
      )}
    </motion.div>
  );
}
