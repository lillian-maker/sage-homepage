import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { chromium } = require("/Users/ll/.npm/_npx/3442dd4983cdf813/node_modules/playwright-core");

const BASE = "http://127.0.0.1:4188";
const OUT = path.resolve("tmp/review/auth-qoder");
fs.mkdirSync(OUT, { recursive: true });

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

const checks = [];
function assert(name, ok, detail = "") {
  checks.push({ name, ok, detail });
  if (!ok) console.error(`FAIL [${name}] ${detail}`);
}

(async () => {
  const browser = await chromium.launch({ headless: true, executablePath: findChrome() });
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
  const page = await ctx.newPage();
  const pageErrors = [];
  const consoleErrors = [];
  page.on("pageerror", (e) => pageErrors.push(e.message));
  page.on("console", (m) => { if (m.type() === "error") consoleErrors.push(m.text()); });

  // 1. Login initial state (1440x900)
  await page.goto(BASE + "/pages/auth.html", { waitUntil: "networkidle" });
  await page.waitForTimeout(200);
  const signInTitle = await page.title();
  const h1Text = await page.textContent("#au-title");
  const placeholder = await page.getAttribute("#au-email", "placeholder");
  const bodyText = await page.evaluate(() => document.body.innerText);
  const hasQoder = /qoder/i.test(bodyText) || /qoder/i.test(signInTitle);
  const hasGreen = await page.evaluate(() => {
    const bg = getComputedStyle(document.getElementById("au-continue-btn")).backgroundColor;
    return bg.includes("37, 90, 65") || bg;
  });
  const legalText = await page.evaluate(() => document.querySelector(".au-legal").innerText.replace(/\s+/g, " ").trim());
  const hasHeaderFooter = await page.evaluate(() => Boolean(document.getElementById("sage-shell-header") || document.getElementById("sage-shell-footer")));
  const ov1440 = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  await page.screenshot({ path: path.join(OUT, "01-signin-1440.png") });

  assert("signin:title", signInTitle === "登录 | Sage - 出海品牌的 AI 原生团队", signInTitle);
  assert("signin:h1", h1Text.trim() === "登录", h1Text);
  assert("signin:placeholder", placeholder === "请输入个人或企业邮箱", placeholder);
  assert("signin:no-qoder-text", !hasQoder, String(hasQoder));
  assert("signin:sage-steel-cta", hasGreen === "rgb(57, 99, 151)", String(hasGreen));
  assert("signin:legal-row", legalText === "服务条款 · 隐私政策", legalText);
  assert("signin:no-shell-chrome", !hasHeaderFooter, String(hasHeaderFooter));
  assert("signin:ov-1440", ov1440 === 0, String(ov1440));

  // 2. Empty & invalid email validation
  await page.click("#au-continue-btn");
  const emptyErrVisible = await page.isVisible("#au-email-err");
  const emptyErrMsg = await page.textContent("#au-email-err");
  await page.fill("#au-email", "not-valid-email");
  await page.click("#au-continue-btn");
  const badErrVisible = await page.isVisible("#au-email-err");
  const badErrMsg = await page.textContent("#au-email-err");
  await page.screenshot({ path: path.join(OUT, "02-signin-err-1440.png") });
  assert("signin:empty-email-err", emptyErrVisible && emptyErrMsg.length > 0, emptyErrMsg);
  assert("signin:invalid-email-err", badErrVisible && badErrMsg.includes("有效"), badErrMsg);

  // 3. Step 2 OTP + 60s countdown
  await page.fill("#au-email", "ops@sage-brand.com");
  await page.click("#au-continue-btn");
  await page.waitForTimeout(250);
  const step2Visible = await page.isVisible("#au-step-2");
  const echoEmail = await page.textContent("#au-echo-email");
  const resendText = await page.textContent("#au-resend-btn");
  const resendDisabled = await page.isDisabled("#au-resend-btn");
  await page.screenshot({ path: path.join(OUT, "03-signin-step2-otp-1440.png") });
  assert("step2:visible", step2Visible, String(step2Visible));
  assert("step2:echo-email", echoEmail === "ops@sage-brand.com", echoEmail);
  assert("step2:countdown-active", resendDisabled && /s 后重发/.test(resendText), resendText);

  // 4. Step 2 Password + Forgot password
  await page.click("#au-method-toggle");
  await page.waitForTimeout(200);
  const pwdVisible = await page.isVisible("#au-pwd-panel");
  await page.click("#au-forgot-btn");
  await page.waitForTimeout(150);
  const forgotNotice = await page.textContent("#au-feedback-text");
  await page.screenshot({ path: path.join(OUT, "04-signin-step2-pwd-1440.png") });
  assert("step2:pwd-visible", pwdVisible, String(pwdVisible));
  assert("step2:forgot-notice", forgotNotice.includes("ops@sage-brand.com"), forgotNotice);

  // 5. Switch to Sign-Up mode
  await page.click("#au-switch-mode");
  await page.waitForTimeout(250);
  const signUpUrl = page.url();
  const signUpTitle = await page.title();
  const signUpH1 = await page.textContent("#au-title");
  const nameRowVisible = await page.isVisible("#au-name-row");
  const agreeVisible = await page.isVisible("#au-agree-row");
  await page.screenshot({ path: path.join(OUT, "05-signup-1440.png") });
  assert("signup:url-mode", signUpUrl.includes("mode=signup"), signUpUrl);
  assert("signup:title", signUpTitle === "注册 | Sage - 出海品牌的 AI 原生团队", signUpTitle);
  assert("signup:h1", signUpH1.trim() === "注册", signUpH1);
  assert("signup:name-row", nameRowVisible, String(nameRowVisible));
  assert("signup:agree-row", agreeVisible, String(agreeVisible));

  // 6. Test Mainland China +86 phone Login & Sign-Up flow
  await page.goto(BASE + "/pages/auth.html", { waitUntil: "networkidle" });
  await page.click("#au-tab-phone");
  await page.waitForTimeout(200);
  const phoneFieldVisible = await page.isVisible("#au-phone-field");
  const emailFieldHidden = await page.evaluate(() => document.getElementById("au-email-field").hidden);
  const dialCode = (await page.textContent(".au-dial-code")).trim();
  await page.screenshot({ path: path.join(OUT, "08-signin-phone-1440.png") });
  assert("phone:tab-switches", phoneFieldVisible && emailFieldHidden && dialCode === "+86", `${phoneFieldVisible}/${emailFieldHidden}/${dialCode}`);

  // Invalid phone rejected
  await page.fill("#au-phone", "12345");
  await page.click("#au-continue-btn");
  const badPhoneErr = await page.isVisible("#au-phone-err");
  assert("phone:reject-invalid", badPhoneErr, String(badPhoneErr));

  // Valid phone -> Step 2 SMS code
  await page.fill("#au-phone", "13800138000");
  await page.click("#au-continue-btn");
  await page.waitForTimeout(250);
  const phoneEcho = await page.textContent("#au-echo-email");
  const smsLabel = await page.textContent("#au-code-label");
  const smsResendDisabled = await page.isDisabled("#au-resend-btn");
  await page.screenshot({ path: path.join(OUT, "09-signin-phone-step2-1440.png") });
  assert("phone:step2-echo", phoneEcho === "+86 138 0013 8000", phoneEcho);
  assert("phone:step2-label", smsLabel.trim() === "短信验证码", smsLabel);
  assert("phone:step2-countdown", smsResendDisabled, String(smsResendDisabled));

  // Toggle password login on phone
  await page.click("#au-method-toggle");
  const smsToggleBack = await page.textContent("#au-method-toggle");
  await page.click("#au-forgot-btn");
  const smsForgotText = await page.textContent("#au-feedback-text");
  assert("phone:pwd-toggle-back", smsToggleBack.trim() === "使用短信验证码登录", smsToggleBack);
  assert("phone:forgot-sms-notice", smsForgotText.includes("短信"), smsForgotText);

  // Switch to Sign-Up while preserving phone channel
  await page.click("#au-switch-mode");
  await page.waitForTimeout(250);
  const signupPhoneVisible = await page.isVisible("#au-phone-field");
  await page.screenshot({ path: path.join(OUT, "10-signup-phone-1440.png") });
  assert("phone:signup-preserves-channel", signupPhoneVisible && page.url().includes("mode=signup") && page.url().includes("channel=phone"), page.url());

  await page.check("#au-agree");
  await page.click("#au-continue-btn");
  await page.waitForTimeout(200);
  await page.fill("#au-code", "123456");
  await page.fill("#au-signup-pwd", "Sage2026!");
  await page.click("#au-submit-btn");
  await page.waitForTimeout(200);
  const successVisible = await page.isVisible("#au-success");
  const successTitle = (await page.textContent("#au-success-title")).trim();
  const successDesc = await page.textContent("#au-success-desc");
  assert("phone:signup-success", successVisible && successTitle === "注册成功" && successDesc.includes("+86 138****8000"), `${successTitle}: ${successDesc}`);

  // 7. Test legal links
  await page.click('.au-legal a[href="terms.html"]');
  await page.waitForLoadState("networkidle");
  const termsOk = page.url().endsWith("/pages/terms.html");
  assert("legal:terms-ok", termsOk, page.url());

  await page.goto(BASE + "/pages/auth.html", { waitUntil: "networkidle" });
  await page.click('.au-legal a[href="privacy.html"]');
  await page.waitForLoadState("networkidle");
  const privacyOk = page.url().endsWith("/pages/privacy.html");
  assert("legal:privacy-ok", privacyOk, page.url());

  // 7. Test Logo click back to homepage AND warm-cache return from ALL core subpages
  await page.goto(BASE + "/pages/auth.html", { waitUntil: "networkidle" });
  await Promise.all([page.waitForNavigation({ waitUntil: "networkidle" }), page.click("#au-home-link")]);
  await page.waitForTimeout(600);
  const homeAfterAuth = await page.title();
  assert("home:return-from-auth", homeAfterAuth.includes("Sage"), homeAfterAuth);

  for (const sub of ["team.html", "enterprise.html", "pricing.html", "download.html", "docs.html"]) {
    await page.goto(BASE + "/pages/" + sub, { waitUntil: "networkidle" });
    await Promise.all([page.waitForNavigation({ waitUntil: "networkidle" }), page.click(".sage-brand-link")]);
    await page.waitForTimeout(400);
    const hasAppErr = await page.evaluate(() => document.body.innerText.includes("Application error"));
    assert(`home:warm-return-from-${sub}`, !hasAppErr, page.url());
  }

  // Also test direct /index.html#top on warm cache
  await page.goto(BASE + "/index.html#top", { waitUntil: "networkidle" });
  await page.waitForTimeout(400);
  const warmIndexErr = await page.evaluate(() => document.body.innerText.includes("Application error"));
  assert("home:warm-index-html", !warmIndexErr, page.url());

  await ctx.close();

  // 8. 1024x800 & 390x844 viewports
  for (const [w, h, shot] of [
    [1024, 800, "06-signin-1024.png"],
    [390, 844, "07-signin-390.png"],
  ]) {
    const c = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 2 });
    const p = await c.newPage();
    await p.goto(BASE + "/pages/auth.html", { waitUntil: "networkidle" });
    await p.waitForTimeout(200);
    const ov = await p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    assert(`ov:${w}x${h}`, ov === 0, String(ov));
    await p.screenshot({ path: path.join(OUT, shot) });
    if (w === 390) {
      await p.click("#au-tab-phone");
      await p.waitForTimeout(200);
      const ovPhone = await p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      assert("ov:390x844-phone", ovPhone === 0, String(ovPhone));
      await p.screenshot({ path: path.join(OUT, "11-signin-phone-390.png") });
    }
    await c.close();
  }

  await browser.close();

  assert("runtime:page-errors", pageErrors.length === 0, pageErrors.join(" | "));
  assert("runtime:console-errors", consoleErrors.length === 0, consoleErrors.join(" | "));

  const passed = checks.filter((c) => c.ok).length;
  const failed = checks.filter((c) => !c.ok).length;
  console.log(JSON.stringify({ passed, failed, pageErrors, consoleErrors }, null, 2));
  if (failed > 0) process.exit(1);
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
