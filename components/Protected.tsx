"use client";
import { useEffect } from "react"; import { useRouter } from "next/navigation"; import { useAuth } from "@/context/AuthContext";
export function Protected({ children }: { children: React.ReactNode }) { const { user, loading } = useAuth(); const router = useRouter(); useEffect(() => { if (!loading && !user) router.replace("/login"); }, [loading,user,router]); if (loading || !user) return <div className="water-grid grid min-h-screen place-items-center"><div className="h-28 w-80 animate-pulse rounded-2xl bg-aqua-100" /></div>; return <>{children}</>; }
