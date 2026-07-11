import mongoose from "mongoose";
import Contact from "../models/Contact.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const createContact = asyncHandler(async (req, res) => {
  let saved = null;
  if (mongoose.connection.readyState === 1) {
    saved = await Contact.create(req.body);
  }

  res.status(201).json({
    message: "Message received.",
    id: saved?._id || null
  });
});
