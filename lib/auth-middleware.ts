import { NextResponse } from "next/server";
import { requireUser } from "./firebase-admin";
import { connectDB } from "./mongodb";
import { error } from "./api";

export type AuthenticatedRequest = Request & {
  user: {
    uid: string;
    email?: string;
    name?: string;
    [key: string]: any;
  };
};

export function withAuth(
  handler: (request: AuthenticatedRequest, context: any) => Promise<Response>
) {
  return async (request: Request, context: any) => {
    try {
      const decodedToken = await requireUser(request);
      await connectDB();
      
      const authRequest = request as AuthenticatedRequest;
      authRequest.user = decodedToken;
      
      return await handler(authRequest, context);
    } catch (err: any) {
      console.error("Auth middleware error:", err);
      return error(err.message || "Unauthorized access", 401);
    }
  };
}
