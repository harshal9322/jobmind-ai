import { startInterview, evaluateAnswer } from "../services/interview.service.js";

export async function startInterviewController(req, res) {
    try {
        const { resume, level } = req.body;

        if (!resume) {
            return res.status(400).json({
                success: false,
                message: "Resume data is required.",
            });
        }

        if (!level || !["mcq", "typing"].includes(level)) {
            return res.status(400).json({
                success: false,
                message: "Level must be 'mcq' or 'typing'.",
            });
        }

        const result = await startInterview({ resume, level });

        return res.status(200).json({
            success: true,
            level,
            questions: result.questions,
        });
    } catch (error) {
        console.error("Interview Start Controller Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to start interview.",
        });
    }
}

export async function answerInterviewController(req, res) {
    try {
        const { level, question, answer } = req.body;

        if (!level || !["mcq", "typing"].includes(level)) {
            return res.status(400).json({
                success: false,
                message: "Level must be 'mcq' or 'typing'.",
            });
        }

        if (!question) {
            return res.status(400).json({
                success: false,
                message: "Question data is required.",
            });
        }

        if (!answer) {
            return res.status(400).json({
                success: false,
                message: "Answer is required.",
            });
        }

        const result = await evaluateAnswer({ level, question, answer });

        return res.status(200).json({
            success: true,
            result,
        });
    } catch (error) {
        console.error("Interview Answer Controller Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to evaluate answer.",
        });
    }
}
