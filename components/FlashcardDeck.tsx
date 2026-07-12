"use client";

import { useState, useMemo } from "react";
import { FlashcardFlip } from "./FlashcardFlip";
import { useAuth } from "@/context/AuthContext";
import { toast } from "react-hot-toast";
import { RefreshCw, CheckCircle, ChevronRight, ChevronLeft } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import type { FlashcardData } from "@/lib/types";

interface FlashcardDeckProps {
  initial: FlashcardData[];
}

export function FlashcardDeck({ initial }: FlashcardDeckProps) {
  const { token } = useAuth();
  
  // Maintain the active study session queue
  const [queue, setQueue] = useState<FlashcardData[]>(initial);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [knowCount, setKnowCount] = useState(0);

  const currentCard = queue[currentIndex] || null;
  const isFinished = currentIndex >= queue.length;

  const handleStatusUpdate = async (cardId: string, status: "know" | "review") => {
    try {
      const jwt = await token();
      if (!jwt) return;

      await fetch(`/api/flashcards/${cardId}/status`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${jwt}`,
        },
        body: JSON.stringify({ status }),
      });
    } catch (err) {
      console.error("Failed to sync card status:", err);
    }
  };

  const handleKnowIt = () => {
    if (!currentCard) return;
    
    // Sync status to backend as know
    handleStatusUpdate(currentCard._id!, "know");
    setKnowCount((prev) => prev + 1);
    
    // Proceed to next card
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => prev + 1);
    }, 150);
  };

  const handleReviewAgain = () => {
    if (!currentCard) return;

    // Sync status to backend as review
    handleStatusUpdate(currentCard._id!, "review");

    // Spaced repetition queue logic: push to the end of the queue
    setQueue((prev) => [...prev, { ...currentCard, status: "review" }]);

    // Proceed to next card
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => prev + 1);
    }, 150);
  };

  const handleReset = () => {
    setQueue(initial.map(c => ({ ...c, status: "new" })));
    setCurrentIndex(0);
    setIsFlipped(false);
    setKnowCount(0);
    toast.success("Deck reset! Starting over.");
  };

  if (isFinished) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass p-8 text-center max-w-md mx-auto dark:bg-navy-800"
      >
        <div className="flex justify-center mb-4">
          <CheckCircle className="h-12 w-12 text-emerald-500" />
        </div>
        <h3 className="text-2xl font-bold font-heading text-slate-800 dark:text-slate-100">
          Deck Complete!
        </h3>
        <p className="mt-2 text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
          Amazing work. You reviewed all {initial.length} cards and mastered them!
        </p>
        <div className="mt-6 flex flex-col gap-2">
          <button
            onClick={handleReset}
            className="flex items-center justify-center gap-2 rounded-full py-3 px-5 text-sm font-bold text-white bg-gradient-to-r from-aqua-500 to-aqua-700 hover:scale-105 active:scale-98 transition-all duration-200 shadow-md"
          >
            <RefreshCw className="h-4 w-4" />
            Study Again
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="max-w-md mx-auto space-y-6">
      {/* Progress Indicators */}
      <div className="flex justify-between items-center text-xs font-bold text-slate-500 dark:text-slate-400">
        <span>
          Card {currentIndex + 1} of {queue.length}
        </span>
        <span className="text-aqua-600 dark:text-aqua-400">
          {knowCount} / {initial.length} Mastered
        </span>
      </div>

      <div className="h-2 w-full rounded-full bg-aqua-100 dark:bg-navy-800 overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-aqua-400 to-aqua-600 transition-all duration-300"
          style={{ width: `${(currentIndex / queue.length) * 100}%` }}
        />
      </div>

      {/* 3D Flashcard Flip component */}
      <AnimatePresence mode="wait">
        {currentCard && (
          <motion.div
            key={currentCard._id || currentIndex}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
          >
            <FlashcardFlip
              front={currentCard.front}
              back={currentCard.back}
              isFlipped={isFlipped}
              onClick={() => setIsFlipped(!isFlipped)}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Control Buttons */}
      <div className="grid grid-cols-2 gap-3 mt-4">
        <button
          onClick={handleReviewAgain}
          disabled={!isFlipped}
          className="flex items-center justify-center gap-1.5 rounded-2xl py-3 border border-amber-200 bg-amber-50 hover:bg-amber-100 dark:border-amber-900/50 dark:bg-amber-950/20 text-amber-800 dark:text-amber-300 text-sm font-bold disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200"
        >
          Review Again
        </button>
        <button
          onClick={handleKnowIt}
          disabled={!isFlipped}
          className="flex items-center justify-center gap-1.5 rounded-2xl py-3 border border-emerald-250 bg-emerald-50 hover:bg-emerald-100 dark:border-emerald-900/50 dark:bg-emerald-950/20 text-emerald-800 dark:text-emerald-300 text-sm font-bold disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200"
        >
          Know It
        </button>
      </div>
      
      <p className="text-center text-[11px] text-slate-400 dark:text-slate-500 font-medium">
        Review cards again are placed at the end of the stack.
      </p>
    </div>
  );
}
