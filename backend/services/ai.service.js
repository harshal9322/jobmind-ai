import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
dotenv.config();

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
});

async function expandQuery(query) {
    const prompt = `
You are an expert AI job search planner.

Your task is to understand the user's job search intent.

Return ONLY valid JSON.

Schema:

{
  "query": "",
  "location": "",
  "geoId": "",
  "experience": "",
  "remote": false,
  "keywords": []
}

Rules:

1. Extract the primary job title.
2. Extract the location if provided.
3. Return the LinkedIn geoId for the location.
4. If no location is provided, geoId should be "".
5. Experience must be one of:
   fresher, internship, entry, associate, mid, director, executive
6. remote must be true or false.
7. Return ONLY JSON.
8. No markdown.
9. No explanation.

Examples:

User: MERN Stack Developer Pune

{
  "query": "MERN Stack Developer",
  "location": "Pune, Maharashtra, India",
  "geoId": "114806696",
  "experience": "fresher",
  "remote": false,
  "keywords": ["MERN Stack Developer"]
}

User: React Developer Bangalore Remote

{
  "query": "React Developer",
  "location": "Bengaluru, Karnataka, India",
  "geoId": "<linkedin geoId>",
  "experience": "fresher",
  "remote": true,
  "keywords": ["React Developer"]
}

User Query:
${query}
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
        console.error("Raw Gemini Response:", response.text);
        throw error;
    }
}

export default expandQuery;