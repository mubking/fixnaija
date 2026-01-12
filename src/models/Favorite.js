import mongoose from "mongoose";

const favoriteSchema = new mongoose.Schema({
  userEmail: { type: String, required: true },
  providerId: { type: mongoose.Schema.Types.ObjectId, ref: "Provider", required: true },
});

export default mongoose.models.Favorite || mongoose.model("Favorite", favoriteSchema);
