import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
});

async function rankJobs(plan, jobs) {
    if (!jobs.length) return [];

    // Send only the information Gemini needs
    const compactJobs = jobs.map((job, index) => ({
        id: index,
        title: job.title,
        location: job.location,
        experience: job.experience || "",
        posted: job.posted || "",
    }));

    const prompt = `
Rank these jobs.
User:
Query: ${plan.query}
Location: ${plan.location}
Experience: ${plan.experience}

Return ONLY JSON:

[
 {
  "id":0,
  "score":95,
  "match":"Excellent",
  "reason":"Short reason"
 }
]

Ignore jobs below 50.

Jobs:
${JSON.stringify(compactJobs)}
`;

    const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: prompt,
    });

    try {
        const cleaned = response.text
            .replace(/```json/g, "")
            .replace(/```/g, "")
            .trim();

        const rankings = JSON.parse(cleaned);

        const rankedJobs = rankings
            .map(rank => ({
                ...jobs[rank.id],
                score: rank.score,
                match: rank.match,
                reason: rank.reason,
            }))
            .sort((a, b) => b.score - a.score);

        return rankedJobs;

    } catch (err) {
        console.error("Gemini Ranking Error:");
        console.log(response.text);

        // Fallback: return original jobs
        return jobs;
    }
}

export default rankJobs