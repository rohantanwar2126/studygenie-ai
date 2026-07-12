import { Schema, model, models } from "mongoose";
const UserSchema = new Schema({ firebaseUid: { type: String, required: true, unique: true }, name: String, email: { type: String, required: true }, authProvider: String }, { timestamps: { createdAt: true, updatedAt: false } });
export default models.User || model("User", UserSchema);
