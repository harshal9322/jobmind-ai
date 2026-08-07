import express from "express";
import multer from "multer";
import {
  uploadResume,
  searchResumeJobs,
} from "../controllers/resume.controller.js";

const router = express.Router();

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 4 * 1024 * 1024,
  },
});

router.post("/upload", upload.single("resume"), uploadResume);

router.post("/search-jobs", searchResumeJobs);

export default router;
