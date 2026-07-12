import { NextResponse } from "next/server";
import { withAuth, AuthenticatedRequest } from "@/lib/auth-middleware";
import { error } from "@/lib/api";
import NoteSet from "@/models/NoteSet";
import Quiz from "@/models/Quiz";
import Flashcard from "@/models/Flashcard";

export const GET = withAuth(async (request: AuthenticatedRequest, { params }: { params: { id: string } }) => {
  const note = (await NoteSet.findOne({ _id: params.id, userId: request.user.uid }).lean()) as any;
  
  if (!note) {
    return error("Note set not found", 404);
  }

  const [quiz, flashcardDoc] = (await Promise.all([
    Quiz.findOne({ noteSetId: note._id }).lean(),
    Flashcard.findOne({ noteSetId: note._id }).lean(),
  ])) as [any, any];

  return NextResponse.json({
    note: {
      ...note,
      quiz: quiz || null,
      flashcards: flashcardDoc ? flashcardDoc.cards : [],
    },
  });
});

export const DELETE = withAuth(async (request: AuthenticatedRequest, { params }: { params: { id: string } }) => {
  const note = (await NoteSet.findOneAndDelete({ _id: params.id, userId: request.user.uid })) as any;
  
  if (!note) {
    return error("Note set not found", 404);
  }

  await Promise.all([
    Quiz.deleteOne({ noteSetId: note._id }),
    Flashcard.deleteOne({ noteSetId: note._id }),
  ]);

  return NextResponse.json({ success: true });
});
