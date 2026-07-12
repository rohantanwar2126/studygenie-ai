"use client";

import { motion } from "framer-motion";

interface FlashcardFlipProps {
  front: string;
  back: string;
  isFlipped: boolean;
  onClick: () => void;
}

export function FlashcardFlip({ front, back, isFlipped, onClick }: FlashcardFlipProps) {
  return (
    <div className="w-full max-w-md mx-auto aspect-[3/2] [perspective:1000px]">
      <motion.button
        type="button"
        onClick={onClick}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6, ease: "easeInOut" }}
        className="relative w-full h-full rounded-2xl cursor-pointer [transform-style:preserve-3d]"
      >
        {/* Front of the Card */}
        <div className="absolute inset-0 w-full h-full rounded-2xl bg-gradient-to-br from-aqua-500 to-aqua-700 text-white p-8 flex flex-col items-center justify-center text-center shadow-lg shadow-aqua-500/20 [backface-visibility:hidden]">
          <span className="absolute top-4 uppercase tracking-widest text-[10px] opacity-75 font-bold">
            Question
          </span>
          <p className="text-xl sm:text-2xl font-bold font-heading leading-snug">
            {front}
          </p>
          <span className="absolute bottom-4 text-xs opacity-60">
            Click card to reveal answer
          </span>
        </div>

        {/* Back of the Card */}
        <div className="absolute inset-0 w-full h-full rounded-2xl bg-slate-800 dark:bg-navy-800 text-slate-100 p-8 flex flex-col items-center justify-center text-center shadow-lg border border-slate-700 dark:border-navy-700 [backface-visibility:hidden] [transform:rotateY(180deg)]">
          <span className="absolute top-4 uppercase tracking-widest text-[10px] text-aqua-400 font-bold">
            Answer
          </span>
          <p className="text-lg sm:text-xl font-medium leading-relaxed">
            {back}
          </p>
          <span className="absolute bottom-4 text-xs text-slate-400">
            Click card to view question
          </span>
        </div>
      </motion.button>
    </div>
  );
}
