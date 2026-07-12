import { NextResponse } from "next/server";
import { withAuth, AuthenticatedRequest } from "@/lib/auth-middleware";
import { error, aiError } from "@/lib/api";
import { clipText, generateText, cleanAndParseJSON } from "@/lib/gemini";
import { FLASHCARD_PROMPT } from "@/lib/prompts";
import NoteSet from "@/models/NoteSet";
import Flashcard from "@/models/Flashcard";

interface FlashcardAI {
  front: string;
  back: string;
}

export const POST = withAuth(async (request: AuthenticatedRequest) => {
  try {
    const { noteId } = await request.json();
    if (!noteId) return error("Note ID is required");

    const note = await NoteSet.findOne({ _id: noteId, userId: request.user.uid });
    if (!note) return error("Note set not found", 404);

    let data: { flashcards: FlashcardAI[] } | null = null;
    let errorOccurred = null;

    // Retry once if parsing or validation fails
    for (let attempt = 1; attempt <= 2; attempt++) {
      try {
        const raw = await generateText(FLASHCARD_PROMPT(clipText(note.originalText)));
        data = cleanAndParseJSON<{ flashcards: FlashcardAI[] }>(raw);

        if (
          data &&
          Array.isArray(data.flashcards) &&
          data.flashcards.length >= 10 &&
          data.flashcards.every(
            (c) =>
              typeof c.front === "string" &&
              c.front.trim().length > 0 &&
              typeof c.back === "string" &&
              c.back.trim().length > 0
          )
        ) {
          break; // Success, exit retry loop
        } else {
          throw new Error("JSON structure validation failed");
        }
      } catch (err) {
        errorOccurred = err;
        console.warn(`Flashcard generation attempt ${attempt} failed:`, err);
      }
    }

    if (!data || !data.flashcards || data.flashcards.length < 10) {
      throw new Error(
        errorOccurred instanceof Error
          ? errorOccurred.message
          : "AI returned an invalid flashcard structure. Please retry."
      );
    }

    // Map AI response to the DB schema
    const formattedCards = data.flashcards.map((c) => ({
      front: c.front.trim(),
      back: c.back.trim(),
      status: "new" as const,
    }));

    // Update or create the Flashcard document
    const flashcardDoc = await Flashcard.findOneAndUpdate(
      { noteSetId: note._id },
      { $set: { cards: formattedCards } },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );

    return NextResponse.json({ flashcards: flashcardDoc.cards });
  } catch (err) {
    return aiError(err);
  }
});
