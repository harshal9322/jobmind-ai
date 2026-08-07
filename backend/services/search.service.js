import searchNaukri from "./sources/naukari.service.js";
import expandQuery from "./ai.service.js";
import searchLinkedIn from "./sources/linkedIn.service.js";
import rankJobs from "./rank.service.js";

async function searchJobs({ userQuery, location, plan }) {
  console.log("userQuery:", userQuery);
  console.log("plan:", plan);

  let searchPlan;

  if (userQuery) {
    searchPlan = await expandQuery(userQuery);
  } else {
    searchPlan = { ...plan };
  }

  // Override location if user provided one
  if (location) {
    searchPlan.location = location;
  }

  // Normalize the plan into per-source queries.
  // The resume flow produces linkedInQuery/naukriQuery, while the manual
  // search flow (expandQuery) produces query/keywords.
  const keywords = Array.isArray(searchPlan.keywords)
    ? searchPlan.keywords
    : [];

  const linkedInQuery =
    searchPlan.linkedInQuery ||
    (keywords.length ? keywords.join(" OR ") : searchPlan.query) ||
    userQuery;

  const naukriQuery =
    searchPlan.naukriQuery ||
    (keywords.length ? keywords.join(" ") : searchPlan.query) ||
    userQuery;

  const [linkedInJobs, naukriJobs] = await Promise.all([
    searchLinkedIn({
      query: linkedInQuery,
      location: searchPlan.location,
      experience: searchPlan.experience,
      remote: searchPlan.remote,
    }),
    searchNaukri({
      query: naukriQuery,
      location: searchPlan.location,
      experience: searchPlan.experience,
      remote: searchPlan.remote,
    }),
  ]);

  const jobs = [...linkedInJobs, ...naukriJobs];

  console.log("LinkedIn:", linkedInJobs.length);
  console.log("Naukri:", naukriJobs.length);
  console.log("Merged:", jobs.length);

  const rankedJobs = await rankJobs(searchPlan, jobs);

  return rankedJobs;
}

export default searchJobs;