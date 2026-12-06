// components/games/WordWarriors.tsx
'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { storage, storageKeys } from '@/lib/storage';

interface WordChallenge {
  id: string;
  question: string;
  answer: string;
  options?: string[];
  hint: string;
  difficulty: 'easy' | 'medium' | 'hard';
  mode: 'definition' | 'missing' | 'anagram';
}

const CHALLENGES: WordChallenge[] = [
  // Easy
  {
    id: 'e1',
    question: 'What word means "happy"?',
    answer: 'joyful',
    hint: 'Contains the word "joy"',
    difficulty: 'easy',
    mode: 'definition',
  },
  {
    id: 'e2',
    question: 'Fill: "The cat s_t on the mat"',
    answer: 'sat',
    hint: 'Past tense of sit',
    difficulty: 'easy',
    mode: 'missing',
  },
  {
    id: 'e3',
    question: 'Rearrange: TAC',
    answer: 'cat',
    hint: 'A common pet',
    difficulty: 'easy',
    mode: 'anagram',
  },
  // Medium
  {
    id: 'm1',
    question: 'What word means "understanding"?',
    answer: 'comprehension',
    hint: 'Starts with "comp"',
    difficulty: 'medium',
    mode: 'definition',
  },
  {
    id: 'm2',
    question: 'Fill: "The b__kcase was full of books"',
    answer: 'ook',
    hint: 'Book + case = bookcase',
    difficulty: 'medium',
    mode: 'missing',
  },
  {
    id: 'm3',
    question: 'Rearrange: LISTEN',
    answer: 'silent',
    hint: 'Quiet and still',
    difficulty: 'medium',
    mode: 'anagram',
  },
  // Hard
  {
    id: 'h1',
    question: 'What word means "hard to understand"?',
    answer: 'abstruse',
    hint: 'Similar to "obscure"',
    difficulty: 'hard',
    mode: 'definition',
  },
  {
    id: 'h2',
    question: 'Fill: "He d__onstrated his k__wledge"',
    answer: 'em,no',
    hint: 'Demonstrated and knowledge missing letters',
    difficulty: 'hard',
    mode: 'missing',
  },
  {
    id: 'h3',
    question: 'Rearrange: DORMITORY',
    answer: 'dirty room',
    hint: 'Two words, common anagram',
    difficulty: 'hard',
    mode: 'anagram',
  },
];

export default function WordWarriors() {
  const t = useTranslations();
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('easy');
  const [gameStarted, setGameStarted] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [userAnswer, setUserAnswer] = useState('');
  const [gameOver, setGameOver] = useState(false);

  const challenges = CHALLENGES.filter((c) => c.difficulty === difficulty);
  const challenge = challenges[currentIndex];
  const isCorrect = userAnswer.toLowerCase().trim() === challenge.answer.toLowerCase().trim();

  const handleSubmit = () => {
    setAnswered(true);
    if (isCorrect) {
      setScore(score + 10);
    }
  };

  const handleNext = () => {
    if (currentIndex < challenges.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setAnswered(false);
      setUserAnswer('');
    } else {
      setGameOver(true);
      storage.saveProgress(storageKeys.wordProgress, {
        gameId: 'word-warriors',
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
    setGameOver(false);
    setGameStarted(false);
  };

  if (gameOver) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-8 max-w-2xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-4 text-gray-900">{t('game_complete')}</h2>
        <div className="text-6xl font-bold text-amber-600 mb-4">{score}</div>
        <div className="space-y-3 mt-6">
          <button
            onClick={handleRestart}
            className="w-full bg-amber-600 text-white py-3 rounded-lg font-bold hover:bg-amber-700"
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
                difficulty === level ? 'bg-amber-600 text-white' : 'bg-gray-200 text-gray-800'
              }`}
            >
              {t(`difficulty_${level}`)}
            </button>
          ))}
        </div>
        <button
          onClick={() => setGameStarted(true)}
          className="w-full bg-amber-600 text-white py-3 rounded-lg font-bold hover:bg-amber-700"
        >
          {t('start_game')}
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-8 max-w-2xl mx-auto">
      <div className="mb-6">
        <div className="flex justify-between items-center mb-4">
          <span className="text-lg font-semibold text-gray-700">
            {t('challenge')} {currentIndex + 1}/{challenges.length}
          </span>
          <span className="text-lg font-semibold text-amber-600">{t('score')}: {score}</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-amber-600 h-2 rounded-full"
            style={{ width: `${((currentIndex + 1) / challenges.length) * 100}%` }}
          ></div>
        </div>
      </div>

      <div className="mb-6 p-4 bg-amber-50 rounded-lg">
        <span className="text-sm text-amber-800 font-semibold">{t(`mode_${challenge.mode}`)}</span>
        <p className="text-lg font-bold text-gray-900 mt-2">{challenge.question}</p>
      </div>

      {!answered ? (
        <>
          <input
            type="text"
            value={userAnswer}
            onChange={(e) => setUserAnswer(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSubmit()}
            placeholder={t('your_answer')}
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg mb-4 focus:border-amber-500 outline-none"
          />
          <div className="p-4 rounded-lg bg-blue-100 text-blue-800 mb-4">
            <strong>💡 {t('hint')}: </strong>{challenge.hint}
          </div>
          <button
            onClick={handleSubmit}
            className="w-full bg-amber-600 text-white py-3 rounded-lg font-bold hover:bg-amber-700 disabled:opacity-50"
            disabled={!userAnswer}
          >
            {t('submit')}
          </button>
        </>
      ) : (
        <>
          <div
            className={`p-4 rounded-lg mb-6 text-center font-bold ${
              isCorrect ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
            }`}
          >
            {isCorrect ? '✓ Correct!' : `✗ Incorrect. Answer: ${challenge.answer}`}
          </div>
          <button
            onClick={handleNext}
            className="w-full bg-amber-600 text-white py-3 rounded-lg font-bold hover:bg-amber-700"
          >
            {currentIndex < challenges.length - 1 ? t('next_challenge') : t('finish')}
          </button>
        </>
      )}
    </div>
  );
}
