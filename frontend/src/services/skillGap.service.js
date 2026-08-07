import createApi from "./apiClient";

const API = createApi();

export async function analyzeSkillGap(resume) {
    const { data } = await API.post("/api/skill-gap/analyze", {
        resume,
    });

    return data;
}