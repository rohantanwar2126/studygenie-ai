"use client";

import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AlertCircle, Home, ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";

export default function NotFound() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-grow water-grid flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          className="w-full max-w-md glass dark:bg-navy-800 p-8 text-center shadow-xl space-y-6"
        >
          <div className="flex justify-center">
            <div className="p-4 rounded-full bg-rose-50 dark:bg-rose-950/20 border border-rose-150 dark:border-rose-900/50">
              <AlertCircle className="h-12 w-12 text-rose-600 dark:text-rose-450" />
            </div>
          </div>

          <div>
            <h1 className="text-6xl font-black font-heading text-slate-900 dark:text-white">
              404
            </h1>
            <h2 className="text-xl font-bold font-heading text-slate-800 dark:text-slate-200 mt-2">
              Page Not Found
            </h2>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              Sorry, we couldn't find the page you are looking for. It may have been moved, deleted, or never existed.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-aqua-100 dark:border-navy-750">
            <button
              onClick={() => window.history.back()}
              className="flex-1 flex items-center justify-center gap-1.5 rounded-full py-2.5 border border-aqua-200 hover:bg-aqua-50 dark:border-navy-700 dark:hover:bg-navy-700/50 text-slate-700 dark:text-slate-300 text-sm font-bold transition-all hover:scale-103"
            >
              <ArrowLeft className="h-4 w-4" /> Go Back
            </button>
            <Link
              href="/"
              className="flex-1 flex items-center justify-center gap-1.5 rounded-full py-2.5 text-white bg-gradient-to-r from-aqua-500 to-aqua-700 hover:from-aqua-600 hover:to-aqua-800 text-sm font-bold shadow-md hover:scale-103"
            >
              <Home className="h-4 w-4" /> Home Page
            </Link>
          </div>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
}
