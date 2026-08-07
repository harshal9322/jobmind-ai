import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
});

async function reviewResume(resume) {
    const prompt = `
You are an expert technical recruiter and resume reviewer.

Review the following resume.

Resume:
${JSON.stringify(resume, null, 2)}

Return ONLY valid JSON.

{
  "overall": "string",

  "sections": [
    {
      "title": "Education",
      "rating": number,
      "feedback": "string"
    },
    {
      "title": "Skills",
      "rating": number,
      "feedback": "string"
    },
    {
      "title": "Projects",
      "rating": number,
      "feedback": "string"
    },
    {
      "title": "Experience",
      "rating": number,
      "feedback": "string"
    }
  ],

  "weaknesses": [
    "string"
  ],

  "suggestions": [
    "string"
  ]
}

Rules:

- Ratings must be between 1 and 10.
- Give exactly 4 sections.
- Give exactly 4 weaknesses.
- Give exactly 4 suggestions.
- Keep feedback concise.
- Return ONLY JSON.
`;

    const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
        },
    });

    try {
        const text =
            typeof response.text === "function"
                ? response.text()
                : response.text;

        return JSON.parse(text);
    } catch (err) {
        console.error("Review AI Error:", response.text);
        throw err;
    }
}

export default reviewResume;