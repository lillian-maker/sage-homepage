import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { chromium } = require("/Users/ll/.npm/_npx/3442dd4983cdf813/node_modules/playwright-core");

const BASE = "http://127.0.0.1:4188";
const ROOT = "/Users/ll/Documents/Sage/Sage官网/sage-homepage-next";
const BASELINE_FILE = path.join(ROOT, "tmp/color-baseline.json");
const REVIEW_DIR = path.join(ROOT, "tmp/review/motion-final");

const modeArg = process.argv.find((a) => a.startsWith("--mode=")) || "--mode=verify";
const MODE = modeArg.split("=")[1];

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

const PAGES = [
  { name: "home", path: "/" },
  { name: "team", path: "/pages/team.html" },
  { name: "enterprise", path: "/pages/enterprise.html" },
  { name: "pricing", path: "/pages/pricing.html" },
  { name: "download", path: "/pages/download.html" },
];

const KEY_SELECTORS = {
  home: [
    "body",
    "main",
    "header",
    "header nav a",
    "header nav button",
    "header a[href*='download']",
    "#hero",
    "#ecosystem",
    "#team",
    "#live-experience",
    "#trust",
    "#contact",
    ".eco-node-hub",
    ".eco-node-card",
    ".team-stage-card",
    ".decision-card-optimal",
    ".decision-card-blindspot",
    ".deploy-spec-card",
    ".trust-lock-pod",
    ".contact-path-card",
  ],
  team: [
    "body",
    "main",
    "#sage-shell-header",
    "#sage-shell-header .sage-nav-link",
    "#sage-shell-header .sage-action-download",
    ".tm-hero",
    ".tm-band-mist",
    ".tm-band-white",
    ".tm-node[data-nid='done']",
    ".tm-role-stage",
    ".tm-gcard",
    "#tm-roster-panel",
    ".tm-btn-steel",
    ".tm-gate-btn",
  ],
  enterprise: [
    "body",
    "main",
    "#sage-shell-header",
    "#sage-shell-header .sage-nav-link",
    "#sage-shell-header .sage-action-download",
    ".en-hero",
    ".en-band-mist",
    ".en-band-white",
    ".en-hero-cta",
    ".en-hub-card",
    ".en-scard",
    ".en-tier-col",
    ".en-assure-card",
    ".en-form-chamber",
    ".en-track-btn",
    ".en-track-btn.is-steel",
    "button[type='submit']",
  ],
  pricing: [
    "body",
    "main",
    "#sage-shell-header",
    "#sage-shell-header .sage-nav-link",
    "#sage-shell-header .sage-action-download",
    ".mv-hero",
    ".mv-band-alt",
    ".mv-band",
    ".pr-card",
    ".pr-btn-equal",
    ".pr-seg-btn",
    ".pr-extra-item",
  ],
  download: [
    "body",
    "main",
    "#sage-shell-header",
    "#sage-shell-header .sage-nav-link",
    "#sage-shell-header .sage-action-download",
    ".ds-page-head",
    ".ds-band",
    ".dl-pkg-card",
    ".dl-preview-card",
    ".ds-btn-primary",
    ".ds-btn-secondary",
    ".dl-copy-btn",
  ],
};

function scanForbiddenColors() {
  const files = [
    path.join(ROOT, "public/assets/css/motion.css"),
    path.join(ROOT, "public/assets/js/motion.js"),
  ];
  const violations = [];
  for (const file of files) {
    if (!fs.existsSync(file)) {
      violations.push(`Missing file: ${file}`);
      continue;
    }
    const content = fs.readFileSync(file, "utf8");
    const lines = content.split("\n");
    lines.forEach((line, idx) => {
      const trimmed = line.trim();
      // Ignore CSS/JS single-line comments that don't inject color values? Actually check strictly without comment bypass for hex/rgb
      const noComment = file.endsWith(".css")
        ? line.replace(/\/\*[\s\S]*?\*\//g, "")
        : line.replace(/\/\/.*$/, "").replace(/\/\*[\s\S]*?\*\//g, "");

      // Check hex color literals (3, 4, 6, 8 digits) — exclude CSS ID selectors in JS/CSS like #ecosystem, #tm-gate, #en-hub, #plans-grid
      const hexRegex = /#([0-9a-fA-F]{3,8})\b/g;
      let m;
      while ((m = hexRegex.exec(noComment)) !== null) {
        const token = m[0];
        const prevChar = noComment[m.index - 1] || "";
        // If it's a CSS hex color literal (after : , space ( in a value), flag it.
        // Only allow pure CSS ID selectors where token is NOT strictly hex digits or preceded by selector context.
        const isPureHexLen = [3, 4, 6, 8].includes(m[1].length);
        const before = noComment.slice(0, m.index);
        const inSelector = /querySelector|getElementById|closest|matches|^\s*#/.test(before) || prevChar === "'";
        if (isPureHexLen && !inSelector) {
          violations.push(`${path.basename(file)}:${idx + 1} forbidden hex color "${token}"`);
        }
      }

      // Forbid hsl/hsla/oklch/oklab/color(
      if (/\b(hsla?|oklch|oklab|hwb|lch|lab)\s*\(/i.test(noComment)) {
        violations.push(`${path.basename(file)}:${idx + 1} forbidden color function: ${trimmed}`);
      }

      // Check rgb/rgba whitelist: only (57, 99, 151, a) or (255, 255, 255, a)
      const rgbRegex = /rgba?\(\s*([^)]+)\)/gi;
      let rm;
      while ((rm = rgbRegex.exec(noComment)) !== null) {
        const parts = rm[1].split(",").map((s) => s.trim());
        const r = Number(parts[0]);
        const g = Number(parts[1]);
        const b = Number(parts[2]);
        const a = parts[3] !== undefined ? Number(parts[3]) : 1;
        const isSteel = r === 57 && g === 99 && b === 151 && a >= 0.04 && a <= 0.16;
        const isWhite = r === 255 && g === 255 && b === 255 && ((a >= 0.06 && a <= 0.18) || a === 1);
        const isBlackMask = r === 0 && g === 0 && b === 0 && a === 1;
        if (!isSteel && !isWhite && !isBlackMask) {
          violations.push(`${path.basename(file)}:${idx + 1} non-whitelist rgb/rgba: "${rm[0]}"`);
        }
      }
    });
  }
  return violations;
}

async function samplePageColors(page, pageDef) {
  await page.goto(BASE + pageDef.path, { waitUntil: "networkidle" });
  await page.waitForTimeout(300);

  const selectors = KEY_SELECTORS[pageDef.name] || [];
  const data = await page.evaluate(
    ({ sels, pageName }) => {
      const pick = (el) => {
        const cs = getComputedStyle(el);
        return {
          backgroundColor: cs.backgroundColor,
          color: cs.color,
          borderTopColor: cs.borderTopColor,
          borderRightColor: cs.borderRightColor,
          borderBottomColor: cs.borderBottomColor,
          borderLeftColor: cs.borderLeftColor,
        };
      };

      const result = { selectors: {}, sections: [] };
      for (const sel of sels) {
        const nodes = [...document.querySelectorAll(sel)];
        if (!nodes.length) continue;
        result.selectors[sel] = nodes.slice(0, 6).map((el, i) => {
          const entry = pick(el);
          if (pageName === "pricing" && sel === ".pr-card") {
            const bf = getComputedStyle(el, "::before");
            entry.beforeContent = bf.content;
            entry.beforeHeight = bf.height;
          }
          entry.idx = i;
          return entry;
        });
      }

      document.querySelectorAll("main section").forEach((sec, i) => {
        result.sections.push({
          idx: i,
          id: sec.id || "",
          className: (sec.className || "").toString().slice(0, 60),
          ...pick(sec),
        });
      });

      return result;
    },
    { sels: selectors, pageName: pageDef.name },
  );
  return data;
}

async function settlePage(page, step = 520, wait = 45) {
  await page.evaluate(
    async ({ step, wait }) => {
      const prev = document.documentElement.style.scrollBehavior;
      document.documentElement.style.scrollBehavior = "auto";
      for (let y = 0; y < document.body.scrollHeight; y += step) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, wait));
      }
      window.scrollTo(0, document.body.scrollHeight);
      await new Promise((r) => setTimeout(r, 120));
      window.scrollTo(0, 0);
      document.documentElement.style.scrollBehavior = prev;
    },
    { step, wait },
  );
  await page.waitForTimeout(450);
}

(async () => {
  const browser = await chromium.launch({ executablePath: findChrome(), headless: true });

  if (MODE === "baseline") {
    const ctx = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      reducedMotion: "reduce",
      deviceScaleFactor: 1,
    });
    const page = await ctx.newPage();
    const snapshot = { capturedAt: new Date().toISOString(), pages: {} };
    for (const p of PAGES) {
      snapshot.pages[p.name] = await samplePageColors(page, p);
      console.log(
        `[baseline] ${p.name}: ${Object.keys(snapshot.pages[p.name].selectors).length} selector groups, ${snapshot.pages[p.name].sections.length} sections`,
      );
    }
    fs.mkdirSync(path.dirname(BASELINE_FILE), { recursive: true });
    fs.writeFileSync(BASELINE_FILE, JSON.stringify(snapshot, null, 2));
    await ctx.close();
    await browser.close();
    console.log("BASELINE_SAVED:", BASELINE_FILE);
    return;
  }

  // VERIFY MODE
  if (!fs.existsSync(BASELINE_FILE)) {
    console.error("Missing baseline file:", BASELINE_FILE);
    process.exit(1);
  }
  const baseline = JSON.parse(fs.readFileSync(BASELINE_FILE, "utf8"));
  const failures = [];
  const report = {
    forbiddenColorHits: [],
    colorDiffs: [],
    motionChecks: {},
    invisibleAfterScroll: [],
    consoleErrors: [],
    pageErrors: [],
    overflows: [],
    screenshots: [],
  };

  // 1. Static color whitelist scan
  const colorViolations = scanForbiddenColors();
  report.forbiddenColorHits = colorViolations;
  if (colorViolations.length) {
    failures.push(...colorViolations.map((v) => `COLOR_WHITELIST: ${v}`));
  }

  // 2. Static color zero-mutation comparison (reducedMotion: reduce)
  const staticCtx = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    reducedMotion: "reduce",
    deviceScaleFactor: 1,
  });
  const sPage = await staticCtx.newPage();
  for (const p of PAGES) {
    const now = await samplePageColors(sPage, p);
    const base = baseline.pages[p.name];
    if (!base) {
      failures.push(`Missing baseline for page ${p.name}`);
      continue;
    }

    for (const [sel, baseArr] of Object.entries(base.selectors)) {
      const nowArr = now.selectors[sel] || [];
      if (nowArr.length !== baseArr.length) {
        report.colorDiffs.push({ page: p.name, selector: sel, reason: `count ${baseArr.length} -> ${nowArr.length}` });
        failures.push(`COLOR_DIFF ${p.name} ${sel}: element count changed ${baseArr.length} -> ${nowArr.length}`);
        continue;
      }
      baseArr.forEach((bItem, i) => {
        const nItem = nowArr[i];
        for (const prop of [
          "backgroundColor",
          "color",
          "borderTopColor",
          "borderRightColor",
          "borderBottomColor",
          "borderLeftColor",
          "beforeContent",
          "beforeHeight",
        ]) {
          if (bItem[prop] !== nItem[prop]) {
            report.colorDiffs.push({
              page: p.name,
              selector: `${sel}[${i}]`,
              prop,
              before: bItem[prop],
              after: nItem[prop],
            });
            failures.push(`COLOR_DIFF ${p.name} ${sel}[${i}].${prop}: ${bItem[prop]} -> ${nItem[prop]}`);
          }
        }
      });
    }

    base.sections.forEach((bSec, i) => {
      const nSec = now.sections[i];
      if (!nSec) {
        failures.push(`COLOR_DIFF ${p.name} section[${i}] missing`);
        return;
      }
      for (const prop of [
        "backgroundColor",
        "color",
        "borderTopColor",
        "borderRightColor",
        "borderBottomColor",
        "borderLeftColor",
      ]) {
        if (bSec[prop] !== nSec[prop]) {
          report.colorDiffs.push({
            page: p.name,
            selector: `section[${i}]#${bSec.id}`,
            prop,
            before: bSec[prop],
            after: nSec[prop],
          });
          failures.push(`COLOR_DIFF ${p.name} section[${i}]#${bSec.id}.${prop}: ${bSec[prop]} -> ${nSec[prop]}`);
        }
      }
    });
  }
  await staticCtx.close();

  // 3. Live motion functionality checks (reducedMotion: no-preference)
  fs.mkdirSync(REVIEW_DIR, { recursive: true });
  const ctx = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 2,
    reducedMotion: "no-preference",
  });
  const page = await ctx.newPage();
  page.on("console", (msg) => {
    if (msg.type() === "error") report.consoleErrors.push(msg.text());
  });
  page.on("pageerror", (err) => report.pageErrors.push(err.message));

  // 3a. Home checks + screenshots
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  await page.waitForTimeout(350);
  await page.screenshot({ path: path.join(REVIEW_DIR, "home-1440-hero.png") });
  await settlePage(page);

  const homeMotion = await page.evaluate(() => {
    const eco = document.getElementById("ecosystem");
    const pulses = eco ? eco.querySelectorAll(".eco-bus-pulse-fwd, .eco-bus-pulse-rev").length : 0;
    const countEls = [...document.querySelectorAll("[data-sm-count]")].map((el) => ({
      target: el.getAttribute("data-sm-count"),
      text: el.textContent.trim(),
    }));
    const ecoOffscreenAtTop = eco ? eco.classList.contains("sm-offscreen") : null;
    const glides = document.querySelectorAll("[data-sm-glide]").length;
    return { pulses, countEls, ecoOffscreenAtTop, glides, height: document.documentElement.scrollHeight };
  });
  report.motionChecks.home = homeMotion;
  if (homeMotion.pulses < 4) failures.push(`Home eco bi-directional pulses < 4: ${homeMotion.pulses}`);
  if (homeMotion.countEls.length < 3) failures.push(`Home count-up elements < 3: ${homeMotion.countEls.length}`);
  if (homeMotion.ecoOffscreenAtTop !== true) failures.push("Home #ecosystem not paused (.sm-offscreen) when offscreen at top");

  // Scroll to ecosystem and capture + verify spotlight var update
  await page.locator("#ecosystem").scrollIntoViewIfNeeded();
  await page.waitForTimeout(300);
  const ecoBox = await page.locator(".eco-node-hub").boundingBox();
  if (ecoBox) {
    await page.mouse.move(ecoBox.x + ecoBox.width * 0.4, ecoBox.y + ecoBox.height * 0.5);
    await page.waitForTimeout(100);
  }
  const ecoSpot = await page.evaluate(() => {
    const el = document.querySelector(".eco-node-hub");
    return {
      mx: el?.style.getPropertyValue("--sm-mx") || "",
      my: el?.style.getPropertyValue("--sm-my") || "",
      offscreen: document.getElementById("ecosystem")?.classList.contains("sm-offscreen"),
    };
  });
  report.motionChecks.homeSpotlight = ecoSpot;
  if (!ecoSpot.mx || !ecoSpot.my) failures.push(`Spotlight CSS vars did not update on .eco-node-hub: ${JSON.stringify(ecoSpot)}`);
  if (ecoSpot.offscreen) failures.push("Home #ecosystem stayed .sm-offscreen while in view");
  await page.screenshot({ path: path.join(REVIEW_DIR, "home-1440-ecosystem.png") });
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await page.waitForTimeout(180);
  await page.screenshot({ path: path.join(REVIEW_DIR, "home-1440-full.png"), fullPage: true });
  report.screenshots.push("home-1440-hero.png", "home-1440-ecosystem.png", "home-1440-full.png");

  // 3b. Team checks + screenshots
  await page.goto(BASE + "/pages/team.html", { waitUntil: "networkidle" });
  await settlePage(page);
  await page.locator("#tm-graphs").scrollIntoViewIfNeeded();
  await page.waitForTimeout(350);
  const gBox = await page.locator("#tm-graphs .tm-gcard").first().boundingBox();
  if (gBox) {
    await page.mouse.move(gBox.x + gBox.width * 0.78, gBox.y + gBox.height * 0.25);
    await page.waitForTimeout(120);
  }
  const teamMotion = await page.evaluate(() => {
    const g = document.querySelector("#tm-graphs .tm-gcard");
    const wires = document.querySelectorAll("#tm-wires .tm-wire-pulse[data-edge]").length;
    return {
      rx: g?.style.getPropertyValue("--sm-rx") || "",
      ry: g?.style.getPropertyValue("--sm-ry") || "",
      wiresWithDataEdge: wires,
    };
  });
  report.motionChecks.team = teamMotion;
  if (!teamMotion.rx || !teamMotion.ry) failures.push(`Team gcard 3D tilt vars missing: ${JSON.stringify(teamMotion)}`);
  await page.screenshot({ path: path.join(REVIEW_DIR, "team-1440-graphs.png") });
  // Trigger roster hover tooltip check
  await page.locator("#roster").scrollIntoViewIfNeeded();
  await page.waitForTimeout(250);
  await page.locator("#tm-roster-panel tbody tr").first().hover();
  await page.waitForTimeout(120);
  const tipVisible = await page.evaluate(() => {
    const tip = document.querySelector(".sm-roster-tip");
    return Boolean(tip && tip.classList.contains("is-visible") && tip.textContent.trim().length > 0);
  });
  report.motionChecks.teamRosterTip = tipVisible;
  if (!tipVisible) failures.push("Team roster hover tooltip (.sm-roster-tip) did not activate");
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await page.waitForTimeout(220);
  await page.screenshot({ path: path.join(REVIEW_DIR, "team-1440-full.png"), fullPage: true });
  report.screenshots.push("team-1440-graphs.png", "team-1440-full.png");

  // 3c. Enterprise checks + screenshots
  await page.goto(BASE + "/pages/enterprise.html", { waitUntil: "networkidle" });
  await settlePage(page);
  await page.locator("#en-hub").scrollIntoViewIfNeeded();
  await page.waitForTimeout(250);
  await page.locator(".en-hub-card[data-node='l0']").hover();
  await page.waitForTimeout(120);
  const entHubFocus = await page.evaluate(() => ({
    focused: document.querySelectorAll("#en-hub-wires .is-focus").length,
    dimmed: document.querySelectorAll("#en-hub-wires .is-dim").length,
  }));
  await page.locator("#roadmap").scrollIntoViewIfNeeded();
  await page.waitForTimeout(250);
  await page.locator("#en-phases .en-phase").nth(2).click();
  await page.waitForTimeout(200);
  const railScale = await page.evaluate(() => {
    const fill = document.querySelector(".sm-phase-rail-fill");
    return fill ? fill.style.transform : "";
  });
  report.motionChecks.enterprise = { ...entHubFocus, railScale };
  if (entHubFocus.focused < 1 || entHubFocus.dimmed < 1) {
    failures.push(`Enterprise hub wire hover highlight failed: ${JSON.stringify(entHubFocus)}`);
  }
  if (!railScale.includes("0.75")) {
    failures.push(`Enterprise phase rail did not advance to 0.75 on phase 3: "${railScale}"`);
  }
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await page.waitForTimeout(220);
  await page.screenshot({ path: path.join(REVIEW_DIR, "enterprise-1440-full.png"), fullPage: true });
  report.screenshots.push("enterprise-1440-full.png");

  // 3d. Pricing checks + screenshots
  await page.goto(BASE + "/pages/pricing.html", { waitUntil: "networkidle" });
  await settlePage(page);
  const prBefore = await page.evaluate(() => {
    const bar = document.querySelector(".pr-seg .sm-glide-bar");
    return bar ? { transform: bar.style.transform, width: bar.style.width } : null;
  });
  await page.locator('[data-cycle="annual"]').click();
  await page.waitForTimeout(260);
  const prAfter = await page.evaluate(() => {
    const bar = document.querySelector(".pr-seg .sm-glide-bar");
    return bar ? { transform: bar.style.transform, width: bar.style.width } : null;
  });
  // Test FAQ damped accordion toggle
  await page.locator(".pr-faq-wrap details.ds-faq-item").nth(1).locator("summary").click();
  await page.waitForTimeout(320);
  const faqOpen = await page.locator(".pr-faq-wrap details.ds-faq-item").nth(1).getAttribute("open");
  report.motionChecks.pricing = { prBefore, prAfter, faqOpen: faqOpen !== null };
  if (!prBefore || !prAfter || prBefore.transform === prAfter.transform) {
    failures.push(`Pricing gliding indicator did not move: ${JSON.stringify({ prBefore, prAfter })}`);
  }
  if (faqOpen === null) failures.push("Pricing FAQ item 2 failed to open");
  await page.locator('[data-cycle="monthly"]').click();
  await page.waitForTimeout(260);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(180);
  await page.screenshot({ path: path.join(REVIEW_DIR, "pricing-1440-full.png"), fullPage: true });
  report.screenshots.push("pricing-1440-full.png");

  // 3e. Download checks + screenshots
  await page.goto(BASE + "/pages/download.html", { waitUntil: "networkidle" });
  await settlePage(page);
  await page.locator(".dl-copy-btn").click();
  await page.waitForTimeout(100);
  const copyFeedback = await page.evaluate(() => {
    const btn = document.querySelector(".dl-copy-btn");
    return { text: btn?.textContent?.trim(), copied: btn?.classList.contains("sm-copied") };
  });
  report.motionChecks.download = copyFeedback;
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(180);
  await page.screenshot({ path: path.join(REVIEW_DIR, "download-1440-full.png"), fullPage: true });
  report.screenshots.push("download-1440-full.png");

  // 3f. Check docs.html stayed clean (no motion.css/motion.js)
  await page.goto(BASE + "/pages/docs.html", { waitUntil: "networkidle" });
  const docsClean = await page.evaluate(() => ({
    hasMotionCss: Boolean(document.querySelector('link[href*="motion.css"]')),
    hasMotionJs: Boolean(document.querySelector('script[src*="motion.js"]')),
    hasRevealEls: document.querySelectorAll(".sm-reveal").length,
  }));
  report.motionChecks.docs = docsClean;
  if (docsClean.hasMotionCss || docsClean.hasMotionJs || docsClean.hasRevealEls > 0) {
    failures.push(`docs.html must stay quiet without motion assets: ${JSON.stringify(docsClean)}`);
  }

  // 3g. Check invisible text after scroll across all 5 motion pages
  for (const p of PAGES) {
    await page.goto(BASE + p.path, { waitUntil: "networkidle" });
    await settlePage(page);
    const invisible = await page.evaluate(() => {
      const stuck = [];
      document.querySelectorAll(".sm-reveal").forEach((el) => {
        if (!el.classList.contains("is-in")) stuck.push(el.tagName + "." + (el.className || "").toString().slice(0, 30));
        else if (Number(getComputedStyle(el).opacity) < 0.95) stuck.push("LOW_OP:" + el.tagName);
      });
      return stuck;
    });
    if (invisible.length) {
      report.invisibleAfterScroll.push({ page: p.name, invisible });
      failures.push(`Stuck reveal elements on ${p.name}: ${invisible.join(", ")}`);
    }
  }
  await ctx.close();

  // 4. 1024x800 viewport screenshots & overflow check
  const ctx1024 = await browser.newContext({ viewport: { width: 1024, height: 800 }, deviceScaleFactor: 2 });
  const p1024 = await ctx1024.newPage();
  for (const p of PAGES) {
    await p1024.goto(BASE + p.path, { waitUntil: "networkidle" });
    await settlePage(p1024);
    const ov = await p1024.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    if (ov > 1) {
      report.overflows.push(`${p.name}@1024:+${ov}px`);
      failures.push(`Overflow on ${p.name}@1024: +${ov}px`);
    }
    if (["home", "team", "enterprise"].includes(p.name)) {
      await p1024.screenshot({ path: path.join(REVIEW_DIR, `${p.name}-1024-hero.png`) });
      report.screenshots.push(`${p.name}-1024-hero.png`);
    }
  }
  await ctx1024.close();

  // 5. 390x844 mobile viewport screenshots & overflow check
  const ctx390 = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
  const p390 = await ctx390.newPage();
  for (const p of PAGES) {
    await p390.goto(BASE + p.path, { waitUntil: "networkidle" });
    await settlePage(p390);
    const ov = await p390.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    if (ov > 1) {
      report.overflows.push(`${p.name}@390:+${ov}px`);
      failures.push(`Overflow on ${p.name}@390: +${ov}px`);
    }
    await p390.screenshot({ path: path.join(REVIEW_DIR, `${p.name}-390-full.png`), fullPage: true });
    report.screenshots.push(`${p.name}-390-full.png`);
  }
  await ctx390.close();

  if (report.consoleErrors.length) failures.push(`Console errors: ${report.consoleErrors.join(" | ")}`);
  if (report.pageErrors.length) failures.push(`Page errors: ${report.pageErrors.join(" | ")}`);

  await browser.close();
  fs.writeFileSync(path.join(ROOT, "tmp/motion-color-report.json"), JSON.stringify({ report, failures }, null, 2));
  console.log(JSON.stringify(report, null, 2));
  if (failures.length) {
    console.error(`=== AUDIT FAILURES (${failures.length}) ===`);
    for (const f of failures) console.error(" -", f);
    process.exit(1);
  }
  console.log("ZERO COLOR MUTATION & MOTION AUDIT PASSED!");
})();
