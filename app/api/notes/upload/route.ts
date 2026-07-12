import { NextResponse } from "next/server";
import pdf from "pdf-parse";
import { withAuth, AuthenticatedRequest } from "@/lib/auth-middleware";
import { error } from "@/lib/api";
import { clipText, generateText } from "@/lib/gemini";
import { SUMMARY_PROMPT } from "@/lib/prompts";
import NoteSet from "@/models/NoteSet";

export const runtime = "nodejs";

export const POST = withAuth(async (request: AuthenticatedRequest) => {
  const form = await request.formData();
  const title = String(form.get("title") || "Untitled notes").trim().slice(0, 120);
  let text = String(form.get("text") || "").trim();
  const file = form.get("file");

  if (file instanceof File && file.size) {
    if (file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) {
      return error("Only PDF files are supported.");
    }
    if (file.size > 10 * 1024 * 1024) {
      return error("PDF must be 10MB or smaller.");
    }
    try {
      const arrayBuffer = await file.arrayBuffer();
      const parsedPdf = await pdf(Buffer.from(arrayBuffer));
      text = parsedPdf.text.trim();
    } catch (err) {
      console.error("PDF parsing failed:", err);
      return error("This PDF could not be read. Please upload a valid text-based PDF.");
    }
  }

  if (text.length < 200) {
    return error("Please upload a PDF or paste at least 200 characters of text.");
  }

  // Create the NoteSet document
  const note = await NoteSet.create({
    userId: request.user.uid,
    title,
    originalText: text,
  });

  // Automatically trigger summary generation on upload
  try {
    const summary = await generateText(SUMMARY_PROMPT(clipText(text)));
    note.summary = summary;
    await note.save();
  } catch (err) {
    console.error("AI summary generation failed on upload:", err);
    // Even if summary generation fails initially, we keep the note so the user can try again on the note page
  }

  return NextResponse.json({ id: note._id });
});
