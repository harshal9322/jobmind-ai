import extractResumeText from "../utils/pdf.js";
import analyzeResume from "../services/resume.service.js";
import searchJobs from "../services/search.service.js";

export async function uploadResume(req, res) {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please upload a resume.",
      });
    }

    // extract text from pdf/docx

    const resumeText = await extractResumeText(req.file);

    // analyze resume using gemini

    const result = await analyzeResume(resumeText);

    return res.json({
      success: true,
      resume: result.resume,
      plan: result.plan,
    });
  } catch (error) {
    console.error("Resume Upload Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to analyze resume",
    });
  }
}

export async function searchResumeJobs(req, res) {
  try {
    const { location, plan } = req.body;

    const jobs = await searchJobs({
      location,
      plan,
    });

    return res.json({
      success: true,
      jobs,
    });
  } catch (err) {
    console.error(err);

    return res.status(500).json({
      success: false,
      message: "Failed to search jobs",
    });
  }
}
