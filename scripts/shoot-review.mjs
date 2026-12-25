import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { chromium } = require("/Users/ll/.npm/_npx/3442dd4983cdf813/node_modules/playwright-core");

const BASE = "http://127.0.0.1:4188";
const ROOT = "/Users/ll/Documents/Sage/Sage官网/sage-homepage-next";
const loopArg = process.argv[2] || "v12-loop-01";
const OUT = path.join(ROOT, "tmp/review", loopArg);
fs.mkdirSync(OUT, { recursive: true });

function findChrome() {
  const base = "/Users/ll/Library/Caches/ms-playwright";
  for (const dir of ["chromium-1223", "chromium-1091"]) {
    const p1 = path.join(base, dir, "chrome-mac/Chromium.app/Contents/MacOS/Chromium");
    const p2 = path.join(base, dir, "chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing");
    if (fs.existsSync(p1)) return p1;
    if (fs.existsSync(p2)) return p2;
  }
  return undefined;
}

async function settle(page, ms = 360) {
  await page.evaluate(async () => {
    document.documentElement.style.scrollBehavior = "auto";
    for (let y = 0; y < document.body.scrollHeight; y += 640) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 35));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(ms);
}

(async () => {
  const browser = await chromium.launch({ executablePath: findChrome(), headless: true });

  // Desktop 1440x900 @ 2x
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
  const page = await ctx.newPage();

  // TEAM 1440
  await page.goto(BASE + "/pages/team.html", { waitUntil: "networkidle" });
  await page.waitForTimeout(3100); // let auto-sequence reach开工确认 gate
  await page.screenshot({ path: path.join(OUT, "team-hero-1440.png"), fullPage: false });
  await settle(page, 300);
  await page.screenshot({ path: path.join(OUT, "team-1440-full.png"), fullPage: true });

  // Team interactive: approve gate
  await page.locator("#tm-gate-approve").click();
  await page.waitForTimeout(300);
  await page.screenshot({ path: path.join(OUT, "team-approved-1440.png"), fullPage: false });

  // Team interactive: App tab 3 & tab 4
  await page.locator("#tm-app-tabs").scrollIntoViewIfNeeded();
  await page.locator('#tm-app-tabs [data-atab="create"]').click();
  await page.waitForTimeout(320);
  await page.locator(".tm-dark-frame").screenshot({ path: path.join(OUT, "team-app-tab3.png") });
  await page.locator('#tm-app-tabs [data-atab="collab"]').click();
  await page.waitForTimeout(260);
  await page.locator("#tm-sidechat").click();
  await page.waitForTimeout(220);
  await page.locator(".tm-dark-frame").screenshot({ path: path.join(OUT, "team-app-tab4.png") });

  // ENTERPRISE 1440
  await page.goto(BASE + "/pages/enterprise.html", { waitUntil: "networkidle" });
  await settle(page, 400);
  await page.screenshot({ path: path.join(OUT, "enterprise-hero-1440.png"), fullPage: false });
  await page.screenshot({ path: path.join(OUT, "enterprise-1440-full.png"), fullPage: true });

  // Enterprise interactive: console view 2 & roadmap phase 3
  await page.locator("#en-console").scrollIntoViewIfNeeded();
  await page.locator('#en-console .en-con-btn[data-view="rules"]').click();
  await page.waitForTimeout(260);
  await page.locator("#en-console").screenshot({ path: path.join(OUT, "enterprise-console-rules.png") });

  await page.locator("#roadmap").scrollIntoViewIfNeeded();
  await page.locator("#en-phases .en-phase").nth(2).click();
  await page.waitForTimeout(320);
  await page.locator("#roadmap").screenshot({ path: path.join(OUT, "enterprise-phase-3.png") });

  await ctx.close();

  // Split-screen 1024x800 @ 2x
  const splitCtx = await browser.newContext({ viewport: { width: 1024, height: 800 }, deviceScaleFactor: 2 });
  const sp = await splitCtx.newPage();
  for (const [name, p] of [
    ["team", "/pages/team.html"],
    ["enterprise", "/pages/enterprise.html"],
  ]) {
    await sp.goto(BASE + p, { waitUntil: "networkidle" });
    await settle(sp, 350);
    await sp.screenshot({ path: path.join(OUT, `${name}-1024-hero.png`), fullPage: false });
    await sp.screenshot({ path: path.join(OUT, `${name}-1024-full.png`), fullPage: true });
    await sp.screenshot({ path: path.join(OUT, `hdr-${name}-1024.png`), clip: { x: 0, y: 0, width: 1024, height: 120 } });
  }
  await sp.goto(BASE + "/pages/pricing.html", { waitUntil: "networkidle" });
  await sp.waitForTimeout(250);
  await sp.screenshot({ path: path.join(OUT, "hdr-pricing-1024.png"), clip: { x: 0, y: 0, width: 1024, height: 120 } });
  await splitCtx.close();

  // Narrow desktop header check 920x800 @ 2x
  const nCtx = await browser.newContext({ viewport: { width: 920, height: 800 }, deviceScaleFactor: 2 });
  const np = await nCtx.newPage();
  for (const [name, p] of [
    ["team", "/pages/team.html"],
    ["enterprise", "/pages/enterprise.html"],
    ["pricing", "/pages/pricing.html"],
  ]) {
    await np.goto(BASE + p, { waitUntil: "networkidle" });
    await np.waitForTimeout(250);
    await np.screenshot({ path: path.join(OUT, `hdr-${name}-920.png`), clip: { x: 0, y: 0, width: 920, height: 120 } });
  }
  await nCtx.close();

  // Mobile 390x844 @ 1x (avoids Chromium 16,384px raster wrap)
  const mobileCtx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
  const mp = await mobileCtx.newPage();
  for (const [name, p] of [
    ["team-390-full.png", "/pages/team.html"],
    ["enterprise-390-full.png", "/pages/enterprise.html"],
  ]) {
    await mp.goto(BASE + p, { waitUntil: "networkidle" });
    await settle(mp, 350);
    await mp.screenshot({ path: path.join(OUT, name), fullPage: true });
  }
  await mobileCtx.close();

  await browser.close();
  console.log("SHOTS_SAVED:", OUT);
})();
