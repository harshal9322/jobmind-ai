import getBrowser from "../browser.js";

async function searchNaukri({ query, location }) {
  const keyword = query.trim().toLowerCase().replace(/\s+/g, "-");

  let searchUrl = `https://www.naukri.com/${keyword}-jobs`;

  const city = location
    ?.split(",")[0]
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-");

  if (city) {
    searchUrl += `-in-${city}`;
  }
  searchUrl += `-experience?experience=${0}`;
  console.log("Query:", query);
  console.log("Location:", location);
  console.log("Search URL:", searchUrl);

  let page;

  try {
    const browser = await getBrowser();
    page = await browser.newPage();

    await page.goto(searchUrl, {
      waitUntil: "domcontentloaded",
    });

    await page.waitForSelector(".srp-jobtuple-wrapper", {
      timeout: 10000,
    });

    const jobs = await page
      .locator(".srp-jobtuple-wrapper")
      .evaluateAll((cards) =>
        cards.slice(0, 10).map((card) => ({
          title: card.querySelector("a.title")?.innerText.trim() ?? "",
          company: card.querySelector(".comp-name")?.innerText.trim() ?? "",
          location: card.querySelector(".locWdth")?.innerText.trim() ?? "",
          experience: card.querySelector(".expwdth")?.innerText.trim() ?? "",
          posted: card.querySelector(".job-post-day")?.innerText.trim() ?? "",
          logo: card.querySelector("img.logoImage")?.src ?? null,
          url: card.querySelector("a.title")?.href ?? "",
          source: "Naukri",
        })),
      );
    console.log("Total scraped jobs:", jobs.length);
    console.log(jobs);

    const filtered = jobs.filter((job) => {
      if (!job.title) return false;

      const posted = job.posted.toLowerCase();

      return (
        posted.includes("today") ||
        posted.includes("few hours") ||
        posted.includes("hour") ||
        posted.includes("hours") ||
        posted.includes("1 day") ||
        posted.includes("24 hours") ||
        posted.includes("1+ weeks ago") ||
        posted.includes("2+ weeks ago") ||
        posted.includes("3+ weeks ago")
      );
    });

    console.log(`Found ${filtered.length} jobs`);

    return filtered;
  } finally {
    if (page) {
      await page.close();
    }
  }
}

export default searchNaukri;
