import createApi from "./apiClient";

const API = createApi();

export async function analyzeATS(resume) {
    const { data } = await API.post("/api/ats/analyze", {
        resume,
    });

    return data;
}