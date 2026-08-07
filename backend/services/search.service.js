import expandQuery from "./ai.service.js";
import searchAdzuna from "./sources/adzuna.service.js";
import rankJobs from "./rank.service.js";

async function searchJobs({ userQuery, location, plan }) {
  console.log("userQuery:", userQuery);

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

  // Build an Adzuna-friendly query from whatever search plan we have.
  // Manual search produces query/keywords, resume flow produces
  // linkedInQuery ("Role A OR Role B").
  const keywords = Array.isArray(searchPlan.keywords)
    ? searchPlan.keywords
    : [];

  const adzunaQuery =
    searchPlan.query ||
    (keywords.length ? keywords.join(" ") : "") ||
    searchPlan.linkedInQuery?.replace(/\s+OR\s+/g, " ") ||
    userQuery ||
    "";

  const jobs = await searchAdzuna({
    query: adzunaQuery,
    location: searchPlan.location,
  });

  console.log("Fetched jobs:", jobs.length);

  const rankedJobs = await rankJobs(searchPlan, jobs);

  return rankedJobs;
}

export default searchJobs;
