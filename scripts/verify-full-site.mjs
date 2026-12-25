import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { chromium } = require("/Users/ll/.npm/_npx/3442dd4983cdf813/node_modules/playwright-core");

const BASE = "http://127.0.0.1:4188";
const ROOT = "/Users/ll/Documents/Sage/Sage官网/sage-homepage-next";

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

const ROUTES = [
  { name: "home", path: "/" },
  { name: "team", path: "/pages/team.html" },
  { name: "enterprise", path: "/pages/enterprise.html" },
  { name: "pricing", path: "/pages/pricing.html" },
  { name: "billing", path: "/pages/billing.html" },
  { name: "download", path: "/pages/download.html" },
  { name: "trial", path: "/pages/trial.html" },
  { name: "docs", path: "/pages/docs.html" },
  { name: "auth", path: "/pages/auth.html" },
  { name: "checkout", path: "/pages/checkout.html" },
  { name: "privacy", path: "/pages/privacy.html" },
  { name: "terms", path: "/pages/terms.html" },
  { name: "profile", path: "/pages/profile.html" },
  { name: "notifications", path: "/pages/notifications.html" },
];

const WORKBENCH_NAMES = [
  "VOC洞察",
  "广告增长",
  "Shopify运营",
  "内容审核",
  "社媒与达人运营",
  "AIGC 视频生产",
];

const BANNED = [
  "60 万",
  "60万",
  "600,000",
  "600000",
  "FDE",
  "前线部署",
  "三权分立",
  "三权",
  "制衡引擎",
  "联席研判",
  "联席",
  "数字原生组织",
  "异构",
  "赋能",
  "护城河",
  "心智",
  "闭环引擎",
  "底座门禁",
  "最小权限",
  "颗粒度",
  "多模态",
  "边际",
  "Landed Cost",
  "Decision Memo",
  "SLA",
  "VPC",
  "NDA",
  "BYOK",
  "iROAS",
  "AIGC 内容创作",
  "AIGC内容创作",
  "管理驾驶舱",
  "驾驶舱",
  "单项工具",
  "单项业务工具",
  "全局统筹",
  "全端共用",
  "ROLE 0",
  "STEP 0",
  "MODULE",
  "四个控制平面",
  "控制平面",
  "三级授权作用域",
  "授权作用域",
  "三层能力图谱",
  "异岗独立复核席",
  "78%",
  "综合毛利",
  "毛利压测",
  "COGS",
  "盈亏平衡",
  "BILLING_",
  "HB-0",
  "D-66",
  "D-85",
  "D-86",
  "D-63",
  "SVC-0",
  "0/8",
  "Wave 1",
  "Wave 2",
  "Wave 3",
  "Wave 4",
  "AGT-0",
  "MGT-0",
  "BVS-0",
  "待定",
  "筹备中",
  "内测中",
  "敬请期待",
  "——",
];

function collectTextAndAttrs() {
  const parts = [];
  if (document.body) parts.push(document.body.innerText || "");
  for (const el of document.querySelectorAll("[aria-label],[title],[alt],[placeholder]")) {
    for (const a of ["aria-label", "title", "alt", "placeholder"]) {
      const v = el.getAttribute(a);
      if (v) parts.push(v);
    }
  }
  const meta = document.querySelector('meta[name="description"]');
  if (meta && meta.content) parts.push(meta.content);
  return parts.join("\n");
}

function isDarkColor(rgb) {
  const m = rgb.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
  if (!m) return false;
  const lum = (0.299 * Number(m[1]) + 0.587 * Number(m[2]) + 0.114 * Number(m[3])) / 255;
  return lum < 0.45;
}

(async () => {
  const browser = await chromium.launch({ executablePath: findChrome(), headless: true });
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
  const page = await ctx.newPage();

  const failures = [];
  const report = {
    routesChecked: ROUTES.length,
    consoleErrors: [],
    pageErrors: [],
    brokenImages: [],
    bannedHits: [],
    gridLeaks: [],
    overflows: [],
    invisibleAfterScroll: [],
    navPolarity: {},
    dropdowns: {},
    homepage: {},
    parity: {},
    checks: {},
    interactive: {},
  };

  page.on("console", (msg) => {
    if (msg.type() === "error") report.consoleErrors.push(msg.text());
  });
  page.on("pageerror", (err) => report.pageErrors.push(err.message));

  async function scanBanned(label) {
    const txt = await page.evaluate(collectTextAndAttrs);
    for (const b of BANNED) {
      if (txt.includes(b)) {
        report.bannedHits.push(`${label}:${b}`);
        failures.push(`Banned/confidential string "${b}" found on ${label}`);
      }
    }
  }

  for (const r of ROUTES) {
    await page.setViewportSize({ width: 1440, height: 900 });
    const res = await page.goto(BASE + r.path, { waitUntil: "networkidle" });
    if (!res || res.status() !== 200) {
      failures.push(`Route ${r.path} returned ${res?.status()}`);
      continue;
    }

    if (r.name !== "home") {
      const ink = await page.evaluate(() => {
        const el = document.querySelector("#sage-shell-header .sage-nav-link");
        return el ? getComputedStyle(el).color : null;
      });
      if (ink) {
        const ok = isDarkColor(ink);
        report.navPolarity[r.name] = { color: ink, dark: ok };
        if (!ok) failures.push(`Light subpage nav not dark on ${r.name}: ${ink}`);
      }

      // Check zero background grids/dots on subpages
      const gridLeak = await page.evaluate(() => {
        const suspects = [];
        const els = [document.body, document.querySelector("main"), ...document.querySelectorAll("section")].filter(Boolean);
        for (const el of els) {
          for (const pseudo of [null, "::before", "::after"]) {
            const cs = pseudo ? getComputedStyle(el, pseudo) : getComputedStyle(el);
            const bi = cs.backgroundImage || "";
            const bs = cs.backgroundSize || "";
            if (/linear-gradient/i.test(bi) && /1px/i.test(bi)) {
              suspects.push(`${el.tagName}${pseudo || ""}: ${bi.slice(0, 80)}`);
            }
            if (/\b\d+px\s+\d+px\b/.test(bs) && bi !== "none") {
              suspects.push(`${el.tagName}${pseudo || ""} size=${bs}`);
            }
          }
        }
        return suspects;
      });
      if (gridLeak.length) {
        report.gridLeaks.push({ route: r.name, hits: gridLeak });
        failures.push(`Background grid/dot leak on ${r.name}: ${gridLeak.join("; ")}`);
      }
    }

    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 520) {
        window.scrollTo(0, y);
        await new Promise((res) => setTimeout(res, 40));
      }
      window.scrollTo(0, 0);
    });
    await page.waitForTimeout(250);

    const broken = await page.evaluate(() =>
      [...document.querySelectorAll("img")]
        .filter((img) => {
          const rect = img.getBoundingClientRect();
          return rect.width > 0 && rect.height > 0 && (!img.complete || img.naturalWidth === 0);
        })
        .map((img) => img.getAttribute("src")),
    );
    if (broken.length) {
      report.brokenImages.push({ route: r.name, srcs: broken });
      failures.push(`Broken images on ${r.name}: ${broken.join(", ")}`);
    }

    const invisible = await page.evaluate(() => {
      const main = document.querySelector("main");
      if (!main) return [];
      const hits = [];
      for (const el of main.querySelectorAll("h1,h2,h3,p,a,button,li,td,th")) {
        const txt = (el.textContent || "").trim();
        if (!txt) continue;
        const rect = el.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) continue;
        const cs = getComputedStyle(el);
        if (cs.display === "none" || cs.visibility === "hidden") continue;
        let op = 1;
        let cur = el;
        while (cur && cur !== document.body) {
          op *= Number(getComputedStyle(cur).opacity || 1);
          cur = cur.parentElement;
        }
        if (op < 0.05) hits.push(`${el.tagName}:${txt.slice(0, 18)}(op=${op.toFixed(2)})`);
      }
      return hits.slice(0, 6);
    });
    if (invisible.length) {
      report.invisibleAfterScroll.push({ route: r.name, hits: invisible });
      failures.push(`Invisible text after scroll on ${r.name}: ${invisible.join(", ")}`);
    }

    await scanBanned(r.name);

    if (r.name === "home") {
      await page.getByRole("button", { name: "产品" }).click();
      await page.waitForTimeout(260);
      await scanBanned("home:dropdown");
      const dd = await page.evaluate((wbNames) => {
        const menu = document.getElementById("nav-product-menu");
        if (!menu) return { missing: true };
        const links = [...menu.querySelectorAll("a[href]")].map((a) => ({
          text: (a.textContent || "").trim().slice(0, 30),
          href: a.getAttribute("href"),
        }));
        const disabled = [...menu.querySelectorAll('[aria-disabled="true"]')].map((el) => {
          const cs = getComputedStyle(el);
          return {
            text: (el.textContent || "").trim().replace(/\s+/g, " ").slice(0, 30),
            hasHref: el.hasAttribute("href"),
            cursor: cs.cursor,
            opacity: cs.opacity,
          };
        });
        const text = menu.innerText || "";
        const missingWb = wbNames.filter((n) => !text.includes(n));
        return { links, disabled, missingWb, hasRemoved: text.includes("AIGC 内容创作") || text.includes("AIGC内容创作") };
      }, WORKBENCH_NAMES);
      report.dropdowns.home = dd;
      if (dd.missing || dd.links.length !== 1) failures.push(`Home dropdown link count != 1: ${JSON.stringify(dd.links)}`);
      if (dd.links && dd.links[0]) {
        const targetRes = await page.request.get(new URL(dd.links[0].href, BASE + "/").toString());
        if (targetRes.status() !== 200) failures.push(`Home dropdown link not 200: ${dd.links[0].href}`);
      }
      if (dd.disabled.length !== 7) failures.push(`Home dropdown disabled items != 7: ${dd.disabled.length}`);
      if (dd.disabled.some((d) => d.hasHref || d.cursor !== "default" || Number(d.opacity) !== 1)) {
        failures.push(`Home dropdown disabled style defect: ${JSON.stringify(dd.disabled)}`);
      }
      if (dd.missingWb.length) failures.push(`Home dropdown missing workbench items: ${dd.missingWb.join(", ")}`);
      if (dd.hasRemoved) failures.push("Home dropdown still contains AIGC 内容创作");

      await page.keyboard.press("Escape");
      await page.waitForTimeout(350);
      if ((await page.locator("#nav-product-menu").count()) > 0) failures.push("Home dropdown did not close on Escape");
      await page.getByRole("button", { name: "产品" }).click();
      await page.waitForTimeout(200);
      await page.mouse.click(50, 400);
      await page.waitForTimeout(200);
      if ((await page.locator("#nav-product-menu").count()) > 0) failures.push("Home dropdown did not close on outside click");

      const ecoStageText = await page.locator("#ecosystem-stage").innerText();
      if (!ecoStageText.includes("工作台")) failures.push("Home #ecosystem-stage missing 工作台");
      if (ecoStageText.includes("管理驾驶舱") || ecoStageText.includes("AIGC 内容创作")) {
        failures.push("Home #ecosystem-stage still contains removed product");
      }
      for (const n of WORKBENCH_NAMES) {
        if (!ecoStageText.includes(n)) failures.push(`Home #ecosystem-stage missing ${n}`);
      }

      const h1440 = await page.evaluate(() => document.documentElement.scrollHeight);
      report.homepage.height1440 = h1440;
      if (h1440 < 4500 || h1440 > 5200) failures.push(`Homepage 1440px height ${h1440}px outside [4500, 5200]`);

      for (const w of [1440, 1280, 1024]) {
        await page.setViewportSize({ width: w, height: w === 1024 ? 800 : 900 });
        await page.locator("#ecosystem").scrollIntoViewIfNeeded();
        await page.waitForTimeout(180);
        const m = await page.evaluate(() => {
          const grid = document.querySelector("#ecosystem .mt-8.grid");
          const left = grid?.children[0];
          const right = grid?.children[1];
          const diff = left && right ? Math.abs(left.getBoundingClientRect().bottom - right.getBoundingClientRect().bottom) : 999;
          const pills = [...document.querySelectorAll("#ecosystem .eco-chapter-time-pill")].map((p) => {
            const card = p.closest(".eco-chapter-card");
            return { t: p.textContent.trim(), clipped: p.getBoundingClientRect().right > card.getBoundingClientRect().right - 0.5 };
          });
          return { bottomDiff: Number(diff.toFixed(1)), pills };
        });
        report.homepage[`eco${w}`] = m;
        if (m.bottomDiff > 2) failures.push(`Ecosystem column bottom diff at ${w}px: ${m.bottomDiff}px`);
        if (m.pills.some((p) => p.clipped)) failures.push(`Ecosystem timestamp clipped at ${w}px: ${JSON.stringify(m.pills)}`);
      }
      await page.setViewportSize({ width: 1440, height: 900 });
    }

    if (r.name === "team") {
      await page.locator("#sage-product-btn").click();
      await page.locator("#sage-product-mega").waitFor({ state: "visible" });
      await page.waitForTimeout(260);
      await scanBanned("team:dropdown");
      const dd = await page.evaluate((wbNames) => {
        const menu = document.getElementById("sage-product-mega");
        if (!menu || menu.hidden) return { missing: true };
        const links = [...menu.querySelectorAll("a[href]")].map((a) => ({
          text: (a.textContent || "").trim().slice(0, 30),
          href: a.getAttribute("href"),
        }));
        const disabled = [...menu.querySelectorAll('[aria-disabled="true"]')].map((el) => {
          const cs = getComputedStyle(el);
          return { hasHref: el.hasAttribute("href"), cursor: cs.cursor, opacity: cs.opacity };
        });
        const text = menu.innerText || "";
        const missingWb = wbNames.filter((n) => !text.includes(n));
        return { links, disabled, missingWb, hasRemoved: text.includes("AIGC 内容创作") || text.includes("AIGC内容创作") };
      }, WORKBENCH_NAMES);
      report.dropdowns.team = dd;
      if (dd.missing || dd.links.length !== 1) failures.push(`Subpage dropdown link count != 1: ${JSON.stringify(dd.links)}`);
      if (dd.disabled.length !== 7 || dd.disabled.some((d) => d.hasHref || d.cursor !== "default" || Number(d.opacity) !== 1)) {
        failures.push(`Subpage dropdown disabled defect: ${JSON.stringify(dd.disabled)}`);
      }
      if (dd.missingWb.length) failures.push(`Subpage dropdown missing wb: ${dd.missingWb.join(", ")}`);
      if (dd.hasRemoved) failures.push("Subpage dropdown still contains AIGC 内容创作");
      await page.keyboard.press("Escape");
      await page.waitForTimeout(150);

      // Strict v12 Team checks (reference-fused, zero eyebrow, zero preview dock, 53 exact roles, horizontal @1024)
      const tc = await page.evaluate(() => {
        const mainText = document.querySelector("main")?.innerText || "";
        const h1 = document.querySelector("h1");
        const hasEyebrow = Boolean(h1?.previousElementSibling);
        const h2Eyebrows = [...document.querySelectorAll("main h2")].filter((h) => {
          const prev = h.previousElementSibling;
          return prev && /kicker|eyebrow/i.test(prev.className || "");
        }).length;
        const h1Text = (h1?.innerText || "").trim();
        const leadText = (document.querySelector(".tm-lead")?.innerText || "").trim();
        const avatars = document.querySelectorAll('img[src*="assets/people/"]').length;
        const rosterAvatars = document.querySelectorAll('#tm-roster-panel img').length;
        const fakeTokens = ["咖啡机", "叠券", "28.4%", "3.8%", "黑五"].filter((t) => mainText.includes(t));
        const hasDock = Boolean(document.querySelector(".sage-preview-dock"));
        const nodes = document.querySelectorAll("#tm-canvas .tm-node").length;
        const roleAcc = document.querySelectorAll("#tm-roles .tm-role-acc").length;
        const steps = document.querySelectorAll(".tm-steps-grid .tm-step").length;
        const wavePaths = document.querySelectorAll("#tm-wave path").length;
        const gcards = document.querySelectorAll("#tm-graphs .tm-gcard").length;
        const appTabs = document.querySelectorAll("#tm-app-tabs .tm-app-tab").length;
        const rosterTabs = document.querySelectorAll("#tm-roster-tabs .tm-rtab").length;
        const darkWindows = document.querySelectorAll(".tm-dark-frame").length;
        return {
          hasEyebrow, h2Eyebrows, h1Text, leadText, avatars, rosterAvatars,
          fakeTokens, hasDock, nodes, roleAcc, steps, wavePaths, gcards, appTabs, rosterTabs, darkWindows,
        };
      });
      report.checks.team = tc;
      if (tc.hasEyebrow || tc.h2Eyebrows > 0) failures.push(`Team v12 has eyebrow element: h1=${tc.hasEyebrow}, h2=${tc.h2Eyebrows}`);
      if (tc.h1Text !== "多位专家协作完成，关键处由你把关") failures.push(`Team v12 H1 mismatch: "${tc.h1Text}"`);
      if (tc.leadText !== "每个任务由一位主责专家牵头，按需组织协作与复核。") failures.push(`Team v12 lead mismatch: "${tc.leadText}"`);
      if (tc.avatars < 6 || tc.avatars > 24 || tc.rosterAvatars !== 0) failures.push(`Team v12 avatar count defect: total=${tc.avatars}, roster=${tc.rosterAvatars}`);
      if (tc.fakeTokens.length) failures.push(`Team v12 contains fake script tokens: ${tc.fakeTokens.join(", ")}`);
      if (tc.hasDock) failures.push("Team v12 still contains .sage-preview-dock");
      if (tc.nodes !== 7 || tc.roleAcc !== 4 || tc.steps !== 7 || tc.wavePaths !== 28 || tc.gcards !== 4 || tc.appTabs !== 4 || tc.rosterTabs !== 9 || tc.darkWindows !== 1) {
        failures.push(`Team v12 structure defect: ${JSON.stringify(tc)}`);
      }

      // Interactive tests: gate approve + replay, role 'you' scope pills, app tab 3 sandbox + tab 4 sidechat, roster total 53
      await page.locator("#tm-gate-approve").click();
      await page.waitForTimeout(120);
      const gateState = (await page.locator("#tm-gate-state").innerText()).trim();
      await page.locator("#tm-orch-replay").click();
      await page.waitForTimeout(120);
      const gateReset = (await page.locator("#tm-gate-state").innerText()).trim();

      await page.locator('#tm-roles [data-role="you"] .tm-role-acc-btn').click();
      await page.waitForTimeout(120);
      const scopeCount = await page.locator("#tm-role-card .tm-scope-pill").count();

      await page.locator('#tm-app-tabs [data-atab="create"]').click();
      await page.waitForTimeout(120);
      const sbBefore = await page.locator("#tm-sandbox").getAttribute("aria-checked");
      await page.locator("#tm-sandbox").click();
      const sbAfter = await page.locator("#tm-sandbox").getAttribute("aria-checked");

      await page.locator('#tm-app-tabs [data-atab="collab"]').click();
      await page.waitForTimeout(120);
      await page.locator("#tm-sidechat").click();
      const drawerVis = await page.locator("#tm-sidechat-drawer").isVisible();

      let totalRosterRows = 0;
      for (let i = 0; i < 9; i++) {
        await page.locator("#tm-roster-tabs .tm-rtab").nth(i).click();
        totalRosterRows += await page.locator("#tm-roster-panel tbody tr").count();
      }
      if (gateState !== "已确认 · 版本 v1" || gateReset !== "等待确认" || scopeCount !== 3 || sbBefore === sbAfter || !drawerVis || totalRosterRows !== 53) {
        failures.push(`Team v12 interactive failed: gate=${gateState}, reset=${gateReset}, scopes=${scopeCount}, sb=${sbBefore}->${sbAfter}, drawer=${drawerVis}, roster=${totalRosterRows}`);
      }
      report.interactive.team = { gateState, gateReset, scopeCount, sbBefore, sbAfter, drawerVis, totalRosterRows };
    }

    if (r.name === "enterprise") {
      const ep = await page.evaluate(() => {
        const main = document.querySelector("main");
        const h1 = document.querySelector("h1");
        const hasEyebrow = Boolean(h1?.previousElementSibling);
        const h2Eyebrows = [...document.querySelectorAll("main h2")].filter((h) => {
          const prev = h.previousElementSibling;
          return prev && /kicker|eyebrow/i.test(prev.className || "");
        }).length;
        const h1Text = (h1?.innerText || "").trim();
        const leadText = (document.querySelector(".rf-lead")?.innerText || "").trim();
        const hasDock = Boolean(document.querySelector(".sage-preview-dock"));
        const spiroCount = document.querySelectorAll("#en-spiro ellipse").length;
        const conBtns = document.querySelectorAll("#en-console .en-con-btn").length;
        const phases = document.querySelectorAll("#en-phases .en-phase").length;
        const secCols = document.querySelectorAll("#en-security .en-scard").length;
        const matrixCols = document.querySelectorAll("#tracks thead th").length;
        const tracksText = document.querySelector("#tracks")?.innerText || "";
        const tracksHasPrice = /¥|\d+\s*万/.test(tracksText);
        const body = main.innerText || "";
        const requiredStacks = ["Amazon", "Shopify", "TikTok Shop", "领星", "赛盒", "易仓", "金蝶", "飞书", "企业微信"];
        const missingStacks = requiredStacks.filter((s) => !body.includes(s));
        return {
          hasEyebrow,
          h2Eyebrows,
          h1Text,
          leadText,
          hasDock,
          spiroCount,
          conBtns,
          phases,
          secCols,
          matrixCols,
          tracksHasPrice,
          missingStacks,
          hasContactAnchor: Boolean(document.getElementById("contact") && document.getElementById("cooperation")),
        };
      });
      report.parity.enterprise = ep;
      if (ep.hasEyebrow || ep.h2Eyebrows > 0) failures.push(`Enterprise v12 has eyebrow element: h1=${ep.hasEyebrow}, h2=${ep.h2Eyebrows}`);
      if (ep.h1Text !== "让 AI 读懂你的业务，而不只是一个工具") failures.push(`Enterprise live H1 mismatch: "${ep.h1Text}"`);
      if (ep.leadText !== "把企业的数据、知识、流程与系统，变成可交付的能力。") failures.push(`Enterprise live lead mismatch: "${ep.leadText}"`);
      if (ep.hasDock) failures.push("Enterprise v12 still contains .sage-preview-dock");
      if (ep.spiroCount !== 18 || ep.conBtns !== 4 || ep.phases !== 4 || ep.secCols !== 3) {
        failures.push(`Enterprise v12 structure defect: ${JSON.stringify(ep)}`);
      }
      if (ep.matrixCols !== 4 || ep.tracksHasPrice) failures.push(`Enterprise matrix defect: cols=${ep.matrixCols}, hasPrice=${ep.tracksHasPrice}`);
      if (ep.missingStacks.length) failures.push(`Enterprise missing stacks: ${ep.missingStacks.join(", ")}`);
      if (!ep.hasContactAnchor) failures.push("Enterprise missing #contact or #cooperation anchor");

      // Interactive: console view switch + roadmap phase click
      await page.locator('#en-console .en-con-btn[data-view="rules"]').click();
      await page.waitForTimeout(80);
      const conTitle = (await page.locator("#en-con-title").innerText()).trim();
      await page.locator("#en-phases .en-phase").nth(2).click();
      await page.waitForTimeout(80);
      const phase2Sel = await page.locator("#en-phases .en-phase").nth(2).getAttribute("aria-selected");
      if (conTitle !== "口径规则" || phase2Sel !== "true") {
        failures.push(`Enterprise v12 interactive failed: conTitle=${conTitle}, phase2Sel=${phase2Sel}`);
      }

      await page.goto(BASE + "/pages/enterprise.html?path=fde", { waitUntil: "networkidle" });
      const fdeChecked = await page.locator('input[name="mode"][value="专项实施"]').isChecked();
      await page.goto(BASE + "/pages/enterprise.html#pilot", { waitUntil: "networkidle" });
      const pilotChecked = await page.locator('input[name="mode"][value="专项实施"]').isChecked();
      await page.goto(BASE + "/pages/enterprise.html?path=product", { waitUntil: "networkidle" });
      const productChecked = await page.locator('input[name="mode"][value="直接使用 Sage"]').isChecked();
      if (!fdeChecked || !pilotChecked || !productChecked) {
        failures.push(`Enterprise preset routing failed: fde=${fdeChecked}, pilot=${pilotChecked}, product=${productChecked}`);
      }
      report.interactive.enterprise = { conTitle, phase2Sel, fdeChecked, pilotChecked, productChecked };
    }

    if (r.name === "pricing") {
      const pc = await page.evaluate(() => {
        const body = document.body.innerText || "";
        const cards = [...document.querySelectorAll("#plans-grid .pr-card")];
        const heights = cards.map((c) => c.getBoundingClientRect().height);
        const btns = cards.map((c) => c.querySelector(".pr-actions a"));
        const btnTops = btns.map((b) => b.getBoundingClientRect().top);
        const cardStyles = cards.map((c) => {
          const cs = getComputedStyle(c);
          const bf = getComputedStyle(c, "::before");
          return {
            bg: cs.backgroundColor,
            btColor: cs.borderTopColor,
            btWidth: cs.borderTopWidth,
            beforeContent: bf.content,
            beforeHeight: bf.height,
          };
        });
        const btnStyles = btns.map((b) => {
          const cs = getComputedStyle(b);
          return { bg: cs.backgroundColor, color: cs.color, border: cs.borderColor };
        });
        const privCard = document.querySelector('[data-plan-card="私有化部署"]');
        const privPrice = (privCard?.querySelector(".pr-price-val")?.textContent || "").trim();
        const privCta = (privCard?.querySelector(".pr-actions a")?.textContent || "").trim();
        const privHref = privCard?.querySelector(".pr-actions a")?.getAttribute("href") || "";
        const hasDollar = body.includes("$");
        const hasCorePrices =
          body.includes("1 Credit = ¥1.00") &&
          body.includes("¥199") &&
          body.includes("¥599") &&
          body.includes("3 席起") &&
          body.includes("¥1,190") &&
          body.includes("10 席起");
        const h1Text = (document.querySelector("h1")?.innerText || "").trim();
        const leadText = (document.querySelector(".mv-lead")?.innerText || "").trim();
        const leadLen = leadText.length;
        const subLens = [...document.querySelectorAll(".mv-sub")].map((el) => el.textContent.trim().length);
        return {
          h1Text,
          leadText,
          cardCount: cards.length,
          cardDiff: Number((Math.max(...heights) - Math.min(...heights)).toFixed(1)),
          btnTopDiff: Number((Math.max(...btnTops) - Math.min(...btnTops)).toFixed(1)),
          hasDollar,
          hasCorePrices,
          privPrice,
          privPriceHasDigit: /\d/.test(privPrice),
          privCta,
          privHref,
          leadLen,
          maxSubLen: subLens.length ? Math.max(...subLens) : 0,
          equalCards: new Set(cardStyles.map((s) => JSON.stringify(s))).size === 1,
          equalBtns: new Set(btnStyles.map((s) => JSON.stringify(s))).size === 1,
          cardStyles,
          btnStyles,
        };
      });
      report.checks.pricing = pc;
      if (pc.h1Text !== "选择适合你的 Sage 计划") failures.push(`Pricing live H1 mismatch: "${pc.h1Text}"`);
      if (pc.leadText !== "从个人到企业，选择适合你的方案。") failures.push(`Pricing live lead mismatch: "${pc.leadText}"`);
      if (pc.cardCount !== 4) failures.push(`Pricing flagship cards ${pc.cardCount} != 4`);
      if (pc.cardDiff > 2 || pc.btnTopDiff > 2) failures.push(`Pricing parity defect: cardDiff=${pc.cardDiff}, btnTopDiff=${pc.btnTopDiff}`);
      if (pc.hasDollar) failures.push("Pricing page contains forbidden dollar sign ($)");
      if (!pc.hasCorePrices) failures.push("Pricing page missing core authoritative prices");
      if (pc.privPrice !== "按需定制" || pc.privPriceHasDigit) failures.push(`Private deployment price defect: "${pc.privPrice}"`);
      if (pc.privCta !== "预约评估" || pc.privHref !== "enterprise.html#contact") {
        failures.push(`Private deployment CTA defect: "${pc.privCta}" -> "${pc.privHref}"`);
      }
      if (pc.leadLen > 28 || pc.maxSubLen > 24) failures.push(`Pricing copy exceeds limit: lead=${pc.leadLen}, maxSub=${pc.maxSubLen}`);
      if (!pc.equalCards || !pc.equalBtns) failures.push(`Pricing cards/buttons NOT equal: ${JSON.stringify({ cardStyles: pc.cardStyles, btnStyles: pc.btnStyles })}`);

      // Test clicking private CTA navigates to enterprise#contact
      await page.locator('[data-plan-card="私有化部署"] .pr-actions a').click();
      await page.waitForLoadState("networkidle");
      if (!page.url().includes("enterprise.html#contact")) {
        failures.push(`Clicking private CTA landed on unexpected URL: ${page.url()}`);
      }
      await page.goto(BASE + "/pages/pricing.html", { waitUntil: "networkidle" });

      // Test seat stepper (3 -> 4) & annual toggle
      await page.locator("#pr-seat-inc").click();
      const s4Text = await page.locator("#plans-grid").innerText();
      if (!s4Text.includes("¥2,396") || !s4Text.includes("800 Credits")) {
        failures.push("Pricing Teams 4-seat math wrong");
      }
      await page.locator('[data-cycle="annual"]').click();
      await page.waitForTimeout(80);
      const annText = await page.locator("#plans-grid").innerText();
      if (!annText.includes("¥179") || !annText.includes("¥499") || !annText.includes("¥990")) {
        failures.push("Pricing annual toggle missing ¥179 / ¥499 / ¥990");
      }
      report.interactive.pricing = { teams4SeatsOk: true, annualOk: true, privateCtaNavOk: true };
    }

    for (const [w, h] of [[1440, 900], [1024, 800], [920, 800], [390, 844]]) {
      await page.setViewportSize({ width: w, height: h });
      await page.waitForTimeout(140);
      const ov = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      if (ov > 1) {
        report.overflows.push(`${r.name}@${w}:+${ov}px`);
        failures.push(`Overflow on ${r.name}@${w}: +${ov}px`);
      }
      // Header horizontal check at 920px & 1024px
      if ((r.name === "team" || r.name === "enterprise" || r.name === "pricing") && (w === 920 || w === 1024)) {
        const hdr = await page.evaluate(() => {
          const nav = document.querySelector("#sage-shell-header .sage-nav");
          const mob = document.querySelector("#sage-shell-header .sage-mobile-btn");
          return {
            navDisplay: nav ? getComputedStyle(nav).display : "missing",
            mobDisplay: mob ? getComputedStyle(mob).display : "missing",
          };
        });
        if (hdr.navDisplay !== "flex" || hdr.mobDisplay !== "none") {
          failures.push(`Header collapsed at ${w}px on ${r.name}: ${JSON.stringify(hdr)}`);
        }
      }
      // Horizontal hero topology check at 1024px
      if (r.name === "team" && w === 1024) {
        const topo = await page.evaluate(() => {
          const lead = document.querySelector('[data-nid="lead"]')?.getBoundingClientRect();
          const gate = document.getElementById("tm-gate")?.getBoundingClientRect();
          return lead && gate ? { sameRow: Math.abs(lead.top - gate.top) < 120, leftOfGate: lead.right < gate.left } : null;
        });
        if (!topo || !topo.sameRow || !topo.leftOfGate) {
          failures.push(`Team hero not horizontal at 1024px: ${JSON.stringify(topo)}`);
        }
      }
      if (r.name === "enterprise" && w === 1024) {
        const topo = await page.evaluate(() => {
          const cols = document.querySelectorAll("#en-hub .en-hub-col");
          if (cols.length < 2) return null;
          const l = cols[0].getBoundingClientRect();
          const ri = cols[1].getBoundingClientRect();
          return { topDiff: Math.abs(l.top - ri.top), leftOfRight: l.right < ri.left };
        });
        if (!topo || topo.topDiff >= 60 || !topo.leftOfRight) {
          failures.push(`Enterprise hero hub not horizontal at 1024px: ${JSON.stringify(topo)}`);
        }
      }
      if (r.name === "home" && w === 390) {
        report.homepage.height390 = await page.evaluate(() => document.documentElement.scrollHeight);
        await page.locator('button[aria-label="打开导航菜单"]').click();
        await page.waitForTimeout(150);
        await scanBanned("home:mobile-drawer");
        await page.locator('button[aria-label="关闭导航菜单"]').click();
      }
      if (r.name === "team" && w === 390) {
        await page.locator("#sage-mobile-toggle").click();
        await page.waitForTimeout(150);
        await scanBanned("team:mobile-drawer");
        await page.locator("#sage-mobile-toggle").click();
      }
    }
  }

  if (report.consoleErrors.length) failures.push(`Console errors: ${report.consoleErrors.join(" | ")}`);
  if (report.pageErrors.length) failures.push(`Page errors: ${report.pageErrors.join(" | ")}`);

  await browser.close();
  fs.mkdirSync(path.join(ROOT, "tmp"), { recursive: true });
  fs.writeFileSync(path.join(ROOT, "tmp/verify-report.json"), JSON.stringify({ report, failures }, null, 2));
  console.log(JSON.stringify(report, null, 2));
  if (failures.length) {
    console.error(`=== FAILURES (${failures.length}) ===`);
    for (const f of failures) console.error(" -", f);
    process.exit(1);
  }
  console.log("ALL CHECKS PASSED!");
})();
