import { NextResponse } from "next/server";
import { withAuth, AuthenticatedRequest } from "@/lib/auth-middleware";
import { error, aiError } from "@/lib/api";
import { clipText, generateText } from "@/lib/gemini";
import { SUMMARY_PROMPT } from "@/lib/prompts";
import NoteSet from "@/models/NoteSet";

export const POST = withAuth(async (request: AuthenticatedRequest) => {
  try {
    const { noteId } = await request.json();
    if (!noteId) return error("Note ID is required");

    const note = await NoteSet.findOne({ _id: noteId, userId: request.user.uid });
    if (!note) return error("Note set not found", 404);

    const prompt = SUMMARY_PROMPT(clipText(note.originalText));
    const summary = await generateText(prompt);

    note.summary = summary;
    await note.save();

    return NextResponse.json({ summary });
  } catch (err) {
    return aiError(err);
  }
});
