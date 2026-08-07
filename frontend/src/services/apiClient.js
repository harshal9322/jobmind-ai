import axios from "axios";

const primaryBaseURL = import.meta.env.VITE_API_URL || "/";
const fallbackBaseURL = primaryBaseURL === "/" ? null : "/";

function createApi() {
    const instance = axios.create({
        baseURL: primaryBaseURL,
        withCredentials: true,
    });

    if (fallbackBaseURL) {
        instance.interceptors.response.use(
            (response) => response,
            async (error) => {
                const config = error.config;
                const status = error.response && error.response.status;
                const shouldFallback = !error.response || status === 404 || status >= 500;

                if (
                    config &&
                    config.baseURL === primaryBaseURL &&
                    !config.__retried &&
                    shouldFallback
                ) {
                    config.__retried = true;
                    config.baseURL = fallbackBaseURL;
                    return instance.request(config);
                }

                return Promise.reject(error);
            }
        );
    }

    return instance;
}

export default createApi;
