import { Schema, model, models } from "mongoose";

const QuizSchema = new Schema(
  {
    noteSetId: { type: Schema.Types.ObjectId, ref: "NoteSet", required: true, unique: true },
    questions: [
      {
        question: { type: String, required: true },
        options: { type: [String], required: true },
        correctAnswerIndex: { type: Number, required: true },
      },
    ],
    scoreHistory: [
      {
        score: { type: Number, required: true },
        totalQuestions: { type: Number, required: true },
        date: { type: Date, default: Date.now },
      },
    ],
  },
  { timestamps: true }
);

export default models.Quiz || model("Quiz", QuizSchema);
