import { getApps, initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
// Demo fallbacks let the unauthenticated UI render before a developer adds `.env.local`.
// Authentication requests are blocked until real values are supplied.
export const isFirebaseConfigured = Boolean(process.env.NEXT_PUBLIC_FIREBASE_API_KEY && process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN && process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID);
const config = { apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || "demo-api-key", authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || "studymate-demo.firebaseapp.com", projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "studymate-demo", storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || "studymate-demo.appspot.com", messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || "000000000000", appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || "1:000000000000:web:studymate" };
const app = getApps().length ? getApps()[0] : initializeApp(config);
export const auth = getAuth(app); export const googleProvider = new GoogleAuthProvider();
