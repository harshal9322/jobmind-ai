import reviewResume from "../services/review.service.js";

async function reviewResumeController(req, res) {
    try {
        const { resume } = req.body;

        if (!resume) {
            return res.status(400).json({
                success: false,
                message: "Resume data is required.",
            });
        }

        const review = await reviewResume(resume);

        return res.status(200).json({
            success: true,
            review,
        });
    } catch (error) {
        console.error("Review Controller Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to review resume.",
        });
    }
}

export default reviewResumeController;