import getBrowser from "../browser.js";

const USER_AGENT =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36";

async function searchNaukri({ query, location }) {
  const keyword = query.trim().toLowerCase().replace(/\s+/g, "-");

  let searchUrl = `https://www.naukri.com/${keyword}-jobs`;

  const city = location
    ?.split(",")[0]
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-");

  if (city && !["remote", "anywhere"].includes(city)) {
    searchUrl += `-in-${city}`;
  }
  searchUrl += "?experience=0";
  console.log("Query:", query);
  console.log("Location:", location);
  console.log("Search URL:", searchUrl);

  let page;

  try {
    const browser = await getBrowser();
    page = await browser.newPage();
    await page.setExtraHTTPHeaders({ "User-Agent": USER_AGENT });

    await page.goto(searchUrl, {
      waitUntil: "domcontentloaded",
      timeout: 30000,
    });

    try {
      await page.waitForSelector(".srp-jobtuple-wrapper", {
        timeout: 10000,
      });
    } catch (err) {
      console.log("Naukri job cards not found or access blocked");
      return [];
    }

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
  } catch (error) {
    console.error("Naukri search error:", error.message);
    return [];
  } finally {
    if (page) {
      await page.close();
    }
  }
}

export default searchNaukri;
