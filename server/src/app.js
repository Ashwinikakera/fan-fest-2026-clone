import cors from "cors";
import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import contactRoutes from "./routes/contactRoutes.js";
import registrationRoutes from "./routes/registrationRoutes.js";
import { env } from "./config/env.js";
import { errorHandler, notFound } from "./middleware/errorMiddleware.js";

const app = express();

app.use(helmet());
app.use(cors({ origin: env.clientOrigin, credentials: true }));
app.use(express.json({ limit: "1mb" }));
app.use(morgan("dev"));

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, service: "FanFest 2026 API" });
});

app.use("/api/registrations", registrationRoutes);
app.use("/api/contact", contactRoutes);
app.use(notFound);
app.use(errorHandler);

export default app;
