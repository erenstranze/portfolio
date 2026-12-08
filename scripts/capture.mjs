import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const imagesDir = path.join(root, "public", "images");
const kozanovaDir = path.join(imagesDir, "kozanova");
const kozanovaUrl =
  process.env.KOZANOVA_URL ?? "https://www.kozanovagayrimenkul.com";
const previewUrl = process.env.PREVIEW_URL;

await mkdir(kozanovaDir, { recursive: true });

const browser = await chromium.launch({ channel: "chrome", headless: true });

async function settle(page, delay = 800) {
  try {
    await page.evaluate(() => document.fonts.ready);
  } catch {
    // ignore
  }
  await page.waitForTimeout(delay);
}

async function shot(url, file, width, height, options = {}) {
  const context = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: options.scale ?? 1,
    isMobile: options.mobile ?? false,
    hasTouch: options.mobile ?? false,
    userAgent: options.mobile
      ? "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1"
      : undefined,
  });
  const page = await context.newPage();
  await page.goto(url, { waitUntil: "networkidle", timeout: 90_000 });
  await settle(page, options.delay);
  await page.screenshot({ path: file });
  await context.close();
  console.log("captured", file);
}

async function shotSection(url, selector, file, width, height) {
  const context = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: 1,
  });
  const page = await context.newPage();
  await page.goto(url, { waitUntil: "networkidle", timeout: 90_000 });
  await settle(page, 1500);
  await page.evaluate(() => {
    document
      .querySelectorAll(".nav, .whatsapp-btn")
      .forEach((element) => element instanceof HTMLElement && (element.style.display = "none"));
  });
  await page.locator(selector).scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  await page.locator(selector).screenshot({ path: file });
  await context.close();
  console.log("captured", file);
}

await shot(
  kozanovaUrl,
  path.join(kozanovaDir, "kozanova-desktop.png"),
  1440,
  1000,
  { delay: 1800 },
);

await shot(
  kozanovaUrl,
  path.join(kozanovaDir, "kozanova-mobile.png"),
  390,
  844,
  { mobile: true, scale: 2, delay: 1800 },
);

await shotSection(
  kozanovaUrl,
  "#properties",
  path.join(kozanovaDir, "kozanova-properties.png"),
  1440,
  1000,
);

if (previewUrl) {
  const context = await browser.newContext({
    viewport: { width: 1440, height: 1000 },
    deviceScaleFactor: 1,
  });
  const page = await context.newPage();
  await page.goto(previewUrl, { waitUntil: "networkidle" });
  await settle(page, 900);
  await page.screenshot({
    path: path.join(imagesDir, "portfolio-preview.png"),
  });
  await context.close();
  console.log("captured portfolio preview");
}

await browser.close();
