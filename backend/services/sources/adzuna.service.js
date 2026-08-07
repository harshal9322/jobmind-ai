import dotenv from "dotenv";

dotenv.config();

const ADZUNA_APP_ID = process.env.ADZUNA_APP_ID;
const ADZUNA_APP_KEY = process.env.ADZUNA_APP_KEY;
const ADZUNA_COUNTRY = process.env.ADZUNA_COUNTRY || "in";

function buildPosted(isoDate) {
    if (!isoDate) return "";

    const days = Math.floor(
        (Date.now() - new Date(isoDate).getTime()) / 86400000,
    );

    if (days <= 0) return "Today";
    if (days === 1) return "1 day ago";
    return `${days} days ago`;
}

async function searchAdzuna({ query, location }) {
    if (!ADZUNA_APP_ID || !ADZUNA_APP_KEY) {
        throw new Error(
            "Adzuna API credentials are missing (ADZUNA_APP_ID / ADZUNA_APP_KEY).",
        );
    }

    const what = (query || "").trim();
    if (!what) return [];

    const params = new URLSearchParams({
        app_id: ADZUNA_APP_ID,
        app_key: ADZUNA_APP_KEY,
        what,
        "results_per_page": "20",
        "content-type": "application/json",
        "max_days_old": "30",
        sort_by: "date",
    });

    if (location) {
        const city = location.split(",")[0].trim();

        if (city && !/remote|anywhere/i.test(city)) {
            params.set("where", city);
        }
    }

    const url = `https://api.adzuna.com/v1/api/jobs/${ADZUNA_COUNTRY}/search/1?${params.toString()}`;

    console.log("Adzuna URL:", url);

    const response = await fetch(url);

    if (!response.ok) {
        const text = await response.text();
        console.error(
            "Adzuna API error:",
            response.status,
            text.slice(0, 300),
        );
        return [];
    }

    const data = await response.json();

    const jobs = (data.results || []).slice(0, 20).map((job) => ({
        title: job.title || "",
        company: job.company?.display_name || "",
        location: job.location?.display_name || "",
        experience: "",
        posted: buildPosted(job.created),
        logo: null,
        url: job.redirect_url || "",
        source: "Adzuna",
    }));

    console.log("Adzuna jobs:", jobs.length);

    return jobs;
}

export default searchAdzuna;
