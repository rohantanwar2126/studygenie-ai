import { create } from "zustand";
import { User as FirebaseUser } from "firebase/auth";

interface UserState {
  user: FirebaseUser | null;
  dbUser: any | null;
  loading: boolean;
  error: string | null;
  setUser: (user: FirebaseUser | null) => void;
  setDbUser: (dbUser: any | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
}

export const useUserStore = create<UserState>((set) => ({
  user: null,
  dbUser: null,
  loading: true,
  error: null,
  setUser: (user) => set({ user }),
  setDbUser: (dbUser) => set({ dbUser }),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),
}));
