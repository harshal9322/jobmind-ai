import axios from "axios";

const API = axios.create({
    baseURL: import.meta.env.VITE_API_URL || "/",
});

export const searchJobs = async (query) => {
    try {
        const { data } = await API.post("api/jobs/search", {
            query,
        });

        return data;
    } catch (error) {
        console.error(error);
        throw error.response?.data || error;
    }
};