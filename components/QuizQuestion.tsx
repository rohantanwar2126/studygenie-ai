"use client";

import { motion } from "framer-motion";
import type { Question } from "@/lib/types";

interface QuizQuestionProps {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  selectedAnswer: number | null;
  onSelectAnswer: (index: number) => void;
}

export function QuizQuestion({
  question,
  questionNumber,
  totalQuestions,
  selectedAnswer,
  onSelectAnswer,
}: QuizQuestionProps) {
  const percent = Math.round(((questionNumber - 1) / totalQuestions) * 100);

  return (
    <div className="w-full">
      <div className="mb-4 flex items-center justify-between text-sm font-bold text-aqua-700 dark:text-aqua-400">
        <span>
          Question {questionNumber} of {totalQuestions}
        </span>
        <span>{percent}% Complete</span>
      </div>

      {/* Progress Bar */}
      <div className="h-2 w-full rounded-full bg-aqua-100 dark:bg-navy-800 overflow-hidden mb-6">
        <motion.div
          className="h-full bg-gradient-to-r from-aqua-400 to-aqua-600"
          initial={{ width: 0 }}
          animate={{ width: `${((questionNumber - 1) / totalQuestions) * 100}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>

      <motion.h2
        key={question.question}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-xl font-bold text-slate-800 dark:text-slate-100 font-heading mb-6"
      >
        {question.question}
      </motion.h2>

      <div className="grid gap-3">
        {question.options.map((option, index) => {
          const isSelected = selectedAnswer === index;
          const isCorrect = question.correctAnswerIndex === index;
          const hasSelected = selectedAnswer !== null;

          let btnClass = "border-aqua-200 dark:border-navy-800 hover:border-aqua-500 hover:bg-aqua-50 dark:hover:bg-navy-700/50 text-slate-700 dark:text-slate-200";

          if (hasSelected) {
            if (isCorrect) {
              // Show correct in green
              btnClass = "border-emerald-500 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-600/70 font-semibold";
            } else if (isSelected) {
              // Show selected wrong in red
              btnClass = "border-rose-500 bg-rose-50 text-rose-800 dark:bg-rose-950/40 dark:text-rose-300 dark:border-rose-600/70 font-semibold";
            } else {
              // Fade out other non-selected, non-correct answers
              btnClass = "border-slate-200 dark:border-navy-850 opacity-40 text-slate-400 dark:text-slate-500 cursor-not-allowed";
            }
          }

          return (
            <motion.button
              key={index}
              disabled={hasSelected}
              onClick={() => onSelectAnswer(index)}
              whileHover={!hasSelected ? { scale: 1.01 } : {}}
              whileTap={!hasSelected ? { scale: 0.99 } : {}}
              className={`w-full rounded-2xl border p-4 text-left transition-all duration-200 shadow-sm ${btnClass}`}
            >
              <div className="flex items-center gap-3">
                <span className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-black border ${
                  isSelected ? "bg-rose-500 text-white border-rose-500" : isCorrect && hasSelected ? "bg-emerald-500 text-white border-emerald-500" : "bg-aqua-50 dark:bg-navy-900 border-aqua-200 dark:border-navy-700 text-aqua-700 dark:text-aqua-400"
                }`}>
                  {String.fromCharCode(65 + index)}
                </span>
                <span>{option}</span>
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
