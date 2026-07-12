"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Protected } from "@/components/Protected";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ScoreChart } from "@/components/ScoreChart";
import { SkeletonLoader } from "@/components/SkeletonLoader";
import { useAuth } from "@/context/AuthContext";
import { toast } from "react-hot-toast";
import { motion } from "framer-motion";
import { User, Mail, Calendar, LogOut, Award, BarChart2 } from "lucide-react";
import type { NoteData } from "@/lib/types";

export default function ProfilePage() {
  const router = useRouter();
  const { user, token, logout } = useAuth();
  const [notes, setNotes] = useState<NoteData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStudySets = async () => {
      try {
        const jwt = await token();
        if (!jwt) return;

        const res = await fetch("/api/notes", {
          headers: {
            Authorization: `Bearer ${jwt}`,
          },
        });

        if (!res.ok) throw new Error("Could not retrieve study history.");
        const data = await res.json();
        setNotes(data.notes || []);
      } catch (err: any) {
        console.error(err);
        toast.error(err.message || "Failed to load study analytics.");
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchStudySets();
    }
  }, [user]);

  const handleSignOut = async () => {
    try {
      await logout();
      toast.success("Successfully logged out!");
      router.push("/login");
    } catch (err) {
      console.error(err);
      toast.error("Failed to log out.");
    }
  };

  // Compile quiz statistics
  const scoreHistory = notes
    .flatMap((n) => n.quiz?.scoreHistory || [])
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  const averageScore = scoreHistory.length
    ? (scoreHistory.reduce((acc, curr) => acc + curr.score, 0) / scoreHistory.length).toFixed(1)
    : "N/A";

  const highestScore = scoreHistory.length
    ? Math.max(...scoreHistory.map((s) => s.score))
    : "N/A";

  const creationDate = user?.metadata?.creationTime
    ? new Date(user.metadata.creationTime).toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      })
    : "N/A";

  return (
    <Protected>
      <div className="flex flex-col min-h-screen">
        <Navbar />

        <main className="flex-grow water-grid bg-aqua-50/20 dark:bg-navy-950/10 transition-colors duration-200 py-8 md:py-12">
          <div className="mx-auto max-w-4xl px-4">
            
            {/* Header Banner */}
            <div className="mb-8">
              <p className="text-sm font-bold uppercase tracking-widest text-aqua-600 dark:text-aqua-400">
                User profile
              </p>
              <h1 className="text-3xl font-black font-heading text-slate-900 dark:text-white mt-1">
                Your Learning Profile
              </h1>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {/* Profile Card */}
              <div className="md:col-span-1 space-y-6">
                <div className="glass dark:bg-navy-800 p-6 flex flex-col items-center text-center shadow-lg">
                  <div className="h-20 w-20 rounded-full bg-gradient-to-br from-aqua-450 to-aqua-600 flex items-center justify-center text-white text-3xl font-black font-heading shadow mb-4">
                    {user?.email?.[0].toUpperCase() || "S"}
                  </div>
                  
                  <h2 className="text-xl font-bold font-heading text-slate-800 dark:text-slate-100 line-clamp-1">
                    {user?.displayName || user?.email?.split("@")[0] || "Student"}
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-1">
                    {user?.email}
                  </p>

                  <div className="w-full border-t border-aqua-100 dark:border-navy-700/50 my-5 pt-4 space-y-3 text-left text-xs font-semibold text-slate-600 dark:text-slate-400">
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-aqua-600 dark:text-aqua-400" />
                      <span className="truncate">{user?.email}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-aqua-600 dark:text-aqua-400" />
                      <span>Joined {creationDate}</span>
                    </div>
                  </div>

                  <button
                    onClick={handleSignOut}
                    className="w-full flex items-center justify-center gap-1.5 rounded-full py-2.5 bg-rose-50 hover:bg-rose-100 text-rose-700 text-sm font-bold border border-rose-250 dark:bg-rose-950/20 dark:text-rose-400 dark:border-rose-900/50 hover:scale-105 active:scale-95 transition-all duration-200"
                  >
                    <LogOut className="h-4.5 w-4.5" />
                    Sign Out
                  </button>
                </div>

                {/* Score Stats Panel */}
                <div className="glass dark:bg-navy-800 p-6 shadow-lg space-y-4">
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                    Performance Summary
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-aqua-50/50 dark:bg-navy-900 p-4 rounded-xl border border-aqua-100/50 dark:border-navy-750">
                      <p className="text-[10px] uppercase font-bold text-slate-450 dark:text-slate-500">
                        Avg Score
                      </p>
                      <p className="text-2xl font-black font-heading text-aqua-700 dark:text-aqua-400 mt-1">
                        {averageScore}
                      </p>
                    </div>
                    <div className="bg-aqua-50/50 dark:bg-navy-900 p-4 rounded-xl border border-aqua-100/50 dark:border-navy-750">
                      <p className="text-[10px] uppercase font-bold text-slate-450 dark:text-slate-500">
                        High Score
                      </p>
                      <p className="text-2xl font-black font-heading text-aqua-700 dark:text-aqua-400 mt-1">
                        {highestScore}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Progress Analysis */}
              <div className="md:col-span-2 space-y-6">
                <div className="glass dark:bg-navy-800 p-6 shadow-lg h-full flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-4">
                      <BarChart2 className="h-5 w-5 text-aqua-600 dark:text-aqua-400" />
                      <h3 className="text-lg font-bold font-heading text-slate-800 dark:text-slate-100">
                        Quiz Score History Over Time
                      </h3>
                    </div>
                    <p className="text-xs text-slate-550 dark:text-slate-400 leading-relaxed mb-6">
                      Observe your learning trajectory. This visualizes scores obtained across practice quizzes, indicating overall memory retention trends.
                    </p>
                  </div>

                  <div className="h-64">
                    {loading ? (
                      <SkeletonLoader variant="chart" />
                    ) : (
                      <ScoreChart scores={scoreHistory as any} />
                    )}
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
