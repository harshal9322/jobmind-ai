import axios from "axios";

const API = axios.create({
    baseURL: import.meta.env.VITE_API_URL || "/",
});

export async function analyzeSkillGap(resume) {
    const { data } = await API.post("/api/skill-gap/analyze", {
        resume,
    });

    return data;
}