import type { Metadata } from "next";
import "@/styles/globals.css";
import { AuthProvider } from "@/context/AuthContext";
import { Toaster } from "react-hot-toast";

export const metadata: Metadata = {
  title: "StudyMate AI - Your Intelligent Study Companion",
  description: "Upload class notes, get summaries, quizzes, and flashcards instantly.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-body">
        <AuthProvider>
          <Toaster
            position="top-center"
            toastOptions={{
              duration: 4000,
              className: "font-body text-sm font-semibold rounded-xl bg-white dark:bg-navy-800 text-slate-800 dark:text-slate-100 border border-aqua-200 dark:border-navy-750 shadow-lg",
              success: {
                iconTheme: {
                  primary: "#0891B2",
                  secondary: "#FFFFFF",
                },
              },
            }}
          />
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
