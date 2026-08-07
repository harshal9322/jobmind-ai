import createApi from "./apiClient";

const API = createApi();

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
