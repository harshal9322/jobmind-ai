import analyzeSkillGap from "../services/skillGap.service.js";

async function analyzeSkillGapController(req, res) {
    try {
        const { resume } = req.body;

        if (!resume) {
            return res.status(400).json({
                success: false,
                message: "Resume data is required.",
            });
        }

        const skillGap = await analyzeSkillGap(resume);

        return res.status(200).json({
            success: true,
            skillGap,
        });
    } catch (error) {
        console.error("Skill Gap Controller Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to analyze skill gap.",
        });
    }
}

export default analyzeSkillGapController;