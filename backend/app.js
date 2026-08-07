import express from "express";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();

import jobRoutes from "./routes/jobs.route.js";
import resumeRoutes from "./routes/resume.routes.js";
import atsRoutes from "./routes/ats.routes.js";
import reviewRoutes from "./routes/review.routes.js";
import skillGapRoutes from "./routes/skillGap.routes.js";
import emailRoutes from "./routes/email.routes.js";
import interviewRoutes from "./routes/interview.routes.js";
import errorHandler from "./middlewares/error.middleware.js";

const app = express();

const allowedOrigins = (process.env.CORS_ORIGIN || "")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: allowedOrigins.length
      ? allowedOrigins
      : true,
    credentials: true,
  }),
);
app.use(express.json());

app.use("/api/jobs", jobRoutes);
app.use("/api/resume", resumeRoutes);
app.use("/api/ats", atsRoutes);
app.use("/api/review", reviewRoutes);
app.use("/api/skill-gap", skillGapRoutes);
app.use("/api/email", emailRoutes);
app.use("/api/interview", interviewRoutes);

app.get("/", (req, res) => {
  res.send("JobMind AI API Running");
});

app.use(errorHandler);

export default app;
