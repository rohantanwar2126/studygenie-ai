import { NextResponse } from "next/server";
import { withAuth, AuthenticatedRequest } from "@/lib/auth-middleware";
import { error } from "@/lib/api";
import NoteSet from "@/models/NoteSet";
import Quiz from "@/models/Quiz";

export const POST = withAuth(async (request: AuthenticatedRequest, { params }: { params: { id: string } }) => {
  try {
    const { score, totalQuestions } = await request.json();

    if (typeof score !== "number" || typeof totalQuestions !== "number") {
      return error("Invalid score or totalQuestions parameters");
    }

    // Verify user owns the NoteSet
    const note = await NoteSet.findOne({ _id: params.id, userId: request.user.uid });
    if (!note) {
      return error("Associated Note set not found or unauthorized", 404);
    }

    const quiz = await Quiz.findOneAndUpdate(
      { noteSetId: note._id },
      {
        $push: {
          scoreHistory: {
            score,
            totalQuestions,
            date: new Date(),
          },
        },
      },
      { new: true, upsert: true }
    );

    return NextResponse.json({ success: true, scoreHistory: quiz.scoreHistory });
  } catch (err: any) {
    return error(err.message || "Failed to submit quiz score", 400);
  }
});
