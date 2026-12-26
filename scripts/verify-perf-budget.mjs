import fs from "node:fs";
import http from "node:http";
import path from "node:path";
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

async function runCwvChecks() {
  const failures = [];
  const rows = [];
  const { chromium } = loadPlaywright();
  const executablePath = findChromiumExecutable();
  const { server, baseUrl } = await startStaticServer(OUT_DIR);
  let browser;

  try {
    browser = await chromium.launch({ headless: true, executablePath });

    for (const vp of VIEWPORTS) {
      for (const route of AUDIT_ROUTES) {
        const context = await browser.newContext({
          viewport: { width: vp.width, height: vp.height },
        });
        const page = await context.newPage();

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
          failures.push(`${route} @ ${vp.width}×${vp.height}: ${issueList.join("; ")}`);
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
  } finally {
    if (browser) await browser.close();
    await closeServer(server);
  }

  const mdLines = [
    "## Real-Browser CWV & Health Check",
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

async function main() {
  const sections = [];
  const allFailures = [];

  const bundleResult = runBundleChecks();
  sections.push(bundleResult.md);
  allFailures.push(...bundleResult.failures);

  if (!BUNDLE_ONLY) {
    if (fs.existsSync(OUT_DIR)) {
      const cwvResult = await runCwvChecks();
      sections.push(cwvResult.md);
      allFailures.push(...cwvResult.failures);
    } else {
      sections.push("## Real-Browser CWV & Health Check\n\nSkipped because `out/` is missing.\n");
    }
  } else {
    sections.push("> Real-browser CWV check skipped (`--bundle-only`).\n");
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
