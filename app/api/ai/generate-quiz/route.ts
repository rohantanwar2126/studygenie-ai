import { NextResponse } from "next/server";
import { withAuth, AuthenticatedRequest } from "@/lib/auth-middleware";
import { error, aiError } from "@/lib/api";
import { clipText, generateText, cleanAndParseJSON } from "@/lib/gemini";
import { QUIZ_PROMPT } from "@/lib/prompts";
import NoteSet from "@/models/NoteSet";
import Quiz from "@/models/Quiz";

interface QuizQuestionAI {
  question: string;
  options: string[];
  correctAnswerIndex: number;
}

export const POST = withAuth(async (request: AuthenticatedRequest) => {
  try {
    const { noteId } = await request.json();
    if (!noteId) return error("Note ID is required");

    const note = await NoteSet.findOne({ _id: noteId, userId: request.user.uid });
    if (!note) return error("Note set not found", 404);

    let data: { questions: QuizQuestionAI[] } | null = null;
    let errorOccurred = null;

    // Retry once if parsing or validation fails
    for (let attempt = 1; attempt <= 2; attempt++) {
      try {
        const raw = await generateText(QUIZ_PROMPT(clipText(note.originalText)));
        data = cleanAndParseJSON<{ questions: QuizQuestionAI[] }>(raw);
        
        // Validate the structure
        if (
          data &&
          Array.isArray(data.questions) &&
          data.questions.length === 10 &&
          data.questions.every(
            (q) =>
              typeof q.question === "string" &&
              q.question.trim().length > 0 &&
              Array.isArray(q.options) &&
              q.options.length === 4 &&
              q.options.every((opt) => typeof opt === "string" && opt.trim().length > 0) &&
              typeof q.correctAnswerIndex === "number" &&
              Number.isInteger(q.correctAnswerIndex) &&
              q.correctAnswerIndex >= 0 &&
              q.correctAnswerIndex <= 3
          )
        ) {
          break; // Success, exit retry loop
        } else {
          throw new Error("JSON structure validation failed");
        }
      } catch (err) {
        errorOccurred = err;
        console.warn(`Quiz generation attempt ${attempt} failed:`, err);
      }
    }

    if (!data || !data.questions || data.questions.length !== 10) {
      throw new Error(
        errorOccurred instanceof Error
          ? errorOccurred.message
          : "AI returned an invalid quiz structure. Please retry."
      );
    }

    // Save to database, maintaining the scoreHistory if the quiz already exists
    const quiz = await Quiz.findOneAndUpdate(
      { noteSetId: note._id },
      { $set: { questions: data.questions } },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );

    return NextResponse.json({ quiz });
  } catch (err) {
    return aiError(err);
  }
});
