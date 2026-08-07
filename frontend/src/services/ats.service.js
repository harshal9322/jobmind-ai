import axios from "axios";

const API = axios.create({
    baseURL: import.meta.env.VITE_API_URL || "/",
});

export async function analyzeATS(resume) {
    const { data } = await API.post("/api/ats/analyze", {
        resume,
    });

    return data;
}