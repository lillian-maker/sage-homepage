/* ==========================================================================
   Sage Official Website — Shared Global Light Header & 4-Col Enterprise Footer
   All subpages use an integrated light porcelain canvas with high-contrast
   frosted glass topbar immediately at scrollY === 0 (never white-on-white).
   ========================================================================== */
(function () {
  "use strict";

  const ICONS = {
    chevronDown: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',
    arrowRight: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>',
    menu: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/></svg>',
    x: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',
    layers: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/></svg>',
    store: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7"/><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4"/><path d="M2 7h20"/></svg>',
    voc: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M13 8H7"/><path d="M17 12H7"/></svg>',
    ad: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m22 7-8.5 8.5-5-5L2 17"/><path d="M16 7h6v6"/></svg>',
    shopify: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>',
    audit: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>',
    social: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    globe: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
    video: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3Z"/><path d="m6.2 5.3 3.1 3.9"/><path d="m12.4 3.4 3.1 4"/><path d="M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/></svg>'
  };

  const WORKBENCH_ITEMS = [
    { name: "VOC洞察", icon: ICONS.voc },
    { name: "广告增长", icon: ICONS.ad },
    { name: "Shopify运营", icon: ICONS.shopify },
    { name: "内容审核", icon: ICONS.audit },
    { name: "社媒与达人运营", icon: ICONS.social },
    { name: "AIGC 视频生产", icon: ICONS.video }
  ];

  const body = document.body;
  const activeKey = body.getAttribute("data-nav-active") || "";
  const pageName = (location.pathname.split("/").pop() || "index.html").replace(/[^a-zA-Z0-9._-]/g, "");
  const returnEncoded = encodeURIComponent("/pages/" + pageName);

  function renderHeader() {
    const header = document.getElementById("sage-shell-header");
    if (!header) return;

    const cur = (k) => (activeKey === k ? ' aria-current="page"' : "");

    if (!document.querySelector(".sage-skip-link")) {
      const skip = document.createElement("a");
      skip.className = "sage-skip-link";
      skip.href = "#main";
      skip.textContent = "跳至正文内容";
      document.body.prepend(skip);
    }

    const workbenchGrid = WORKBENCH_ITEMS.map(function (it) {
      return '<div class="sage-mega-wb-item" aria-disabled="true">' +
        '<span class="sage-mega-wb-icon">' + it.icon + '</span>' +
        '<span class="sage-mega-wb-name">' + it.name + '</span>' +
      '</div>';
    }).join("");

    const mobileWbChips = WORKBENCH_ITEMS.map(function (it) {
      return '<span class="sage-mobile-wb-chip" aria-disabled="true">' + it.name + '</span>';
    }).join("");

    header.className = "sage-topbar";
    header.setAttribute("data-polarity", "light");
    header.innerHTML = `
      <div class="sage-topbar-bg" aria-hidden="true"></div>
      <div class="sage-ruler sage-topbar-inner">
        <a href="../#top" aria-label="Sage 首页" class="sage-brand-link">
          <img id="sage-shell-logo" src="../assets/brand/sage-logo-product.svg" alt="Sage" width="102" height="44" />
        </a>

        <nav class="sage-nav" aria-label="主导航" id="sage-shell-nav">
          <button type="button" class="sage-nav-trigger" id="sage-product-btn" aria-expanded="false" aria-controls="sage-product-mega">
            <span>产品</span>${ICONS.chevronDown}
          </button>

          <div class="sage-mega" id="sage-product-mega" role="region" aria-label="Sage 产品" hidden>
            <div class="sage-mega-grid">
              <div>
                <div class="sage-mega-col-title">平台与商店</div>
                <div class="sage-mega-stack">
                  <a class="sage-mega-item sage-mega-item-link" href="download.html">
                    <span class="sage-mega-icon is-app">${ICONS.layers}</span>
                    <span class="sage-mega-text">
                      <span class="sage-mega-title">Sage App</span>
                      <span class="sage-mega-role">桌面协同中枢</span>
                    </span>
                    <span class="sage-mega-arrow">${ICONS.arrowRight}</span>
                  </a>
                  <div class="sage-mega-item sage-mega-item-static" aria-disabled="true">
                    <span class="sage-mega-icon">${ICONS.store}</span>
                    <span class="sage-mega-text">
                      <span class="sage-mega-title-row">
                        <span class="sage-mega-title">Sage Store</span>
                        <span class="sage-mega-web">网页端</span>
                      </span>
                      <span class="sage-mega-role">工作流与能力商店</span>
                    </span>
                  </div>
                </div>
              </div>

              <div class="sage-mega-right">
                <div class="sage-mega-wb-head">
                  <span class="sage-mega-col-title">工作台</span>
                  <span class="sage-mega-web">网页端</span>
                </div>
                <div class="sage-mega-wb-grid">${workbenchGrid}</div>
              </div>
            </div>

            <div class="sage-mega-divider" aria-hidden="true"></div>
            <div class="sage-mega-pedestal">
              <span>网页端工作台与 Sage Store 随账户订阅同步开通；三端共用一套账号、数据口径与权限。</span>
            </div>
          </div>

          <a class="sage-nav-link" href="team.html"${cur("team")}>AI 团队</a>
          <a class="sage-nav-link" href="enterprise.html"${cur("enterprise")}>企业服务</a>
          <a class="sage-nav-link" href="pricing.html"${cur("pricing")}>价格</a>
          <a class="sage-nav-link" href="docs.html"${cur("docs")}>文档</a>
        </nav>

        <div class="sage-actions">
          <button type="button" class="sage-lang-btn" id="sage-lang-toggle" data-lang-toggle="true" aria-label="Switch to English">${ICONS.globe}<span data-lang-label>EN</span></button>
          <a class="sage-action-login" href="auth.html?return=${returnEncoded}">登录</a>
          <a class="sage-action-download" href="download.html">下载 Sage</a>
          <button type="button" class="sage-mobile-btn" id="sage-mobile-toggle" aria-label="打开导航菜单" aria-expanded="false" aria-controls="sage-mobile-menu">
            ${ICONS.menu}
          </button>
        </div>
      </div>

      <nav class="sage-mobile-drawer" id="sage-mobile-menu" aria-label="移动端导航" hidden>
        <div class="sage-mobile-group-title">产品</div>
        <a href="download.html"${cur("download")}><span>Sage App</span><span class="sage-mobile-role">桌面协同中枢</span></a>
        <div class="sage-mobile-static-row" aria-disabled="true">
          <span>Sage Store</span>
          <span class="sage-mega-web">网页端</span>
        </div>
        <div class="sage-mobile-group-title">工作台</div>
        <div class="sage-mobile-wb-wrap">${mobileWbChips}</div>
        <div class="sage-mobile-group-title">了解 Sage</div>
        <a href="team.html"${cur("team")}>AI 团队</a>
        <a href="enterprise.html"${cur("enterprise")}>企业服务</a>
        <a href="pricing.html"${cur("pricing")}>价格</a>
        <a href="docs.html"${cur("docs")}>文档</a>
        <a href="billing.html">订阅与账单</a>
        <div class="sage-mobile-lang-row">
          <span class="sage-mobile-lang-label">语言</span>
          <button type="button" class="sage-lang-btn" id="sage-mobile-lang-toggle" data-lang-toggle="true" aria-label="Switch to English">${ICONS.globe}<span data-lang-label>EN</span></button>
        </div>
        <a href="auth.html?return=${returnEncoded}">登录</a>
        <div class="sage-mobile-cta-row">
          <a href="download.html" class="ds-btn ds-btn-primary">下载 Sage</a>
        </div>
      </nav>
    `;

    const productBtn = document.getElementById("sage-product-btn");
    const mega = document.getElementById("sage-product-mega");
    const nav = document.getElementById("sage-shell-nav");
    const mobileBtn = document.getElementById("sage-mobile-toggle");
    const mobileMenu = document.getElementById("sage-mobile-menu");

    function setMegaOpen(open) {
      if (!productBtn || !mega) return;
      productBtn.setAttribute("aria-expanded", String(open));
      mega.hidden = !open;
    }

    function setMobileOpen(open) {
      if (!mobileBtn || !mobileMenu) return;
      mobileBtn.setAttribute("aria-expanded", String(open));
      mobileBtn.setAttribute("aria-label", open ? "关闭导航菜单" : "打开导航菜单");
      mobileBtn.innerHTML = open ? ICONS.x : ICONS.menu;
      mobileMenu.hidden = !open;
    }

    productBtn && productBtn.addEventListener("click", () => setMegaOpen(mega.hidden));
    mobileBtn && mobileBtn.addEventListener("click", () => setMobileOpen(mobileMenu.hidden));

    function syncLangButtons(lang) {
      const next = lang === "en" ? "en" : "zh";
      header.querySelectorAll("[data-lang-toggle]").forEach((btn) => {
        btn.setAttribute("aria-label", next === "zh" ? "Switch to English" : "切换为中文");
        const label = btn.querySelector("[data-lang-label]");
        if (label) {
          label.textContent = next === "zh" ? "EN" : "中文";
        }
      });
    }

    header.querySelectorAll("[data-lang-toggle]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        if (window.SageI18n && typeof window.SageI18n.toggle === "function") {
          e._sageLangHandled = true;
          window.SageI18n.toggle();
        }
      });
    });

    if (window.SageI18n && typeof window.SageI18n.getLang === "function") {
      syncLangButtons(window.SageI18n.getLang());
    }
    window.addEventListener("sage:lang-change", (e) => {
      syncLangButtons((e && e.detail && e.detail.lang) || "zh");
    });

    document.addEventListener("mousedown", (e) => {
      if (nav && !nav.contains(e.target)) setMegaOpen(false);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (mega && !mega.hidden) {
          setMegaOpen(false);
          productBtn && productBtn.focus();
        }
        if (mobileMenu && !mobileMenu.hidden) {
          setMobileOpen(false);
          mobileBtn && mobileBtn.focus();
        }
      }
    });

    const onScroll = () => {
      header.toggleAttribute("data-scrolled", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  function renderFooter() {
    const footer = document.getElementById("sage-shell-footer");
    if (!footer) return;
    footer.className = "sage-footer";
    footer.innerHTML = `
      <div class="sage-ruler">
        <div class="sage-footer-grid">
          <div>
            <a href="../#top" aria-label="Sage 首页" class="sage-footer-logo">
              <img src="../assets/brand/sage-logo-website.svg" alt="Sage" width="96" height="42" loading="lazy" decoding="async" />
            </a>
            <p class="sage-footer-slogan">AI 专家协同，立足真实经营。</p>
          </div>

          <div>
            <div class="sage-footer-heading">产品</div>
            <ul class="sage-footer-links">
              <li><a href="download.html">Sage App</a></li>
              <li><span aria-disabled="true" class="sage-footer-static">Sage Store</span></li>
              <li><span aria-disabled="true" class="sage-footer-static">工作台</span></li>
            </ul>
          </div>

          <div>
            <div class="sage-footer-heading">了解 Sage</div>
            <ul class="sage-footer-links">
              <li><a href="team.html">AI 团队</a></li>
              <li><a href="../#team">经营场景</a></li>
              <li><a href="enterprise.html">企业服务</a></li>
              <li><a href="pricing.html">价格</a></li>
            </ul>
          </div>

          <div>
            <div class="sage-footer-heading">资源</div>
            <ul class="sage-footer-links">
              <li><a href="docs.html">文档</a></li>
              <li><a href="docs.html?article=sage-store-api">API 与 MCP 接入</a></li>
              <li><a href="download.html">下载 Sage</a></li>
              <li><a href="../#contact">预约演示</a></li>
            </ul>
          </div>

          <div>
            <div class="sage-footer-heading">账户</div>
            <ul class="sage-footer-links">
              <li><a href="auth.html?return=${returnEncoded}">登录</a></li>
              <li><a href="billing.html">订阅与账单</a></li>
              <li><a href="trial.html">免费体验</a></li>
              <li><a href="notifications.html">通知</a></li>
            </ul>
          </div>
        </div>
        <div class="sage-footer-legal">
          <ul class="sage-footer-legal-list">
            <li><a href="privacy.html">隐私政策</a></li>
            <li><a href="terms.html">服务条款</a></li>
          </ul>
          <ul class="sage-footer-legal-list">
            <li><span>© 2026 深圳市众妙之门科技有限公司</span></li>
            <li><a href="https://beian.miit.gov.cn/" target="_blank" rel="noopener noreferrer">粤ICP备2026173751号</a></li>
          </ul>
        </div>
      </div>
    `;
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      renderHeader();
      renderFooter();
    });
  } else {
    renderHeader();
    renderFooter();
  }
})();
