import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { chromium } = require("/Users/ll/.npm/_npx/3442dd4983cdf813/node_modules/playwright-core");

const BASE = "http://127.0.0.1:4188";
const ROOT = "/Users/ll/Documents/Sage/Sage官网/sage-homepage-next";
const OUT = path.join(ROOT, "tmp/review/7points");

function findChrome() {
  const candidates = [
    "/Users/ll/Library/Caches/ms-playwright/chromium-1223/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing",
    "/Users/ll/Library/Caches/ms-playwright/chromium-1091/chrome-mac/Chromium.app/Contents/MacOS/Chromium",
  ];
  for (const c of candidates) {
    if (fs.existsSync(c)) return c;
  }
  return undefined;
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch({ headless: true, executablePath: findChrome() });
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));

  // 1. Homepage: #team alignment (图1), #live-experience switcher (图2) & low-line layout (图3), #trust header (图4)
  await page.goto(BASE + "/index.html", { waitUntil: "networkidle" });
  await page.waitForTimeout(350);
  const homeH = await page.evaluate(() => document.documentElement.scrollHeight);

  await page.locator("#team-carousel-stage").scrollIntoViewIfNeeded();
  await page.waitForTimeout(250);
  const teamAlign = await page.evaluate(() => {
    const cards = [...document.querySelectorAll("#team .team-expert-card")];
    const well = document.querySelector("#team .team-deliverable-well");
    const bottomLeft = Math.max(...cards.map((c) => c.getBoundingClientRect().bottom));
    const bottomRight = well ? well.getBoundingClientRect().bottom : 0;
    const stepBar = document.querySelector("#team .team-pipeline-node")?.parentElement;
    const gapToCards = stepBar && cards[0] ? Math.round(cards[0].getBoundingClientRect().top - stepBar.getBoundingClientRect().bottom) : -1;
    return {
      bottomLeft: Number(bottomLeft.toFixed(1)),
      bottomRight: Number(bottomRight.toFixed(1)),
      diffPx: Number(Math.abs(bottomLeft - bottomRight).toFixed(1)),
      gapToCards,
    };
  });
  await page.locator("#team-carousel-stage").screenshot({ path: path.join(OUT, "01-team-align-1440.png") });

  await page.locator("#live-experience").scrollIntoViewIfNeeded();
  await page.waitForTimeout(250);
  await page.click("#case-tab-inventory");
  await page.waitForTimeout(200);
  const caseGlideCount = await page.evaluate(() => document.querySelectorAll("#live-experience .sm-glide-bar, #trust .sm-glide-bar").length);
  const redToneHits = await page.evaluate(() => {
    const isReddish = (str) => {
      if (!str || str === "rgba(0, 0, 0, 0)" || str === "transparent") return false;
      const m = str.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);
      if (!m) return false;
      const r = Number(m[1]), g = Number(m[2]), b = Number(m[3]), a = m[4] === undefined ? 1 : Number(m[4]);
      if (a <= 0.01) return false;
      return r - g > 20 && r - b > 20;
    };
    const hits = [];
    document.querySelectorAll("#live-experience *").forEach((el) => {
      const cs = getComputedStyle(el);
      for (const prop of ["backgroundColor", "color", "borderTopColor"]) {
        if (isReddish(cs[prop])) {
          hits.push({ tag: el.tagName, cls: String(el.className).slice(0, 48), prop, val: cs[prop] });
        }
      }
    });
    return hits;
  });
  await page.locator("#case-panel-inventory").screenshot({ path: path.join(OUT, "02-case01-clean-1440.png") });
  await page.locator(".case-dossier-list").screenshot({ path: path.join(OUT, "02b-case-switcher-1440.png") });

  await page.click("#case-tab-voc");
  await page.waitForTimeout(300);
  const vocRedToneHits = await page.evaluate(() => {
    const isReddish = (str) => {
      if (!str || str === "rgba(0, 0, 0, 0)" || str === "transparent") return false;
      const m = str.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);
      if (!m) return false;
      const r = Number(m[1]), g = Number(m[2]), b = Number(m[3]), a = m[4] === undefined ? 1 : Number(m[4]);
      if (a <= 0.01) return false;
      return r - g > 20 && r - b > 20;
    };
    const hits = [];
    document.querySelectorAll("#live-experience *").forEach((el) => {
      const cs = getComputedStyle(el);
      for (const prop of ["backgroundColor", "color", "borderTopColor"]) {
        if (isReddish(cs[prop])) {
          hits.push({ tag: el.tagName, cls: String(el.className).slice(0, 48), prop, val: cs[prop] });
        }
      }
    });
    return hits;
  });
  await page.locator("#case-panel-voc").screenshot({ path: path.join(OUT, "03-case02-voc-clean-1440.png") });

  await page.locator("#trust").scrollIntoViewIfNeeded();
  await page.waitForTimeout(250);
  const trustHeaderCheck = await page.evaluate(() => {
    const h2 = document.getElementById("trust-title").getBoundingClientRect();
    const tabs = document.querySelector(".trust-console-tabs").getBoundingClientRect();
    return { sameRow: tabs.left > h2.right - 20 && tabs.top < h2.bottom + 40, tabsLeft: Math.round(tabs.left), h2Right: Math.round(h2.right) };
  });
  await page.locator("#trust").screenshot({ path: path.join(OUT, "04-trust-header-1440.png") });

  // 2. team.html roster speed check (图5)
  await page.goto(BASE + "/pages/team.html", { waitUntil: "networkidle" });
  const rosterSpeed = await page.evaluate(() => {
    const fill = document.getElementById("tm-rline-fill");
    return getComputedStyle(fill).animationDuration;
  });
  await page.locator("#roster").scrollIntoViewIfNeeded();
  await page.waitForTimeout(300);
  await page.screenshot({ path: path.join(OUT, "05-roster-1440.png") });

  // 3. pricing.html Personal 4-card + Business 3-card direct subscription & checkout.html?plan=enterprise&seats=10
  await page.goto(BASE + "/pages/pricing.html", { waitUntil: "networkidle" });
  await page.waitForTimeout(300);
  const personalCheck = await page.evaluate(() => {
    const cards = [...document.querySelectorAll("#plans-grid .pr-card")].filter((c) => !c.hidden);
    const heights = cards.map((c) => c.getBoundingClientRect().height);
    const btnTops = cards.map((c) => c.querySelector(".pr-actions a").getBoundingClientRect().top);
    return {
      personalCount: cards.length,
      personalCardDiff: Number((Math.max(...heights) - Math.min(...heights)).toFixed(1)),
      personalBtnTopDiff: Number((Math.max(...btnTops) - Math.min(...btnTops)).toFixed(1)),
    };
  });
  await page.locator('[data-audience="business"]').click();
  await page.waitForTimeout(250);
  const pricingCheck = await page.evaluate((pCheck) => {
    const cards = [...document.querySelectorAll("#plans-grid .pr-card")].filter((c) => !c.hidden);
    const heights = cards.map((c) => c.getBoundingClientRect().height);
    const btnTops = cards.map((c) => c.querySelector(".pr-actions a").getBoundingClientRect().top);
    const ent = document.querySelector('[data-plan-card="Enterprise"]');
    return {
      ...pCheck,
      businessCount: cards.length,
      cardDiff: Number((Math.max(...heights) - Math.min(...heights)).toFixed(1)),
      btnTopDiff: Number((Math.max(...btnTops) - Math.min(...btnTops)).toFixed(1)),
      entCta: ent?.querySelector(".pr-actions a")?.textContent?.trim(),
      entHref: ent?.querySelector(".pr-actions a")?.getAttribute("href"),
      entCredits: ent?.querySelector(".pr-meta-slot strong")?.textContent?.trim(),
      prGlideCount: document.querySelectorAll(".pr-seg .sm-glide-bar").length,
    };
  }, personalCheck);
  await page.screenshot({ path: path.join(OUT, "06-pricing-1440.png"), clip: { x: 0, y: 0, width: 1440, height: 820 } });

  await page.goto(BASE + "/pages/checkout.html?plan=enterprise&cycle=monthly&seats=10", { waitUntil: "networkidle" });
  await page.waitForTimeout(200);
  const ckEnt = {
    name: await page.textContent("#ck-plan-name"),
    amount: await page.textContent("#ck-amount"),
    credits: await page.textContent("#ck-credits"),
  };
  await page.screenshot({ path: path.join(OUT, "06b-checkout-enterprise-1440.png"), clip: { x: 0, y: 0, width: 1440, height: 760 } });

  // 4. download.html macOS left card + Windows disabled right card
  await page.goto(BASE + "/pages/download.html", { waitUntil: "networkidle" });
  await page.waitForTimeout(300);
  const dlCheck = await page.evaluate(() => {
    const cards = [...document.querySelectorAll(".dl-grid > .dl-pkg-card")];
    const h0 = cards[0]?.getBoundingClientRect().height ?? 0;
    const h1 = cards[1]?.getBoundingClientRect().height ?? 0;
    const dmg = document.getElementById("dl-dmg-btn");
    const win = document.getElementById("dl-win-btn");
    return {
      cardCount: cards.length,
      previewCardCount: document.querySelectorAll(".dl-preview-card").length,
      heightDiff: Number(Math.abs(h0 - h1).toFixed(1)),
      macInLeftCard: Boolean(cards[0] && dmg && cards[0].contains(dmg)),
      winInLeftCard: Boolean(cards[0] && win && cards[0].contains(win)),
      winInRightCard: Boolean(cards[1] && win && cards[1].contains(win)),
      winDisabled: Boolean(win?.disabled),
      altStripRemoved: !document.querySelector(".dl-alt-strip"),
    };
  });
  await page.locator(".dl-grid").screenshot({ path: path.join(OUT, "07-download-buttons-1440.png") });
  await ctx.close();

  // 5. 1024x800 check on #trust, #team & download.html
  const ctx1024 = await browser.newContext({ viewport: { width: 1024, height: 800 }, deviceScaleFactor: 2 });
  const p1024 = await ctx1024.newPage();
  await p1024.goto(BASE + "/index.html", { waitUntil: "networkidle" });
  await p1024.locator("#trust").scrollIntoViewIfNeeded();
  await p1024.waitForTimeout(200);
  const ov1024 = await p1024.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  await p1024.locator("#trust").screenshot({ path: path.join(OUT, "04b-trust-1024.png") });
  await p1024.goto(BASE + "/pages/download.html", { waitUntil: "networkidle" });
  await p1024.waitForTimeout(200);
  const dl1024 = await p1024.evaluate(() => ({
    ov: document.documentElement.scrollWidth - window.innerWidth,
    heights: [...document.querySelectorAll(".dl-grid > .dl-pkg-card")].map((c) => Number(c.getBoundingClientRect().height.toFixed(1))),
  }));
  await p1024.locator(".dl-grid").screenshot({ path: path.join(OUT, "07b-download-buttons-1024.png") });
  await ctx1024.close();

  await browser.close();

  const summary = { homeH, teamAlign, caseGlideCount, redToneHits, vocRedToneHits, trustHeaderCheck, rosterSpeed, pricingCheck, ckEnt, dlCheck, dl1024, ov1024, errors };
  console.log(JSON.stringify(summary, null, 2));
  if (errors.length) process.exit(1);
})();
