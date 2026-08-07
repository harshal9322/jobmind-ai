import searchJobs from "../services/search.service.js";

async function search(req, res) {
    try {
        const { query } = req.body;

        if (!query || !query.trim()) {
            return res.status(400).json({
                success: false,
                message: "Search query is required",
            });
        }

        const jobs = await searchJobs({ userQuery: query });

        return res.json({
            success: true,
            jobs,
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Something went wrong",
        });
    }
}

export default search;