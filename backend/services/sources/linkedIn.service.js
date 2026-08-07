import getBrowser from "../browser.js";

async function searchLinkedIn({
    query,
    location,
    geoId,
    experience,
    remote,
}) {
    let page;

    try {
        const browser = await getBrowser();
        page = await browser.newPage();
        await page.setExtraHTTPHeaders({
            "User-Agent":
                "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
        });

        let searchUrl = `https://www.linkedin.com/jobs/search/?keywords=${encodeURIComponent(
            query
        )}`;

        if (location) {
            searchUrl += `&location=${encodeURIComponent(location)}`;
        }

        if (geoId) {
            searchUrl += `&geoId=${geoId}`;
        }

        // Entry level jobs
        searchUrl += "&f_E=2";

        console.log("LinkedIn URL:", searchUrl);

        await page.goto(searchUrl, {
            waitUntil: "domcontentloaded",
        });

        console.log("Final URL:", page.url());
        console.log("Page title:", await page.title());

        // Give LinkedIn time to render
        await page.waitForTimeout(3000);

        // Try to dismiss popup (if it appears)
        const dismissButton = page.locator(
            'button[aria-label="Dismiss"]'
        );

        try {
            if (await dismissButton.isVisible({ timeout: 5000 })) {
                console.log("LinkedIn popup detected");

                await dismissButton.click({
                    force: true,
                });

                await dismissButton.waitFor({
                    state: "hidden",
                    timeout: 5000,
                });

                console.log("Popup dismissed");

                // Wait for jobs to load after popup closes
                await page.waitForTimeout(2000);
            }
        } catch (err) {
            console.log("No popup found");
        }

        // Wait for job cards
        try {
            await page.waitForSelector(".base-search-card", {
                timeout: 15000,
            });
        } catch (err) {
            console.log("Job cards not found");

            return [];
        }

        const jobs = await page
            .locator(".base-search-card")
            .evaluateAll((cards) =>
                cards.slice(0, 10).map((card) => {
                    const img = card.querySelector("img");

                    let logo = img?.getAttribute("src");

                    if (!logo) {
                        logo = img?.getAttribute("data-delayed-url");
                    }

                    return {
                        title:
                            card
                                .querySelector(".base-search-card__title")
                                ?.textContent?.trim() ?? "",

                        company:
                            card
                                .querySelector(".base-search-card__subtitle")
                                ?.textContent?.trim() ?? "",

                        location:
                            card
                                .querySelector(".job-search-card__location")
                                ?.textContent?.trim() ?? "",

                        url:
                            card.querySelector("a.base-card__full-link")
                                ?.href ?? "",

                        posted:
                            card.querySelector("time")
                                ?.textContent?.trim() ?? "",

                        logo,

                        source: "LinkedIn",
                    };
                })
            );
        console.log(jobs)
        console.log(`LinkedIn Jobs Found: ${jobs.length}`);

        return jobs
            .map((job) => ({
                ...job,
                experience,
            }))

            .filter((job) => job.title);

    } catch (error) {
        console.error(error);
        return [];
    } finally {
        if (page) {
            await page.close();
        }
    }
}

export default searchLinkedIn;