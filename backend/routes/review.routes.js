import express from "express";
import reviewResumeController from "../controllers/review.controller.js";

const router = express.Router();

router.post("/analyze", reviewResumeController);

export default router;