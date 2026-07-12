import { getApps, initializeApp, cert } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
function adminAuth() { if (!getApps().length) { initializeApp({ credential: cert({ projectId: process.env.FIREBASE_PROJECT_ID, clientEmail: process.env.FIREBASE_CLIENT_EMAIL, privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n") }) }); } return getAuth(); }
export async function requireUser(request: Request) { const token = request.headers.get("authorization")?.replace("Bearer ", ""); if (!token) throw new Error("Authentication required"); return adminAuth().verifyIdToken(token); }
