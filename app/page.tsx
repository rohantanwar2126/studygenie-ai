"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BookOpen, Sparkles, Brain, ArrowRight, Upload, Play, Star } from "lucide-react";

export default function Home() {
  const steps = [
    {
      icon: <Upload className="h-8 w-8 text-aqua-600 dark:text-aqua-400" />,
      title: "1. Upload Notes",
      desc: "Drag and drop your PDF study guides or paste raw lecture text directly into the dashboard.",
    },
    {
      icon: <Sparkles className="h-8 w-8 text-aqua-600 dark:text-aqua-400" />,
      title: "2. AI Processes",
      desc: "Gemini AI breaks down notes into structured summaries, multiple-choice quizzes, and flashcard decks.",
    },
    {
      icon: <Brain className="h-8 w-8 text-aqua-600 dark:text-aqua-400" />,
      title: "3. Study Smarter",
      desc: "Take quizzes, study interactive cards with spaced repetition, and track your scores over time.",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-grow water-grid">
        {/* Hero Section */}
        <section className="relative overflow-hidden pt-12 pb-28 md:pt-20 md:pb-36 bg-gradient-to-b from-white to-aqua-50/50 dark:from-navy-900 dark:to-navy-950/30">
          <div className="mx-auto max-w-6xl px-4 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold bg-aqua-100/80 dark:bg-navy-800 text-aqua-800 dark:text-aqua-400 border border-aqua-200/50 dark:border-navy-700 mb-6"
            >
              <Sparkles className="h-3 w-3 fill-aqua-500 text-aqua-500" />
              <span>Next-Gen Study Guide Generator</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl font-extrabold tracking-tight sm:text-6xl text-slate-950 dark:text-white font-heading max-w-4xl mx-auto leading-tight"
            >
              Master Your Classes with <span className="bg-gradient-to-r from-aqua-600 to-cyan-500 bg-clip-text text-transparent dark:from-aqua-400 dark:to-cyan-300">StudyMate AI</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-6 text-lg sm:text-xl text-slate-600 dark:text-slate-350 max-w-2xl mx-auto leading-relaxed"
            >
              Turn dense class lecture notes and textbook PDFs into interactive summaries, 10-question practice quizzes, and customized flashcard decks in seconds.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link
                href="/signup"
                className="w-full sm:w-auto px-8 py-4 rounded-full font-heading font-bold text-white bg-gradient-to-r from-aqua-500 to-aqua-700 hover:from-aqua-600 hover:to-aqua-800 hover:scale-105 active:scale-95 transition-all shadow-lg shadow-aqua-500/20 flex items-center justify-center gap-2"
              >
                Get Started Free
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                href="/login"
                className="w-full sm:w-auto px-8 py-4 rounded-full border border-aqua-200 bg-white/80 dark:border-navy-800 dark:bg-navy-900/50 hover:bg-aqua-100/50 dark:hover:bg-navy-800 text-slate-700 dark:text-slate-300 font-bold hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2"
              >
                Sign In
              </Link>
            </motion.div>

            {/* Micro Rating Indicator */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.8 }}
              transition={{ delay: 0.5 }}
              className="mt-8 flex items-center justify-center gap-1.5 text-sm text-slate-500 dark:text-slate-400"
            >
              <div className="flex text-amber-400">
                <Star className="h-4 w-4 fill-current" />
                <Star className="h-4 w-4 fill-current" />
                <Star className="h-4 w-4 fill-current" />
                <Star className="h-4 w-4 fill-current" />
                <Star className="h-4 w-4 fill-current" />
              </div>
              <span>Loved by 10,000+ students globally</span>
            </motion.div>
          </div>

          {/* Looping SVG wave animation */}
          <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-0 pointer-events-none select-none">
            <svg
              className="relative block w-[200%] h-12 sm:h-20 wave-loop text-aqua-100 dark:text-navy-950/40 fill-current"
              viewBox="0 0 1200 120"
              preserveAspectRatio="none"
            >
              <path d="M0,32L120,42.7C240,53,480,75,720,74.7C960,75,1200,53,1320,42.7L1440,32L1440,120L1320,120C1200,120,960,120,720,120C480,120,240,120,120,120L0,120Z"></path>
            </svg>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="py-20 md:py-28 bg-aqua-50/20 dark:bg-navy-950/10">
          <div className="mx-auto max-w-6xl px-4">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <p className="font-bold uppercase tracking-widest text-aqua-600 dark:text-aqua-400">Workflow</p>
              <h2 className="mt-2 text-3xl font-bold sm:text-4xl font-heading text-slate-950 dark:text-white">
                Study Better in 3 Simple Steps
              </h2>
              <p className="mt-4 text-slate-500 dark:text-slate-400">
                Unlock the power of Gemini AI to digest complex concepts and test your learning progression automatically.
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-3">
              {steps.map((s, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="glass p-8 dark:bg-navy-800 flex flex-col items-center text-center shadow-lg"
                >
                  <div className="p-4 rounded-2xl bg-aqua-100/50 dark:bg-navy-900 border border-aqua-200/40 dark:border-navy-700/50 mb-6">
                    {s.icon}
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200 font-heading mb-3">
                    {s.title}
                  </h3>
                  <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                    {s.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
