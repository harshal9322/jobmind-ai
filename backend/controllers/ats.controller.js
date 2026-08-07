import analyzeATS from "../services/ats.service.js"
async function analyzeATSController(req, res) {
    try {
        const { resume } = req.body;

        if (!resume) {
            return res.status(400).json({
                success: false,
                message: "Resume data is required.",
            });
        }

        const analysis = await analyzeATS(resume);

        res.json({
            success: true,
            analysis,
        });
    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: "Failed to analyze ATS.",
        });
    }
}

export default analyzeATSController;