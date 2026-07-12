import { NextResponse } from "next/server";
import { withAuth, AuthenticatedRequest } from "@/lib/auth-middleware";
import { error } from "@/lib/api";
import Flashcard from "@/models/Flashcard";
import NoteSet from "@/models/NoteSet";

export const PATCH = withAuth(async (request: AuthenticatedRequest, { params }: { params: { id: string } }) => {
  try {
    const { status } = await request.json();

    if (!["know", "review"].includes(status)) {
      return error("Invalid card status (must be 'know' or 'review')");
    }

    // Find the Flashcard document containing this subdocument card ID
    const flashcardDoc = await Flashcard.findOne({ "cards._id": params.id });
    if (!flashcardDoc) {
      return error("Flashcard not found", 404);
    }

    // Verify parent NoteSet ownership
    const ownsNote = await NoteSet.exists({ _id: flashcardDoc.noteSetId, userId: request.user.uid });
    if (!ownsNote) {
      return error("Unauthorized access to this flashcard", 403);
    }

    // Perform subdocument array update
    await Flashcard.updateOne(
      { _id: flashcardDoc._id, "cards._id": params.id },
      { $set: { "cards.$.status": status } }
    );

    return NextResponse.json({ success: true, status });
  } catch (err: any) {
    return error(err.message || "Failed to update flashcard status", 400);
  }
});
