'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslations } from 'next-intl';

interface Question {
  question: string;
  options: string[];
  correct: number;
}

export function BrainQuest() {
  const t = useTranslations('games');
  const [score, setScore] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [gameActive, setGameActive] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);

  const questions: Question[] = [
    {
      question: 'What is 15 + 27?',
      options: ['42', '40', '38', '44'],
      correct: 0,
    },
    {
      question: 'What is the capital of France?',
      options: ['Lyon', 'Paris', 'Marseille', 'Nice'],
      correct: 1,
    },
    {
      question: 'What is 8 × 9?',
      options: ['72', '70', '74', '68'],
      correct: 0,
    },
    {
      question: 'Which planet is largest?',
      options: ['Saturn', 'Neptune', 'Jupiter', 'Uranus'],
      correct: 2,
    },
    {
      question: 'What is 100 ÷ 5?',
      options: ['20', '25', '15', '30'],
      correct: 0,
    },
  ];

  const handleAnswer = (index: number) => {
    if (answered) return;
    setSelectedAnswer(index);
    setAnswered(true);
    if (index === questions[currentQuestion].correct) {
      setScore(score + 10);
    }
  };

  const handleNext = () => {
    if (currentQuestion + 1 < questions.length) {
      setCurrentQuestion(currentQuestion + 1);
      setAnswered(false);
      setSelectedAnswer(null);
    } else {
      setGameActive(false);
    }
  };

  const handleStart = () => {
    setGameActive(true);
    setScore(0);
    setCurrentQuestion(0);
  };

  if (!gameActive) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex flex-col items-center justify-center gap-6 p-6"
      >
        <div className="text-center">
          <h3 className="text-2xl font-bold text-primary mb-2">Brain Quest</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Answer questions to test your knowledge
          </p>
        </div>
        <div className="text-center space-y-2 mb-4">
          <p className="text-lg font-semibold">Final Score: {score}</p>
          <p className="text-sm text-muted-foreground">
            Questions: {currentQuestion}/{questions.length}
          </p>
        </div>
        <button
          onClick={handleStart}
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
      <div className="flex justify-between items-center">
        <span className="text-sm font-semibold text-primary">
          Q{currentQuestion + 1}/{questions.length}
        </span>
        <span className="text-sm font-semibold">Score: {score}</span>
      </div>

      <div className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-4"
          >
            <h4 className="text-lg font-bold">{questions[currentQuestion].question}</h4>

            <div className="grid grid-cols-1 gap-2">
              {questions[currentQuestion].options.map((option, index) => (
                <motion.button
                  key={index}
                  onClick={() => handleAnswer(index)}
                  disabled={answered}
                  className={`p-3 rounded-lg border-2 transition-all ${
                    selectedAnswer === index
                      ? index === questions[currentQuestion].correct
                        ? 'border-success bg-success/10 text-success'
                        : 'border-danger bg-danger/10 text-danger'
                      : answered &&
                        index === questions[currentQuestion].correct
                      ? 'border-success bg-success/10'
                      : 'border-muted hover:border-primary'
                  }`}
                  whileHover={{ scale: answered ? 1 : 1.02 }}
                  whileTap={{ scale: answered ? 1 : 0.98 }}
                >
                  {option}
                </motion.button>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {answered && (
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={handleNext}
          className="btn-primary w-full"
        >
          {currentQuestion + 1 === questions.length ? 'Finish' : 'Next'}
        </motion.button>
      )}
    </motion.div>
  );
}
