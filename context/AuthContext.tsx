"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { User, onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword, signInWithPopup, signOut } from "firebase/auth";
import { auth, googleProvider, isFirebaseConfigured } from "@/lib/firebase";
type Auth = { user: User | null; loading: boolean; login: (e: string, p: string) => Promise<void>; signup: (e: string, p: string) => Promise<void>; google: () => Promise<void>; logout: () => Promise<void>; token: () => Promise<string | null> };
const Ctx = createContext<Auth | null>(null);
const setupError = "Firebase is not configured. Add the NEXT_PUBLIC_FIREBASE_* values from .env.example to .env.local, then restart the server.";
export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null); const [loading, setLoading] = useState(true);
  useEffect(() => { if (!isFirebaseConfigured) { setLoading(false); return; } return onAuthStateChanged(auth, u => { setUser(u); setLoading(false); }); }, []);
  const requireConfig = () => { if (!isFirebaseConfigured) throw new Error(setupError); };
  return <Ctx.Provider value={{ user, loading, login: async (e,p) => { requireConfig(); await signInWithEmailAndPassword(auth,e,p); }, signup: async (e,p) => { requireConfig(); await createUserWithEmailAndPassword(auth,e,p); }, google: async () => { requireConfig(); await signInWithPopup(auth,googleProvider); }, logout: async () => { if (isFirebaseConfigured) await signOut(auth); }, token: () => user?.getIdToken() || Promise.resolve(null) }}>{children}</Ctx.Provider>;
}
export const useAuth = () => { const c = useContext(Ctx); if (!c) throw new Error("useAuth must be used within AuthProvider"); return c; };
