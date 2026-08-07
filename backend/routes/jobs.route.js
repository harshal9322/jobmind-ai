import express from "express";
import search from "../controllers/jobs.controller.js"
import expandQuery from "../services/ai.service.js";

const router = express.Router();

router.post("/search", search);

export default router;