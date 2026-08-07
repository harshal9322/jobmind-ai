import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
});

const MAX_RETRY_DELAY = 120000;
const RETRYABLE_STATUSES = [429, 500, 503];

function getGoogleBody(error) {
    try {
        const parsed = JSON.parse(error?.message || "");
        return parsed?.error ?? parsed ?? {};
    } catch {
        return {};
    }
}

function getStatus(error) {
    if (!error) return 0;

    const body = getGoogleBody(error);
    const message = String(error.message || "");

    if (error.status === 429 || body.status === "RESOURCE_EXHAUSTED" || message.includes("429")) {
        return 429;
    }

    if (body.status === "UNAVAILABLE" || message.includes("503")) {
        return 503;
    }

    if (message.includes("500")) {
        return 500;
    }

    return 0;
}

function isDailyQuota(error) {
    const text = JSON.stringify(getGoogleBody(error)).toLowerCase();
    const hasQuota = text.includes("quota");
    const isDaily =
        text.includes("perday") || text.includes("per day") || text.includes("daily");

    return hasQuota && isDaily;
}

function getRetryDelay(error, attempt) {
    const body = getGoogleBody(error);
    const details = Array.isArray(body?.details) ? body.details : [];

    const retryInfo = details.find(
        (detail) => typeof detail?.retryDelay === "string",
    );

    if (retryInfo && /^\d+(?:\.\d+)?s$/.test(retryInfo.retryDelay)) {
        const seconds = parseFloat(retryInfo.retryDelay);
        return Math.min(seconds * 1000, MAX_RETRY_DELAY);
    }

    return attempt === 0 ? 3000 : 10000;
}

async function generateText({ model, contents, config, maxRetries = 3 }) {
    let lastError;

    for (let attempt = 0; attempt < maxRetries; attempt++) {
        try {
            const response = await ai.models.generateContent({
                model,
                contents,
                ...(config ? { config } : {}),
            });

            const text =
                typeof response.text === "function"
                    ? response.text()
                    : response.text;

            return text;
        } catch (error) {
            lastError = error;

            if (isDailyQuota(error)) {
                console.error(
                    "[gemini] Daily quota exhausted - not retrying. Use a paid API key or wait for the quota to reset.",
                );
                throw error;
            }

            const status = getStatus(error);

            if (attempt >= maxRetries - 1 || !RETRYABLE_STATUSES.includes(status)) {
                throw error;
            }

            const delay = getRetryDelay(error, attempt);

            console.log(
                `Gemini call failed (attempt ${attempt + 1}/${maxRetries}, status: ${status || "unknown"}). Retrying in ${Math.round(delay / 1000)}s`,
            );

            await new Promise((resolve) => setTimeout(resolve, delay));
        }
    }

    throw lastError;
}

export default generateText;
