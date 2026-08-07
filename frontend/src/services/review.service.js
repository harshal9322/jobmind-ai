import axios from "axios";

const API = axios.create({
    baseURL: import.meta.env.VITE_API_URL || "/",
});

export async function reviewResume(resume) {
    const { data } = await API.post("/api/review/analyze", {
        resume,
    });

    return data;
}