"use client";

import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { ThemeToggle } from "./ThemeToggle";
import { LogOut, User as UserIcon } from "lucide-react";

export function Navbar() {
  const { user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-20 border-b border-aqua-200/50 dark:border-navy-800 bg-white/70 dark:bg-navy-900/70 backdrop-blur-md transition-colors duration-200">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="text-2xl font-black tracking-tight text-aqua-700 dark:text-aqua-400 font-heading">
          ◈ StudyMate <span className="text-slate-800 dark:text-slate-200">AI</span>
        </Link>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          {user ? (
            <>
              <Link
                href="/dashboard/profile"
                className="hidden sm:flex items-center gap-1.5 text-sm font-semibold text-aqua-800 dark:text-aqua-300 hover:text-aqua-600 transition-colors"
              >
                <UserIcon className="h-4 w-4" />
                {user.email}
              </Link>
              <button
                onClick={logout}
                className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold border border-aqua-200 bg-aqua-50 hover:bg-aqua-100 text-aqua-700 dark:border-navy-800 dark:bg-navy-800 dark:hover:bg-navy-700 dark:text-aqua-300 transition-all hover:scale-105"
              >
                <LogOut className="h-4 w-4" />
                Sign out
              </button>
            </>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                href="/login"
                className="text-sm font-semibold text-aqua-800 dark:text-aqua-300 hover:text-aqua-600 transition-colors px-3 py-2"
              >
                Log in
              </Link>
              <Link
                href="/signup"
                className="rounded-full bg-gradient-to-r from-aqua-500 to-aqua-700 text-white text-sm font-semibold px-4 py-2 hover:scale-105 transition-transform"
              >
                Sign up
              </Link>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}
