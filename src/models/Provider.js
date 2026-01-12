import mongoose from "mongoose";

const providerSchema = new mongoose.Schema(
  {
    // Personal Info
    name: { type: String, required: true },
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phone: { type: String, required: true },

    // Business Info
    businessName: String,
    category: { type: String, required: true },
    subCategory: { type: String, required: true },
    experience: { type: String, required: true },

    // Location
    location: { type: String, required: true },
    state: { type: String, required: true },
    city: { type: String, required: true },
    address: String,

    // Service Details
    description: { type: String, required: true },
    services: [String],

    // ✅ Pricing (user input)
    pricing: {
      type: {
        type: String,
        enum: ["fixed", "hourly", "negotiable"],
        default: "fixed",
      },
      amount: { type: Number },
      currency: { type: String, default: "NGN" },
    },

    // ✅ Rating (REAL)
    rating: {
      average: { type: Number, min: 0, max: 5, default: 0 },
      count: { type: Number, default: 0 },
    },

    // Availability
    availability: {
      monday: { available: Boolean, from: String, to: String },
      tuesday: { available: Boolean, from: String, to: String },
      wednesday: { available: Boolean, from: String, to: String },
      thursday: { available: Boolean, from: String, to: String },
      friday: { available: Boolean, from: String, to: String },
      saturday: { available: Boolean, from: String, to: String },
      sunday: { available: Boolean, from: String, to: String },
    },

    // Status
    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },

    // ✅ Image optional
    profileImage: { type: String, default: null },

    // Sensitive
    idDocument: String,
  },
  { timestamps: true }
);

// ✅ Indexes for speed
providerSchema.index({ status: 1, createdAt: -1 });
providerSchema.index({ name: "text", category: "text", location: "text" });

const Provider =
  mongoose.models.Provider || mongoose.model("Provider", providerSchema);

export default Provider;
