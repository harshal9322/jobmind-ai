import generateEmail from "../services/email.service.js";

async function generateEmailController(req, res) {
    try {
        const { resume, jobDescription } = req.body;

        if (!resume) {
            return res.status(400).json({
                success: false,
                message: "Resume data is required.",
            });
        }

        const email = await generateEmail({ resume, jobDescription });

        return res.status(200).json({
            success: true,
            email,
        });
    } catch (error) {
        console.error("Email Controller Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to generate email.",
        });
    }
}

export default generateEmailController;
