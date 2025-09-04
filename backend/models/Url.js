import mongoose from "mongoose";

const UrlSchema = new mongoose.Schema(
  {
    longUrl: { type: String, required: true, trim: true },
    shortCode: { type: String, required: true, unique: true, index: true },
    createdAt: { type: Date, default: Date.now },
    expiresAt: { type: Date, required: true }, 
  },
  { versionKey: false }
);
UrlSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export default mongoose.model("Url", UrlSchema);
