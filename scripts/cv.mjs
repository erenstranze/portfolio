import { chromium } from "playwright";
import path from "node:path";

const root = process.cwd();
const previewUrl = process.env.PREVIEW_URL ?? "http://localhost:4173/";
const browser = await chromium.launch({ channel: "chrome", headless: true });
const context = await browser.newContext({
  viewport: { width: 900, height: 1200 },
  deviceScaleFactor: 1,
});
const page = await context.newPage();
await page.goto(new URL("cv/", previewUrl).toString(), { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
await page.emulateMedia({ media: "print" });
await page.pdf({
  path: path.join(root, "public", "cv", "eren-ucan-cv.pdf"),
  format: "A4",
  printBackground: true,
  margin: { top: "10mm", bottom: "10mm", left: "10mm", right: "10mm" },
});
await browser.close();
console.log("cv pdf generated");
