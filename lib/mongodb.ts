import mongoose from "mongoose";
declare global { var mongooseCache: { conn: typeof mongoose | null; promise: Promise<typeof mongoose> | null } | undefined; }
const cache = global.mongooseCache || (global.mongooseCache = { conn: null, promise: null });
export async function connectDB() { const uri = process.env.MONGODB_URI; if (!uri) throw new Error("Database is not configured. Add MONGODB_URI to .env.local and restart the server."); if (cache.conn) return cache.conn; if (!cache.promise) cache.promise = mongoose.connect(uri); cache.conn = await cache.promise; return cache.conn; }
