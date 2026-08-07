import { chromium } from 'playwright';

let browser;

async function getBrowser() {
    if (!browser) {
        browser = await chromium.launch({
            headless: process.env.PLAYWRIGHT_HEADLESS !== "false",
            args: [
                "--no-sandbox",
                "--disable-dev-shm-usage",
                "--disable-blink-features=AutomationControlled",
            ],
        });
    }

    return browser;
}

export default getBrowser;
