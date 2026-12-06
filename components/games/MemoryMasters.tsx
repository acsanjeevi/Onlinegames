// components/games/MemoryMasters.tsx
'use client';

import { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { storage, storageKeys } from '@/lib/storage';

interface Card {
  id: number;
  value: string;
  matched: boolean;
}

export default function MemoryMasters() {
  const t = useTranslations();
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('easy');
  const [gameStarted, setGameStarted] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [cards, setCards] = useState<Card[]>([]);
  const [flipped, setFlipped] = useState<number[]>([]);
  const [matched, setMatched] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [score, setScore] = useState(0);

  const cardCounts: Record<typeof difficulty, number> = {
    easy: 8,
    medium: 16,
    hard: 24,
  };

  const emojis = ['🍎', '🍌', '🍒', '🍓', '🍊', '🍋', '🍉', '🍍', '🥝', '🍑', '🍐', '🥭'];

  const initializeGame = (level: typeof difficulty) => {
    const count = cardCounts[level];
    const pairCount = count / 2;
    const deck = [];

    for (let i = 0; i < pairCount; i++) {
      deck.push(emojis[i % emojis.length]);
      deck.push(emojis[i % emojis.length]);
    }

    // Shuffle
    for (let i = deck.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [deck[i], deck[j]] = [deck[j], deck[i]];
    }

    const newCards = deck.map((value, id) => ({ id, value, matched: false }));
    setCards(newCards);
    setFlipped([]);
    setMatched([]);
    setMoves(0);
    setScore(0);
    setGameStarted(true);
  };

  useEffect(() => {
    if (flipped.length !== 2) return;

    const [first, second] = flipped;
    if (cards[first].value === cards[second].value) {
      setMatched([...matched, first, second]);
      setFlipped([]);
    } else {
      setTimeout(() => setFlipped([]), 600);
    }

    setMoves(moves + 1);
  }, [flipped]);

  useEffect(() => {
    if (cards.length > 0 && matched.length === cards.length) {
      const finalScore = Math.max(100 - moves * 5, 10);
      setScore(finalScore);
      setGameOver(true);
      storage.saveProgress(storageKeys.memoryProgress, {
        gameId: 'memory-masters',
        score: finalScore,
        level: difficulty === 'easy' ? 1 : difficulty === 'medium' ? 2 : 3,
        timestamp: Date.now(),
      });
    }
  }, [matched]);

  const handleCardClick = (id: number) => {
    if (flipped.length === 2 || flipped.includes(id) || matched.includes(id)) return;
    setFlipped([...flipped, id]);
  };

  const handleRestart = () => {
    setGameStarted(false);
    setGameOver(false);
  };

  if (!gameStarted) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-8 max-w-2xl mx-auto">
        <h2 className="text-2xl font-bold mb-6 text-gray-900">{t('select_difficulty')}</h2>
        <div className="grid grid-cols-3 gap-3 mb-6">
          {(['easy', 'medium', 'hard'] as const).map((level) => (
            <button
              key={level}
              onClick={() => setDifficulty(level)}
              className={`py-3 px-4 rounded-lg font-bold ${
                difficulty === level ? 'bg-pink-600 text-white' : 'bg-gray-200 text-gray-800'
              }`}
            >
              {t(`difficulty_${level}`)}
            </button>
          ))}
        </div>
        <button
          onClick={() => initializeGame(difficulty)}
          className="w-full bg-pink-600 text-white py-3 rounded-lg font-bold hover:bg-pink-700"
        >
          {t('start_game')}
        </button>
      </div>
    );
  }

  if (gameOver) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-8 max-w-2xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-4 text-gray-900">{t('game_complete')}</h2>
        <div className="text-6xl font-bold text-pink-600 mb-4">{score}</div>
        <div className="text-xl mb-6 text-gray-700">{t('moves_taken')}: {moves}</div>
        <div className="space-y-3 mt-6">
          <button
            onClick={handleRestart}
            className="w-full bg-pink-600 text-white py-3 rounded-lg font-bold hover:bg-pink-700"
          >
            {t('play_again')}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-8 max-w-4xl mx-auto">
      <div className="mb-6">
        <div className="flex justify-between items-center mb-4">
          <span className="text-lg font-semibold text-gray-700">{t('moves')}: {moves}</span>
          <span className="text-lg font-semibold text-pink-600">
            {t('matched')}: {matched.length / 2}/{cards.length / 2}
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-pink-600 h-2 rounded-full"
            style={{ width: `${(matched.length / cards.length) * 100}%` }}
          ></div>
        </div>
      </div>

      <div
        className="grid gap-3 mb-6"
        style={{
          gridTemplateColumns: `repeat(${difficulty === 'easy' ? 4 : difficulty === 'medium' ? 4 : 6}, minmax(0, 1fr))`,
        }}
      >
        {cards.map((card) => (
          <button
            key={card.id}
            onClick={() => handleCardClick(card.id)}
            className={`aspect-square rounded-lg font-bold text-3xl transition transform ${
              flipped.includes(card.id) || matched.includes(card.id)
                ? 'bg-gradient-to-br from-pink-200 to-pink-300 scale-100'
                : 'bg-gradient-to-br from-purple-500 to-pink-500 hover:scale-105 cursor-pointer text-white'
            }`}
            disabled={flipped.length === 2}
          >
            {flipped.includes(card.id) || matched.includes(card.id) ? card.value : '?'}
          </button>
        ))}
      </div>

      <button
        onClick={handleRestart}
        className="w-full bg-gray-200 text-gray-800 py-3 rounded-lg font-bold hover:bg-gray-300"
      >
        {t('back_to_menu')}
      </button>
    </div>
  );
}
