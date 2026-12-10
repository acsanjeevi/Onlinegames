'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface TriviaQuestion {
  question: string;
  options: string[];
  correct: number;
  category: string;
}

export function TriviaMaster() {
  const [score, setScore] = useState(0);
  const [currentQ, setCurrentQ] = useState(0);
  const [gameActive, setGameActive] = useState(false);
  const [answered, setAnswered] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);

  const questions: TriviaQuestion[] = [
    {
      question: 'What is the speed of light?',
      options: ['300,000 km/s', '150,000 km/s', '500,000 km/s', '100,000 km/s'],
      correct: 0,
      category: 'Science',
    },
    {
      question: 'Who wrote Romeo and Juliet?',
      options: ['Mark Twain', 'William Shakespeare', 'Jane Austen', 'Charles Dickens'],
      correct: 1,
      category: 'Literature',
    },
    {
      question: 'What is the capital of Japan?',
      options: ['Osaka', 'Kyoto', 'Tokyo', 'Yokohama'],
      correct: 2,
      category: 'Geography',
    },
    {
      question: 'Which planet has the most moons?',
      options: ['Saturn', 'Jupiter', 'Neptune', 'Uranus'],
      correct: 1,
      category: 'Space',
    },
    {
      question: 'In what year did World War II end?',
      options: ['1943', '1944', '1945', '1946'],
      correct: 2,
      category: 'History',
    },
  ];

  const handleAnswer = (idx: number) => {
    if (answered) return;
    setSelected(idx);
    setAnswered(true);
    if (idx === questions[currentQ].correct) {
      setScore(score + 25);
    }
  };

  const handleNext = () => {
    if (currentQ + 1 < questions.length) {
      setCurrentQ(currentQ + 1);
      setAnswered(false);
      setSelected(null);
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
          <h3 className="text-2xl font-bold text-primary mb-2">Trivia Master</h3>
          <p className="text-sm text-muted-foreground mb-4">Test your general knowledge</p>
        </div>
        {score > 0 && <p className="text-lg font-semibold">Final Score: {score}</p>}
        <button
          onClick={() => {
            setGameActive(true);
            setScore(0);
            setCurrentQ(0);
          }}
          className="btn-primary w-32"
        >
          {score > 0 ? 'Play Again' : 'Start Game'}
        </button>
      </motion.div>
    );
  }

  const q = questions[currentQ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col gap-6 p-6 h-full"
    >
      <div className="flex justify-between items-center">
        <span className="text-xs font-semibold px-2 py-1 bg-primary/20 text-primary rounded">
          {q.category}
        </span>
        <span className="text-sm font-semibold">{currentQ + 1}/{questions.length}</span>
        <span className="text-sm font-semibold">Score: {score}</span>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentQ}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="space-y-4 flex-1"
        >
          <h4 className="text-lg font-bold">{q.question}</h4>

          <div className="space-y-2">
            {q.options.map((option, idx) => (
              <motion.button
                key={idx}
                onClick={() => handleAnswer(idx)}
                disabled={answered}
                className={`w-full p-4 rounded-lg border-2 text-left transition-all ${
                  selected === idx
                    ? idx === q.correct
                      ? 'border-success bg-success/10 text-success font-semibold'
                      : 'border-danger bg-danger/10 text-danger'
                    : answered && idx === q.correct
                    ? 'border-success bg-success/10'
                    : 'border-muted hover:border-primary'
                }`}
                whileHover={{ scale: answered ? 1 : 1.01, x: answered ? 0 : 4 }}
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
          className="btn-primary w-full"
        >
          {currentQ + 1 === questions.length ? 'Finish' : 'Next Question'}
        </motion.button>
      )}
    </motion.div>
  );
}
