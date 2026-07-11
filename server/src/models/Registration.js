import mongoose from "mongoose";

const registrationSchema = new mongoose.Schema(
  {
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    phone: String,
    country: { type: String, required: true },
    city: String,
    handle: { type: String, required: true },
    niche: { type: String, required: true },
    platforms: [String],
    followerRange: { type: String, required: true },
    viewRange: String,
    profileLink: { type: String, required: true },
    socialLinks: String,
    interests: [String],
    bio: { type: String, required: true },
    experience: String,
    referral: String,
    terms: { type: Boolean, required: true },
    mediaConsent: Boolean,
    updates: Boolean
  },
  { timestamps: true }
);

export default mongoose.model("Registration", registrationSchema);
