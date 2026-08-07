import analyzeATSController from "../controllers/ats.controller.js";
import express from "express";

const router = express.Router();

router.post("/analyze", analyzeATSController);

export default router;