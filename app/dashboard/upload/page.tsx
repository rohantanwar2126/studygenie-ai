"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Protected } from "@/components/Protected";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { UploadDropzone } from "@/components/UploadDropzone";
import { SkeletonLoader } from "@/components/SkeletonLoader";
import { useAuth } from "@/context/AuthContext";
import { toast } from "react-hot-toast";
import { motion } from "framer-motion";
import { ArrowLeft, Loader2, Sparkles, BookOpen } from "lucide-react";
import Link from "next/link";

export default function UploadPage() {
  const router = useRouter();
  const { token } = useAuth();
  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState<string>("Reading notes...");

  const handleUploadSubmit = async (data: { title: string; text?: string; file?: File }) => {
    setLoading(true);
    setLoadingStep("Extracting text contents...");

    try {
      const jwt = await token();
      if (!jwt) throw new Error("Authentication required.");

      const formData = new FormData();
      formData.append("title", data.title);
      if (data.file) {
        formData.append("file", data.file);
      } else if (data.text) {
        formData.append("text", data.text);
      }

      // Upload and trigger processing
      const res = await fetch("/api/notes/upload", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${jwt}`,
        },
        body: formData,
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || "Failed to process upload.");
      }

      setLoadingStep("Gemini AI is parsing key concepts...");
      const noteData = await res.json();

      // Introduce a slight delay for smoother UX
      await new Promise((resolve) => setTimeout(resolve, 800));
      setLoadingStep("Formulating summaries...");

      toast.success("Study set created successfully!");
      router.push(`/dashboard/notes/${noteData.id}`);
    } catch (err: any) {
      console.error(err);
      toast.error(err.message || "Could not process study guide.");
      setLoading(false);
    }
  };

  return (
    <Protected>
      <div className="flex flex-col min-h-screen">
        <Navbar />

        <main className="flex-grow water-grid bg-aqua-50/20 dark:bg-navy-950/10 transition-colors duration-200 py-8 md:py-12">
          <div className="mx-auto max-w-4xl px-4">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-aqua-650 hover:text-aqua-500 transition-colors mb-6"
            >
              <ArrowLeft className="h-4 w-4" /> Back to Dashboard
            </Link>

            {loading ? (
              <div className="max-w-2xl mx-auto glass p-10 dark:bg-navy-800 text-center space-y-6">
                <div className="flex justify-center">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 1.8, ease: "linear" }}
                    className="p-4 rounded-full bg-aqua-100/50 dark:bg-navy-900 border border-aqua-200/50 dark:border-navy-700"
                  >
                    <Sparkles className="h-10 w-10 text-aqua-600 dark:text-aqua-400 fill-aqua-500/20" />
                  </motion.div>
                </div>
                
                <h2 className="text-2xl font-black font-heading text-slate-800 dark:text-slate-100">
                  {loadingStep}
                </h2>
                <p className="text-slate-500 dark:text-slate-400 text-sm max-w-md mx-auto">
                  Our study bot is analyzing your notes. This takes a moment depending on length, as we format summaries, quizzes, and cards.
                </p>

                <div className="pt-6 max-w-lg mx-auto">
                  <SkeletonLoader variant="detail" />
                </div>
              </div>
            ) : (
              <div>
                <div className="text-center mb-8">
                  <p className="text-sm font-bold uppercase tracking-widest text-aqua-600 dark:text-aqua-400">
                    Creator Studio
                  </p>
                  <h1 className="text-3xl font-black font-heading text-slate-900 dark:text-white mt-1">
                    Upload Your Lecture Notes
                  </h1>
                  <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                    Instantly convert slide presentations, research sheets, and text notes into study assets.
                  </p>
                </div>

                <UploadDropzone onUpload={handleUploadSubmit} isLoading={loading} />
              </div>
            )}
          </div>
        </main>

        <Footer />
      </div>
    </Protected>
  );
}
