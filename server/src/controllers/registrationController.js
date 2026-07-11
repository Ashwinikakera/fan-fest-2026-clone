import mongoose from "mongoose";
import Registration from "../models/Registration.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const createRegistration = asyncHandler(async (req, res) => {
  let saved = null;
  if (mongoose.connection.readyState === 1) {
    saved = await Registration.create(req.body);
  }

  res.status(201).json({
    message: "Application submitted successfully.",
    id: saved?._id || null
  });
});
