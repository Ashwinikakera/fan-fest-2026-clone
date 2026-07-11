import { Router } from "express";
import { z } from "zod";
import { createRegistration } from "../controllers/registrationController.js";
import { validate } from "../middleware/validate.js";

const schema = z.object({
  firstName: z.string().min(1, "First name is required").max(80),
  lastName: z.string().min(1, "Last name is required").max(80),
  email: z.string().email("Valid email is required"),
  phone: z.string().max(40).optional().or(z.literal("")),
  country: z.string().min(1, "Country is required"),
  city: z.string().max(80).optional().or(z.literal("")),
  handle: z.string().min(1, "Creator handle is required"),
  niche: z.string().min(1, "Content niche is required"),
  platforms: z.array(z.string()).min(1, "Select at least one platform"),
  followerRange: z.string().min(1, "Follower range is required"),
  viewRange: z.string().optional().or(z.literal("")),
  profileLink: z.string().min(1, "Profile link is required"),
  socialLinks: z.string().optional().or(z.literal("")),
  interests: z.array(z.string()).optional().default([]),
  bio: z.string().min(20, "Tell us a little more about yourself"),
  experience: z.string().optional().or(z.literal("")),
  referral: z.string().optional().or(z.literal("")),
  terms: z.literal(true, { errorMap: () => ({ message: "Terms must be accepted" }) }),
  mediaConsent: z.boolean().optional().default(false),
  updates: z.boolean().optional().default(false)
});

const router = Router();
router.post("/", validate(schema), createRegistration);

export default router;
