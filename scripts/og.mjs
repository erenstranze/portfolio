import { chromium } from "playwright";
import path from "node:path";

const root = process.cwd();
const browser = await chromium.launch({ channel: "chrome", headless: true });
const context = await browser.newContext({
  viewport: { width: 1200, height: 630 },
  deviceScaleFactor: 1,
});
const page = await context.newPage();
await page.goto("file://" + path.join(root, "scripts", "og.html"), {
  waitUntil: "networkidle",
});
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(600);
await page.screenshot({ path: path.join(root, "public", "og-image.png") });
await browser.close();
console.log("og image updated");
