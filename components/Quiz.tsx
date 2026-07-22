'use client';

import { useState } from 'react';
import { QuizQuestion } from '@/data/types';
import { CheckCircle, XCircle, RotateCcw, Award } from 'lucide-react';
import clsx from 'clsx';

interface QuizProps {
  questions: QuizQuestion[];
}

export function Quiz({ questions }: QuizProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [answeredQuestions, setAnsweredQuestions] = useState<boolean[]>(new Array(questions.length).fill(false));
  const [isComplete, setIsComplete] = useState(false);

  const question = questions[currentQuestion];
  const isCorrect = selectedAnswer === question.correctAnswer;

  const handleAnswer = (index: number) => {
    if (selectedAnswer !== null) return;

    setSelectedAnswer(index);
    setShowExplanation(true);

    if (index === question.correctAnswer) {
      setScore(prev => prev + 1);
    }

    const newAnswered = [...answeredQuestions];
    newAnswered[currentQuestion] = true;
    setAnsweredQuestions(newAnswered);
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    } else {
      setIsComplete(true);
    }
  };

  const handleRetry = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowExplanation(false);
    setScore(0);
    setAnsweredQuestions(new Array(questions.length).fill(false));
    setIsComplete(false);
  };

  if (isComplete) {
    return (
      <div className="p-8 rounded-3xl bg-amber-100 dark:bg-stone-900 comic-box text-center">
        <div className="w-20 h-20 mx-auto mb-4 rounded-2xl bg-orange-500 text-white flex items-center justify-center comic-box-sm rotate-3">
          <Award className="w-10 h-10 stroke-[2.5]" />
        </div>
        <h3 className="text-2xl font-heading font-extrabold text-stone-900 dark:text-amber-400 mb-2">
          Quiz Completed!
        </h3>
        <p className="text-xl font-heading font-bold text-stone-800 dark:text-stone-200 mb-6">
          You scored <span className="text-orange-600 dark:text-orange-400">{score}</span> out of {questions.length} ({Math.round((score / questions.length) * 100)}%)
        </p>
        <button
          onClick={handleRetry}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white font-heading font-bold text-base comic-box comic-hover transition-all"
        >
          <RotateCcw className="w-5 h-5 stroke-[3]" />
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-stone-900 comic-box">
      <div className="flex items-center justify-between mb-6 pb-4 border-b-2 border-stone-200 dark:border-stone-800">
        <span className="px-3 py-1 rounded-full bg-amber-400 text-stone-950 font-heading font-bold text-xs uppercase tracking-wider comic-badge">
          Question {currentQuestion + 1} of {questions.length}
        </span>
        <span className="font-heading font-extrabold text-sm text-orange-600 dark:text-orange-400">
          Score: {score}
        </span>
      </div>

      <h4 className="text-xl font-heading font-extrabold text-stone-900 dark:text-stone-100 mb-6 leading-snug">
        {question.question}
      </h4>

      <div className="space-y-3.5">
        {question.options.map((option, index) => {
          const isSelected = selectedAnswer === index;
          const isOptionCorrect = index === question.correctAnswer;
          const showResult = selectedAnswer !== null;

          return (
            <button
              key={index}
              onClick={() => handleAnswer(index)}
              disabled={selectedAnswer !== null}
              className={clsx(
                'w-full p-4 rounded-2xl text-left font-medium transition-all border-2 text-stone-800 dark:text-stone-200',
                !showResult && 'bg-amber-50/50 dark:bg-stone-800/50 border-stone-800/20 dark:border-stone-700 hover:border-orange-500 hover:bg-orange-50 dark:hover:bg-stone-800',
                showResult && isOptionCorrect && 'bg-emerald-100 dark:bg-emerald-950/60 border-emerald-600 text-emerald-950 dark:text-emerald-200 font-bold shadow-[3px_3px_0px_#059669]',
                showResult && isSelected && !isOptionCorrect && 'bg-rose-100 dark:bg-rose-950/60 border-rose-600 text-rose-950 dark:text-rose-200 font-bold shadow-[3px_3px_0px_#e11d48]',
                showResult && !isSelected && !isOptionCorrect && 'opacity-40 border-stone-300 dark:border-stone-800'
              )}
            >
              <div className="flex items-start gap-3.5">
                <div className={clsx(
                  'w-7 h-7 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5 font-heading font-bold text-xs border-2',
                  showResult && isOptionCorrect && 'bg-emerald-600 border-emerald-950 text-white',
                  showResult && isSelected && !isOptionCorrect && 'bg-rose-600 border-rose-950 text-white',
                  !showResult && 'bg-white dark:bg-stone-800 border-stone-900 dark:border-stone-600 text-stone-900 dark:text-stone-100'
                )}>
                  {showResult && isOptionCorrect ? (
                    <CheckCircle className="w-4 h-4 stroke-[3]" />
                  ) : showResult && isSelected && !isOptionCorrect ? (
                    <XCircle className="w-4 h-4 stroke-[3]" />
                  ) : (
                    String.fromCharCode(65 + index)
                  )}
                </div>
                <span className="flex-1 mt-0.5">{option}</span>
              </div>
            </button>
          );
        })}
      </div>

      {showExplanation && (
        <div className={clsx(
          'mt-6 p-5 rounded-2xl border-2 comic-box-sm',
          isCorrect
            ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-600 text-emerald-900 dark:text-emerald-200'
            : 'bg-amber-50 dark:bg-amber-950/40 border-amber-500 text-amber-900 dark:text-amber-200'
        )}>
          <p className="font-heading font-extrabold text-base mb-1">
            {isCorrect ? '🎉 Spot on!' : '💡 Takeaway Explanation'}
          </p>
          <p className="text-sm font-medium leading-relaxed">
            {question.explanation}
          </p>
        </div>
      )}

      {selectedAnswer !== null && (
        <div className="mt-6 flex justify-end">
          <button
            onClick={handleNext}
            className="px-6 py-3 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white font-heading font-bold text-base comic-box comic-hover transition-all"
          >
            {currentQuestion < questions.length - 1 ? 'Next Question →' : 'View Final Score 🎉'}
          </button>
        </div>
      )}
    </div>
  );
}