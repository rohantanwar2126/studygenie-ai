import { NextResponse } from "next/server";
import { withAuth, AuthenticatedRequest } from "@/lib/auth-middleware";
import NoteSet from "@/models/NoteSet";
import Quiz from "@/models/Quiz";

export const GET = withAuth(async (request: AuthenticatedRequest) => {
  const notes = await NoteSet.find({ userId: request.user.uid })
    .sort({ createdAt: -1 })
    .lean();

  const noteIds = notes.map((n) => n._id);
  const quizzes = await Quiz.find({ noteSetId: { $in: noteIds } }).lean();
  const quizMap = new Map(quizzes.map((q) => [String(q.noteSetId), q]));

  const formattedNotes = notes.map((note) => ({
    ...note,
    quiz: quizMap.get(String(note._id)) || null,
  }));

  return NextResponse.json({ notes: formattedNotes });
});
