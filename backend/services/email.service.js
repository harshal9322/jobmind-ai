import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
});

async function generateEmail({ resume, jobDescription }) {
    const prompt = `
You are an expert professional email writer and career coach.

Write a ready-to-send application email to a company's HR / hiring team that markets the candidate based on their resume${jobDescription ? " and the provided job description" : ""}.

Resume:
${JSON.stringify(resume, null, 2)}
${jobDescription ? `\nJob Description:\n${jobDescription}` : ""}

Return ONLY valid JSON in exactly this format:

{
  "subject": "string",
  "greeting": "string",
  "body": "string",
  "closing": "string"
}

Rules:
- The candidate name in the resume may appear as a single concatenated word (e.g. "HARSHALPATIL"). Always write it with proper spacing and capitalization (e.g. "HARSHAL PATIL" or "Harshal Patil"). Use this formatted name in the body and closing.
- subject: short and attention-grabbing. Mention the role the candidate is applying for.
- greeting: "Dear Hiring Team" or "Dear [Company] Team" if the company is mentioned in the job description.
- body: exactly 2-3 short paragraphs. Open by introducing the candidate by name, highlight 2-4 of their most relevant skills, and reference notable projects or experience that match${jobDescription ? " the requirements in the job description" : ""}. Close the body with a polite call to action (invitation to discuss further). Only use details present in the resume, never invent experience, skills, or companies.
- closing: "Best regards,\\n[formatted candidate name]" followed by the candidate's email and phone from the resume if available.
- Return ONLY JSON.
- No markdown.
- No code blocks.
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
        console.log("EMAIL AI ERROR :-", response.text);
        throw error;
    }
}

export default generateEmail;
