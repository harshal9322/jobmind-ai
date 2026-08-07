import generateText from "./gemini.js";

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

    const responseText = await generateText({
        model: "gemini-3.6-flash",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
        },
    });

    try {
        return JSON.parse(responseText);
    } catch (err) {
        console.error("Review AI Error:", responseText);
        throw err;
    }
}

export default reviewResume;