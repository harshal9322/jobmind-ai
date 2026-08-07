import axios from "axios";

const API = axios.create({
    baseURL: import.meta.env.VITE_API_URL || "/",
});

export async function generateEmail(resume, jobDescription = "") {
    const { data } = await API.post("/api/email/generate", {
        resume,
        jobDescription,
    });

    return data;
}
