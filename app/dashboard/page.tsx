"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Protected } from "@/components/Protected";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { NoteCard } from "@/components/NoteCard";
import { ScoreChart } from "@/components/ScoreChart";
import { SkeletonLoader } from "@/components/SkeletonLoader";
import { useAuth } from "@/context/AuthContext";
import { toast } from "react-hot-toast";
import { Plus, BookOpen, GraduationCap, ChevronRight, BarChart2 } from "lucide-react";
import type { NoteData } from "@/lib/types";

export default function Dashboard() {
  const { token, user } = useAuth();
  const [notes, setNotes] = useState<NoteData[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchNotes = async () => {
    try {
      const jwt = await token();
      if (!jwt) return;

      const res = await fetch("/api/notes", {
        headers: {
          Authorization: `Bearer ${jwt}`,
        },
      });

      if (!res.ok) throw new Error("Could not retrieve study sets.");
      const data = await res.json();
      setNotes(data.notes || []);
    } catch (err: any) {
      console.error(err);
      toast.error(err.message || "Failed to load study sets.");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteNote = async (id: string) => {
    if (!confirm("Are you sure you want to delete this study set and all associated summaries, quizzes, and cards?")) {
      return;
    }

    try {
      const jwt = await token();
      const res = await fetch(`/api/notes/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${jwt}`,
        },
      });

      if (!res.ok) throw new Error("Failed to delete study set.");
      setNotes((prev) => prev.filter((n) => n._id !== id));
      toast.success("Study set deleted successfully.");
    } catch (err: any) {
      console.error(err);
      toast.error(err.message || "Could not delete study set.");
    }
  };

  useEffect(() => {
    if (user) {
      fetchNotes();
    }
  }, [user]);

  // Aggregate all quiz scores for the progress trend chart
  const allScores = notes
    .flatMap((n) => n.quiz?.scoreHistory || [])
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  return (
    <Protected>
      <div className="flex flex-col min-h-screen">
        <Navbar />

        <main className="flex-grow water-grid bg-aqua-50/20 dark:bg-navy-950/10 transition-colors duration-200">
          <div className="mx-auto max-w-6xl px-4 py-8 md:py-12">
            {/* Dashboard Header Banner */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-10 pb-6 border-b border-aqua-200/40 dark:border-navy-850">
              <div>
                <p className="text-sm font-bold uppercase tracking-widest text-aqua-600 dark:text-aqua-400">
                  Dashboard
                </p>
                <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white font-heading mt-1">
                  Master Your Materials
                </h1>
              </div>
              <Link
                href="/dashboard/upload"
                className="inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-base font-bold text-white bg-gradient-to-r from-aqua-500 to-aqua-700 hover:from-aqua-600 hover:to-aqua-800 hover:scale-105 active:scale-95 transition-all shadow-md shadow-aqua-500/25"
              >
                <Plus className="h-5 w-5" />
                Upload New Notes
              </Link>
            </div>

            {/* Content Grid */}
            <div className="grid gap-8 lg:grid-cols-3">
              {/* Note Sets Column (left 2 cols) */}
              <div className="lg:col-span-2 space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold font-heading text-slate-800 dark:text-slate-200">
                    Your Study Sets
                  </h2>
                  <span className="rounded-full bg-aqua-100 dark:bg-navy-800 px-3.5 py-1 text-xs font-bold text-aqua-800 dark:text-aqua-400">
                    {notes.length} Active
                  </span>
                </div>

                {loading ? (
                  <SkeletonLoader variant="card" count={3} />
                ) : notes.length > 0 ? (
                  <div className="grid gap-6 md:grid-cols-2">
                    {notes.map((note) => (
                      <NoteCard key={note._id} note={note} onDelete={handleDeleteNote} />
                    ))}
                  </div>
                ) : (
                  <div className="rounded-2xl border border-dashed border-aqua-200 dark:border-navy-800 bg-white/40 dark:bg-navy-900/40 p-12 text-center max-w-lg mx-auto">
                    <div className="flex justify-center text-4xl mb-4">📚</div>
                    <h3 className="text-xl font-bold font-heading text-slate-700 dark:text-slate-200">
                      No notes uploaded yet
                    </h3>
                    <p className="mt-2 text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                      Upload your lectures, summaries, or readings to instantly generate guides, quizzes, and cards.
                    </p>
                    <Link
                      href="/dashboard/upload"
                      className="inline-flex items-center gap-1.5 rounded-full mt-6 bg-aqua-100 hover:bg-aqua-200 dark:bg-navy-800 dark:hover:bg-navy-700 text-aqua-850 dark:text-aqua-350 px-5 py-2.5 text-sm font-bold transition-all hover:scale-105"
                    >
                      Upload Notes <ChevronRight className="h-4 w-4" />
                    </Link>
                  </div>
                )}
              </div>

              {/* Progress Column (right 1 col) */}
              <div className="space-y-6">
                <div className="flex items-center gap-2">
                  <BarChart2 className="h-6 w-6 text-aqua-600 dark:text-aqua-400" />
                  <h2 className="text-2xl font-bold font-heading text-slate-800 dark:text-slate-200">
                    Analytics Overview
                  </h2>
                </div>

                <div className="glass p-6 dark:bg-navy-800/80">
                  <h3 className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-4">
                    Quiz Score Trend
                  </h3>
                  <div className="h-56">
                    {loading ? (
                      <SkeletonLoader variant="chart" />
                    ) : (
                      <ScoreChart scores={allScores as any} />
                    )}
                  </div>
                  <div className="mt-4 border-t border-aqua-100 dark:border-navy-700/50 pt-4 flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
                    <span>Quizzes Completed:</span>
                    <span className="text-aqua-650 dark:text-aqua-450 font-bold">{allScores.length}</span>
                  </div>
                </div>

                {/* Helpful study tips card */}
                <div className="rounded-2xl bg-gradient-to-br from-aqua-500/10 to-cyan-500/10 dark:from-navy-800/30 dark:to-navy-800/20 border border-aqua-200/30 dark:border-navy-800 p-6">
                  <div className="flex gap-3">
                    <GraduationCap className="h-6 w-6 text-aqua-600 dark:text-aqua-400 shrink-0" />
                    <div>
                      <h4 className="font-bold text-slate-800 dark:text-slate-200 text-sm">
                        Study Tips
                      </h4>
                      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                        Mastery takes time. Complete quizzes, review flashcards marked with "Review Again" first, and retake study reviews daily for the best memory retention.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </Protected>
  );
}
