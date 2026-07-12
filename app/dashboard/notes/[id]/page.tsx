"use client";

import { useEffect, useState, useTransition } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Protected } from "@/components/Protected";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SkeletonLoader } from "@/components/SkeletonLoader";
import { QuizQuestion } from "@/components/QuizQuestion";
import { FlashcardDeck } from "@/components/FlashcardDeck";
import { useAuth } from "@/context/AuthContext";
import { toast } from "react-hot-toast";
import {
  ArrowLeft,
  BookOpen,
  HelpCircle,
  Layers,
  ChevronDown,
  ChevronUp,
  RefreshCw,
  Sparkles,
  Award,
  AlertTriangle,
  Loader2,
} from "lucide-react";
import type { NoteData, Question } from "@/lib/types";

type Tab = "summary" | "quiz" | "flashcards";

export default function NoteSetDetail() {
  const params = useParams();
  const searchParams = useSearchParams();
  const router = useRouter();
  const { token } = useAuth();
  
  const id = params.id as string;
  const initialTab = (searchParams.get("tab") as Tab) || "summary";
  
  const [note, setNote] = useState<NoteData | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<Tab>(initialTab);
  const [showOriginal, setShowOriginal] = useState(false);
  const [generating, setGenerating] = useState<string | null>(null);

  // Quiz execution states
  const [quizStarted, setQuizStarted] = useState(false);
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [selectedAns, setSelectedAns] = useState<number | null>(null);
  const [userAnswers, setUserAnswers] = useState<number[]>([]);
  const [quizFinished, setQuizFinished] = useState(false);
  const [submittingQuiz, setSubmittingQuiz] = useState(false);

  const fetchNoteDetails = async () => {
    try {
      const jwt = await token();
      if (!jwt) return;

      const res = await fetch(`/api/notes/${id}`, {
        headers: {
          Authorization: `Bearer ${jwt}`,
        },
      });

      if (!res.ok) throw new Error("Could not retrieve note details.");
      const data = await res.json();
      setNote(data.note);
    } catch (err: any) {
      console.error(err);
      toast.error(err.message || "Failed to load study set details.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) {
      fetchNoteDetails();
    }
  }, [id]);

  // Sync tab search param with state
  useEffect(() => {
    const tabParam = searchParams.get("tab") as Tab;
    if (tabParam && ["summary", "quiz", "flashcards"].includes(tabParam)) {
      setActiveTab(tabParam);
    }
  }, [searchParams]);

  const handleTabChange = (tab: Tab) => {
    setActiveTab(tab);
    router.replace(`/dashboard/notes/${id}?tab=${tab}`);
  };

  const handleGenerateAsset = async (kind: "summarize" | "generate-quiz" | "generate-flashcards") => {
    setGenerating(kind);
    const toastId = toast.loading("AI Study Coach is working...");

    try {
      const jwt = await token();
      const res = await fetch(`/api/ai/${kind}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${jwt}`,
        },
        body: JSON.stringify({ noteId: id }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed.");

      await fetchNoteDetails();
      toast.success("Study asset created!", { id: toastId });
    } catch (err: any) {
      console.error(err);
      toast.error(err.message || "AI failed to respond. Please try again.", { id: toastId });
    } finally {
      setGenerating(null);
    }
  };

  // Quiz Handlers
  const handleStartQuiz = () => {
    setQuizStarted(true);
    setCurrentQIndex(0);
    setSelectedAns(null);
    setUserAnswers([]);
    setQuizFinished(false);
  };

  const handleSelectQuizAnswer = (index: number) => {
    setSelectedAns(index);
  };

  const handleNextQuizQuestion = async () => {
    if (selectedAns === null || !note || !note.quiz) return;

    const newAnswers = [...userAnswers, selectedAns];
    setUserAnswers(newAnswers);

    const isLast = currentQIndex === note.quiz.questions.length - 1;

    if (isLast) {
      setSubmittingQuiz(true);
      const score = newAnswers.reduce(
        (acc, curr, index) =>
          acc + (curr === note.quiz!.questions[index].correctAnswerIndex ? 1 : 0),
        0
      );

      try {
        const jwt = await token();
        const res = await fetch(`/api/quiz/${id}/submit`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${jwt}`,
          },
          body: JSON.stringify({
            score,
            totalQuestions: note.quiz.questions.length,
          }),
        });

        if (!res.ok) throw new Error("Could not sync score.");
        
        toast.success(`Quiz completed! You scored ${score}/10.`);
        await fetchNoteDetails();
      } catch (err) {
        console.error(err);
        toast.error("Completed, but failed to save score online.");
      } finally {
        setSubmittingQuiz(false);
        setQuizFinished(true);
      }
    } else {
      setCurrentQIndex((prev) => prev + 1);
      setSelectedAns(null);
    }
  };

  if (loading) {
    return (
      <Protected>
        <Navbar />
        <main className="water-grid min-h-screen py-12 px-4">
          <div className="mx-auto max-w-4xl">
            <SkeletonLoader variant="detail" />
          </div>
        </main>
        <Footer />
      </Protected>
    );
  }

  if (!note) {
    return (
      <Protected>
        <Navbar />
        <main className="water-grid min-h-screen flex items-center justify-center p-4">
          <div className="glass max-w-md p-8 text-center dark:bg-navy-800">
            <AlertTriangle className="h-12 w-12 text-rose-500 mx-auto mb-4" />
            <h2 className="text-xl font-bold font-heading text-slate-800 dark:text-white">
              Study Set Not Found
            </h2>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              The lecture guide you are looking for does not exist or you lack viewing permissions.
            </p>
            <Link
              href="/dashboard"
              className="mt-6 inline-flex items-center gap-1.5 rounded-full bg-aqua-550 text-white px-5 py-2.5 text-sm font-bold hover:scale-105 transition-transform"
            >
              <ArrowLeft className="h-4 w-4" /> Return to Dashboard
            </Link>
          </div>
        </main>
        <Footer />
      </Protected>
    );
  }

  const activeQuizScore = note.quiz?.questions?.length
    ? userAnswers.reduce(
        (acc, curr, index) =>
          acc + (curr === note.quiz!.questions[index].correctAnswerIndex ? 1 : 0),
        0
      )
    : 0;

  return (
    <Protected>
      <div className="flex flex-col min-h-screen">
        <Navbar />

        <main className="flex-grow water-grid bg-aqua-50/20 dark:bg-navy-950/10 transition-colors duration-200 py-8">
          <div className="mx-auto max-w-4xl px-4">
            {/* Header Navigation */}
            <div className="mb-6">
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-aqua-650 hover:text-aqua-500 transition-colors"
              >
                <ArrowLeft className="h-4 w-4" /> Back to study sets
              </Link>
            </div>

            {/* Note Details Title */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
              <div>
                <h1 className="text-3xl font-black text-slate-900 dark:text-white font-heading">
                  {note.title}
                </h1>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Created on {new Date(note.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>

            {/* Tab Controllers */}
            <div className="flex gap-1.5 p-1 rounded-2xl bg-aqua-100/50 dark:bg-navy-900/50 border border-aqua-200/30 dark:border-navy-800 mb-8">
              <button
                onClick={() => handleTabChange("summary")}
                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold transition-all ${
                  activeTab === "summary"
                    ? "bg-gradient-to-r from-aqua-500 to-aqua-600 text-white shadow-md"
                    : "text-slate-600 dark:text-slate-400 hover:bg-aqua-100/40 dark:hover:bg-navy-850"
                }`}
              >
                <BookOpen className="h-4 w-4" />
                Summary
              </button>
              <button
                onClick={() => handleTabChange("quiz")}
                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold transition-all ${
                  activeTab === "quiz"
                    ? "bg-gradient-to-r from-aqua-500 to-aqua-600 text-white shadow-md"
                    : "text-slate-600 dark:text-slate-400 hover:bg-aqua-100/40 dark:hover:bg-navy-850"
                }`}
              >
                <HelpCircle className="h-4 w-4" />
                Quiz
              </button>
              <button
                onClick={() => handleTabChange("flashcards")}
                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold transition-all ${
                  activeTab === "flashcards"
                    ? "bg-gradient-to-r from-aqua-500 to-aqua-600 text-white shadow-md"
                    : "text-slate-600 dark:text-slate-400 hover:bg-aqua-100/40 dark:hover:bg-navy-850"
                }`}
              >
                <Layers className="h-4 w-4" />
                Flashcards
              </button>
            </div>

            {/* Tab Contents */}
            <div className="min-h-[300px]">
              <AnimatePresence mode="wait">
                {activeTab === "summary" && (
                  <motion.div
                    key="summary-tab"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-6"
                  >
                    {note.summary ? (
                      <div className="glass dark:bg-navy-800 p-6 md:p-8 space-y-4">
                        <div className="prose dark:prose-invert max-w-none text-slate-700 dark:text-slate-200 leading-relaxed font-sans whitespace-pre-line text-sm md:text-base">
                          {note.summary}
                        </div>
                        <div className="border-t border-aqua-100 dark:border-navy-700 pt-6 mt-6 flex justify-end">
                          <button
                            disabled={generating !== null}
                            onClick={() => handleGenerateAsset("summarize")}
                            className="inline-flex items-center gap-2 rounded-full py-2.5 px-5 text-sm font-bold border border-aqua-300 dark:border-navy-700 text-aqua-800 dark:text-aqua-400 hover:bg-aqua-50 dark:hover:bg-navy-750 hover:scale-105 transition-all"
                          >
                            <RefreshCw className={`h-4 w-4 ${generating === "summarize" ? "animate-spin" : ""}`} />
                            Regenerate Summary
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="glass dark:bg-navy-800 p-8 text-center">
                        <BookOpen className="h-10 w-10 text-aqua-500 mx-auto mb-4" />
                        <h3 className="text-xl font-bold font-heading text-slate-800 dark:text-white">
                          No Summary Generated Yet
                        </h3>
                        <p className="mt-2 text-slate-500 dark:text-slate-400 text-sm max-w-sm mx-auto">
                          Create a concise study summary based on the key facts in your notes.
                        </p>
                        <button
                          disabled={generating !== null}
                          onClick={() => handleGenerateAsset("summarize")}
                          className="btn-primary mt-6 flex items-center gap-2 mx-auto"
                        >
                          <Sparkles className="h-4 w-4" />
                          {generating === "summarize" ? "Generating..." : "Generate Summary"}
                        </button>
                      </div>
                    )}
                  </motion.div>
                )}

                {activeTab === "quiz" && (
                  <motion.div
                    key="quiz-tab"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                  >
                    {note.quiz?.questions?.length ? (
                      <div>
                        {!quizStarted && !quizFinished ? (
                          <div className="glass dark:bg-navy-800 p-8 text-center max-w-md mx-auto">
                            <GraduationCapIcon className="h-12 w-12 text-aqua-600 mx-auto mb-4" />
                            <h3 className="text-xl font-bold font-heading text-slate-800 dark:text-white">
                              Practice Study Quiz
                            </h3>
                            <p className="mt-2 text-slate-500 dark:text-slate-400 text-sm">
                              Test your knowledge with 10 questions formulated from your notes.
                            </p>
                            <div className="mt-4 flex justify-between border-t border-b border-aqua-100 dark:border-navy-700/50 py-3 text-xs text-slate-500 dark:text-slate-400 font-bold">
                              <span>Total questions: 10</span>
                              <span>
                                High Score:{" "}
                                {note.quiz.scoreHistory?.length
                                  ? `${Math.max(...note.quiz.scoreHistory.map((s) => s.score))}/10`
                                  : "None"}
                              </span>
                            </div>
                            <button
                              onClick={handleStartQuiz}
                              className="btn-primary mt-6 w-full"
                            >
                              Start Quiz
                            </button>
                          </div>
                        ) : quizFinished ? (
                          <div className="glass dark:bg-navy-800 p-8 text-center max-w-2xl mx-auto space-y-6">
                            <div className="inline-flex p-3 rounded-full bg-aqua-100 dark:bg-navy-900 border border-aqua-200 dark:border-navy-700">
                              <Award className="h-10 w-10 text-aqua-600" />
                            </div>
                            <h3 className="text-3xl font-black font-heading text-slate-900 dark:text-white">
                              Quiz Complete!
                            </h3>
                            <div className="text-5xl font-black text-aqua-600 dark:text-aqua-400">
                              {activeQuizScore} / 10
                            </div>
                            <p className="text-slate-500 dark:text-slate-400 text-sm max-w-md mx-auto">
                              Take a look at the answers below. Correct answers are indicated, making it easy to review terms you missed.
                            </p>

                            {/* Wrong Answer list */}
                            <div className="text-left space-y-4 pt-4 border-t border-aqua-100 dark:border-navy-700">
                              <h4 className="font-bold text-slate-800 dark:text-slate-200 text-sm">
                                Review Summary
                              </h4>
                              {note.quiz.questions.map((q, idx) => {
                                const userAns = userAnswers[idx];
                                const isCorrect = userAns === q.correctAnswerIndex;
                                return (
                                  <div
                                    key={idx}
                                    className={`p-4 rounded-xl border text-sm ${
                                      isCorrect
                                        ? "border-emerald-200 bg-emerald-50/20 dark:border-emerald-950/40 dark:bg-emerald-950/5 text-emerald-800 dark:text-emerald-300"
                                        : "border-rose-200 bg-rose-50/20 dark:border-rose-950/40 dark:bg-rose-950/5 text-rose-800 dark:text-rose-350"
                                    }`}
                                  >
                                    <p className="font-bold">
                                      {idx + 1}. {q.question}
                                    </p>
                                    <p className="mt-1 flex gap-2 text-xs">
                                      <span>Your choice:</span>
                                      <span className="font-semibold underline">
                                        {q.options[userAns] || "None"}
                                      </span>
                                    </p>
                                    {!isCorrect && (
                                      <p className="mt-0.5 text-xs text-emerald-600 dark:text-emerald-400">
                                        Correct answer: {q.options[q.correctAnswerIndex]}
                                      </p>
                                    )}
                                  </div>
                                );
                              })}
                            </div>

                            <button onClick={handleStartQuiz} className="btn-primary mt-6 w-full">
                              Retake Quiz
                            </button>
                          </div>
                        ) : (
                          <div className="glass dark:bg-navy-800 p-6 md:p-8 max-w-2xl mx-auto">
                            {note.quiz.questions[currentQIndex] && (
                              <QuizQuestion
                                question={note.quiz.questions[currentQIndex]}
                                questionNumber={currentQIndex + 1}
                                totalQuestions={note.quiz.questions.length}
                                selectedAnswer={selectedAns}
                                onSelectAnswer={handleSelectQuizAnswer}
                              />
                            )}

                            {selectedAns !== null && (
                              <button
                                onClick={handleNextQuizQuestion}
                                disabled={submittingQuiz}
                                className="btn-primary mt-6 w-full flex items-center justify-center gap-1.5"
                              >
                                {submittingQuiz ? (
                                  <Loader2 className="h-4 w-4 animate-spin" />
                                ) : currentQIndex === note.quiz.questions.length - 1 ? (
                                  "Finish Quiz"
                                ) : (
                                  "Next Question"
                                )}
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="glass dark:bg-navy-800 p-8 text-center max-w-md mx-auto">
                        <HelpCircle className="h-10 w-10 text-aqua-500 mx-auto mb-4" />
                        <h3 className="text-xl font-bold font-heading text-slate-800 dark:text-white">
                          No Quiz Generated Yet
                        </h3>
                        <p className="mt-2 text-slate-500 dark:text-slate-400 text-sm">
                          Generate a 10-question multiple choice quiz using AI to assess your learning.
                        </p>
                        <button
                          disabled={generating !== null}
                          onClick={() => handleGenerateAsset("generate-quiz")}
                          className="btn-primary mt-6 flex items-center gap-2 mx-auto"
                        >
                          <Sparkles className="h-4 w-4" />
                          {generating === "generate-quiz" ? "Generating..." : "Generate Quiz"}
                        </button>
                      </div>
                    )}
                  </motion.div>
                )}

                {activeTab === "flashcards" && (
                  <motion.div
                    key="flashcards-tab"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                  >
                    {note.flashcards && note.flashcards.length > 0 ? (
                      <FlashcardDeck initial={note.flashcards} />
                    ) : (
                      <div className="glass dark:bg-navy-800 p-8 text-center max-w-md mx-auto">
                        <Layers className="h-10 w-10 text-aqua-500 mx-auto mb-4" />
                        <h3 className="text-xl font-bold font-heading text-slate-800 dark:text-white">
                          No Flashcards Generated Yet
                        </h3>
                        <p className="mt-2 text-slate-500 dark:text-slate-400 text-sm">
                          Create spacing repetition flashcards from your notes for vocabulary and concept drills.
                        </p>
                        <button
                          disabled={generating !== null}
                          onClick={() => handleGenerateAsset("generate-flashcards")}
                          className="btn-primary mt-6 flex items-center gap-2 mx-auto"
                        >
                          <Sparkles className="h-4 w-4" />
                          {generating === "generate-flashcards" ? "Generating..." : "Generate Flashcards"}
                        </button>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Accordion for original text */}
            <div className="mt-12 border-t border-aqua-200/40 dark:border-navy-850 pt-8">
              <div className="glass dark:bg-navy-800/40 border border-aqua-100 dark:border-navy-850 overflow-hidden">
                <button
                  onClick={() => setShowOriginal(!showOriginal)}
                  className="w-full flex items-center justify-between p-5 text-left text-slate-700 dark:text-slate-300 font-bold hover:bg-aqua-50/20 dark:hover:bg-navy-900/10 transition-colors"
                >
                  <span className="flex items-center gap-2 text-sm">
                    View original study notes
                  </span>
                  {showOriginal ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                </button>
                
                <AnimatePresence>
                  {showOriginal && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: "auto" }}
                      exit={{ height: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="p-5 border-t border-aqua-100 dark:border-navy-850 bg-white/40 dark:bg-navy-900/10 text-xs text-slate-500 dark:text-slate-400 font-mono whitespace-pre-wrap max-h-96 overflow-y-auto leading-relaxed">
                        {note.originalText}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </Protected>
  );
}

// Micro local icons to support pages
function GraduationCapIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="currentColor"
      className={className}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.62 48.62 0 0112 20.9c2.785 0 5.5-.37 8.231-1.066.027-.852.02-1.705-.02-2.556a59.784 59.784 0 00-.49-6.13M13 5.466V1.5m0 3.966a2.25 2.25 0 01-3 0m3 0a2.25 2.25 0 00-3 0M3.75 6H15m0 0a2.25 2.25 0 013 3v2.25M6.75 21a2.25 2.25 0 003-3v-2.25m0 0A2.25 2.25 0 0112 12h2.25"
      />
    </svg>
  );
}
