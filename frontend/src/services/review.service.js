import createApi from "./apiClient";

const API = createApi();

export async function reviewResume(resume) {
    const { data } = await API.post("/api/review/analyze", {
        resume,
    });

    return data;
}