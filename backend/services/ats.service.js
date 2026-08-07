import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
dotenv.config();

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
});
async function analyzeATS(resume) {
    const prompt = `
You are an expert ATS (Applicant Tracking System) resume evaluator.

Analyze the following resume and return ONLY valid JSON.

Resume:
${JSON.stringify(resume, null, 2)}

Return JSON in exactly this format:

{
  "overallScore": number,
  "categories": {
    "formatting": number,
    "skills": number,
    "experience": number,
    "projects": number,
    "keywords": number
  },
  "strengths": [
    "string"
  ],
  "improvements": [
    "string"
  ],
  "summary": "string"
}

Rules:
- overallScore must be between 0 and 100.
- Every category score must be between 0 and 100.
- Give exactly 4 strengths.
- Give exactly 4 improvements.
- Summary should be 2-3 sentences.
- Return ONLY JSON.
- Do not use markdown.
- Do not wrap the response inside \`\`\`.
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

        return JSON.parse(cleanedText);

    } catch (error) {
        console.log("GEMINI ERROR :-", response.text);

        throw error;
    }
}

export default analyzeATS;