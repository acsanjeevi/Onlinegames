'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export function QuizArena() {
  const [score, setScore] = useState(0);
  const [currentRound, setCurrentRound] = useState(0);
  const [gameActive, setGameActive] = useState(false);
  const [answered, setAnswered] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);

  const quizzes = [
    {
      question: 'Which is the smallest prime number?',
      options: ['0', '1', '2', '3'],
      correct: 2,
    },
    {
      question: 'What is the chemical symbol for gold?',
      options: ['Go', 'Gd', 'Au', 'Ag'],
      correct: 2,
    },
    {
      question: 'How many continents are there?',
      options: ['5', '6', '7', '8'],
      correct: 2,
    },
    {
      question: 'Which is the largest ocean?',
      options: ['Atlantic', 'Indian', 'Arctic', 'Pacific'],
      correct: 3,
    },
    {
      question: 'Who painted the Mona Lisa?',
      options: ['Michelangelo', 'Leonardo da Vinci', 'Raphael', 'Donatello'],
      correct: 1,
    },
  ];

  const handleAnswer = (index: number) => {
    if (answered) return;
    setSelectedAnswer(index);
    setAnswered(true);
    if (index === quizzes[currentRound].correct) {
      setScore(score + 20);
    }
  };

  const handleNext = () => {
    if (currentRound + 1 < quizzes.length) {
      setCurrentRound(currentRound + 1);
      setAnswered(false);
      setSelectedAnswer(null);
    } else {
      setGameActive(false);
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
          <h3 className="text-2xl font-bold text-primary mb-2">Quiz Arena</h3>
          <p className="text-sm text-muted-foreground mb-4">Test your knowledge in real time</p>
        </div>
        {score > 0 && <p className="text-lg font-semibold">Final Score: {score}</p>}
        <button
          onClick={() => {
            setGameActive(true);
            setScore(0);
            setCurrentRound(0);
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
      className="flex flex-col gap-6 p-6 h-full"
    >
      <div className="flex justify-between">
        <span className="text-sm font-semibold">Q{currentRound + 1}/{quizzes.length}</span>
        <span className="text-sm font-semibold">Score: {score}</span>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentRound}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="space-y-4 flex-1"
        >
          <h4 className="text-lg font-bold">{quizzes[currentRound].question}</h4>
          <div className="grid grid-cols-2 gap-2">
            {quizzes[currentRound].options.map((option, idx) => (
              <motion.button
                key={idx}
                onClick={() => handleAnswer(idx)}
                className={`p-3 rounded-lg border-2 font-semibold transition-all ${
                  selectedAnswer === idx
                    ? idx === quizzes[currentRound].correct
                      ? 'border-success bg-success/10 text-success'
                      : 'border-danger bg-danger/10'
                    : 'border-muted hover:border-primary'
                }`}
                disabled={answered}
                whileHover={{ scale: answered ? 1 : 1.02 }}
              >
                {option}
              </motion.button>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>

      {answered && (
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={handleNext}
          className="btn-primary"
        >
          {currentRound + 1 === quizzes.length ? 'Finish' : 'Next Question'}
        </motion.button>
      )}
    </motion.div>
  );
}
