import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { chromium } = require("/Users/ll/.npm/_npx/3442dd4983cdf813/node_modules/playwright-core");

const BASE = "http://127.0.0.1:4188";
const OUT_DIR = path.resolve("tmp/review/full-audit");
fs.mkdirSync(OUT_DIR, { recursive: true });

const ACTIVE_ROUTES = [
  "/index.html",
  "/pages/team.html",
  "/pages/enterprise.html",
  "/pages/pricing.html",
  "/pages/download.html",
  "/pages/docs.html",
  "/pages/trial.html",
  "/pages/auth.html",
  "/pages/billing.html",
  "/pages/checkout.html",
  "/pages/notifications.html",
  "/pages/profile.html",
  "/pages/privacy.html",
  "/pages/terms.html",
];

const REDIRECT_ROUTES = [
  ["/pages/product.html", "/index.html#ecosystem"],
  ["/pages/pricing-en.html?cycle=annual", "/pages/pricing.html?cycle=annual"],
  ["/pages/team-en.html", "/pages/team.html"],
  ["/pages/enterprise-en.html#contact", "/pages/enterprise.html#contact"],
  ["/pages/billing-en.html#credits", "/pages/billing.html#credits"],
  ["/pages/docs-en.html?article=credits", "/pages/docs.html?article=credits"],
  ["/pages/auth-en.html", "/pages/auth.html"],
  ["/pages/checkout-en.html", "/pages/checkout.html?plan=pro&cycle=monthly"],
  ["/pages/download-en.html", "/pages/download.html"],
  ["/pages/notifications-en.html", "/pages/notifications.html"],
  ["/pages/privacy-en.html", "/pages/privacy.html"],
  ["/pages/profile-en.html", "/pages/profile.html"],
  ["/pages/terms-en.html", "/pages/terms.html"],
  ["/pages/trial-en.html", "/pages/trial.html"],
];

const VIEWPORTS = [
  [1920, 1080],
  [1440, 900],
  [1280, 800],
  [1024, 800],
  [768, 1024],
  [390, 844],
  [320, 568],
];

function findExecutable() {
  const candidates = [
    "/Users/ll/Library/Caches/ms-playwright/chromium-1223/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing",
    "/Users/ll/Library/Caches/ms-playwright/chromium-1091/chrome-mac/Chromium.app/Contents/MacOS/Chromium",
  ];
  for (const c of candidates) {
    if (fs.existsSync(c)) return c;
  }
  return undefined;
}

const report = {
  passed: [],
  failed: [],
  routeErrors: [],
  redirects: [],
  overflow: [],
  interactions: {},
  screenshots: [],
};

function assert(name, cond, detail = "") {
  if (cond) {
    report.passed.push(name);
  } else {
    report.failed.push({ name, detail });
    console.error("FAIL:", name, detail);
  }
}

async function main() {
  const executablePath = findExecutable();
  const browser = await chromium.launch({ headless: true, executablePath });
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();

  const consoleErrors = [];
  const pageErrors = [];
  const net404s = [];

  page.on("console", (msg) => {
    if (msg.type() === "error") consoleErrors.push({ url: page.url(), text: msg.text() });
  });
  page.on("pageerror", (err) => {
    pageErrors.push({ url: page.url(), text: String(err) });
  });
  page.on("response", (res) => {
    if (res.status() >= 400 && !res.url().includes("Sage-0.3.0-arm64.dmg")) {
      net404s.push({ page: page.url(), status: res.status(), url: res.url() });
    }
  });

  // 1. Crawl active CN routes
  for (const route of ACTIVE_ROUTES) {
    const startCE = consoleErrors.length;
    const startPE = pageErrors.length;
    const start404 = net404s.length;
    await page.goto(BASE + route, { waitUntil: "networkidle" });
    await page.waitForTimeout(250);

    // Scroll through pages with lazy images so below-the-fold images trigger and finish loading
    const hasLazyImgs = await page.evaluate(
      () => document.querySelectorAll('img[loading="lazy"]').length > 0
    );
    if (hasLazyImgs) {
      await page.evaluate(async () => {
        const step = Math.max(400, window.innerHeight - 100);
        for (let y = 0; y <= document.documentElement.scrollHeight; y += step) {
          window.scrollTo({ top: y, behavior: "instant" });
          await new Promise((r) => setTimeout(r, 80));
        }
        window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "instant" });
        await new Promise((r) => setTimeout(r, 150));
        const pending = [...document.querySelectorAll("img")].filter(
          (img) => img.getClientRects().length > 0 && !img.complete
        );
        if (pending.length) {
          await Promise.race([
            Promise.all(
              pending.map(
                (img) =>
                  new Promise((resolve) => {
                    img.addEventListener("load", resolve, { once: true });
                    img.addEventListener("error", resolve, { once: true });
                  })
              )
            ),
            new Promise((r) => setTimeout(r, 5000)),
          ]);
        }
        window.scrollTo({ top: 0, behavior: "instant" });
      });
      await page.waitForLoadState("networkidle");
    }

    const imgCheck = await page.evaluate(() => {
      const imgs = [...document.querySelectorAll("img")];
      return imgs
        .filter((img) => {
          // Display-none responsive duplicates (e.g. .sm:hidden on desktop) are intentionally deferred by loading="lazy"
          if (img.getAttribute("loading") === "lazy" && img.getClientRects().length === 0) {
            return false;
          }
          return !img.complete || img.naturalWidth === 0;
        })
        .map((img) => img.getAttribute("src"));
    });

    const hasBadHref = await page.evaluate(() => {
      return [...document.querySelectorAll("a[href]")]
        .map((a) => a.getAttribute("href"))
        .filter((h) => h && (h.includes("#replay") || h.includes("index-en.html")));
    });

    const errs = {
      route,
      consoleErrors: consoleErrors.slice(startCE).length,
      pageErrors: pageErrors.slice(startPE).length,
      net404s: net404s.slice(start404).length,
      brokenImgs: imgCheck,
      badHrefs: hasBadHref,
    };
    report.routeErrors.push(errs);
    assert(
      `route-clean:${route}`,
      errs.consoleErrors === 0 && errs.pageErrors === 0 && errs.net404s === 0 && imgCheck.length === 0 && hasBadHref.length === 0,
      JSON.stringify(errs)
    );
  }

  // Capture initial desktop shots for upgraded pages
  const shots = [
    ["/index.html", "01-home-1440.png", false],
    ["/pages/trial.html", "02-trial-1440.png", true],
    ["/pages/checkout.html?plan=teams&cycle=annual&seats=3", "03-checkout-1440.png", true],
    ["/pages/auth.html?return=%2Fpages%2Fbilling.html", "04-auth-1440.png", true],
    ["/pages/download.html", "05-download-1440.png", true],
    ["/pages/notifications.html", "06-notifications-1440.png", true],
  ];
  for (const [route, file, fullPage] of shots) {
    await page.goto(BASE + route, { waitUntil: "networkidle" });
    await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(OUT_DIR, file), fullPage });
    report.screenshots.push(file);
  }

  // 2. Check redirects
  for (const [from, expectedEnd] of REDIRECT_ROUTES) {
    await page.goto(BASE + from, { waitUntil: "networkidle" });
    await page.waitForTimeout(200);
    const actual = page.url().replace(BASE, "");
    const ok = actual === expectedEnd;
    report.redirects.push({ from, expectedEnd, actual, ok });
    assert(`redirect:${from}`, ok, `expected ${expectedEnd}, got ${actual}`);
  }

  // 3. Interactive & boundary tests
  // 3a. trial.html
  await page.goto(BASE + "/pages/trial.html?track=shopify", { waitUntil: "networkidle" });
  const trackSelected = await page.getAttribute('[data-track="shopify"]', "aria-selected");
  await page.fill("#tr-target", "my-brand-store.com");
  await page.click('#tr-form button[type="submit"]');
  const normVal = await page.inputValue("#tr-target");
  await page.fill("#tr-target", "A".repeat(200));
  const cappedLen = (await page.inputValue("#tr-target")).length;
  await page.click('#tr-form button[type="submit"]');
  const trialOverflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  await page.fill("#tr-target", "<script>alert(1)</script>.com");
  await page.click('#tr-form button[type="submit"]');
  const xssRejected = await page.evaluate(() => !document.getElementById("tr-error").hidden);
  await page.fill("#tr-target", "valid-shop.myshopify.com");
  await page.click('#tr-form button[type="submit"]');
  await page.reload({ waitUntil: "networkidle" });
  const persistedTarget = await page.inputValue("#tr-target");
  report.interactions.trial = { trackSelected, normVal, cappedLen, trialOverflow, xssRejected, persistedTarget };
  assert("trial:query-track", trackSelected === "true", trackSelected);
  assert("trial:auto-https", normVal === "https://my-brand-store.com", normVal);
  assert("trial:maxlength-160", cappedLen <= 160, String(cappedLen));
  assert("trial:no-overflow", trialOverflow <= 1, String(trialOverflow));
  assert("trial:xss-domain-rejected", xssRejected, String(xssRejected));
  assert("trial:draft-persisted", persistedTarget.includes("valid-shop.myshopify.com"), persistedTarget);

  // 3b. checkout.html
  await page.goto(BASE + "/pages/checkout.html?plan=teams&cycle=monthly&seats=3", { waitUntil: "networkidle" });
  const credits3 = await page.textContent("#ck-credits");
  await page.fill("#ck-seats-input", "1");
  await page.locator("#ck-seats-input").blur();
  await page.waitForTimeout(80);
  const clampedSeatVal = await page.inputValue("#ck-seats-input");
  const seatHintVisible = await page.isVisible("#ck-seats-hint");
  await page.click('#ck-cycle-seg [data-cycle="annual"]');
  await page.waitForTimeout(80);
  const annualUrl = page.url();
  await page.fill("#ck-contact", "qa@example.com");
  await page.click('#ck-notify-form button[type="submit"]');
  await page.reload({ waitUntil: "networkidle" });
  const notifyPersisted = await page.isVisible("#ck-notify-done");
  report.interactions.checkout = { credits3, clampedSeatVal, seatHintVisible, annualUrl, notifyPersisted };
  assert("checkout:credits-total", credits3.includes("600 Credits"), credits3);
  assert("checkout:seat-clamped-ui", clampedSeatVal === "3" && seatHintVisible, `${clampedSeatVal} / ${seatHintVisible}`);
  assert("checkout:cycle-toggle-url", annualUrl.includes("cycle=annual"), annualUrl);
  assert("checkout:notify-persisted", notifyPersisted, String(notifyPersisted));

  // 3c. auth.html (Qoder-aligned progressive auth flow)
  await page.goto(BASE + "/pages/auth.html?return=%2Fpages%2Fbilling.html", { waitUntil: "networkidle" });
  const retBanner = await page.textContent("#au-return-note");
  await page.fill("#au-email", "not-an-email");
  await page.click("#au-continue-btn");
  const badEmailErr = await page.isVisible("#au-email-err");
  const step2HiddenOnBad = await page.evaluate(() => document.getElementById("au-step-2").hidden);
  await page.fill("#au-email", "ops@company.com");
  await page.click("#au-continue-btn");
  await page.waitForTimeout(150);
  const step2Visible = await page.isVisible("#au-step-2");
  await page.fill("#au-code", "12");
  await page.click("#au-submit-btn");
  const badOtpErr = await page.isVisible("#au-code-err");
  await page.click("#au-method-toggle");
  await page.click("#au-submit-btn");
  const emptyPwdErr = await page.isVisible("#au-pwd-err");
  report.interactions.auth = { retBanner, badEmailErr, step2HiddenOnBad, step2Visible, badOtpErr, emptyPwdErr };
  assert("auth:friendly-return", retBanner.includes("订阅与账单"), retBanner);
  assert("auth:reject-bad-email-send", badEmailErr && step2HiddenOnBad, `${badEmailErr}/${step2HiddenOnBad}`);
  assert("auth:step2-visible", step2Visible, String(step2Visible));
  assert("auth:reject-empty-pwd", emptyPwdErr, String(emptyPwdErr));
  assert("auth:reject-bad-otp", badOtpErr, String(badOtpErr));

  // 3d. download.html
  await page.goto(BASE + "/pages/download.html", { waitUntil: "networkidle" });
  await page.click("#dl-dmg-btn");
  await page.waitForTimeout(350);
  const dlFallback = await page.isVisible("#dl-fallback-notice");
  await page.click(".dl-hash-summary");
  const hashOpen = await page.evaluate(() => document.querySelector("details.dl-hash-box").open);
  report.interactions.download = { dlFallback, hashOpen };
  assert("download:graceful-404-fallback", dlFallback, String(dlFallback));
  assert("download:hash-details-open", hashOpen, String(hashOpen));
  await page.screenshot({ path: path.join(OUT_DIR, "05b-download-fallback-1440.png"), fullPage: true });
  report.screenshots.push("05b-download-fallback-1440.png");

  // 3e. docs.html
  await page.goto(BASE + "/pages/docs.html?article=members", { waitUntil: "networkidle" });
  const docsText = await page.textContent("#sd-article");
  await page.fill("#sd-search", "GPSR");
  const clearVisible = await page.isVisible("#sd-search-clear");
  const gpsrHits = await page.textContent("#sd-search-status");
  await page.click("#sd-search-clear");
  const clearedVal = await page.inputValue("#sd-search");
  report.interactions.docs = { has30Seat: docsText.includes("30 席"), clearVisible, gpsrHits, clearedVal };
  assert("docs:no-30-seat-conflict", !docsText.includes("30 席"), docsText.slice(0, 120));
  assert("docs:search-clear-and-gpsr", clearVisible && gpsrHits.includes("1"), `${clearVisible} / ${gpsrHits}`);
  assert("docs:cleared", clearedVal === "", clearedVal);

  // 3f. enterprise.html
  await page.goto(BASE + "/pages/enterprise.html?path=private#contact", { waitUntil: "networkidle" });
  const privateChecked = await page.isChecked('input[name="mode"][value="私有化部署"]');
  await page.fill("#ent-company", "测试跨境有限公司");
  await page.fill("#ent-phone", "13800138000");
  await page.fill("#ent-email", "invalid-email-no-at");
  await page.click('#ent-form button[type="submit"]');
  const emailErrShown = await page.isVisible("#err-email");
  await page.fill("#ent-email", "cto@crossborder.example");
  await page.click('#ent-form button[type="submit"]');
  await page.reload({ waitUntil: "networkidle" });
  const entPersisted = await page.isVisible("#ent-done");
  report.interactions.enterprise = { privateChecked, emailErrShown, entPersisted };
  assert("enterprise:private-preset", privateChecked, String(privateChecked));
  assert("enterprise:invalid-email-rejected", emailErrShown, String(emailErrShown));
  assert("enterprise:submit-persisted", entPersisted, String(entPersisted));

  // 3g. billing & profile hash sync
  await page.goto(BASE + "/pages/billing.html", { waitUntil: "networkidle" });
  await page.click('#bl-tabs [data-hash="credits"]');
  await page.waitForTimeout(80);
  const blCurrent = await page.getAttribute('#bl-tabs [data-hash="credits"]', "aria-current");
  await page.goto(BASE + "/pages/profile.html#api-keys", { waitUntil: "networkidle" });
  const pfLoginHref = await page.getAttribute("#pf-login-btn", "href");
  report.interactions.account = { blCurrent, pfLoginHref };
  assert("billing:aria-current", blCurrent === "page", String(blCurrent));
  assert("profile:preserve-hash-return", pfLoginHref.includes("api-keys"), pfLoginHref);

  // 3h. homepage contact persistence
  await page.goto(BASE + "/index.html#contact", { waitUntil: "networkidle" });
  await page.fill("#contact-company", "A");
  await page.fill("#contact-phone", "13800138000");
  await page.fill("#contact-goal", "广告与补货联合测算");
  await page.click('#contact button[type="submit"]');
  const homeShortCompRejected = await page.isVisible("#contact-company-error");
  await page.fill("#contact-company", "示例出海科技");
  await page.click('#contact button[type="submit"]');
  await page.waitForTimeout(100);
  await page.reload({ waitUntil: "networkidle" });
  const homeConsultPersisted = await page.evaluate(() => document.body.innerText.includes("已收到预约信息"));
  report.interactions.homeContact = { homeShortCompRejected, homeConsultPersisted };
  assert("home:short-company-rejected", homeShortCompRejected, String(homeShortCompRejected));
  assert("home:consult-persisted", homeConsultPersisted, String(homeConsultPersisted));

  // 4. Responsive overflow sweep across 7 viewports on upgraded core pages
  const SWEEP_PAGES = ["/index.html", "/pages/team.html", "/pages/enterprise.html", "/pages/pricing.html", "/pages/download.html", "/pages/trial.html", "/pages/checkout.html?plan=teams&seats=3", "/pages/auth.html"];
  for (const [w, h] of VIEWPORTS) {
    await page.setViewportSize({ width: w, height: h });
    for (const r of SWEEP_PAGES) {
      await page.goto(BASE + r, { waitUntil: "networkidle" });
      await page.waitForTimeout(120);
      const ov = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      if (ov > 1) {
        report.overflow.push({ route: r, vp: `${w}x${h}`, ov });
      }
    }
  }
  assert("responsive:7-viewports-zero-overflow", report.overflow.length === 0, JSON.stringify(report.overflow));

  // 125% root font scaling test at 390x844
  await page.setViewportSize({ width: 390, height: 844 });
  const scaleIssues = [];
  for (const r of ["/pages/trial.html", "/pages/checkout.html?plan=teams&seats=3", "/pages/auth.html", "/pages/download.html", "/pages/billing.html", "/pages/profile.html"]) {
    await page.goto(BASE + r, { waitUntil: "networkidle" });
    await page.evaluate(() => { document.documentElement.style.fontSize = "20px"; });
    await page.waitForTimeout(100);
    const ov = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    if (ov > 1) scaleIssues.push({ route: r, ov });
  }
  assert("a11y:125pct-font-zero-overflow", scaleIssues.length === 0, JSON.stringify(scaleIssues));

  // Mobile screenshots
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(BASE + "/pages/checkout.html?plan=teams&seats=3", { waitUntil: "networkidle" });
  await page.evaluate(() => { document.documentElement.style.fontSize = ""; });
  await page.screenshot({ path: path.join(OUT_DIR, "07-checkout-mobile-390.png"), fullPage: true });
  report.screenshots.push("07-checkout-mobile-390.png");

  await page.goto(BASE + "/pages/download.html", { waitUntil: "networkidle" });
  await page.screenshot({ path: path.join(OUT_DIR, "08-download-mobile-390.png"), fullPage: true });
  report.screenshots.push("08-download-mobile-390.png");

  await browser.close();

  fs.writeFileSync(path.join(OUT_DIR, "report.json"), JSON.stringify(report, null, 2));
  console.log("PASSED:", report.passed.length, "FAILED:", report.failed.length);
  if (report.failed.length) {
    console.log("FAILED_DETAILS:", JSON.stringify(report.failed, null, 2));
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
