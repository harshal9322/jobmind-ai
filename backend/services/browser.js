import { chromium } from 'playwright';

let browser;

async function getBrowser() {
    if (!browser) {
        browser = await chromium.launch({
            headless: false,
        });
    }

    return browser;
}

export default getBrowser;