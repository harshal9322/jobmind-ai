import express from "express";
import analyzeSkillGapController from "../controllers/skillGap.controller.js";

const router = express.Router();

router.post("/analyze", analyzeSkillGapController);

export default router;