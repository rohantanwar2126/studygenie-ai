import { Schema, model, models } from "mongoose";
const NoteSetSchema = new Schema({ userId: { type: String, required: true, index: true }, title: { type: String, required: true }, originalText: { type: String, required: true }, summary: String }, { timestamps: { createdAt: true, updatedAt: false } });
export default models.NoteSet || model("NoteSet", NoteSetSchema);
