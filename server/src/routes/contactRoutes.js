import { Router } from "express";
import { z } from "zod";
import { createContact } from "../controllers/contactController.js";
import { validate } from "../middleware/validate.js";

const schema = z.object({
  name: z.string().min(1, "Name is required").max(100),
  email: z.string().email("Valid email is required"),
  message: z.string().min(10, "Message must be at least 10 characters").max(2000)
});

const router = Router();
router.post("/", validate(schema), createContact);

export default router;
