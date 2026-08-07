import createApi from "./apiClient";

const API = createApi();

export const searchResumeJobs = async ({ location, plan }) => {
  const { data } = await API.post("api/resume/search-jobs", {
    location,
    plan,
  });
  return data;
};
