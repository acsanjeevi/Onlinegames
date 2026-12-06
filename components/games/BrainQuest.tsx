// components/games/BrainQuest.tsx
'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { storage, storageKeys } from '@/lib/storage';

interface Puzzle {
  id: string;
  title: string;
  question: string;
  answer: string;
  hint: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

const PUZZLES: Puzzle[] = [
  {
    id: 'e1',
    title: 'Number Pattern',
    question: 'What comes next? 2, 4, 6, 8, ?',
    answer: '10',
    hint: 'Each number increases by 2',
    difficulty: 'easy',
  },
  {
    id: 'e2',
    title: 'Logic Puzzle',
    question: 'If 2 + 2 = 4, then 3 + 3 = ?',
    answer: '6',
    hint: 'Simple addition',
    difficulty: 'easy',
  },
  {
    id: 'e3',
    title: 'Sequence',
    question: 'A, B, C, D, ?',
    answer: 'E',
    hint: 'Alphabet order',
    difficulty: 'easy',
  },
  {
    id: 'm1',
    title: 'Complex Pattern',
    question: '1, 1, 2, 3, 5, 8, ?',
    answer: '13',
    hint: 'Fibonacci sequence',
    difficulty: 'medium',
  },
  {
    id: 'm2',
    title: 'Word Logic',
    question: 'If CAT = 3 and DOG = 3, then HORSE = ?',
    answer: '5',
    hint: 'Count the letters',
    difficulty: 'medium',
  },
  {
    id: 'h1',
    title: 'Advanced Pattern',
    question: '2, 6, 12, 20, 30, ?',
    answer: '42',
    hint: 'Each number is n*(n+1)',
    difficulty: 'hard',
  },
  {
    id: 'h2',
    title: 'Mathematical Logic',
    question: '1, 4, 9, 16, 25, ?',
    answer: '36',
    hint: 'Perfect squares',
    difficulty: 'hard',
  },
];

export default function BrainQuest() {
  const t = useTranslations();
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('easy');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [userAnswer, setUserAnswer] = useState('');
  const [gameStarted, setGameStarted] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [hintUsed, setHintUsed] = useState(false);

  const puzzles = PUZZLES.filter((p) => p.difficulty === difficulty);
  const puzzle = puzzles[currentIndex];
  const isCorrect = userAnswer.toLowerCase().trim() === puzzle.answer.toLowerCase().trim();

  const handleSubmit = () => {
    setAnswered(true);
    if (isCorrect) {
      setScore(score + (hintUsed ? 5 : 10));
    }
  };

  const handleNext = () => {
    if (currentIndex < puzzles.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setAnswered(false);
      setUserAnswer('');
      setShowHint(false);
      setHintUsed(false);
    } else {
      setGameOver(true);
      storage.saveProgress(storageKeys.brainQuestProgress, {
        gameId: 'brain-quest',
        score,
        level: difficulty === 'easy' ? 1 : difficulty === 'medium' ? 2 : 3,
        timestamp: Date.now(),
      });
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setScore(0);
    setAnswered(false);
    setUserAnswer('');
    setShowHint(false);
    setGameOver(false);
    setGameStarted(false);
    setHintUsed(false);
  };

  if (gameOver) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-8 max-w-2xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-4 text-gray-900">{t('puzzle_complete')}</h2>
        <div className="text-6xl font-bold text-green-600 mb-4">{score}</div>
        <div className="space-y-3 mt-6">
          <button
            onClick={handleRestart}
            className="w-full bg-green-600 text-white py-3 rounded-lg font-bold hover:bg-green-700"
          >
            {t('play_again')}
          </button>
        </div>
      </div>
    );
  }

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
                difficulty === level ? 'bg-green-600 text-white' : 'bg-gray-200 text-gray-800'
              }`}
            >
              {t(`difficulty_${level}`)}
            </button>
          ))}
        </div>
        <button
          onClick={() => setGameStarted(true)}
          className="w-full bg-green-600 text-white py-3 rounded-lg font-bold hover:bg-green-700"
        >
          {t('start_puzzles')}
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-8 max-w-2xl mx-auto">
      <div className="mb-6">
        <div className="flex justify-between items-center mb-4">
          <span className="text-lg font-semibold text-gray-700">
            {t('puzzle')} {currentIndex + 1}/{puzzles.length}
          </span>
          <span className="text-lg font-semibold text-green-600">{t('score')}: {score}</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-green-600 h-2 rounded-full"
            style={{ width: `${((currentIndex + 1) / puzzles.length) * 100}%` }}
          ></div>
        </div>
      </div>

      <h3 className="text-xl font-bold mb-4 text-gray-900">{puzzle.title}</h3>
      <p className="text-lg mb-6 p-4 bg-gray-100 rounded-lg">{puzzle.question}</p>

      {!answered ? (
        <>
          <input
            type="text"
            value={userAnswer}
            onChange={(e) => setUserAnswer(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSubmit()}
            placeholder={t('your_answer')}
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg mb-4 focus:border-green-500 outline-none"
          />
          <div className="flex gap-2">
            <button
              onClick={handleSubmit}
              className="flex-1 bg-green-600 text-white py-3 rounded-lg font-bold hover:bg-green-700 disabled:opacity-50"
              disabled={!userAnswer}
            >
              {t('submit')}
            </button>
            {!hintUsed && (
              <button
                onClick={() => {
                  setShowHint(true);
                  setHintUsed(true);
                }}
                className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700"
              >
                💡 {t('hint')}
              </button>
            )}
          </div>
          {showHint && (
            <div className="p-4 rounded-lg bg-blue-100 text-blue-800 mt-4">
              <strong>{t('hint')}: </strong>{puzzle.hint}
            </div>
          )}
        </>
      ) : (
        <>
          <div
            className={`p-4 rounded-lg mb-6 text-center font-bold ${
              isCorrect ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
            }`}
          >
            {isCorrect ? '✓ Correct!' : `✗ Incorrect. Answer: ${puzzle.answer}`}
          </div>
          <button
            onClick={handleNext}
            className="w-full bg-green-600 text-white py-3 rounded-lg font-bold hover:bg-green-700"
          >
            {currentIndex < puzzles.length - 1 ? t('next_puzzle') : t('finish')}
          </button>
        </>
      )}
    </div>
  );
}
