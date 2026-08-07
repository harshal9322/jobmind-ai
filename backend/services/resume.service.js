import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

async function analyzeResume(resumeText) {
  const prompt = `
You are an expert technical recruiter.

Analyze the following resume.

Return ONLY valid JSON.

Schema:

{
  "resume": {
    "name": "",
    "email": "",
    "phone": "",
    "experience": "",
    "education": [],
    "skills": {
      "languages": [],
      "frameworks": [],
      "databases": [],
      "tools": [],
      "cloud": [],
      "other": []
    },
    "projects": [],
    "certifications": [],
    "preferredRoles": [],
    "summary": ""
  },

  "plan": {
    "linkedInQuery": "",
    "naukriQuery":"",
    "experience": "",
    "remote": false,
  }
}

Rules:

1. Never invent information.
2. preferredRoles should contain the best suited job roles.
3. The name may appear as a single concatenated word (e.g. "HARSHALPATIL"). Extract it with proper spacing between first name and surname (e.g. "HARSHAL PATIL" or "Harshal Patil").
4. Return ONLY JSON.

Resume:

${resumeText}
`;

  const response = await ai.models.generateContent({
    model: "gemini-3.6-flash",
    contents: prompt,
  });

  const cleaned = response.text
    .replace(/```json/g, "")
    .replace(/```/g, "")
    .trim();

  const result = JSON.parse(cleaned);

  result.plan.linkedInQuery = result.resume.preferredRoles
    .slice(0, 4)
    .map((role) => `${role}`) //search only top 4
    .join(" OR ");

  result.plan.naukriQuery = result.resume.preferredRoles
    .slice(0, 4)
    .map((role) => role.toLowerCase().replace(/[()]/g, "").replace(/\s+/g, "-")) //search only top 4
    .join("-or-");

  return result;
}

export default analyzeResume;
