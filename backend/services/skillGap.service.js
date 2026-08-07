import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
})

async function AnalyzeskillGap(resume) {
    const prompt = `You are an expert AI career coach.

Analyze the following resume and identify the candidate's skill gaps.

Resume:
${JSON.stringify(resume, null, 2)}

Return ONLY valid JSON.

{
  "targetRole": "string",
  "currentLevel": "Beginner | Intermediate | Advanced",

  "missingSkills": [
    {
      "name": "string",
      "importance": "High | Medium | Low",
      "reason": "string"
    }
  ],

  "learningRoadmap": [
    {
      "step": 1,
      "title": "string",
      "description": "string"
    }
  ],

  "recommendedProjects": [
    "string"
  ],

  "estimatedPreparation": "string",

  "summary": "string"
}

Rules:
- Return ONLY JSON.
- No markdown.
- No code blocks.
- Recommend exactly 5 missing skills.
- Recommend exactly 4 roadmap steps.
- Recommend exactly 3 projects.
- Summary should be 2-3 sentences.
`;

    const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: prompt,
    });

    try {
        const cleanedText = response.text
            .replace(/```json/g, "")
            .replace(/```/g, "")
            .trim();

        return JSON.parse(cleanedText)
    } catch (error) {
        console.log(response.text);
        throw error;
    }
}

export default AnalyzeskillGap;