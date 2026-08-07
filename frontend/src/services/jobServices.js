import createApi from "./apiClient";

const API = createApi();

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