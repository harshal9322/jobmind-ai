import express from "express";
import generateEmailController from "../controllers/email.controller.js";

const router = express.Router();

router.post("/generate", generateEmailController);

export default router;
