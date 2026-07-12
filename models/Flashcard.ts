import { Schema, model, models } from "mongoose";

const FlashcardSchema = new Schema(
  {
    noteSetId: { type: Schema.Types.ObjectId, ref: "NoteSet", required: true, unique: true },
    cards: [
      {
        front: { type: String, required: true },
        back: { type: String, required: true },
        status: { type: String, enum: ["new", "know", "review"], default: "new" },
      },
    ],
  },
  { timestamps: true }
);

export default models.Flashcard || model("Flashcard", FlashcardSchema);
