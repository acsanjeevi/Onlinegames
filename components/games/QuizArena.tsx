// components/games/QuizArena.tsx
'use client';

import { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { storage, storageKeys } from '@/lib/storage';

interface Question {
  id: string;
  question: string;
  options: string[];
  correct: number;
  category: string;
}

const QUIZ_QUESTIONS: Record<string, Question[]> = {
  science: [
    {
      id: 's1',
      question: 'What is the chemical symbol for gold?',
      options: ['Go', 'Gd', 'Au', 'Ag'],
      correct: 2,
      category: 'science',
    },
    {
      id: 's2',
      question: 'What is the speed of light?',
      options: ['300,000 km/s', '150,000 km/s', '450,000 km/s', '100,000 km/s'],
      correct: 0,
      category: 'science',
    },
    {
      id: 's3',
      question: 'Which planet is known as the Red Planet?',
      options: ['Venus', 'Mars', 'Jupiter', 'Saturn'],
      correct: 1,
      category: 'science',
    },
  ],
  geography: [
    {
      id: 'g1',
      question: 'What is the capital of India?',
      options: ['Mumbai', 'New Delhi', 'Bangalore', 'Chennai'],
      correct: 1,
      category: 'geography',
    },
    {
      id: 'g2',
      question: 'Which is the longest river in the world?',
      options: ['Amazon', 'Nile', 'Yangtze', 'Mississippi'],
      correct: 1,
      category: 'geography',
    },
    {
      id: 'g3',
      question: 'How many continents are there?',
      options: ['5', '6', '7', '8'],
      correct: 2,
      category: 'geography',
    },
  ],
  history: [
    {
      id: 'h1',
      question: 'In which year did India gain independence?',
      options: ['1945', '1946', '1947', '1948'],
      correct: 2,
      category: 'history',
    },
    {
      id: 'h2',
      question: 'Who was the first President of India?',
      options: ['Jawaharlal Nehru', 'Dr. Rajendra Prasad', 'Sardar Patel', 'Mahatma Gandhi'],
      correct: 1,
      category: 'history',
    },
    {
      id: 'h3',
      question: 'Which empire built the Taj Mahal?',
      options: ['Maurya', 'Chola', 'Mughal', 'Maratha'],
      correct: 2,
      category: 'history',
    },
  ],
  general: [
    {
      id: 'gen1',
      question: 'How many days are there in a leap year?',
      options: ['365', '366', '367', '364'],
      correct: 1,
      category: 'general',
    },
    {
      id: 'gen2',
      question: 'What is the largest mammal in the world?',
      options: ['African Elephant', 'Blue Whale', 'Giraffe', 'Hippopotamus'],
      correct: 1,
      category: 'general',
    },
    {
      id: 'gen3',
      question: 'How many strings does a standard guitar have?',
      options: ['4', '5', '6', '7'],
      correct: 2,
      category: 'general',
    },
  ],
};

export default function QuizArena() {
  const t = useTranslations();
  const [category, setCategory] = useState<keyof typeof QUIZ_QUESTIONS>('science');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [gameOver, setGameOver] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);

  const questions = QUIZ_QUESTIONS[category];
  const question = questions[currentQuestion];

  const handleAnswer = (index: number) => {
    setSelectedAnswer(index);
    setAnswered(true);
    setShowExplanation(true);

    if (index === question.correct) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setAnswered(false);
      setSelectedAnswer(null);
      setShowExplanation(false);
    } else {
      setGameOver(true);
      storage.saveProgress(storageKeys.quizProgress, {
        gameId: 'quiz-arena',
        score,
        level: 1,
        timestamp: Date.now(),
      });
    }
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setScore(0);
    setAnswered(false);
    setSelectedAnswer(null);
    setGameOver(false);
    setShowExplanation(false);
  };

  const handleCategoryChange = (newCategory: keyof typeof QUIZ_QUESTIONS) => {
    setCategory(newCategory);
    handleRestart();
  };

  if (gameOver) {
    const percentage = Math.round((score / questions.length) * 100);
    return (
      <div className="bg-white rounded-xl shadow-lg p-8 max-w-2xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-4 text-gray-900">{t('quiz_complete')}</h2>
        <div className="mb-6">
          <div className="text-6xl font-bold text-blue-600 mb-2">{score}/{questions.length}</div>
          <div className="text-2xl font-semibold text-gray-700">{percentage}%</div>
        </div>

        {percentage === 100 && <p className="text-lg text-green-600 mb-6">🎉 {t('perfect_score')}</p>}
        {percentage >= 70 && percentage < 100 && <p className="text-lg text-blue-600 mb-6">👏 {t('great_job')}</p>}
        {percentage < 70 && <p className="text-lg text-orange-600 mb-6">📚 {t('keep_learning')}</p>}

        <div className="space-y-3">
          <button
            onClick={handleRestart}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition"
          >
            {t('play_again')}
          </button>
          <button
            onClick={() => setGameOver(false)}
            className="w-full bg-gray-200 text-gray-800 py-3 rounded-lg font-bold hover:bg-gray-300 transition"
          >
            {t('change_category')}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-8 max-w-2xl mx-auto">
      {/* Category Selection */}
      {!gameOver && currentQuestion === 0 && selectedAnswer === null && (
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-4 text-gray-900">{t('select_category')}</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {Object.keys(QUIZ_QUESTIONS).map((cat) => (
              <button
                key={cat}
                onClick={() => handleCategoryChange(cat as keyof typeof QUIZ_QUESTIONS)}
                className={`py-3 px-4 rounded-lg font-bold transition ${
                  category === cat
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                }`}
              >
                {t(`category_${cat}`)}
              </button>
            ))}
          </div>
          <button
            onClick={handleNext}
            className="w-full mt-4 bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition"
          >
            {t('start_quiz')}
          </button>
          <div className="mt-4 text-center text-gray-600">
            {t('category')}: <strong>{t(`category_${category}`)}</strong>
          </div>
        </div>
      )}

      {/* Question Display */}
      {!gameOver && selectedAnswer !== null && (
        <>
          <div className="mb-6">
            <div className="flex justify-between items-center mb-4">
              <span className="text-lg font-semibold text-gray-700">
                {t('question')} {currentQuestion + 1}/{questions.length}
              </span>
              <span className="text-lg font-semibold text-blue-600">{t('score')}: {score}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-blue-600 h-2 rounded-full transition-all"
                style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
              ></div>
            </div>
          </div>

          <h3 className="text-xl font-bold mb-6 text-gray-900">{question.question}</h3>

          <div className="space-y-3 mb-6">
            {question.options.map((option, index) => (
              <button
                key={index}
                className={`w-full p-4 rounded-lg font-bold transition text-left ${
                  selectedAnswer === index
                    ? index === question.correct
                      ? 'bg-green-500 text-white'
                      : 'bg-red-500 text-white'
                    : index === question.correct && answered
                    ? 'bg-green-500 text-white'
                    : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                }`}
                disabled={answered}
              >
                {option}
              </button>
            ))}
          </div>

          {showExplanation && (
            <div className={`p-4 rounded-lg mb-6 ${selectedAnswer === question.correct ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
              {selectedAnswer === question.correct ? (
                <p>✓ {t('correct_answer')}</p>
              ) : (
                <p>✗ {t('wrong_answer')} {t('correct_is')}: {question.options[question.correct]}</p>
              )}
            </div>
          )}

          <button
            onClick={handleNext}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition"
          >
            {currentQuestion < questions.length - 1 ? t('next_question') : t('finish')}
          </button>
        </>
      )}
    </div>
  );
}
