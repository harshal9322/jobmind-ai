// // const { chromium } = require("playwright");

// // async function searchNaukri({
// //     query,
// //     location,
// // }) {
// //     const keyword = query
// //         .trim()
// //         .toLowerCase()
// //         .replace(/\s+/g, "-");

// //     let searchUrl = `https://www.naukri.com/${keyword}-jobs`;

// //     if (location) {
// //         searchUrl += `-in-${location
// //             .trim()
// //             .toLowerCase()
// //             .replace(/\s+/g, "-")}`;
// //     }
// //     console.log(searchUrl)
// //     const browser = await chromium.launch({
// //         headless: false,
// //     });

// //     try {
// //         const page = await browser.newPage();

// //         await page.goto(searchUrl, {
// //             waitUntil: "domcontentloaded",
// //         });

// //         await page.waitForTimeout(2000);

// //         const cards = page.locator(".srp-jobtuple-wrapper");
// //         const count = await cards.count();

// //         const jobs = [];

// //         for (let i = 0; i < count; i++) {
// //             const card = cards.nth(i);

// //             try {
// //                 const title = await card.locator("a.title").textContent();

// //                 const company = await card
// //                     .locator(".comp-name")
// //                     .first()
// //                     .textContent();

// //                 const jobLocation = await card
// //                     .locator(".locWdth")
// //                     .textContent();

// //                 const jobExperience = await card
// //                     .locator(".expwdth")
// //                     .textContent();

// //                 const posted = await card
// //                     .locator(".job-post-day")
// //                     .textContent();

// //                 const postedText = posted?.toLowerCase() || "";

// //                 const isFresh =
// //                     postedText.includes("today") ||
// //                     postedText.includes("1 day") ||
// //                     postedText.includes("24 hours") ||
// //                     postedText.includes("few hours") ||
// //                     postedText.includes("hour") ||
// //                     postedText.includes("hours");

// //                 if (!isFresh) {
// //                     continue;
// //                 }

// //                 const logo = await card
// //                     .locator("img.logoImage")
// //                     .getAttribute("src");

// //                 const url = await card
// //                     .locator("a.title")
// //                     .getAttribute("href");

// //                 jobs.push({
// //                     title: title?.trim(),
// //                     company: company?.trim(),
// //                     location: jobLocation?.trim(),
// //                     experience: jobExperience?.trim(),
// //                     posted: posted?.trim(),
// //                     logo: logo,
// //                     url: url,
// //                     source: "Naukri",
// //                 });
// //             } catch (err) {
// //                 console.log(`Skipping card ${i + 1}:`, err.message);
// //             }
// //         }

// //         await browser.close();
// //         console.log(jobs)
// //         return jobs;

// //     } catch (error) {
// //         await browser.close();
// //         throw error;
// //     }
// // }
// // searchNaukri({
// //     query: "mern stack",
// //     location: "mumbai"
// // })

// // module.exports = {
// //     searchNaukri,
// // };





// // const { chromium } = require("playwright");

// // async function searchLinkedIn({ query,
// //     location,
// //     geoId,
// //     experience,
// //     remote, }) {
// //     const browser = await chromium.launch({
// //         headless: true,
// //     });

// //     try {
// //         const page = await browser.newPage();

// //         let searchUrl = `https://www.linkedin.com/jobs/search/?keywords=${encodeURIComponent(
// //             query
// //         )}`;

// //         if (location) {
// //             searchUrl += `&location=${encodeURIComponent(location)}`;
// //         }

// //         if (geoId) {
// //             searchUrl += `&geoId=${geoId}`;
// //         }

// //         if (experience) {
// //             searchUrl += `&f_E=${experience}`;
// //         }

// //         searchUrl += `&f_TPR=r86400`; // last 24 hours //
// //         console.log(searchUrl);

// //         await page.goto(searchUrl, {
// //             waitUntil: "domcontentloaded",
// //         });

// //         // Wait for jobs to load
// //         await page.waitForTimeout(1000);

// //         const cards = page.locator(".base-search-card");

// //         const count = await cards.count();

// //         const jobs = [];

// //         for (let i = 0; i < count; i++) {
// //             const card = cards.nth(i);

// //             try {
// //                 const title = await card.locator(".base-search-card__title").textContent();

// //                 const company = await card.locator(".base-search-card__subtitle").textContent();

// //                 const location = await card.locator(".job-search-card__location").textContent();

// //                 const url = await card
// //                     .locator("a.base-card__full-link")
// //                     .getAttribute("href");

// //                 const posted = (
// //                     await card.locator("time").textContent()
// //                 )?.trim();

// //                 const img = card.locator("img").first();

// //                 let logo = await img.getAttribute("src");

// //                 if (!logo) {
// //                     logo = await img.getAttribute("data-delayed-url");
// //                 }

// //                 logo = logo || null;

// //                 jobs.push({
// //                     title: title?.trim(),
// //                     company: company?.trim(),
// //                     location: location?.trim(),
// //                     posted: posted,
// //                     logo: logo,
// //                     url: url,
// //                     source: "LinkedIn",
// //                 });
// //             } catch (err) {
// //                 console.log(`Skipping card ${i + 1}:`, err.message);
// //             }
// //         }

// //         await browser.close();

// //         return jobs;
// //     } catch (error) {
// //         await browser.close();
// //         throw error;
// //     }
// // }

// // // Test
// // (async () => {
// //     const jobs = await searchLinkedIn({
// //         query: "MERN Stack Developer",
// //         location: "Pune",
// //         geoId: "114806696",
// //         remote: true
// //     });

// //     console.log(jobs);
// // })();

// // module.exports = {
// //     searchLinkedIn,
// // };

// // require("dotenv").config();

// // const { GoogleGenAI } = require("@google/genai");

// // async function main() {
// //     console.log("Key exists:", !!process.env.GEMINI_API_KEY);

// //     const ai = new GoogleGenAI({
// //         apiKey: process.env.GEMINI_API_KEY,
// //     });

// //     const response = await ai.models.generateContent({
// //         model: "gemini-3.6-flash",
// //         contents: "Reply with only the word Hello",
// //     });

// //     console.log(response.text);
// // }

// // main().catch(console.error);

// import { GoogleGenAI } from "@google/genai";

// const ai = new GoogleGenAI({
//     apiKey: process.env.GEMINI_API_KEY,
// });

// async function analyzeResume(resumeText) {

//     const prompt = `
// You are an expert AI Resume Analyzer.

// Read the resume and extract ONLY the following information.

// Return ONLY valid JSON.

// Schema:

// {
//     "name": "",
//     "email": "",
//     "phone": "",
//     "location": "",
//     "experience": "",
//     "education": "",
//     "skills": [],
//     "preferredRoles": [],
//     "projects": [],
//     "certifications": [],
//     "summary": ""
// }

// Rules:

// 1. Never invent information.
// 2. If missing, use "" or [].
// 3. preferredRoles should infer suitable job roles from the resume.
// 4. skills should contain only technical skills.
// 5. summary should be 2-3 concise sentences.
// 6. Output ONLY JSON.

// Resume:

// ${resumeText}
// `;

//     const response = await ai.models.generateContent({
//         model: "gemini-3.6-flash",
//         contents: prompt,
//     });

//     try {
//         const cleaned = response.text
//             .replace(/```json/g, "")
//             .replace(/```/g, "")
//             .trim();

//         return JSON.parse(cleaned);

//     } catch (error) {
//         console.error("Resume Parsing Error");
//         console.log(response.text);

//         throw new Error("Failed to analyze resume.");
//     }
// }

// export default analyzeResume;