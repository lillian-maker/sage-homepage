import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import vm from "node:vm";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = path.resolve(__dirname, "..");
const OUT_DIR = path.join(PROJECT_ROOT, "out");
const BUNDLE_ONLY = process.argv.includes("--bundle-only");

const MiB = 1024 * 1024;
const KiB = 1024;

const BUNDLE_BUDGETS = [
  { label: "Total `out/`", relPath: "", maxBytes: 10.5 * MiB },
  { label: "`out/pages/`", relPath: "pages", maxBytes: 1.2 * MiB },
  { label: "`out/assets/`", relPath: "assets", maxBytes: 6.5 * MiB },
  { label: "`out/_next/static/`", relPath: "_next/static", maxBytes: 2.5 * MiB },
];

const MAX_IMAGE_BYTES = 600 * KiB;
const MAX_VIDEO_BYTES = 3.5 * MiB;

const PRUNED_PATHS = [
  "assets/avatars",
  "pages/icons",
  "pages/sage-site-data-v2.js",
  "pages/sage-expert-profiles-v2.js",
];

const IMAGE_EXTS = new Set([
  ".png",
  ".jpg",
  ".jpeg",
  ".webp",
  ".gif",
  ".avif",
  ".svg",
  ".ico",
  ".bmp",
]);

const VIDEO_EXTS = new Set([".mp4", ".webm", ".mov", ".m4v", ".ogv"]);

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".avif": "image/avif",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
  ".json": "application/json; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".md": "text/markdown; charset=utf-8",
};

const AUDIT_ROUTES = [
  "/index.html",
  "/pages/team.html",
  "/pages/enterprise.html",
  "/pages/pricing.html",
  "/pages/download.html",
  "/pages/docs.html",
  "/pages/auth.html",
  "/pages/checkout.html?plan=pro&cycle=monthly",
];

const LONG_TAIL_EN_ROUTES = [
  "/pages/trial.html",
  "/pages/billing.html",
  "/pages/profile.html",
  "/pages/notifications.html",
];

const BILINGUAL_ROUTES = [...AUDIT_ROUTES, ...LONG_TAIL_EN_ROUTES];

const SITE_ORIGIN = "https://lillian-maker.github.io/sage-homepage/";
const EXPECTED_SITEMAP_COUNT = 9;
const EXPECTED_DOCS_COUNT = 44;
const REQUIRED_HREFLANGS = ["zh-CN", "en", "x-default"];
const FAQ_JSONLD_ROUTES = ["/pages/pricing.html", "/pages/enterprise.html"];

const FOCUS_CONTRAST_ROUTES = [
  "/pages/auth.html",
  "/pages/checkout.html?plan=pro&cycle=monthly",
  "/pages/enterprise.html",
  "/pages/docs.html",
  "/pages/pricing.html",
];

const VIEWPORTS = [
  { name: "desktop", width: 1440, height: 900 },
  { name: "mobile", width: 390, height: 844 },
];

const CWV_BUDGETS = {
  cls: 0.1,
  lcpMs: 3500,
  fcpMs: 2500,
  overflowPx: 1,
};

const PRESERVED_CJK_STRINGS = ["粤ICP备2026173751号"];
const SKIP_LINK_SELECTOR = 'a[href="#main"], .au-skip-link, .sage-skip-link';
const CONTRAST_TARGET_SELECTOR =
  "h1, h2, .ds-btn-primary, .au-submit-btn, #au-submit-btn, .en-track-btn.is-steel, .sage-action-download";
const TAB_CHECK_STEPS = 5;

const IGNORED_404_SUBSTRINGS = ["Sage-0.3.0-arm64.dmg"];

const FALLBACK_PLAYWRIGHT_PATH =
  "/Users/ll/.npm/_npx/3442dd4983cdf813/node_modules/playwright-core";

const LOCAL_CHROMIUM_CANDIDATES = [
  "/Users/ll/Library/Caches/ms-playwright/chromium-1223/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing",
  "/Users/ll/Library/Caches/ms-playwright/chromium-1091/chrome-mac/Chromium.app/Contents/MacOS/Chromium",
];

function formatBytes(bytes) {
  if (bytes >= MiB) return `${(bytes / MiB).toFixed(2)} MiB`;
  return `${(bytes / KiB).toFixed(1)} KiB`;
}

function formatMs(val) {
  return val === null || val === undefined ? "n/a" : `${Math.round(val)} ms`;
}

function formatCls(val) {
  return val === null || val === undefined ? "n/a" : Number(val).toFixed(3);
}

function formatErrCount(consoleCount, pageCount, httpCount) {
  const total = consoleCount + pageCount + httpCount;
  if (total === 0) return "0";
  const parts = [];
  if (consoleCount > 0) parts.push(`${consoleCount}c`);
  if (pageCount > 0) parts.push(`${pageCount}p`);
  if (httpCount > 0) parts.push(`${httpCount}h`);
  return `${total} (${parts.join("/")})`;
}

function buildEnUrl(baseUrl, route) {
  const url = new URL(route, baseUrl);
  url.searchParams.set("lang", "en");
  return url.toString();
}

function attachErrorListeners(page) {
  const consoleErrors = [];
  const pageErrors = [];
  const httpErrors = [];

  page.on("console", (msg) => {
    if (msg.type() === "error") consoleErrors.push(msg.text());
  });
  page.on("pageerror", (err) => {
    pageErrors.push(String(err));
  });
  page.on("response", (res) => {
    const status = res.status();
    const url = res.url();
    if (
      status >= 400 &&
      !IGNORED_404_SUBSTRINGS.some((needle) => url.includes(needle))
    ) {
      httpErrors.push(`${status} ${url}`);
    }
  });

  return { consoleErrors, pageErrors, httpErrors };
}

function walkFiles(dir) {
  if (!fs.existsSync(dir)) return [];
  const results = [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(full));
    } else if (entry.isFile()) {
      const stat = fs.statSync(full);
      results.push({ full, rel: path.relative(OUT_DIR, full), size: stat.size });
    }
  }
  return results;
}

function runBundleChecks() {
  const failures = [];
  const mdLines = ["## Static Export Bundle Budget", ""];

  if (!fs.existsSync(OUT_DIR)) {
    const msg = `Missing static export directory: ${OUT_DIR}. Run \`npm run build\` first.`;
    failures.push(msg);
    mdLines.push(`- **FAIL**: ${msg}`, "");
    return { failures, md: mdLines.join("\n") };
  }

  mdLines.push("| Target | Actual | Budget | Status |");
  mdLines.push("| --- | ---: | ---: | :---: |");

  for (const budget of BUNDLE_BUDGETS) {
    const targetDir = budget.relPath ? path.join(OUT_DIR, budget.relPath) : OUT_DIR;
    const files = walkFiles(targetDir);
    const totalBytes = files.reduce((sum, f) => sum + f.size, 0);
    const ok = totalBytes <= budget.maxBytes;
    if (!ok) {
      failures.push(
        `Bundle budget exceeded for ${budget.label}: ${formatBytes(totalBytes)} > ${formatBytes(budget.maxBytes)}`
      );
    }
    mdLines.push(
      `| ${budget.label} | ${formatBytes(totalBytes)} | <= ${formatBytes(budget.maxBytes)} | ${ok ? "PASS" : "FAIL"} |`
    );
  }

  const allFiles = walkFiles(OUT_DIR);
  let largestImage = { rel: "none", size: 0 };
  let largestVideo = { rel: "none", size: 0 };
  const oversizedImages = [];
  const oversizedVideos = [];

  for (const file of allFiles) {
    const ext = path.extname(file.full).toLowerCase();
    if (IMAGE_EXTS.has(ext)) {
      if (file.size > largestImage.size) largestImage = file;
      if (file.size > MAX_IMAGE_BYTES) oversizedImages.push(file);
    } else if (VIDEO_EXTS.has(ext)) {
      if (file.size > largestVideo.size) largestVideo = file;
      if (file.size > MAX_VIDEO_BYTES) oversizedVideos.push(file);
    }
  }

  const imgOk = oversizedImages.length === 0;
  if (!imgOk) {
    for (const f of oversizedImages) {
      failures.push(
        `Image exceeds ${formatBytes(MAX_IMAGE_BYTES)}: out/${f.rel} (${formatBytes(f.size)})`
      );
    }
  }
  mdLines.push(
    `| Largest image (\`${largestImage.rel}\`) | ${formatBytes(largestImage.size)} | <= ${formatBytes(MAX_IMAGE_BYTES)} | ${imgOk ? "PASS" : "FAIL"} |`
  );

  const vidOk = oversizedVideos.length === 0;
  if (!vidOk) {
    for (const f of oversizedVideos) {
      failures.push(
        `Video exceeds ${formatBytes(MAX_VIDEO_BYTES)}: out/${f.rel} (${formatBytes(f.size)})`
      );
    }
  }
  mdLines.push(
    `| Largest video (\`${largestVideo.rel}\`) | ${formatBytes(largestVideo.size)} | <= ${formatBytes(MAX_VIDEO_BYTES)} | ${vidOk ? "PASS" : "FAIL"} |`
  );

  const regressedPaths = PRUNED_PATHS.filter((rel) =>
    fs.existsSync(path.join(OUT_DIR, rel))
  );
  const prunedOk = regressedPaths.length === 0;
  if (!prunedOk) {
    for (const rel of regressedPaths) {
      failures.push(`Pruned dead path reappeared: out/${rel}`);
    }
  }
  mdLines.push(
    `| Pruned dead-path guard (${PRUNED_PATHS.length} paths) | ${regressedPaths.length} present | 0 present | ${prunedOk ? "PASS" : "FAIL"} |`
  );
  mdLines.push("");

  return { failures, md: mdLines.join("\n") };
}

function loadPlaywright() {
  const require = createRequire(import.meta.url);
  const candidates = ["playwright-core", "playwright", FALLBACK_PLAYWRIGHT_PATH];
  const errors = [];
  for (const mod of candidates) {
    try {
      return require(mod);
    } catch (err) {
      errors.push(`${mod}: ${err.code || err.message}`);
    }
  }
  throw new Error(
    `Unable to resolve playwright-core. Tried:\n- ${errors.join("\n- ")}`
  );
}

function findChromiumExecutable() {
  for (const candidate of LOCAL_CHROMIUM_CANDIDATES) {
    if (fs.existsSync(candidate)) return candidate;
  }
  return undefined;
}

function startStaticServer(rootDir) {
  const server = http.createServer((req, res) => {
    const method = req.method || "GET";
    if (method !== "GET" && method !== "HEAD") {
      res.writeHead(405, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Method Not Allowed");
      return;
    }

    let pathname = "/";
    try {
      pathname = decodeURIComponent(new URL(req.url || "/", "http://127.0.0.1").pathname);
    } catch {
      res.writeHead(400, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Bad Request");
      return;
    }

    if (pathname.endsWith("/")) pathname += "index.html";
    const resolved = path.resolve(rootDir, "." + pathname);
    const relative = path.relative(rootDir, resolved);
    if (relative.startsWith("..") || path.isAbsolute(relative)) {
      res.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Forbidden");
      return;
    }

    let filePath = resolved;
    if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
      filePath = path.join(filePath, "index.html");
    }

    if (!fs.existsSync(filePath) || !fs.statSync(filePath).isFile()) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Not Found");
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || "application/octet-stream";
    const stat = fs.statSync(filePath);
    const total = stat.size;
    const range = req.headers.range;

    if (range && /^bytes=\d*-\d*$/.test(range)) {
      const [startStr, endStr] = range.replace("bytes=", "").split("-");
      const start = startStr ? Number.parseInt(startStr, 10) : 0;
      const end = endStr ? Number.parseInt(endStr, 10) : total - 1;
      if (Number.isNaN(start) || Number.isNaN(end) || start > end || end >= total) {
        res.writeHead(416, { "Content-Range": `bytes */${total}` });
        res.end();
        return;
      }
      res.writeHead(206, {
        "Content-Type": contentType,
        "Content-Range": `bytes ${start}-${end}/${total}`,
        "Accept-Ranges": "bytes",
        "Content-Length": end - start + 1,
      });
      if (method === "HEAD") {
        res.end();
        return;
      }
      fs.createReadStream(filePath, { start, end }).pipe(res);
      return;
    }

    res.writeHead(200, {
      "Content-Type": contentType,
      "Content-Length": total,
      "Accept-Ranges": "bytes",
    });
    if (method === "HEAD") {
      res.end();
      return;
    }
    fs.createReadStream(filePath).pipe(res);
  });

  return new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(0, "127.0.0.1", () => {
      const addr = server.address();
      resolve({
        server,
        baseUrl: `http://127.0.0.1:${addr.port}`,
      });
    });
  });
}

async function closeServer(server) {
  await new Promise((resolve) => {
    server.close(() => resolve());
    if (typeof server.closeAllConnections === "function") {
      server.closeAllConnections();
    }
  });
}

async function runCwvSuite(browser, baseUrl) {
  const failures = [];
  const rows = [];

  for (const vp of VIEWPORTS) {
    for (const route of AUDIT_ROUTES) {
      const context = await browser.newContext({
        viewport: { width: vp.width, height: vp.height },
      });
      const page = await context.newPage();
      const { consoleErrors, pageErrors, httpErrors } = attachErrorListeners(page);

      await page.addInitScript(() => {
        window.__cwv = { fcp: null, lcp: null, cls: 0 };
        try {
          new PerformanceObserver((list) => {
            for (const entry of list.getEntries()) {
              if (entry.name === "first-contentful-paint") {
                window.__cwv.fcp = entry.startTime;
              }
            }
          }).observe({ type: "paint", buffered: true });
        } catch {}
        try {
          new PerformanceObserver((list) => {
            const entries = list.getEntries();
            if (entries.length > 0) {
              window.__cwv.lcp = entries[entries.length - 1].startTime;
            }
          }).observe({ type: "largest-contentful-paint", buffered: true });
        } catch {}
        try {
          new PerformanceObserver((list) => {
            for (const entry of list.getEntries()) {
              if (!entry.hadRecentInput) {
                window.__cwv.cls += entry.value;
              }
            }
          }).observe({ type: "layout-shift", buffered: true });
        } catch {}
      });

      await page.goto(baseUrl + route, {
        waitUntil: "networkidle",
        timeout: 30000,
      });
      await page.evaluate(() =>
        document.fonts && document.fonts.ready ? document.fonts.ready : undefined
      );
      await page.waitForTimeout(350);

      const metrics = await page.evaluate(() => {
        const nav = performance.getEntriesByType("navigation")[0];
        const resources = performance.getEntriesByType("resource");
        const navBytes = nav ? nav.transferSize || nav.encodedBodySize || 0 : 0;
        const resBytes = resources.reduce(
          (sum, r) => sum + (r.transferSize || r.encodedBodySize || 0),
          0
        );
        const fcpEntry = performance
          .getEntriesByType("paint")
          .find((e) => e.name === "first-contentful-paint");
        const fcp =
          window.__cwv && window.__cwv.fcp !== null
            ? window.__cwv.fcp
            : fcpEntry
              ? fcpEntry.startTime
              : null;
        const lcp = window.__cwv ? window.__cwv.lcp : null;
        const cls = window.__cwv ? window.__cwv.cls : 0;
        const dcl = nav ? nav.domContentLoadedEventEnd : null;
        const overflowPx = Math.max(
          0,
          Math.round(document.documentElement.scrollWidth - window.innerWidth)
        );
        return {
          fcp,
          lcp,
          cls,
          dcl,
          totalKiB: (navBytes + resBytes) / 1024,
          overflowPx,
        };
      });

      // Scroll through page if lazy images exist so below-the-fold images trigger and finish loading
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
          window.scrollTo({
            top: document.documentElement.scrollHeight,
            behavior: "instant",
          });
          await new Promise((r) => setTimeout(r, 150));
          const pending = Array.from(document.querySelectorAll("img")).filter(
            (img) => img.getClientRects().length > 0 && !img.complete
          );
          if (pending.length > 0) {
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
        await page
          .waitForLoadState("networkidle", { timeout: 5000 })
          .catch(() => {});
        await page.waitForTimeout(200);
      }

      const brokenImages = await page.evaluate(() => {
        const imgs = Array.from(document.querySelectorAll("img"));
        return imgs
          .filter((img) => {
            const src = img.getAttribute("src") || img.currentSrc || "";
            if (!src) return false;
            // Display-none responsive duplicates / hidden menus are intentionally deferred by loading="lazy"
            if (
              img.getAttribute("loading") === "lazy" &&
              img.getClientRects().length === 0
            ) {
              return false;
            }
            return !img.complete || img.naturalWidth === 0;
          })
          .map((img) => img.currentSrc || img.getAttribute("src") || "(empty)");
      });

      const issueList = [];
      if (metrics.cls > CWV_BUDGETS.cls) {
        issueList.push(`CLS ${formatCls(metrics.cls)} > ${CWV_BUDGETS.cls.toFixed(2)}`);
      }
      if (metrics.lcp !== null && metrics.lcp > CWV_BUDGETS.lcpMs) {
        issueList.push(`LCP ${formatMs(metrics.lcp)} > ${CWV_BUDGETS.lcpMs} ms`);
      }
      if (metrics.fcp !== null && metrics.fcp > CWV_BUDGETS.fcpMs) {
        issueList.push(`FCP ${formatMs(metrics.fcp)} > ${CWV_BUDGETS.fcpMs} ms`);
      }
      if (brokenImages.length > 0) {
        issueList.push(`broken imgs: ${brokenImages.join(", ")}`);
      }
      if (consoleErrors.length > 0) {
        issueList.push(`console errors (${consoleErrors.length}): ${consoleErrors[0]}`);
      }
      if (pageErrors.length > 0) {
        issueList.push(`page errors (${pageErrors.length}): ${pageErrors[0]}`);
      }
      if (httpErrors.length > 0) {
        issueList.push(`HTTP>=400 (${httpErrors.length}): ${httpErrors[0]}`);
      }
      if (metrics.overflowPx > CWV_BUDGETS.overflowPx) {
        issueList.push(`overflow ${metrics.overflowPx}px > ${CWV_BUDGETS.overflowPx}px`);
      }

      if (issueList.length > 0) {
        failures.push(`[CWV] ${route} @ ${vp.width}×${vp.height}: ${issueList.join("; ")}`);
      }

      rows.push({
        route,
        viewport: `${vp.width}×${vp.height}`,
        fcp: metrics.fcp,
        lcp: metrics.lcp,
        cls: metrics.cls,
        dcl: metrics.dcl,
        totalKiB: metrics.totalKiB,
        brokenCount: brokenImages.length,
        consoleCount: consoleErrors.length,
        pageCount: pageErrors.length,
        httpCount: httpErrors.length,
        overflowPx: metrics.overflowPx,
        ok: issueList.length === 0,
      });

      await context.close();
    }
  }

  const mdLines = [
    `## Core Web Vitals & Route Health (${rows.length} pairs)`,
    "",
    `Budgets: \`FCP <= ${CWV_BUDGETS.fcpMs} ms\`, \`LCP <= ${CWV_BUDGETS.lcpMs} ms\`, \`CLS <= ${CWV_BUDGETS.cls.toFixed(2)}\`, \`overflow <= ${CWV_BUDGETS.overflowPx} px\`, \`0\` broken imgs / console / page / HTTP >= 400 errors.`,
    "",
    "| Route | Viewport | FCP | LCP | CLS | DCL | Transfer | Broken Img | Console | Page Err | HTTP>=400 | Overflow | Status |",
    "| --- | :---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | :---: |",
  ];

  for (const r of rows) {
    mdLines.push(
      `| \`${r.route}\` | ${r.viewport} | ${formatMs(r.fcp)} | ${formatMs(r.lcp)} | ${formatCls(r.cls)} | ${formatMs(r.dcl)} | ${r.totalKiB.toFixed(1)} KiB | ${r.brokenCount} | ${r.consoleCount} | ${r.pageCount} | ${r.httpCount} | ${r.overflowPx}px | ${r.ok ? "PASS" : "FAIL"} |`
    );
  }
  mdLines.push("");

  return { failures, md: mdLines.join("\n") };
}

function classifyDocBlock(block) {
  if (typeof block === "string") return "string";
  if (block && typeof block === "object") {
    if (Array.isArray(block.list)) return "list";
    if (block.table && typeof block.table === "object") return "table";
    return `object:${Object.keys(block).sort().join(",")}`;
  }
  return typeof block;
}

function countCjkInValue(value, pathLabel, samples) {
  const cjkGlobalRe = /[\u4e00-\u9fff]/g;
  if (typeof value === "string") {
    const matches = value.match(cjkGlobalRe);
    if (matches && matches.length > 0) {
      if (samples.length < 8) {
        samples.push(`${pathLabel}: "${value.replace(/\s+/g, " ").slice(0, 48)}"`);
      }
      return matches.length;
    }
    return 0;
  }
  if (Array.isArray(value)) {
    let total = 0;
    for (let i = 0; i < value.length; i++) {
      total += countCjkInValue(value[i], `${pathLabel}[${i}]`, samples);
    }
    return total;
  }
  if (value && typeof value === "object") {
    let total = 0;
    for (const [k, v] of Object.entries(value)) {
      total += countCjkInValue(v, `${pathLabel}.${k}`, samples);
    }
    return total;
  }
  return 0;
}

function loadDocsCorpus(filePath, globalKey) {
  const code = fs.readFileSync(filePath, "utf8");
  const context = vm.createContext({ window: {} });
  vm.runInContext(code, context, { filename: filePath, timeout: 5000 });
  return context.window[globalKey];
}

function runDocsParityCheck() {
  const failures = [];
  const zhPath = path.join(OUT_DIR, "pages", "docs-articles-v2.js");
  const enPath = path.join(OUT_DIR, "pages", "docs-articles-en-v2.js");
  const mdLines = ["## Docs Corpus 1:1 Parity & EN Zero-CJK", ""];

  if (!fs.existsSync(zhPath) || !fs.existsSync(enPath)) {
    const missing = [];
    if (!fs.existsSync(zhPath)) missing.push("out/pages/docs-articles-v2.js");
    if (!fs.existsSync(enPath)) missing.push("out/pages/docs-articles-en-v2.js");
    const msg = `Missing docs corpus file(s): ${missing.join(", ")}`;
    failures.push(`[Docs-Parity] ${msg}`);
    mdLines.push(`- **FAIL**: ${msg}`, "");
    return { failures, md: mdLines.join("\n") };
  }

  let zhDocs;
  let enDocs;
  try {
    zhDocs = loadDocsCorpus(zhPath, "SAGE_DOCS_V2");
    enDocs = loadDocsCorpus(enPath, "SAGE_DOCS_EN_V2");
  } catch (err) {
    const msg = `VM load failed: ${err.message}`;
    failures.push(`[Docs-Parity] ${msg}`);
    mdLines.push(`- **FAIL**: ${msg}`, "");
    return { failures, md: mdLines.join("\n") };
  }

  if (!Array.isArray(zhDocs) || !Array.isArray(enDocs)) {
    const msg = `Expected arrays for SAGE_DOCS_V2 and SAGE_DOCS_EN_V2`;
    failures.push(`[Docs-Parity] ${msg}`);
    mdLines.push(`- **FAIL**: ${msg}`, "");
    return { failures, md: mdLines.join("\n") };
  }

  const countOk =
    zhDocs.length === EXPECTED_DOCS_COUNT && enDocs.length === EXPECTED_DOCS_COUNT;
  if (!countOk) {
    failures.push(
      `[Docs-Parity] Article count mismatch: ZH=${zhDocs.length}, EN=${enDocs.length} (expected ${EXPECTED_DOCS_COUNT}/${EXPECTED_DOCS_COUNT})`
    );
  }

  const maxLen = Math.max(zhDocs.length, enDocs.length);
  let slugOrderMismatches = 0;
  let sectionCountMismatches = 0;
  let blockTypeMismatches = 0;
  const diffSamples = [];

  for (let i = 0; i < maxLen; i++) {
    const zh = zhDocs[i];
    const en = enDocs[i];
    if (!zh || !en) {
      slugOrderMismatches += 1;
      if (diffSamples.length < 6) diffSamples.push(`idx=${i}: missing ${zh ? "EN" : "ZH"}`);
      continue;
    }
    if (zh[0] !== en[0]) {
      slugOrderMismatches += 1;
      if (diffSamples.length < 6) diffSamples.push(`idx=${i}: slug "${zh[0]}" !== "${en[0]}"`);
    }
    const zhSecs = Array.isArray(zh[4]) ? zh[4] : [];
    const enSecs = Array.isArray(en[4]) ? en[4] : [];
    if (zhSecs.length !== enSecs.length) {
      sectionCountMismatches += 1;
      if (diffSamples.length < 6) {
        diffSamples.push(`${zh[0]}: sections ZH=${zhSecs.length} !== EN=${enSecs.length}`);
      }
      continue;
    }
    for (let s = 0; s < zhSecs.length; s++) {
      const zhBlocks = zhSecs[s].slice(1).map(classifyDocBlock);
      const enBlocks = enSecs[s].slice(1).map(classifyDocBlock);
      if (zhBlocks.join("|") !== enBlocks.join("|")) {
        blockTypeMismatches += 1;
        if (diffSamples.length < 6) {
          diffSamples.push(
            `${zh[0]}#sec-${s}: [${zhBlocks.join(",")}] !== [${enBlocks.join(",")}]`
          );
        }
      }
    }
  }

  if (slugOrderMismatches > 0) {
    failures.push(`[Docs-Parity] ${slugOrderMismatches} slug/order mismatch(es): ${diffSamples.join("; ")}`);
  }
  if (sectionCountMismatches > 0) {
    failures.push(`[Docs-Parity] ${sectionCountMismatches} section count mismatch(es): ${diffSamples.join("; ")}`);
  }
  if (blockTypeMismatches > 0) {
    failures.push(`[Docs-Parity] ${blockTypeMismatches} block type mismatch(es): ${diffSamples.join("; ")}`);
  }

  const cjkSamples = [];
  const enCjkChars = countCjkInValue(enDocs, "SAGE_DOCS_EN_V2", cjkSamples);
  const cjkOk = enCjkChars === 0;
  if (!cjkOk) {
    failures.push(
      `[Docs-Parity] SAGE_DOCS_EN_V2 contains ${enCjkChars} CJK char(s): ${cjkSamples.join(" | ")}`
    );
  }

  mdLines.push("| Check | Actual | Expected | Status |");
  mdLines.push("| --- | :---: | :---: | :---: |");
  mdLines.push(
    `| Article count (ZH / EN) | ${zhDocs.length} / ${enDocs.length} | ${EXPECTED_DOCS_COUNT} / ${EXPECTED_DOCS_COUNT} | ${countOk ? "PASS" : "FAIL"} |`
  );
  mdLines.push(
    `| Slug order parity | ${slugOrderMismatches} mismatches | 0 | ${slugOrderMismatches === 0 ? "PASS" : "FAIL"} |`
  );
  mdLines.push(
    `| Section count parity | ${sectionCountMismatches} mismatches | 0 | ${sectionCountMismatches === 0 ? "PASS" : "FAIL"} |`
  );
  mdLines.push(
    `| Block type parity (\`string\`/\`list\`/\`table\`) | ${blockTypeMismatches} mismatches | 0 | ${blockTypeMismatches === 0 ? "PASS" : "FAIL"} |`
  );
  mdLines.push(
    `| \`SAGE_DOCS_EN_V2\` CJK chars | ${enCjkChars} | 0 | ${cjkOk ? "PASS" : "FAIL"} |`
  );
  mdLines.push("");

  return { failures, md: mdLines.join("\n") };
}

function parseLinkTags(html) {
  const headMatch = html.match(/<head[\s\S]*?<\/head>/i);
  const scope = headMatch ? headMatch[0] : html;
  const tags = scope.match(/<link\b[^>]*>/gi) || [];
  return tags.map((tag) => {
    const attrs = {};
    const attrRe = /([a-zA-Z0-9:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/g;
    let m;
    while ((m = attrRe.exec(tag)) !== null) {
      attrs[m[1].toLowerCase()] = m[2] ?? m[3] ?? m[4] ?? "";
    }
    return attrs;
  });
}

function extractFaqPages(html) {
  const scripts =
    html.match(/<script\b[^>]*type\s*=\s*["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi) ||
    [];
  const faqPages = [];
  const parseErrors = [];

  for (const tag of scripts) {
    const innerMatch = tag.match(/<script\b[^>]*>([\s\S]*?)<\/script>/i);
    if (!innerMatch) continue;
    const raw = innerMatch[1].trim();
    if (!raw) continue;
    try {
      const parsed = JSON.parse(raw);
      const candidates = [];
      if (Array.isArray(parsed)) {
        candidates.push(...parsed);
      } else if (parsed && typeof parsed === "object") {
        candidates.push(parsed);
        if (Array.isArray(parsed["@graph"])) {
          candidates.push(...parsed["@graph"]);
        }
      }
      for (const node of candidates) {
        if (!node || typeof node !== "object") continue;
        const type = node["@type"];
        const isFaq =
          type === "FAQPage" || (Array.isArray(type) && type.includes("FAQPage"));
        if (isFaq) faqPages.push(node);
      }
    } catch (err) {
      parseErrors.push(err.message);
    }
  }

  return { faqPages, parseErrors };
}

async function runSeoIntegrityChecks(baseUrl) {
  const failures = [];
  const sitemapPath = path.join(OUT_DIR, "sitemap.xml");
  const mdLines = ["## SEO Integrity (Sitemap 200, Canonical, hreflang & FAQPage JSON-LD)", ""];

  if (!fs.existsSync(sitemapPath)) {
    const msg = "Missing out/sitemap.xml";
    failures.push(`[SEO] ${msg}`);
    mdLines.push(`- **FAIL**: ${msg}`, "");
    return { failures, md: mdLines.join("\n") };
  }

  const sitemapXml = fs.readFileSync(sitemapPath, "utf8");
  const locMatches = [...sitemapXml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/gi)];
  const locs = locMatches.map((m) => m[1]);

  if (locs.length !== EXPECTED_SITEMAP_COUNT) {
    failures.push(
      `[SEO] Expected ${EXPECTED_SITEMAP_COUNT} <loc> entries in out/sitemap.xml, found ${locs.length}`
    );
  }

  mdLines.push(
    "| Sitemap Route | HTTP | Canonical | `zh-CN` | `en` | `x-default` | FAQ JSON-LD | Status |"
  );
  mdLines.push("| --- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |");

  for (const loc of locs) {
    const localUrl = loc.startsWith(SITE_ORIGIN)
      ? `${baseUrl}/${loc.slice(SITE_ORIGIN.length)}`
      : loc;
    const displayPath = loc.startsWith(SITE_ORIGIN)
      ? `/${loc.slice(SITE_ORIGIN.length)}`
      : loc;

    let status = 0;
    let body = "";
    try {
      const res = await fetch(localUrl, { redirect: "manual" });
      status = res.status;
      if (status === 200) {
        body = await res.text();
      }
    } catch (err) {
      failures.push(`[SEO] GET ${displayPath} failed: ${err.message}`);
    }

    const httpOk = status === 200;
    if (!httpOk) {
      failures.push(`[SEO] ${displayPath} returned HTTP ${status} (expected 200)`);
    }

    const links = httpOk ? parseLinkTags(body) : [];
    const hasCanonical = links.some(
      (l) => l.rel && l.rel.toLowerCase().split(/\s+/).includes("canonical") && Boolean(l.href)
    );
    const hreflangPresent = {};
    for (const lang of REQUIRED_HREFLANGS) {
      hreflangPresent[lang] = links.some(
        (l) =>
          l.rel &&
          l.rel.toLowerCase().split(/\s+/).includes("alternate") &&
          l.hreflang === lang &&
          Boolean(l.href)
      );
    }

    if (httpOk && !hasCanonical) {
      failures.push(`[SEO] ${displayPath} missing <link rel="canonical">`);
    }
    const missingHreflangs = REQUIRED_HREFLANGS.filter((lang) => !hreflangPresent[lang]);
    if (httpOk && missingHreflangs.length > 0) {
      failures.push(`[SEO] ${displayPath} missing hreflang(s): ${missingHreflangs.join(", ")}`);
    }

    let faqCell = "n/a";
    let faqOk = true;
    if (FAQ_JSONLD_ROUTES.includes(displayPath)) {
      if (!httpOk) {
        faqCell = "FAIL (no HTML)";
        faqOk = false;
      } else {
        const { faqPages, parseErrors } = extractFaqPages(body);
        if (parseErrors.length > 0) {
          faqCell = "FAIL (parse)";
          faqOk = false;
          failures.push(
            `[SEO] ${displayPath} has unparseable JSON-LD: ${parseErrors.join("; ")}`
          );
        } else {
          const best = faqPages.reduce(
            (max, node) =>
              Math.max(max, Array.isArray(node.mainEntity) ? node.mainEntity.length : 0),
            -1
          );
          if (faqPages.length === 0 || best < 4) {
            faqCell = best < 0 ? "FAIL (missing)" : `FAIL (${best})`;
            faqOk = false;
            failures.push(
              `[SEO] ${displayPath} FAQPage JSON-LD invalid (found=${faqPages.length}, maxMainEntity=${best}, need >= 4)`
            );
          } else {
            faqCell = `PASS (${best} Q&A)`;
          }
        }
      }
    }

    const rowOk =
      httpOk && hasCanonical && missingHreflangs.length === 0 && faqOk;
    mdLines.push(
      `| \`${displayPath}\` | ${status || "ERR"} | ${hasCanonical ? "PASS" : "FAIL"} | ${hreflangPresent["zh-CN"] ? "PASS" : "FAIL"} | ${hreflangPresent.en ? "PASS" : "FAIL"} | ${hreflangPresent["x-default"] ? "PASS" : "FAIL"} | ${faqCell} | ${rowOk ? "PASS" : "FAIL"} |`
    );
  }

  mdLines.push("");
  return { failures, md: mdLines.join("\n") };
}

async function runBilingualGuards(browser, baseUrl) {
  const failures = [];
  const rows = [];

  for (const route of BILINGUAL_ROUTES) {
    const enUrl = buildEnUrl(baseUrl, route);
    const issueList = [];

    // Desktop 1440×900: lang="en", zero CJK leak, zero errors
    const dCtx = await browser.newContext({
      viewport: { width: 1440, height: 900 },
    });
    const dPage = await dCtx.newPage();
    const dErrs = attachErrorListeners(dPage);

    await dPage.goto(enUrl, { waitUntil: "networkidle", timeout: 30000 });
    await dPage.evaluate(() =>
      document.fonts && document.fonts.ready ? document.fonts.ready : undefined
    );
    await dPage.waitForTimeout(350);

    const enAudit = await dPage.evaluate((preservedList) => {
      const lang = document.documentElement.lang || "";
      const cjkGlobalRe = /[\u4e00-\u9fff]/g;
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      let cjkCharCount = 0;
      const samples = [];
      const seenSamples = new Set();

      let node = walker.nextNode();
      while (node) {
        const raw = node.nodeValue || "";
        if (raw.trim()) {
          const el = node.parentElement;
          if (
            el &&
            !el.closest("script, style, noscript, template, [hidden], [data-lang-toggle]")
          ) {
            const rects = el.getClientRects();
            if (rects.length > 0) {
              const cs = getComputedStyle(el);
              if (
                cs.display !== "none" &&
                cs.visibility !== "hidden" &&
                cs.visibility !== "collapse"
              ) {
                let cleaned = raw;
                for (const preserved of preservedList) {
                  if (cleaned.includes(preserved)) {
                    cleaned = cleaned.split(preserved).join("");
                  }
                }
                const matches = cleaned.match(cjkGlobalRe);
                if (matches && matches.length > 0) {
                  cjkCharCount += matches.length;
                  const snippet = cleaned.trim().replace(/\s+/g, " ").slice(0, 60);
                  const tag = el.tagName.toLowerCase();
                  const key = `${tag}:${snippet}`;
                  if (samples.length < 5 && !seenSamples.has(key)) {
                    seenSamples.add(key);
                    samples.push(`<${tag}> "${snippet}"`);
                  }
                }
              }
            }
          }
        }
        node = walker.nextNode();
      }

      return { lang, cjkCharCount, samples };
    }, PRESERVED_CJK_STRINGS);

    await dCtx.close();

    if (enAudit.lang !== "en") {
      issueList.push(`html[lang]="${enAudit.lang}" !== "en"`);
    }
    if (enAudit.cjkCharCount > 0) {
      issueList.push(
        `CJK leak (${enAudit.cjkCharCount} chars): ${enAudit.samples.join(" | ")}`
      );
    }
    if (dErrs.consoleErrors.length > 0) {
      issueList.push(`desktop console (${dErrs.consoleErrors.length}): ${dErrs.consoleErrors[0]}`);
    }
    if (dErrs.pageErrors.length > 0) {
      issueList.push(`desktop pageerr (${dErrs.pageErrors.length}): ${dErrs.pageErrors[0]}`);
    }
    if (dErrs.httpErrors.length > 0) {
      issueList.push(`desktop HTTP>=400 (${dErrs.httpErrors.length}): ${dErrs.httpErrors[0]}`);
    }

    // Mobile 390×844: overflow <= 1px, zero errors
    const mCtx = await browser.newContext({
      viewport: { width: 390, height: 844 },
    });
    const mPage = await mCtx.newPage();
    const mErrs = attachErrorListeners(mPage);

    await mPage.goto(enUrl, { waitUntil: "networkidle", timeout: 30000 });
    await mPage.evaluate(() =>
      document.fonts && document.fonts.ready ? document.fonts.ready : undefined
    );
    await mPage.waitForTimeout(350);

    const mobileOverflowPx = await mPage.evaluate(() =>
      Math.max(0, Math.round(document.documentElement.scrollWidth - window.innerWidth))
    );

    await mCtx.close();

    if (mobileOverflowPx > CWV_BUDGETS.overflowPx) {
      issueList.push(
        `mobile 390px overflow ${mobileOverflowPx}px > ${CWV_BUDGETS.overflowPx}px`
      );
    }
    if (mErrs.consoleErrors.length > 0) {
      issueList.push(`mobile console (${mErrs.consoleErrors.length}): ${mErrs.consoleErrors[0]}`);
    }
    if (mErrs.pageErrors.length > 0) {
      issueList.push(`mobile pageerr (${mErrs.pageErrors.length}): ${mErrs.pageErrors[0]}`);
    }
    if (mErrs.httpErrors.length > 0) {
      issueList.push(`mobile HTTP>=400 (${mErrs.httpErrors.length}): ${mErrs.httpErrors[0]}`);
    }

    if (issueList.length > 0) {
      failures.push(`[EN-i18n] ${route}: ${issueList.join("; ")}`);
    }

    rows.push({
      route,
      lang: enAudit.lang,
      cjkCharCount: enAudit.cjkCharCount,
      desktopErr: formatErrCount(
        dErrs.consoleErrors.length,
        dErrs.pageErrors.length,
        dErrs.httpErrors.length
      ),
      mobileOverflowPx,
      mobileErr: formatErrCount(
        mErrs.consoleErrors.length,
        mErrs.pageErrors.length,
        mErrs.httpErrors.length
      ),
      ok: issueList.length === 0,
    });
  }

  const mdLines = [
    `## Bilingual EN Zero-CJK & 390px Overflow (${rows.length} routes)`,
    "",
    `Checks (\`?lang=en\` / \`&lang=en\`): \`html.lang === "en"\`, \`0\` visible CJK chars (\`[\\u4e00-\\u9fff]\`, excluding \`[data-lang-toggle]\` and \`${PRESERVED_CJK_STRINGS.join(", ")}\`), mobile \`390px\` overflow \`<= ${CWV_BUDGETS.overflowPx} px\`, \`0\` console / page / HTTP >= 400 errors.`,
    "",
    "| Route | `lang` | CJK Leaks | Desktop Err | 390px Overflow | Mobile Err | Status |",
    "| --- | :---: | ---: | :---: | ---: | :---: | :---: |",
  ];

  for (const r of rows) {
    mdLines.push(
      `| \`${r.route}\` | \`${r.lang || "(empty)"}\` | ${r.cjkCharCount} | ${r.desktopErr} | ${r.mobileOverflowPx}px | ${r.mobileErr} | ${r.ok ? "PASS" : "FAIL"} |`
    );
  }
  mdLines.push("");

  return { failures, md: mdLines.join("\n") };
}

async function runFocusContrastSuite(browser, baseUrl) {
  const failures = [];
  const rows = [];

  for (const route of FOCUS_CONTRAST_ROUTES) {
    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
    });
    const page = await context.newPage();
    const issueList = [];

    await page.goto(baseUrl + route, { waitUntil: "networkidle", timeout: 30000 });
    await page.evaluate(() =>
      document.fonts && document.fonts.ready ? document.fonts.ready : undefined
    );
    await page.waitForTimeout(250);

    // 1. Skip link existence + first Tab focus + visible bounding box
    const skipExists = await page.evaluate(
      (sel) => Boolean(document.querySelector(sel)),
      SKIP_LINK_SELECTOR
    );
    await page.keyboard.press("Tab");
    await page.evaluate(
      () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))
    );

    const firstFocus = await page.evaluate((sel) => {
      const el = document.activeElement;
      if (!el || el === document.body || el === document.documentElement) {
        return { matched: false, visible: false, tag: "body", width: 0, height: 0 };
      }
      const rect = el.getBoundingClientRect();
      return {
        matched: el.matches(sel),
        visible: rect.width > 0 && rect.height > 0,
        tag: el.tagName.toLowerCase(),
        width: Math.round(rect.width),
        height: Math.round(rect.height),
      };
    }, SKIP_LINK_SELECTOR);

    const skipOk = skipExists && firstFocus.matched && firstFocus.visible;
    if (!skipExists) {
      issueList.push(`missing skip link (${SKIP_LINK_SELECTOR})`);
    } else if (!firstFocus.matched) {
      issueList.push(`first Tab focused <${firstFocus.tag}> instead of skip link`);
    } else if (!firstFocus.visible) {
      issueList.push(`skip link focused but bounding box is ${firstFocus.width}×${firstFocus.height}`);
    }

    // 2. Press Tab 5 times and verify focus moves across valid focusable elements without getting trapped on body
    const tabTrace = [];
    for (let i = 0; i < TAB_CHECK_STEPS; i++) {
      await page.keyboard.press("Tab");
      const info = await page.evaluate(() => {
        const el = document.activeElement;
        if (!el || el === document.body || el === document.documentElement) {
          return { isBody: true, sig: "body" };
        }
        const tag = el.tagName.toLowerCase();
        const id = el.id ? `#${el.id}` : "";
        const href = el.getAttribute("href") ? `[href=${el.getAttribute("href")}]` : "";
        const text = (el.textContent || "").trim().replace(/\s+/g, " ").slice(0, 20);
        return { isBody: false, sig: `${tag}${id}${href}:${text}` };
      });
      tabTrace.push(info);
    }

    const bodyStops = tabTrace.filter((t) => t.isBody).length;
    const distinctFocusCount = new Set(tabTrace.filter((t) => !t.isBody).map((t) => t.sig)).size;
    const tabOk = bodyStops === 0 && distinctFocusCount >= 2;
    if (!tabOk) {
      issueList.push(
        `Tab ${TAB_CHECK_STEPS}x check failed (bodyStops=${bodyStops}, distinct=${distinctFocusCount})`
      );
    }

    // 3. Deterministic WCAG 2.1 contrast sanity check
    const contrastResult = await page.evaluate((selector) => {
      const canvas = document.createElement("canvas");
      canvas.width = 1;
      canvas.height = 1;
      const ctx = canvas.getContext("2d", { willReadFrequently: true });

      function parseColor(str) {
        if (!str || str === "transparent") return [0, 0, 0, 0];
        const rgbMatch = str.match(
          /^rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:[\s,/]+([\d.]+)(%?)?)?\s*\)$/i
        );
        if (rgbMatch) {
          const r = Number.parseFloat(rgbMatch[1]);
          const g = Number.parseFloat(rgbMatch[2]);
          const b = Number.parseFloat(rgbMatch[3]);
          let a = rgbMatch[4] !== undefined ? Number.parseFloat(rgbMatch[4]) : 1;
          if (rgbMatch[5] === "%") a /= 100;
          return [r, g, b, Math.min(1, Math.max(0, a))];
        }
        const srgbMatch = str.match(
          /^color\(\s*srgb\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)(?:\s*\/\s*([\d.]+)(%?)?)?\s*\)$/i
        );
        if (srgbMatch) {
          const r = Number.parseFloat(srgbMatch[1]) * 255;
          const g = Number.parseFloat(srgbMatch[2]) * 255;
          const b = Number.parseFloat(srgbMatch[3]) * 255;
          let a = srgbMatch[4] !== undefined ? Number.parseFloat(srgbMatch[4]) : 1;
          if (srgbMatch[5] === "%") a /= 100;
          return [r, g, b, Math.min(1, Math.max(0, a))];
        }
        if (ctx) {
          ctx.clearRect(0, 0, 1, 1);
          ctx.fillStyle = "rgba(0, 0, 0, 0)";
          ctx.fillStyle = str;
          ctx.fillRect(0, 0, 1, 1);
          const data = ctx.getImageData(0, 0, 1, 1).data;
          return [data[0], data[1], data[2], data[3] / 255];
        }
        return [0, 0, 0, 0];
      }

      function compositeOver(fg, bg) {
        const a = fg[3];
        if (a >= 0.999) return [fg[0], fg[1], fg[2], 1];
        if (a <= 0.001) return bg;
        const outA = a + bg[3] * (1 - a);
        if (outA <= 0.001) return [0, 0, 0, 0];
        return [
          (fg[0] * a + bg[0] * bg[3] * (1 - a)) / outA,
          (fg[1] * a + bg[1] * bg[3] * (1 - a)) / outA,
          (fg[2] * a + bg[2] * bg[3] * (1 - a)) / outA,
          outA,
        ];
      }

      function srgbToLinear(c) {
        const s = Math.min(255, Math.max(0, c)) / 255;
        return s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
      }

      function luminance(rgb) {
        return (
          0.2126 * srgbToLinear(rgb[0]) +
          0.7152 * srgbToLinear(rgb[1]) +
          0.0722 * srgbToLinear(rgb[2])
        );
      }

      function contrastRatio(c1, c2) {
        const l1 = luminance(c1);
        const l2 = luminance(c2);
        const hi = Math.max(l1, l2);
        const lo = Math.min(l1, l2);
        return (hi + 0.05) / (lo + 0.05);
      }

      function isHiddenByAncestor(el) {
        let cur = el;
        while (cur && cur.nodeType === 1) {
          if (cur.hasAttribute("hidden")) return true;
          const cs = getComputedStyle(cur);
          if (
            cs.display === "none" ||
            cs.visibility === "hidden" ||
            cs.visibility === "collapse" ||
            Number.parseFloat(cs.opacity) === 0
          ) {
            return true;
          }
          cur = cur.parentElement;
        }
        return false;
      }

      function resolveBackground(el) {
        const layers = [];
        let cur = el;
        while (cur && cur.nodeType === 1) {
          const cs = getComputedStyle(cur);
          if (cs.backgroundImage && cs.backgroundImage !== "none") {
            return { skipReason: "bg-image" };
          }
          const bg = parseColor(cs.backgroundColor);
          if (bg[3] > 0.001) {
            layers.push(bg);
            if (bg[3] >= 0.999) break;
          }
          cur = cur.parentElement;
        }
        let result = [255, 255, 255, 1];
        for (let i = layers.length - 1; i >= 0; i--) {
          result = compositeOver(layers[i], result);
        }
        return { rgb: result };
      }

      const elements = Array.from(document.querySelectorAll(selector));
      let checked = 0;
      let skipped = 0;
      let minRatio = null;
      const contrastFailures = [];

      for (const el of elements) {
        if (el.disabled || el.getAttribute("aria-disabled") === "true") continue;
        if (!(el.textContent || "").trim()) continue;
        if (isHiddenByAncestor(el)) continue;
        const rect = el.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0 || el.getClientRects().length === 0) continue;

        const bgRes = resolveBackground(el);
        if (bgRes.skipReason) {
          skipped += 1;
          continue;
        }

        const cs = getComputedStyle(el);
        const fgRaw = parseColor(cs.color);
        const fg = compositeOver(fgRaw, bgRes.rgb);
        const ratio = contrastRatio(fg, bgRes.rgb);
        const fontSize = Number.parseFloat(cs.fontSize) || 16;
        const weightStr = cs.fontWeight;
        const fontWeight =
          weightStr === "bold"
            ? 700
            : weightStr === "normal"
              ? 400
              : Number.parseFloat(weightStr) || 400;
        const isLarge = fontSize >= 24 || (fontSize >= 18.66 && fontWeight >= 700);
        const minReq = isLarge ? 3.0 : 4.5;

        checked += 1;
        if (minRatio === null || ratio < minRatio) minRatio = ratio;

        if (ratio < minReq) {
          const tag = el.tagName.toLowerCase();
          const idPart = el.id ? `#${el.id}` : "";
          const label = (el.textContent || "").trim().replace(/\s+/g, " ").slice(0, 28);
          contrastFailures.push(
            `<${tag}${idPart}> "${label}" ratio=${ratio.toFixed(2)} < ${minReq.toFixed(1)} (${fontSize.toFixed(1)}px/${fontWeight})`
          );
        }
      }

      return { checked, skipped, minRatio, contrastFailures };
    }, CONTRAST_TARGET_SELECTOR);

    if (contrastResult.contrastFailures.length > 0) {
      issueList.push(
        `contrast failures (${contrastResult.contrastFailures.length}): ${contrastResult.contrastFailures[0]}`
      );
    }

    if (issueList.length > 0) {
      failures.push(`[A11y] ${route}: ${issueList.join("; ")}`);
    }

    rows.push({
      route,
      skipStatus: skipOk
        ? `PASS (${firstFocus.width}×${firstFocus.height})`
        : skipExists
          ? "FAIL (focus/box)"
          : "FAIL (missing)",
      tabStatus: tabOk
        ? `PASS (${distinctFocusCount} distinct)`
        : `FAIL (body=${bodyStops}, d=${distinctFocusCount})`,
      checked: contrastResult.checked,
      skipped: contrastResult.skipped,
      minRatio:
        contrastResult.minRatio !== null ? `${contrastResult.minRatio.toFixed(2)}:1` : "n/a",
      failCount: contrastResult.contrastFailures.length,
      ok: issueList.length === 0,
    });

    await context.close();
  }

  const mdLines = [
    `## Keyboard Focus & Contrast Sanity (${rows.length} routes)`,
    "",
    "Checks: skip link exists + focused on 1st `Tab` + visible bbox, 5× `Tab` progression without trapping on `body`, WCAG 2.1 contrast (`>= 4.5:1`, or `>= 3.0:1` for large text `>= 24px` or `>= 18.66px && weight >= 700`; gradient/bg-image elements skipped).",
    "",
    "| Route | Skip Link | Tab (5×) | Contrast Checked | Skipped (bg-img) | Min Ratio | Fails | Status |",
    "| --- | :---: | :---: | ---: | ---: | ---: | ---: | :---: |",
  ];

  for (const r of rows) {
    mdLines.push(
      `| \`${r.route}\` | ${r.skipStatus} | ${r.tabStatus} | ${r.checked} | ${r.skipped} | ${r.minRatio} | ${r.failCount} | ${r.ok ? "PASS" : "FAIL"} |`
    );
  }
  mdLines.push("");

  return { failures, md: mdLines.join("\n") };
}

async function runBrowserChecks() {
  const { chromium } = loadPlaywright();
  const executablePath = findChromiumExecutable();
  const { server, baseUrl } = await startStaticServer(OUT_DIR);
  let browser;

  try {
    browser = await chromium.launch({ headless: true, executablePath });
    const seoResult = await runSeoIntegrityChecks(baseUrl);
    const cwvResult = await runCwvSuite(browser, baseUrl);
    const enResult = await runBilingualGuards(browser, baseUrl);
    const focusResult = await runFocusContrastSuite(browser, baseUrl);

    return {
      sections: [seoResult.md, cwvResult.md, enResult.md, focusResult.md],
      failures: [
        ...seoResult.failures,
        ...cwvResult.failures,
        ...enResult.failures,
        ...focusResult.failures,
      ],
    };
  } finally {
    if (browser) await browser.close();
    await closeServer(server);
  }
}

async function main() {
  const sections = [];
  const allFailures = [];

  const bundleResult = runBundleChecks();
  sections.push(bundleResult.md);
  allFailures.push(...bundleResult.failures);

  const docsParityResult = runDocsParityCheck();
  sections.push(docsParityResult.md);
  allFailures.push(...docsParityResult.failures);

  if (!BUNDLE_ONLY) {
    if (fs.existsSync(OUT_DIR)) {
      const browserResult = await runBrowserChecks();
      sections.push(...browserResult.sections);
      allFailures.push(...browserResult.failures);
    } else {
      sections.push(
        "## SEO Integrity (Sitemap 200, Canonical, hreflang & FAQPage JSON-LD)\n\nSkipped because `out/` is missing.\n",
        "## Core Web Vitals & Route Health (16 pairs)\n\nSkipped because `out/` is missing.\n",
        `## Bilingual EN Zero-CJK & 390px Overflow (${BILINGUAL_ROUTES.length} routes)\n\nSkipped because \`out/\` is missing.\n`,
        "## Keyboard Focus & Contrast Sanity (5 routes)\n\nSkipped because `out/` is missing.\n"
      );
    }
  } else {
    sections.push("> Real-browser SEO, CWV, EN i18n, and focus/contrast checks skipped (`--bundle-only`).\n");
  }

  const summaryHeader =
    allFailures.length === 0
      ? "# Performance Budget Check: PASS\n"
      : `# Performance Budget Check: FAIL (${allFailures.length} violation${allFailures.length === 1 ? "" : "s"})\n`;

  const failureBlock =
    allFailures.length > 0
      ? [
          "### Violations",
          "",
          ...allFailures.map((f) => `- ${f}`),
          "",
        ].join("\n")
      : "";

  const markdown = [summaryHeader, ...sections, failureBlock].filter(Boolean).join("\n");
  console.log(markdown);

  if (process.env.GITHUB_STEP_SUMMARY) {
    fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, `${markdown}\n`, "utf8");
  }

  if (allFailures.length > 0) {
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error("Performance budget script failed:", err);
  process.exitCode = 1;
});
