import { NextResponse } from "next/server";
import { withAuth, AuthenticatedRequest } from "@/lib/auth-middleware";
import User from "@/models/User";

export const POST = withAuth(async (request: AuthenticatedRequest) => {
  const { uid, name, email, firebase } = request.user;
  const authProvider = firebase?.sign_in_provider || "password";

  const dbUser = await User.findOneAndUpdate(
    { firebaseUid: uid },
    {
      firebaseUid: uid,
      name: name || email?.split("@")[0] || "Student",
      email: email || "",
      authProvider: authProvider,
    },
    { upsert: true, new: true }
  );

  return NextResponse.json({ success: true, user: dbUser });
});
