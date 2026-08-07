import createApi from "./apiClient";

const API = createApi();

export async function generateEmail(resume, jobDescription = "") {
    const { data } = await API.post("/api/email/generate", {
        resume,
        jobDescription,
    });

    return data;
}
