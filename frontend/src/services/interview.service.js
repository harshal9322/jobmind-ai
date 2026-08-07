import axios from "axios";

const API = axios.create({
    baseURL: import.meta.env.VITE_API_URL || "/",
});

export async function startInterview(resume, level) {
    const { data } = await API.post("/api/interview/start", {
        resume,
        level,
    });

    return data;
}

export async function answerInterview(level, question, answer) {
    const { data } = await API.post("/api/interview/answer", {
        level,
        question,
        answer,
    });

    return data;
}
