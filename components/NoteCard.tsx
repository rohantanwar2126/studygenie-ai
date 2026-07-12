"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { BookOpen, HelpCircle, Layers, Calendar, Trash2 } from "lucide-react";
import type { NoteData } from "@/lib/types";

interface NoteCardProps {
  note: NoteData;
  onDelete: (id: string) => void;
}

export function NoteCard({ note, onDelete }: NoteCardProps) {
  const formattedDate = new Date(note.createdAt).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <motion.div
      whileHover={{ y: -5, scale: 1.01 }}
      className="group relative rounded-2xl border border-aqua-200 dark:border-navy-800 bg-white dark:bg-navy-800 p-6 shadow-lg shadow-aqua-100/30 dark:shadow-none hover:shadow-xl hover:border-aqua-400 dark:hover:border-aqua-500/50 hover:shadow-aqua-200/20 dark:hover:shadow-[0_0_15px_rgba(38,198,218,0.15)] transition-all duration-300"
    >
      <div className="flex justify-between items-start">
        <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 font-heading line-clamp-1 group-hover:text-aqua-600 dark:group-hover:text-aqua-400 transition-colors">
          {note.title}
        </h3>
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onDelete(note._id);
          }}
          className="text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 p-1 rounded-full hover:bg-rose-50 dark:hover:bg-navy-700/50 transition-colors"
          title="Delete study set"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>

      <div className="mt-2 flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
        <Calendar className="h-3.5 w-3.5" />
        <span>Uploaded {formattedDate}</span>
      </div>

      <div className="mt-6 grid grid-cols-3 gap-2">
        <Link
          href={`/dashboard/notes/${note._id}?tab=summary`}
          className="flex flex-col items-center justify-center p-3 rounded-xl border border-aqua-100 bg-aqua-50 hover:bg-aqua-100 dark:border-navy-700 dark:bg-navy-900/50 dark:hover:bg-navy-700 text-center hover:scale-105 transition-all duration-200"
        >
          <BookOpen className="h-5 w-5 text-aqua-600 dark:text-aqua-400 mb-1" />
          <span className="text-xs font-bold text-aqua-800 dark:text-aqua-300">Summary</span>
        </Link>
        
        <Link
          href={`/dashboard/notes/${note._id}?tab=quiz`}
          className="flex flex-col items-center justify-center p-3 rounded-xl border border-aqua-100 bg-aqua-50 hover:bg-aqua-100 dark:border-navy-700 dark:bg-navy-900/50 dark:hover:bg-navy-700 text-center hover:scale-105 transition-all duration-200"
        >
          <HelpCircle className="h-5 w-5 text-aqua-600 dark:text-aqua-400 mb-1" />
          <span className="text-xs font-bold text-aqua-800 dark:text-aqua-300">Quiz</span>
        </Link>

        <Link
          href={`/dashboard/notes/${note._id}?tab=flashcards`}
          className="flex flex-col items-center justify-center p-3 rounded-xl border border-aqua-100 bg-aqua-50 hover:bg-aqua-100 dark:border-navy-700 dark:bg-navy-900/50 dark:hover:bg-navy-700 text-center hover:scale-105 transition-all duration-200"
        >
          <Layers className="h-5 w-5 text-aqua-600 dark:text-aqua-400 mb-1" />
          <span className="text-xs font-bold text-aqua-800 dark:text-aqua-300">Cards</span>
        </Link>
      </div>

      <div className="mt-4 flex justify-between items-center text-xs border-t border-slate-100 dark:border-navy-700/50 pt-3">
        <span className="text-slate-400 dark:text-slate-500">
          {note.summary ? "✓ Summary ready" : "⏳ Generating summary"}
        </span>
        <span className="font-semibold text-aqua-700 dark:text-aqua-400">
          {note.quiz?.scoreHistory?.length
            ? `${note.quiz.scoreHistory.length} quiz taken`
            : "No quizzes taken"}
        </span>
      </div>
    </motion.div>
  );
}
