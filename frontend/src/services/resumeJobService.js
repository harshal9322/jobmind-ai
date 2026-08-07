import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "/",
});

export const searchResumeJobs = async ({ location, plan }) => {
  const { data } = await API.post("api/resume/search-jobs", {
    location,
    plan,
  });
  return data;
};
