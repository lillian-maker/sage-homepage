import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { chromium } = require("/Users/ll/.npm/_npx/3442dd4983cdf813/node_modules/playwright-core");

const BASE = "http://127.0.0.1:4188";
const ROOT = "/Users/ll/Documents/Sage/Sage官网/sage-homepage-next";
const OUT = path.join(ROOT, "tmp/review/refinement-5");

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
      const rgbRegex = /rgba?\(\s*([^)]+)\)/gi;
      let rm;
      while ((rm = rgbRegex.exec(noComment)) !== null) {
        const [r, g, b, a = 1] = rm[1].split(",").map((s) => Number(s.trim()));
        const okSteel = r === 57 && g === 99 && b === 151 && a >= 0.04 && a <= 0.16;
        const okWhite = r === 255 && g === 255 && b === 255 && ((a >= 0.06 && a <= 0.18) || a === 1);
        const okMask = r === 0 && g === 0 && b === 0 && a === 1;
        if (!okSteel && !okWhite && !okMask) {
          violations.push(`${path.basename(file)}:${idx + 1} non-whitelist ${rm[0]}`);
        }
      }
    });
  }
  return violations;
}

async function settlePage(page) {
  await page.evaluate(async () => {
    const prev = document.documentElement.style.scrollBehavior;
    document.documentElement.style.scrollBehavior = "auto";
    for (let y = 0; y < document.body.scrollHeight; y += 560) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 35));
    }
    window.scrollTo(0, document.body.scrollHeight);
    await new Promise((r) => setTimeout(r, 80));
    window.scrollTo(0, 0);
    document.documentElement.style.scrollBehavior = prev;
  });
  await page.waitForTimeout(320);
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch({ executablePath: findChrome(), headless: true });
  const failures = [];
  const report = {
    motionWhitelistViolations: scanMotionWhitelist(),
    consoleErrors: [],
    pageErrors: [],
    home: {},
    team: {},
    enterprise: {},
    pricing: {},
    overflows: [],
    shots: [],
  };
  if (report.motionWhitelistViolations.length) failures.push(...report.motionWhitelistViolations);

  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
  const page = await ctx.newPage();
  page.on("console", (m) => { if (m.type() === "error") report.consoleErrors.push(m.text()); });
  page.on("pageerror", (e) => report.pageErrors.push(e.message));

  // 1. HOME (1440)
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  await settlePage(page);
  const homeMetrics = await page.evaluate(() => {
    const ped = document.querySelector(".eco-pedestal-dark");
    const pedAlign = ped ? getComputedStyle(ped).textAlign : null;
    const wbCard = document.getElementById("product-workbench");
    const wbRect = wbCard?.getBoundingClientRect();
    const chips = [...document.querySelectorAll("#product-workbench .eco-wb-chip")].map((c) => {
      const r = c.getBoundingClientRect();
      return {
        text: c.textContent.trim(),
        overflowX: c.scrollWidth > c.clientWidth + 1,
        clippedRight: wbRect ? r.right > wbRect.right - 2 : false,
        rightPad: wbRect ? Number((wbRect.right - r.right).toFixed(1)) : -1,
      };
    });
    const grid = document.querySelector("#ecosystem .mt-8.grid");
    const ecoBottomDiff = grid ? Math.abs(grid.children[0].getBoundingClientRect().bottom - grid.children[1].getBoundingClientRect().bottom) : 999;
    const botPill = document.querySelector(".eco-bus-lane-bottom .eco-bus-pill");
    const firstExp = document.querySelector("#team .team-expert-card");
    const stepBar = document.querySelector("#team .team-pipeline-node")?.parentElement;
    const gapToCards = stepBar && firstExp ? Math.round(firstExp.getBoundingClientRect().top - stepBar.getBoundingClientRect().bottom) : -1;
    const expHeight = firstExp ? Math.round(firstExp.getBoundingClientRect().height) : -1;
    return {
      height1440: document.documentElement.scrollHeight,
      pedAlign,
      ecoBottomDiff: Number(ecoBottomDiff.toFixed(1)),
      botPillText: botPill?.textContent.trim(),
      chips,
      gapToCards,
      expHeight,
    };
  });
  report.home = homeMetrics;
  if (homeMetrics.pedAlign !== "center") failures.push(`Home pedestal textAlign != center: ${homeMetrics.pedAlign}`);
  if (homeMetrics.ecoBottomDiff > 2) failures.push(`Home ecosystem bottomDiff > 2px: ${homeMetrics.ecoBottomDiff}`);
  if (homeMetrics.chips.some((c) => c.overflowX || c.clippedRight)) failures.push(`Home workbench chip clipped: ${JSON.stringify(homeMetrics.chips)}`);
  if (homeMetrics.gapToCards < 14 || homeMetrics.gapToCards > 28) failures.push(`Home steps-to-experts gap outside 14-28px: ${homeMetrics.gapToCards}`);

  await page.locator("#ecosystem-stage").scrollIntoViewIfNeeded();
  await page.waitForTimeout(260);
  await page.locator("#ecosystem-stage").screenshot({ path: path.join(OUT, "01-home-topology-1440.png") });
  await page.locator("#team-carousel-stage").scrollIntoViewIfNeeded();
  await page.waitForTimeout(260);
  await page.locator("#team-carousel-stage").screenshot({ path: path.join(OUT, "02-home-scenario-cards-1440.png") });
  report.shots.push("01-home-topology-1440.png", "02-home-scenario-cards-1440.png");

  // 2. TEAM (1440)
  const TEAM_OUT = path.join(ROOT, "tmp/review/team-redesign");
  fs.mkdirSync(TEAM_OUT, { recursive: true });
  await page.goto(BASE + "/pages/team.html", { waitUntil: "networkidle" });
  await settlePage(page);
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await page.waitForTimeout(350);

  const teamHeroCheck = await page.evaluate(() => {
    const hasReplay = Boolean(document.getElementById("tm-orch-replay") || document.body.innerText.includes("重播"));
    const hasAppSection = document.body.innerText.includes("在 Sage App 中使用团队");
    const hasFakeDelivery = document.body.innerText.includes("交付归档");
    const hasOldGate = document.body.innerText.includes("开工确认卡");
    const hasNewGate = document.body.innerText.includes("文件修改稿审查卡");
    const hasNewTitle = document.body.innerText.includes("每一次组队与调用，都有明确依据");
    const hasContracts = document.body.innerText.includes("三大协作与控场契约");
    const gateText = document.getElementById("tm-gate-approve")?.textContent?.trim();
    const graphCount = document.querySelectorAll("#tm-graphs .tm-fg-card").length;
    const navRect = document.querySelector(".tm-wb-nav")?.getBoundingClientRect();
    const cvRect = document.getElementById("tm-canvas")?.getBoundingClientRect();
    const repRect = document.getElementById("tm-report")?.getBoundingClientRect();
    const threePaneHorizontal = Boolean(navRect && cvRect && repRect && navRect.right <= cvRect.left + 2 && cvRect.right <= repRect.left + 2);
    const cols = [...document.querySelectorAll("#tm-canvas .tm-col")].map((c) => c.getBoundingClientRect());
    const fourColHorizontal = cols.length === 4 && cols.every((r, i) => i === 0 || cols[i - 1].right <= r.left + 2);
    const mainTxt = document.querySelector("main")?.innerText || "";
    const jargonRe = /DutySlot|AccessPlan|Preconditions|Post-conditions|safeStorage|\$SAGE_ROOT|0600|MGT-\d+|AGT-\d+|I\/O/;
    const jargonMatch = mainTxt.match(jargonRe);
    // Check wire endpoint clearance on Hero wires
    const cv = document.getElementById("tm-canvas").getBoundingClientRect();
    const heroNodeRects = [...document.querySelectorAll("#tm-canvas [data-nid]")].map((el) => ({
      id: el.dataset.nid,
      r: el.getBoundingClientRect(),
    }));
    let minClearance = 999;
    document.querySelectorAll("#tm-wires .tm-wire-dot").forEach((dot) => {
      const cx = cv.left + Number(dot.getAttribute("cx"));
      const cy = cv.top + Number(dot.getAttribute("cy"));
      heroNodeRects.forEach(({ r }) => {
        const dx = Math.max(r.left - cx, 0, cx - r.right);
        const dy = Math.max(r.top - cy, 0, cy - r.bottom);
        const dist = Math.hypot(dx, dy);
        if (dist < minClearance) minClearance = dist;
      });
    });
    return {
      hasReplay, hasAppSection, hasFakeDelivery, hasOldGate, hasNewGate,
      hasNewTitle, hasContracts, gateText, graphCount,
      threePaneHorizontal, fourColHorizontal,
      jargonHit: jargonMatch ? jargonMatch[0] : null,
      heroWireMinClearance: Number(minClearance.toFixed(1)),
    };
  });

  await page.screenshot({ path: path.join(TEAM_OUT, "01-team-hero-initial-1440.png") });
  await page.screenshot({ path: path.join(OUT, "03-team-hero-stage-1440.png") });

  // Test Diff approval toggle & status pill reset
  await page.locator("#tm-gate-approve").click();
  await page.waitForTimeout(200);
  const gateAfter = await page.locator("#tm-gate-state").innerText();
  const statusAfter = await page.locator("#tm-status-txt").innerText();
  await page.screenshot({ path: path.join(TEAM_OUT, "02-team-hero-approved-1440.png") });
  await page.locator("#tm-status-pill").click();
  await page.waitForTimeout(160);
  const statusReset = await page.locator("#tm-status-txt").innerText();

  // Check all 3 full-width graphs and take closeups
  await page.locator("#tm-graphs").scrollIntoViewIfNeeded();
  await page.waitForTimeout(350);
  await page.locator("#tm-fg-expert").screenshot({ path: path.join(TEAM_OUT, "03a-graph-expert-1440.png") });
  await page.locator("#tm-fg-skill").screenshot({ path: path.join(TEAM_OUT, "03b-graph-skill-1440.png") });
  await page.locator("#tm-fg-knowledge").screenshot({ path: path.join(TEAM_OUT, "03c-graph-knowledge-1440.png") });
  await page.locator("#tm-graphs").screenshot({ path: path.join(TEAM_OUT, "03-team-graphs-full-1440.png") });

  // Iterate all 9 roster tabs: verify 53 total cards, 53 unique HD portraits loaded, and ZERO nicknames
  let totalRoles = 0;
  let brokenAvatars = [];
  let nicknameHits = [];
  const fullStaticText = await page.evaluate(() => document.querySelector("main")?.innerText || "");
  for (const n of BANNED_NICKNAMES) {
    // Allow ordinary Chinese noun "契约" in contract/schema descriptions (never used as a person/role nickname)
    const stripped = n === "契约"
      ? fullStaticText
          .replaceAll("三大协作与控场契约", "")
          .replaceAll("控制契约", "")
          .replaceAll("主数据契约", "")
          .replaceAll("对象关系契约", "")
          .replaceAll("结构化输入输出契约", "")
          .replaceAll("同契约替代路径", "")
          .replaceAll("技能契约", "")
      : fullStaticText;
    if (stripped.includes(n)) nicknameHits.push(`main:${n}`);
  }
  const tabCount = await page.locator("#tm-roster-tabs .tm-rtab").count();
  for (let i = 0; i < tabCount; i++) {
    await page.locator("#tm-roster-tabs .tm-rtab").nth(i).click();
    await page.waitForTimeout(80);
    const res = await page.evaluate((names) => {
      const cards = [...document.querySelectorAll("#tm-roster-panel .tm-role-card")];
      const badImgs = cards
        .map((c) => c.querySelector("img"))
        .filter((img) => !img || !img.complete || img.naturalWidth === 0)
        .map((img) => img?.getAttribute("src") || "missing");
      const txt = (document.getElementById("tm-roster-panel")?.innerText || "").replaceAll("主数据契约", "").replaceAll("对象关系契约", "");
      const hits = names.filter((n) => txt.includes(n));
      return { count: cards.length, badImgs, hits };
    }, BANNED_NICKNAMES);
    totalRoles += res.count;
    brokenAvatars.push(...res.badImgs);
    nicknameHits.push(...res.hits.map((h) => `tab${i}:${h}`));
  }

  report.team = { ...teamHeroCheck, tabCount, totalRoles, brokenAvatars, nicknameHits, gateAfter, statusAfter, statusReset };
  if (teamHeroCheck.hasReplay) failures.push("Team still has replay button");
  if (teamHeroCheck.hasAppSection) failures.push("Team still has '在 Sage App 中使用团队' section");
  if (teamHeroCheck.hasFakeDelivery) failures.push("Team still has fake '交付归档' node");
  if (teamHeroCheck.hasOldGate) failures.push("Team still has old '开工确认卡'");
  if (!teamHeroCheck.hasNewGate || !teamHeroCheck.hasNewTitle || !teamHeroCheck.hasContracts) {
    failures.push(`Team missing updated sections: ${JSON.stringify(teamHeroCheck)}`);
  }
  if (teamHeroCheck.gateText !== "确认并原子回写源文件") failures.push(`Team gate button text mismatch: ${teamHeroCheck.gateText}`);
  if (gateAfter !== "已确认回写" || statusReset !== "待确认文件修改稿") {
    failures.push(`Team diff toggle defect: gateAfter=${gateAfter}, statusReset=${statusReset}`);
  }
  if (teamHeroCheck.graphCount !== 3) failures.push(`Team full-width graph count != 3: ${teamHeroCheck.graphCount}`);
  if (!teamHeroCheck.threePaneHorizontal || !teamHeroCheck.fourColHorizontal) {
    failures.push(`Team 1440 hero layout collapsed: ${JSON.stringify(teamHeroCheck)}`);
  }
  if (teamHeroCheck.jargonHit) failures.push(`Team engineering jargon leaked: ${teamHeroCheck.jargonHit}`);
  if (teamHeroCheck.heroWireMinClearance < 4) failures.push(`Team hero wire too close to border: ${teamHeroCheck.heroWireMinClearance}px`);
  if (totalRoles !== 53) failures.push(`Team roster count != 53: ${totalRoles}`);
  if (brokenAvatars.length) failures.push(`Team broken avatars: ${brokenAvatars.join(", ")}`);
  if (nicknameHits.length) failures.push(`Team nickname leaks: ${[...new Set(nicknameHits)].join(", ")}`);

  await page.goto(BASE + "/pages/team.html", { waitUntil: "networkidle" });
  await settlePage(page);
  await page.locator("#tm-roster-tabs .tm-rtab").nth(4).click();
  await page.locator("#tm-contracts-title").scrollIntoViewIfNeeded();
  await page.waitForTimeout(300);
  await page.screenshot({ path: path.join(OUT, "04-team-contracts-1440.png") });
  await page.locator("#roster").scrollIntoViewIfNeeded();
  await page.waitForTimeout(300);
  await page.screenshot({ path: path.join(OUT, "04b-team-roster-hd-1440.png") });
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await page.waitForTimeout(220);
  await page.screenshot({ path: path.join(OUT, "04c-team-full-1440.png"), fullPage: true });
  report.shots.push("03-team-hero-stage-1440.png", "04-team-contracts-1440.png", "04b-team-roster-hd-1440.png", "04c-team-full-1440.png");

  // 3. ENTERPRISE (1440)
  await page.goto(BASE + "/pages/enterprise.html", { waitUntil: "networkidle" });
  await settlePage(page);
  const entCheck = await page.evaluate(() => {
    const heroHasCta = Boolean(document.querySelector(".en-hero .en-hero-cta, .en-hero a[href='#contact']"));
    const hasSpiro = Boolean(document.getElementById("en-spiro"));
    const hasVault = Boolean(document.getElementById("en-vault-ring"));
    const txt = document.querySelector("main")?.innerText || "";
    const leftCards = document.querySelectorAll("#en-hub-left .en-hub-card").length;
    const rightCards = document.querySelectorAll("#en-hub-right .en-hub-card").length;
    const wires = document.querySelectorAll("#en-hub-wires .en-wire-base").length;
    const tracksPriceLeak = /¥|\d+\s*万/.test(document.getElementById("tracks")?.innerText || "");
    const mustHave = [
      "最小权限只读网关",
      "统一净毛利与业务规则库",
      "多品牌 / 多店铺空间隔离",
      "企业隐性知识与规则",
      "开放 API / MCP 接入自有工具链",
      "绝不用于任何公共大模型训练",
      "日志留痕可审计",
      "企业专享云空间启用",
      "私有化同构部署及驻场定制交付",
    ];
    const missing = mustHave.filter((m) => !txt.includes(m));
    return { heroHasCta, hasSpiro, hasVault, leftCards, rightCards, wires, tracksPriceLeak, missing };
  });
  report.enterprise = entCheck;
  if (entCheck.heroHasCta) failures.push("Enterprise hero still has CTA button");
  if (entCheck.hasSpiro || !entCheck.hasVault) failures.push(`Enterprise vault replacement failed: ${JSON.stringify(entCheck)}`);
  if (entCheck.leftCards !== 4 || entCheck.rightCards !== 4 || entCheck.wires !== 8) {
    failures.push(`Enterprise 4+4 hub defect: ${JSON.stringify(entCheck)}`);
  }
  if (entCheck.tracksPriceLeak) failures.push("Enterprise tracks leaked prices");
  if (entCheck.missing.length) failures.push(`Enterprise missing audit items: ${entCheck.missing.join(", ")}`);

  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await page.waitForTimeout(260);
  await page.screenshot({ path: path.join(OUT, "05-enterprise-full-1440.png"), fullPage: true });
  await page.screenshot({ path: path.join(OUT, "05b-enterprise-hero-1440.png") });
  report.shots.push("05-enterprise-full-1440.png", "05b-enterprise-hero-1440.png");

  // 4. PRICING (1440)
  await page.goto(BASE + "/pages/pricing.html", { waitUntil: "networkidle" });
  await settlePage(page);
  const measureVisibleCards = async () =>
    page.evaluate(() => {
      const cards = [...document.querySelectorAll("#plans-grid .pr-card")].filter((c) => !c.hidden);
      const heights = cards.map((c) => c.getBoundingClientRect().height);
      const btnTops = cards.map((c) => c.querySelector(".pr-actions a").getBoundingClientRect().top);
      return {
        count: cards.length,
        names: cards.map((c) => c.dataset.planCard),
        cardDiff: Number((Math.max(...heights) - Math.min(...heights)).toFixed(1)),
        btnTopDiff: Number((Math.max(...btnTops) - Math.min(...btnTops)).toFixed(1)),
        cardNotes: cards.map((c) => ({
          name: c.dataset.planCard,
          price: c.querySelector(".pr-price-val")?.textContent.trim(),
          note: c.querySelector(".pr-price-note")?.textContent.trim(),
        })),
      };
    });
  const prMonthly = await page.evaluate(() => {
    const audSeg = document.querySelector(".pr-aud-seg");
    const audRect = audSeg.getBoundingClientRect();
    const centerDiff = Math.abs(audRect.left + audRect.width / 2 - window.innerWidth / 2);
    const audBtns = [...document.querySelectorAll(".pr-aud-btn")].map((b) => b.textContent.trim());
    const btns = [...document.querySelectorAll(".pr-seg-btn")].map((b) => b.textContent.trim());
    const badge = document.querySelector(".pr-annual-badge")?.textContent.trim();
    const heading = document.querySelector("#pr-tier-heading")?.textContent.trim();
    return { centerDiff: Number(centerDiff.toFixed(1)), audBtns, btns, badge, heading };
  });
  const prPersonalMonthly = await measureVisibleCards();
  await page.locator('[data-cycle="annual"]').click();
  await page.waitForTimeout(260);
  const prPersonalAnnual = await measureVisibleCards();
  await page.screenshot({ path: path.join(OUT, "06-pricing-annual-top-1440.png"), clip: { x: 0, y: 0, width: 1440, height: 860 } });
  await page.locator('[data-cycle="monthly"]').click();
  await page.waitForTimeout(240);
  await page.screenshot({ path: path.join(OUT, "06b-pricing-monthly-top-1440.png"), clip: { x: 0, y: 0, width: 1440, height: 860 } });
  await page.locator('[data-audience="business"]').click();
  await page.waitForTimeout(260);
  const prBusinessMonthly = await measureVisibleCards();
  const bizHeading = await page.textContent("#pr-tier-heading");
  const bizBadge = await page.textContent(".pr-annual-badge");
  report.pricing = {
    ...prMonthly,
    personal: { monthly: prPersonalMonthly, annual: prPersonalAnnual },
    business: { heading: bizHeading?.trim(), badge: bizBadge?.trim(), monthly: prBusinessMonthly },
  };
  report.shots.push("06-pricing-annual-top-1440.png", "06b-pricing-monthly-top-1440.png");

  if (prMonthly.centerDiff > 3) failures.push(`Pricing audience switcher not centered: diff=${prMonthly.centerDiff}px`);
  if (JSON.stringify(prMonthly.audBtns) !== JSON.stringify(["个人版", "企业版"])) {
    failures.push(`Pricing audience buttons mismatch: ${JSON.stringify(prMonthly.audBtns)}`);
  }
  if (JSON.stringify(prMonthly.btns) !== JSON.stringify(["按月计费", "按年计费"])) {
    failures.push(`Pricing switcher buttons impure: ${JSON.stringify(prMonthly.btns)}`);
  }
  if (prPersonalMonthly.count !== 4 || prPersonalMonthly.cardDiff > 2 || prPersonalMonthly.btnTopDiff > 2) {
    failures.push(`Pricing personal parity broken: count=${prPersonalMonthly.count}, cardDiff=${prPersonalMonthly.cardDiff}, btnTopDiff=${prPersonalMonthly.btnTopDiff}`);
  }
  if (prBusinessMonthly.count !== 3 || prBusinessMonthly.cardDiff > 2 || prBusinessMonthly.btnTopDiff > 2) {
    failures.push(`Pricing business parity broken: count=${prBusinessMonthly.count}, cardDiff=${prBusinessMonthly.cardDiff}, btnTopDiff=${prBusinessMonthly.btnTopDiff}`);
  }
  await ctx.close();

  // 5. 1024x800 and 390x844 overflow & spot checks
  for (const [w, h, scale] of [[1024, 800, 2], [390, 844, 1]]) {
    const vCtx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: scale });
    const vp = await vCtx.newPage();
    for (const [name, p] of [["home", "/"], ["team", "/pages/team.html"], ["enterprise", "/pages/enterprise.html"], ["pricing", "/pages/pricing.html"]]) {
      await vp.goto(BASE + p, { waitUntil: "networkidle" });
      await settlePage(vp);
      const ov = await vp.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      if (ov > 1) {
        report.overflows.push(`${name}@${w}:+${ov}px`);
        failures.push(`Overflow on ${name}@${w}: +${ov}px`);
      }
      if (w === 1024 && name === "team") {
        const horiz1024 = await vp.evaluate(() => {
          const navRect = document.querySelector(".tm-wb-nav")?.getBoundingClientRect();
          const cvRect = document.getElementById("tm-canvas")?.getBoundingClientRect();
          const repRect = document.getElementById("tm-report")?.getBoundingClientRect();
          const cols = [...document.querySelectorAll("#tm-canvas .tm-col")].map((c) => c.getBoundingClientRect());
          return {
            threePane: Boolean(navRect && cvRect && repRect && navRect.right <= cvRect.left + 2 && cvRect.right <= repRect.left + 2),
            fourCol: cols.length === 4 && cols.every((r, i) => i === 0 || cols[i - 1].right <= r.left + 2),
          };
        });
        report.team.horiz1024 = horiz1024;
        if (!horiz1024.threePane || !horiz1024.fourCol) {
          failures.push(`Team 1024px split layout collapsed: ${JSON.stringify(horiz1024)}`);
        }
        await vp.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
        await vp.waitForTimeout(300);
        await vp.screenshot({ path: path.join(TEAM_OUT, "04-team-hero-1024.png") });
        await vp.locator("#tm-graphs").scrollIntoViewIfNeeded();
        await vp.waitForTimeout(300);
        await vp.locator("#tm-graphs").screenshot({ path: path.join(TEAM_OUT, "05-team-graphs-1024.png") });
      }
      if (w === 1024 && name === "enterprise") {
        await vp.screenshot({ path: path.join(OUT, "enterprise-1024-hero.png") });
        report.shots.push("enterprise-1024-hero.png");
      }
      if (w === 390) {
        await vp.screenshot({ path: path.join(OUT, `${name}-390-top.png`), clip: { x: 0, y: 0, width: 390, height: 844 } });
        report.shots.push(`${name}-390-top.png`);
        if (name === "team") {
          await vp.screenshot({ path: path.join(TEAM_OUT, "06-team-hero-390.png"), clip: { x: 0, y: 0, width: 390, height: 844 } });
          await vp.locator("#tm-fg-expert").scrollIntoViewIfNeeded();
          await vp.waitForTimeout(260);
          await vp.locator("#tm-fg-expert").screenshot({ path: path.join(TEAM_OUT, "07-team-graphs-390.png") });
        }
      }
    }
    await vCtx.close();
  }

  if (report.consoleErrors.length) failures.push(`Console errors: ${report.consoleErrors.join(" | ")}`);
  if (report.pageErrors.length) failures.push(`Page errors: ${report.pageErrors.join(" | ")}`);
  await browser.close();

  fs.writeFileSync(path.join(ROOT, "tmp/refinement-5-report.json"), JSON.stringify({ report, failures }, null, 2));
  console.log(JSON.stringify(report, null, 2));
  if (failures.length) {
    console.error(`=== REFINEMENT FAILURES (${failures.length}) ===`);
    for (const f of failures) console.error(" -", f);
    process.exit(1);
  }
  console.log("ALL 5 REFINEMENTS VERIFIED CLEANLY!");
})();
