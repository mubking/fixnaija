import mongoose from "mongoose";

const UserRoleSchema = new mongoose.Schema({
  user_id: { type: String, required: true },
  role: { type: String, required: true },
});

export default mongoose.models.UserRole || mongoose.model("UserRole", UserRoleSchema);
