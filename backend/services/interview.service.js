import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
});

export async function startInterview({ resume, level }) {
    const isMcq = level === "mcq";

    const prompt = `
You are an expert technical interviewer.

Prepare a practice interview for a candidate based on their resume.

Candidate resume:
${JSON.stringify(resume, null, 2)}

Mode: ${isMcq
        ? "Multiple choice (MCQ) test for beginners. Every question must have exactly 4 options and exactly one correct answer."
        : "Typing test. Open-ended questions the candidate answers by typing."}

Generate exactly 5 of the most common and most asked interview questions for this candidate's field, tailored to the skills and stack visible in their resume. Mix easy to moderate difficulty.

Return ONLY valid JSON:

{
  "questions": [
    {
      "topic": "string",
      "question": "string",
      "options": ["string", "string", "string", "string"]
    }
  ]
}

Rules:
- For mcq mode: "options" is required with exactly 4 choices, one of which is the correct answer.
- For typing mode: omit the "options" field.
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
        console.log("INTERVIEW START ERROR :-", response.text);
        throw error;
    }
}

export async function evaluateAnswer({ level, question, answer }) {
    const isMcq = level === "mcq";

    const prompt = `
You are an expert technical interviewer evaluating a candidate's answer in real time.

Mode: ${isMcq ? "MCQ" : "Typing test"}

Question:
${JSON.stringify(question, null, 2)}

Candidate's answer:
${answer}

Return ONLY valid JSON:

{
  "correct": boolean,
  "correctAnswer": "string",
  "score": number,
  "feedback": "string",
  "improvement": "string"
}

Rules:
- correct: for mcq mode, true if the chosen option is correct, otherwise false. For typing mode, omit or set to null.
- correctAnswer: for mcq mode, the correct option text. For typing mode, a short model/ideal answer.
- score: number between 0 and 10. For mcq mode use 10 when correct and 0 when incorrect.
- feedback: 1-3 encouraging sentences about what was good in the answer.
- improvement: 1-2 sentences about what was missed or how to improve.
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
        console.log("INTERVIEW EVALUATE ERROR :-", response.text);
        throw error;
    }
}
