import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { chromium } = require("/Users/ll/.npm/_npx/3442dd4983cdf813/node_modules/playwright-core");

const BASE = "http://127.0.0.1:4188";
const ROOT = "/Users/ll/Documents/Sage/Sage官网/sage-homepage-next";
const OUT = path.join(ROOT, "tmp/review/team-upgrade");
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

const BANNED_NICKNAMES = [
  "天时", "地利", "人和",
  "衡远", "枢衡", "明镜", "知人", "守衡",
  "听澜", "望野", "拓新", "定形", "映物", "砺器", "灵枢", "求证",
  "择源", "契约", "知量", "衡仓", "质守", "通途", "行舟",
  "北辰", "觅位", "自航", "拓域", "联商", "衡价", "守店", "译境",
  "立言", "叙事", "绘影", "点火", "结伴", "续缘", "试真",
  "安心", "解忧", "回声", "同行",
  "清账", "守金", "合账", "律衡", "安界",
  "同尺", "清源", "接桥", "积知", "稳行", "门卫",
];

function scanMotionWhitelist() {
  const files = [
    path.join(ROOT, "public/assets/css/motion.css"),
    path.join(ROOT, "public/assets/js/motion.js"),
  ];
  const violations = [];
  for (const file of files) {
    const content = fs.readFileSync(file, "utf8");
    content.split("\n").forEach((line, idx) => {
      const noComment = line.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/, "");
      if (/\b(hsla?|oklch|oklab|hwb|lch|lab)\s*\(/i.test(noComment)) {
        violations.push(`${path.basename(file)}:${idx + 1} forbidden color fn`);
      }
      const hexRegex = /#([0-9a-fA-F]{3,8})\b/g;
      let m;
      while ((m = hexRegex.exec(noComment)) !== null) {
        const before = noComment.slice(0, m.index);
        const inSel = /querySelector|getElementById|closest|matches|^\s*#/.test(before);
        if ([3, 4, 6, 8].includes(m[1].length) && !inSel) {
          violations.push(`${path.basename(file)}:${idx + 1} forbidden hex ${m[0]}`);
        }
      }
    });
  }
  return violations;
}

const executablePath = findChrome();
const browser = await chromium.launch({ headless: true, executablePath });
const errors = [];
const results = {};

try {
  results.motionWhitelistViolations = scanMotionWhitelist();

  // Desktop 1440x900
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(`console.error: ${msg.text()}`);
  });

  await page.goto(`${BASE}/pages/team.html`, { waitUntil: "networkidle" });
  await page.evaluate(() => new Promise((r) => setTimeout(r, 400)));

  // 1. Hero orchestration stage measurements & screenshot
  const heroMetrics = await page.evaluate(() => {
    const shell = document.querySelector(".tm-orch-shell");
    const canvas = document.querySelector("#tm-canvas");
    const report = document.querySelector("#tm-report");
    const wires = document.querySelectorAll("#tm-wires path");
    const nodeOverflows = [];
    document.querySelectorAll("#tm-canvas .tm-node").forEach((n) => {
      if (n.scrollWidth > n.clientWidth + 2) nodeOverflows.push(n.dataset.nid || n.id);
    });
    const shellRect = shell.getBoundingClientRect();
    const canvasRect = canvas.getBoundingClientRect();
    const reportRect = report.getBoundingClientRect();
    return {
      shellWidth: Math.round(shellRect.width),
      canvasWidth: Math.round(canvasRect.width),
      canvasHeight: Math.round(canvasRect.height),
      reportBelowCanvas: reportRect.top >= canvasRect.bottom - 2,
      reportHeight: Math.round(reportRect.height),
      reportWidth: Math.round(reportRect.width),
      wireCount: wires.length,
      nodeOverflows,
      hasOverflowX: document.documentElement.scrollWidth > window.innerWidth + 1,
    };
  });
  results.heroMetrics = heroMetrics;
  await page.screenshot({ path: path.join(OUT, "01-hero-stage-1440.png") });

  // Shoot close-up of .tm-bezel
  await page.locator("#tm-orch").screenshot({ path: path.join(OUT, "01b-hero-bezel-1440.png") });

  // 2. Test clicking #tm-gate-approve
  await page.click("#tm-gate-approve");
  await page.waitForTimeout(300);
  results.gateAfterApprove = await page.evaluate(() => {
    const doneItems = document.querySelectorAll("#tm-report .tm-rep-item.is-done").length;
    return {
      statusTxt: document.getElementById("tm-status-txt")?.textContent?.trim(),
      gateState: document.getElementById("tm-gate-state")?.textContent?.trim(),
      doneReportItems: doneItems,
      activePulses: document.querySelectorAll("#tm-wires .tm-wire-pulse.is-on").length,
    };
  });
  await page.locator("#tm-orch").screenshot({ path: path.join(OUT, "01c-hero-approved-1440.png") });

  // 3. S3 Dynamic Interactive SVG Graphs
  const graphsSection = page.locator('section[aria-labelledby="tm-graphs-title"]');
  await graphsSection.scrollIntoViewIfNeeded();
  await page.waitForTimeout(550);
  await graphsSection.screenshot({ path: path.join(OUT, "02-three-graphs-default-1440.png") });

  // Toggle modes on all 3 graphs and screenshot alternate states
  const graphChecks = {};
  graphChecks.svgCount = await page.locator("#tm-graphs svg.tm-gs-svg").count();
  await page.click('.tm-gs-btn[data-gbtn="expert"][data-gmode="simple"]');
  await page.click('.tm-gs-btn[data-gbtn="skill"][data-gmode="direct"]');
  await page.click('.tm-gs-btn[data-gbtn="knowledge"][data-gmode="conflict"]');
  await page.waitForTimeout(450);
  graphChecks.expertMode = await page.getAttribute('.tm-graph-stage[data-graph="expert"]', "data-mode");
  graphChecks.expertFoot = await page.textContent('[data-gfoot="expert"]');
  graphChecks.skillMode = await page.getAttribute('.tm-graph-stage[data-graph="skill"]', "data-mode");
  graphChecks.skillFoot = await page.textContent('[data-gfoot="skill"]');
  graphChecks.knowledgeMode = await page.getAttribute('.tm-graph-stage[data-graph="knowledge"]', "data-mode");
  graphChecks.knowledgeFoot = await page.textContent('[data-gfoot="knowledge"]');
  results.graphChecks = graphChecks;
  await graphsSection.screenshot({ path: path.join(OUT, "02b-three-graphs-alt-1440.png") });

  // 4. S4 Roster 9-Tab Auto-Carousel
  const rosterSection = page.locator("#roster");
  await rosterSection.scrollIntoViewIfNeeded();
  await page.waitForTimeout(450);
  await page.mouse.move(10, 10); // Ensure mouse is NOT hovering over #roster

  const initialTab = await page.evaluate(() => {
    const active = document.querySelector("#tm-roster-tabs .tm-rtab[aria-selected='true']");
    return {
      idx: Number(active?.dataset?.didx ?? -1),
      panelHeight: Math.round(document.getElementById("tm-roster-panel").getBoundingClientRect().height),
      toggleTxt: document.getElementById("tm-roster-toggle-txt")?.textContent?.trim(),
      offscreenClass: document.getElementById("roster").classList.contains("sm-offscreen"),
      visFlag: window.__SAGE_MOTION_VIS__?.roster,
    };
  });
  await rosterSection.screenshot({ path: path.join(OUT, "03-roster-initial-1440.png") });

  // Wait for auto-carousel tick (2100ms + margin)
  await page.waitForTimeout(2450);
  const afterAutoTick = await page.evaluate(() => {
    const active = document.querySelector("#tm-roster-tabs .tm-rtab[aria-selected='true']");
    return {
      idx: Number(active?.dataset?.didx ?? -1),
      panelHeight: Math.round(document.getElementById("tm-roster-panel").getBoundingClientRect().height),
    };
  });
  await rosterSection.screenshot({ path: path.join(OUT, "03b-roster-auto-advanced-1440.png") });

  // Hover pause check
  const box = await rosterSection.boundingBox();
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.waitForTimeout(250);
  const hoverPauseTxt = await page.evaluate(() => document.getElementById("tm-roster-toggle-txt")?.textContent?.trim() ?? null);
  await page.waitForTimeout(2500);
  const afterHoverWait = await page.evaluate(() => Number(document.querySelector("#tm-roster-tabs .tm-rtab[aria-selected='true']")?.dataset?.didx ?? -1));
  const removedPills = await page.evaluate(() => ({
    rosterToggleRemoved: document.querySelector("#tm-roster-toggle") === null,
    taskAnchorRemoved: document.querySelector(".tm-task-anchor") === null,
  }));

  // Verify all 9 tabs: 53 portraits + 0 height jump + 0 nicknames
  await page.mouse.move(10, 10);
  const tabHeights = [];
  const brokenImgs = [];
  const nicknameHits = [];
  let totalRoles = 0;

  for (let i = 0; i < 9; i++) {
    await page.click(`#tm-roster-tabs .tm-rtab[data-didx="${i}"]`);
    await page.waitForTimeout(260);
    const info = await page.evaluate((banned) => {
      const panel = document.getElementById("tm-roster-panel");
      const h = Math.round(panel.getBoundingClientRect().height);
      const imgs = Array.from(panel.querySelectorAll("img"));
      const broken = imgs.filter((img) => !img.complete || img.naturalWidth === 0).map((img) => img.getAttribute("src"));
      const sanitized = panel.innerText
        .replaceAll("主数据契约", "")
        .replaceAll("对象关系契约", "")
        .replaceAll("三大协作与控场契约", "");
      const hits = banned.filter((n) => sanitized.includes(n));
      return { h, count: imgs.length, broken, hits };
    }, BANNED_NICKNAMES);
    tabHeights.push({ tab: i, height: info.h, count: info.count });
    totalRoles += info.count;
    brokenImgs.push(...info.broken);
    nicknameHits.push(...info.hits.map((h) => `tab${i}:${h}`));
  }

  // Click tab 4 (渠道经营, 8 roles) for screenshot check
  await page.click('#tm-roster-tabs .tm-rtab[data-didx="4"]');
  await page.waitForTimeout(350);
  await rosterSection.screenshot({ path: path.join(OUT, "03c-roster-tab4-8cards-1440.png") });

  const minH = Math.min(...tabHeights.map((t) => t.height));
  const maxH = Math.max(...tabHeights.map((t) => t.height));
  results.roster = {
    initialTab,
    afterAutoTick,
    autoAdvanced: afterAutoTick.idx !== initialTab.idx,
    hoverPauseTxt,
    pausedOnHover: afterHoverWait === afterAutoTick.idx,
    removedPills,
    totalRoles,
    brokenImgs,
    nicknameHits,
    minPanelHeight: minH,
    maxPanelHeight: maxH,
    heightJumpPx: maxH - minH,
  };

  // Also check full page screenshot
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(300);
  await page.screenshot({ path: path.join(OUT, "00-team-full-1440.png"), fullPage: true });
  await ctx.close();

  // 1024x800 check
  const ctx1024 = await browser.newContext({ viewport: { width: 1024, height: 800 } });
  const p1024 = await ctx1024.newPage();
  p1024.on("pageerror", (e) => errors.push(`1024 pageerror: ${e.message}`));
  await p1024.goto(`${BASE}/pages/team.html`, { waitUntil: "networkidle" });
  await p1024.waitForTimeout(350);
  results.overflow1024 = await p1024.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
  await p1024.screenshot({ path: path.join(OUT, "04-team-hero-1024.png") });
  await ctx1024.close();

  // 390x844 mobile check
  const ctx390 = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const p390 = await ctx390.newPage();
  p390.on("pageerror", (e) => errors.push(`390 pageerror: ${e.message}`));
  await p390.goto(`${BASE}/pages/team.html`, { waitUntil: "networkidle" });
  await p390.waitForTimeout(350);
  results.overflow390 = await p390.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
  await p390.screenshot({ path: path.join(OUT, "05-team-hero-390.png") });
  await p390.locator('section[aria-labelledby="tm-graphs-title"]').scrollIntoViewIfNeeded();
  await p390.waitForTimeout(350);
  await p390.screenshot({ path: path.join(OUT, "05b-team-graphs-390.png") });
  await ctx390.close();

  // Enterprise security cards alignment & screenshot (1440x900)
  const ctxEnt = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const pEnt = await ctxEnt.newPage();
  pEnt.on("pageerror", (e) => errors.push(`enterprise pageerror: ${e.message}`));
  pEnt.on("console", (msg) => {
    if (msg.type() === "error") errors.push(`enterprise console.error: ${msg.text()}`);
  });
  await pEnt.goto(`${BASE}/pages/enterprise.html#en-security`, { waitUntil: "networkidle" });
  await pEnt.locator("#en-security").scrollIntoViewIfNeeded();
  await pEnt.waitForTimeout(450);
  results.enterpriseSecurity = await pEnt.evaluate(() => {
    const cards = Array.from(document.querySelectorAll("#en-security .en-scard"));
    const bottoms = cards.map((c) => {
      const last = c.lastElementChild;
      return last ? Math.round(last.getBoundingClientRect().bottom) : 0;
    });
    const heights = cards.map((c) => {
      const last = c.lastElementChild;
      return last ? Math.round(last.getBoundingClientRect().height) : 0;
    });
    return {
      cardCount: cards.length,
      lastChildBottoms: bottoms,
      lastChildHeights: heights,
      bottomDiffPx: bottoms.length ? Math.max(...bottoms) - Math.min(...bottoms) : 999,
      codeBoxText: document.querySelector("#en-security .en-code-box")?.innerText?.trim() ?? "",
    };
  });
  await pEnt.locator("#en-security").screenshot({ path: path.join(OUT, "06-enterprise-security-1440.png") });
  await ctxEnt.close();

  results.errors = errors;
  console.log(JSON.stringify(results, null, 2));

  const failed =
    results.motionWhitelistViolations.length > 0 ||
    !results.heroMetrics.reportBelowCanvas ||
    results.heroMetrics.hasOverflowX ||
    results.heroMetrics.nodeOverflows.length > 0 ||
    results.graphChecks.svgCount !== 3 ||
    !results.roster.autoAdvanced ||
    !results.roster.pausedOnHover ||
    !results.roster.removedPills.rosterToggleRemoved ||
    !results.roster.removedPills.taskAnchorRemoved ||
    results.enterpriseSecurity.bottomDiffPx > 2 ||
    results.roster.totalRoles !== 53 ||
    results.roster.brokenImgs.length > 0 ||
    results.roster.nicknameHits.length > 0 ||
    results.roster.heightJumpPx > 4 ||
    results.overflow1024 ||
    results.overflow390 ||
    errors.length > 0;

  if (failed) {
    process.exitCode = 1;
  }
} finally {
  await browser.close();
}
