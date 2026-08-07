import { chromium } from 'playwright';

let browser;

async function getBrowser() {
    if (!browser) {
        browser = await chromium.launch({
            headless: process.env.PLAYWRIGHT_HEADLESS !== "false",
            args: ["--no-sandbox", "--disable-dev-shm-usage"],
        });
    }

    return browser;
}

export default getBrowser;
