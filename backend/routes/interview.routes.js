import express from "express";
import {
    startInterviewController,
    answerInterviewController,
} from "../controllers/interview.controller.js";

const router = express.Router();

router.post("/start", startInterviewController);

router.post("/answer", answerInterviewController);

export default router;
