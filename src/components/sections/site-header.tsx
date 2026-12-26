"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { AppIcon } from "@/components/ui/app-icon";
import { Button } from "@/components/ui/button";
import {
  NAV_PRODUCT_ITEMS,
  NAV_STORE,
  NAV_WORKBENCH_PRODUCTS,
  type NavProductItem,
} from "@/data/sage-data";
import {
  NAV_PRODUCT_ITEMS_EN,
  NAV_STORE_EN,
  NAV_WORKBENCH_PRODUCTS_EN,
} from "@/data/sage-data-en";
import { useLang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const { lang, toggleLang } = useLang();
  const isEn = lang === "en";
  const [isLightNav, setIsLightNav] = React.useState(false);
  const [productOpen, setProductOpen] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const headerRef = React.useRef<HTMLElement>(null);
  const navRef = React.useRef<HTMLElement>(null);
  const productTriggerRef = React.useRef<HTMLButtonElement>(null);
  const prefersReducedMotion = useReducedMotion();

  React.useEffect(() => {
    const heroEl = document.getElementById("hero");
    if (!heroEl) return;

    let frame = 0;
    const updateNavTone = () => {
      frame = 0;
      const rect = heroEl.getBoundingClientRect();
      const navBottom = headerRef.current?.offsetHeight ?? 76;
      setIsLightNav(rect.bottom <= navBottom + 24);
    };

    const onScroll = () => {
      if (!frame) {
        frame = window.requestAnimationFrame(updateNavTone);
      }
    };

    updateNavTone();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (productOpen) {
          setProductOpen(false);
          productTriggerRef.current?.focus();
        }
        setMobileOpen(false);
      }
    };

    const onPointerDown = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setProductOpen(false);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
    };
  }, [productOpen]);

  const handleSelectProduct = (item: NavProductItem) => {
    setProductOpen(false);
    if (item.archFocus === "sage-app") {
      window.dispatchEvent(
        new CustomEvent("sage:select-ecosystem-layer", {
          detail: item.archFocus,
        }),
      );
    }
  };

  const productItems = isEn ? NAV_PRODUCT_ITEMS_EN : NAV_PRODUCT_ITEMS;
  const storeInfo = isEn ? NAV_STORE_EN : NAV_STORE;
  const workbenchProducts = isEn ? NAV_WORKBENCH_PRODUCTS_EN : NAV_WORKBENCH_PRODUCTS;
  const appItem = productItems[0];
  const webTag = isEn ? "Web" : "网页端";

  return (
    /* Backdrop blur lives on an isolated sibling layer below so Chromium never creates
       a parent Backdrop Root that disables backdrop-filter inside #nav-product-menu. */
    <header
      ref={headerRef}
      data-dark-nav={!isLightNav ? "true" : undefined}
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-colors duration-200 ease-out",
        isLightNav ? "text-foreground" : "text-hero-fg",
      )}
    >
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 -z-10 transition-[background-color,border-color] duration-200 ease-out backdrop-blur-xl",
          isLightNav
            ? "border-b border-border/80 bg-[var(--light-nav-bg)]"
            : "site-topbar-dark",
        )}
      />

      <div className="mx-auto grid h-16 max-w-[1260px] grid-cols-[1fr_auto] items-center gap-4 px-5 lg:h-[76px] lg:grid-cols-[1fr_auto_1fr] lg:px-8">
        <a
          href="#top"
          aria-label={isEn ? "Sage Home" : "Sage 首页"}
          className="inline-flex min-h-11 items-center justify-self-start rounded-md"
        >
          <img
            src={
              isLightNav
                ? "assets/brand/sage-logo-product.svg"
                : "assets/brand/sage-logo-website.svg"
            }
            alt="Sage"
            width={102}
            height={44}
            className="block h-10 w-auto object-contain"
          />
        </a>

        <nav
          ref={navRef}
          aria-label={isEn ? "Primary navigation" : "主导航"}
          onBlur={(event) => {
            if (
              productOpen &&
              navRef.current &&
              !navRef.current.contains(event.relatedTarget as Node)
            ) {
              setProductOpen(false);
            }
          }}
          className="relative hidden items-center gap-0.5 xl:gap-1 lg:flex"
        >
          <button
            ref={productTriggerRef}
            type="button"
            aria-expanded={productOpen}
            aria-controls={productOpen ? "nav-product-menu" : undefined}
            onClick={() => setProductOpen((prev) => !prev)}
            className={cn(
              "inline-flex min-h-11 items-center gap-1 rounded-md px-2.5 text-sm font-medium whitespace-nowrap transition-[background-color,color] duration-150 cursor-pointer xl:gap-1.5 xl:px-3.5",
              isLightNav
                ? productOpen
                  ? "bg-surface-subtle text-primary"
                  : "text-foreground hover:bg-surface-subtle hover:text-primary"
                : productOpen
                  ? "bg-[var(--hero-glass)] text-hero-fg"
                  : "text-hero-fg/90 hover:bg-[var(--hero-glass)] hover:text-hero-fg",
            )}
          >
            <span>{isEn ? "Products" : "产品"}</span>
            <AppIcon
              name="chevron-down"
              size={16}
              className={cn(
                "transition-transform duration-200",
                productOpen && "rotate-180",
              )}
            />
          </button>

          <AnimatePresence>
            {productOpen ? (
              <motion.div
                id="nav-product-menu"
                role="region"
                aria-label={isEn ? "Sage Products" : "Sage 产品"}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: 6 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className={cn(
                  "absolute left-1/2 top-[calc(100%+14px)] z-50 w-[720px] -translate-x-1/2 rounded-xl p-4 backdrop-blur-2xl backdrop-saturate-150",
                  isLightNav
                    ? "surface-sheet-optical bg-background/95 text-foreground shadow-xl"
                    : "atmospheric-glass-ocean text-hero-fg",
                )}
              >
                <div className="grid grid-cols-[minmax(0,0.9fr)_minmax(0,1.35fr)] gap-4">
                  {/* Left: Core Platforms */}
                  <div className="min-w-0">
                    <div
                      className={cn(
                        "mb-2 px-2.5 text-micro font-semibold tracking-wide",
                        isLightNav ? "text-muted-foreground" : "text-hero-silver/80",
                      )}
                    >
                      {isEn ? "Platforms & Store" : "平台与商店"}
                    </div>
                    <div className="flex flex-col gap-1.5">
                      {appItem ? (
                        <a
                          href={appItem.href}
                          onClick={() => handleSelectProduct(appItem)}
                          className={cn(
                            "group flex items-center gap-3 rounded-lg px-2.5 py-2.5 transition-[background-color,color] duration-150",
                            isLightNav
                              ? "text-foreground hover:bg-primary-soft hover:text-primary"
                              : "text-hero-fg hover:bg-[var(--glass-ocean-hover)]",
                          )}
                        >
                          <span
                            className={cn(
                              "flex h-8 w-8 shrink-0 items-center justify-center rounded-md border transition-colors",
                              isLightNav
                                ? "border-primary/25 bg-primary-soft text-primary"
                                : "border-hero-silver/25 bg-primary/25 text-hero-fg",
                            )}
                          >
                            <AppIcon name={appItem.icon} size={16} />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="flex items-center gap-2 whitespace-nowrap">
                              <span
                                className={cn(
                                  "text-sm font-semibold transition-colors",
                                  isLightNav
                                    ? "text-foreground group-hover:text-primary"
                                    : "text-hero-fg",
                                )}
                              >
                                {appItem.name}
                              </span>
                            </span>
                            <span
                              className={cn(
                                "mt-0.5 block text-micro font-medium",
                                isLightNav ? "text-muted-foreground" : "text-hero-silver/80",
                              )}
                            >
                              {appItem.role}
                            </span>
                          </span>
                          <AppIcon
                            name="arrow-right"
                            size={14}
                            className={cn(
                              "shrink-0 transition-transform duration-150 group-hover:translate-x-0.5",
                              isLightNav ? "text-primary" : "text-hero-silver",
                            )}
                          />
                        </a>
                      ) : null}

                      <div
                        aria-disabled="true"
                        className="flex cursor-default select-none items-center gap-3 rounded-lg px-2.5 py-2.5"
                      >
                        <span
                          className={cn(
                            "flex h-8 w-8 shrink-0 items-center justify-center rounded-md border",
                            isLightNav
                              ? "border-border bg-surface-subtle text-primary"
                              : "border-hero-silver/20 bg-hero-surface/90 text-hero-silver",
                          )}
                        >
                          <AppIcon name="store" size={16} />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="flex items-center gap-2 whitespace-nowrap">
                            <span
                              className={cn(
                                "text-sm font-semibold",
                                isLightNav ? "text-foreground" : "text-hero-fg",
                              )}
                            >
                              {storeInfo.name}
                            </span>
                            <span
                              className={cn(
                                "rounded-sm px-1.5 py-0.5 text-micro font-medium",
                                isLightNav
                                  ? "bg-surface-elevated text-muted-foreground"
                                  : "bg-hero-surface text-hero-silver",
                              )}
                            >
                              {webTag}
                            </span>
                          </span>
                          <span
                            className={cn(
                              "mt-0.5 block text-micro font-medium",
                              isLightNav ? "text-muted-foreground" : "text-hero-silver/80",
                            )}
                          >
                            {storeInfo.role}
                          </span>
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Right: 7 Workbench Products (non-clickable) */}
                  <div
                    className={cn(
                      "min-w-0 border-l pl-4",
                      isLightNav ? "border-border" : "border-hero-silver/15",
                    )}
                  >
                    <div className="mb-2 flex items-center gap-2 px-2">
                      <span
                        className={cn(
                          "text-micro font-semibold tracking-wide",
                          isLightNav ? "text-muted-foreground" : "text-hero-silver/80",
                        )}
                      >
                        {isEn ? "Workbench" : "工作台"}
                      </span>
                      <span
                        className={cn(
                          "rounded-sm px-1.5 py-0.5 text-micro font-medium",
                          isLightNav
                            ? "bg-surface-elevated text-muted-foreground"
                            : "bg-hero-surface text-hero-silver",
                        )}
                      >
                        {webTag}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-1">
                      {workbenchProducts.map((wp) => (
                        <div
                          key={wp.name}
                          aria-disabled="true"
                          className="flex cursor-default select-none items-center gap-2.5 rounded-lg px-2 py-2"
                        >
                          <span
                            className={cn(
                              "flex h-7 w-7 shrink-0 items-center justify-center rounded-md border",
                              isLightNav
                                ? "border-primary/15 bg-primary-soft text-primary"
                                : "border-hero-silver/20 bg-hero-surface/90 text-hero-silver",
                            )}
                          >
                            <AppIcon name={wp.icon} size={14} />
                          </span>
                          <span
                            className={cn(
                              "truncate text-sm font-medium",
                              isLightNav ? "text-foreground" : "text-hero-fg",
                            )}
                          >
                            {wp.name}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div
                  className={cn(
                    "my-3 h-px w-full",
                    isLightNav ? "bg-border" : "bg-hero-silver/20",
                  )}
                  aria-hidden="true"
                />

                <div
                  className={cn(
                    "rounded-lg px-3 py-2 text-caption",
                    isLightNav
                      ? "bg-surface-subtle text-muted-foreground"
                      : "bg-hero-surface/70 text-hero-muted",
                  )}
                >
                  {isEn
                    ? "Web workbench and Sage Store unlock with your plan—one account, data layer, and permission set."
                    : "网页端工作台与 Sage Store 随账户订阅同步开通；三端共用一套账号、数据口径与权限。"}
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>

          <a
            href="pages/team.html"
            className={cn(
              "inline-flex min-h-11 items-center rounded-md px-2.5 text-sm font-medium whitespace-nowrap transition-[background-color,color] duration-150 xl:px-3.5",
              isLightNav
                ? "text-foreground hover:bg-surface-subtle hover:text-primary"
                : "text-hero-fg/90 hover:bg-[var(--hero-glass)] hover:text-hero-fg",
            )}
          >
            {isEn ? "AI Team" : "AI 团队"}
          </a>
          <a
            href="pages/enterprise.html"
            className={cn(
              "inline-flex min-h-11 items-center rounded-md px-2.5 text-sm font-medium whitespace-nowrap transition-[background-color,color] duration-150 xl:px-3.5",
              isLightNav
                ? "text-foreground hover:bg-surface-subtle hover:text-primary"
                : "text-hero-fg/90 hover:bg-[var(--hero-glass)] hover:text-hero-fg",
            )}
          >
            {isEn ? "Enterprise" : "企业服务"}
          </a>
          <a
            href="pages/pricing.html"
            className={cn(
              "inline-flex min-h-11 items-center rounded-md px-2.5 text-sm font-medium whitespace-nowrap transition-[background-color,color] duration-150 xl:px-3.5",
              isLightNav
                ? "text-foreground hover:bg-surface-subtle hover:text-primary"
                : "text-hero-fg/90 hover:bg-[var(--hero-glass)] hover:text-hero-fg",
            )}
          >
            {isEn ? "Pricing" : "价格"}
          </a>
          <a
            href="pages/docs.html"
            className={cn(
              "inline-flex min-h-11 items-center rounded-md px-2.5 text-sm font-medium whitespace-nowrap transition-[background-color,color] duration-150 xl:px-3.5",
              isLightNav
                ? "text-foreground hover:bg-surface-subtle hover:text-primary"
                : "text-hero-fg/90 hover:bg-[var(--hero-glass)] hover:text-hero-fg",
            )}
          >
            {isEn ? "Docs" : "文档"}
          </a>
        </nav>

        <div className="flex items-center justify-self-end gap-2">
          <button
            type="button"
            onClick={toggleLang}
            data-lang-toggle="true"
            aria-label={lang === "zh" ? "Switch to English" : "切换为中文"}
            className={cn(
              "inline-flex h-9 shrink-0 items-center gap-1 rounded-md border px-2.5 text-caption font-medium whitespace-nowrap transition-[background-color,border-color,color] duration-150 cursor-pointer",
              isLightNav
                ? "border-border bg-background/80 text-muted-foreground hover:border-primary/35 hover:bg-surface-subtle hover:text-foreground"
                : "border-[var(--glass-ocean-border)] bg-[var(--hero-glass)] text-hero-silver/80 hover:border-hero-silver/40 hover:text-hero-fg",
            )}
          >
            <span
              className={cn(
                lang === "zh"
                  ? isLightNav
                    ? "font-semibold text-foreground"
                    : "font-semibold text-hero-fg"
                  : "opacity-70",
              )}
            >
              中
            </span>
            <span aria-hidden="true" className="opacity-45">
              /
            </span>
            <span
              className={cn(
                lang === "en"
                  ? isLightNav
                    ? "font-semibold text-foreground"
                    : "font-semibold text-hero-fg"
                  : "opacity-70",
              )}
            >
              EN
            </span>
          </button>

          <a
            href="pages/auth.html?return=%2F"
            className={cn(
              "hidden min-h-10 items-center rounded-md px-2.5 text-sm font-medium whitespace-nowrap transition-[background-color,color] duration-150 sm:inline-flex",
              isLightNav
                ? "text-foreground hover:bg-surface-subtle hover:text-primary"
                : "text-hero-fg/90 hover:bg-[var(--hero-glass)] hover:text-hero-fg",
            )}
          >
            {isEn ? "Sign In" : "登录"}
          </a>

          <Button asChild variant="primary" size="nav" className="hidden h-10 whitespace-nowrap sm:inline-flex">
            <a href="pages/download.html">{isEn ? "Download" : "下载 Sage"}</a>
          </Button>

          <button
            type="button"
            aria-label={
              mobileOpen
                ? isEn
                  ? "Close navigation menu"
                  : "关闭导航菜单"
                : isEn
                  ? "Open navigation menu"
                  : "打开导航菜单"
            }
            aria-expanded={mobileOpen}
            aria-controls={mobileOpen ? "mobile-nav" : undefined}
            onClick={() => setMobileOpen((prev) => !prev)}
            className={cn(
              "inline-flex h-11 w-11 items-center justify-center rounded-md border transition-[background-color,border-color] duration-150 lg:hidden cursor-pointer",
              isLightNav
                ? "border-border text-foreground hover:bg-surface-subtle"
                : "border-[var(--glass-ocean-border)] text-hero-fg hover:bg-[var(--hero-glass)]",
            )}
          >
            <AppIcon name={mobileOpen ? "x" : "menu"} size={20} />
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <nav
          id="mobile-nav"
          aria-label={isEn ? "Mobile navigation" : "移动端导航"}
          className={cn(
            "max-h-[calc(100svh-64px)] overflow-y-auto px-5 py-4 lg:hidden",
            isLightNav
              ? "border-t border-border bg-background/95 text-foreground backdrop-blur-xl"
              : "atmospheric-glass-ocean-scrolled border-x-0 border-b-0 text-hero-fg",
          )}
        >
          <div className="flex flex-col gap-1">
            <div className="px-3 pb-1 pt-1 text-micro font-semibold opacity-80">
              {isEn ? "Products" : "产品"}
            </div>
            {appItem ? (
              <a
                href={appItem.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-11 items-center justify-between rounded-md px-3 text-base font-medium"
              >
                <span>{appItem.name}</span>
                <span className="text-micro opacity-80">{appItem.role}</span>
              </a>
            ) : null}
            <div
              aria-disabled="true"
              className="flex min-h-11 cursor-default select-none items-center justify-between rounded-md px-3 text-base font-medium"
            >
              <span>{storeInfo.name}</span>
              <span
                className={cn(
                  "rounded-sm px-1.5 py-0.5 text-micro font-medium",
                  isLightNav
                    ? "bg-surface-elevated text-muted-foreground"
                    : "bg-hero-surface text-hero-silver",
                )}
              >
                {webTag}
              </span>
            </div>
            <div className="mt-1 px-3 pb-1 pt-2 text-micro font-semibold opacity-80">
              {isEn ? "Workbench" : "工作台"}
            </div>
            <div className="flex flex-wrap gap-1.5 px-3 pb-2">
              {workbenchProducts.map((wp) => (
                <span
                  key={wp.name}
                  aria-disabled="true"
                  className={cn(
                    "cursor-default select-none rounded-md border px-2.5 py-1 text-caption font-medium",
                    isLightNav
                      ? "border-border bg-surface-subtle text-foreground"
                      : "border-hero-silver/20 bg-hero-surface text-hero-fg",
                  )}
                >
                  {wp.name}
                </span>
              ))}
            </div>
            <div className="mt-1 border-t border-current/10 px-3 pb-1 pt-3 text-micro font-semibold opacity-80">
              {isEn ? "Explore Sage" : "了解 Sage"}
            </div>
            <a
              href="pages/team.html"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-11 items-center rounded-md px-3 text-base font-medium"
            >
              {isEn ? "AI Team" : "AI 团队"}
            </a>
            <a
              href="pages/enterprise.html"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-11 items-center rounded-md px-3 text-base font-medium"
            >
              {isEn ? "Enterprise" : "企业服务"}
            </a>
            <a
              href="pages/pricing.html"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-11 items-center rounded-md px-3 text-base font-medium"
            >
              {isEn ? "Pricing" : "价格"}
            </a>
            <a
              href="pages/docs.html"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-11 items-center rounded-md px-3 text-base font-medium"
            >
              {isEn ? "Docs" : "文档"}
            </a>
            <div className="flex min-h-11 items-center justify-between rounded-md px-3">
              <span className="text-base font-medium opacity-90">
                {isEn ? "Language" : "语言"}
              </span>
              <button
                type="button"
                onClick={toggleLang}
                aria-label={lang === "zh" ? "Switch to English" : "切换为中文"}
                className={cn(
                  "inline-flex h-8 shrink-0 items-center gap-1 rounded-md border px-2.5 text-caption font-medium whitespace-nowrap transition-[background-color,border-color,color] duration-150 cursor-pointer",
                  isLightNav
                    ? "border-border bg-background/80 text-muted-foreground hover:border-primary/35 hover:bg-surface-subtle hover:text-foreground"
                    : "border-[var(--glass-ocean-border)] bg-[var(--hero-glass)] text-hero-silver/80 hover:border-hero-silver/40 hover:text-hero-fg",
                )}
              >
                <span
                  className={cn(
                    lang === "zh"
                      ? isLightNav
                        ? "font-semibold text-foreground"
                        : "font-semibold text-hero-fg"
                      : "opacity-70",
                  )}
                >
                  中
                </span>
                <span aria-hidden="true" className="opacity-45">
                  /
                </span>
                <span
                  className={cn(
                    lang === "en"
                      ? isLightNav
                        ? "font-semibold text-foreground"
                        : "font-semibold text-hero-fg"
                      : "opacity-70",
                  )}
                >
                  EN
                </span>
              </button>
            </div>
            <a
              href="pages/auth.html?return=%2F"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-11 items-center rounded-md px-3 text-base font-medium"
            >
              {isEn ? "Sign In" : "登录"}
            </a>
            <div className="pt-2">
              <Button asChild variant="primary" className="w-full">
                <a href="pages/download.html">{isEn ? "Download" : "下载 Sage"}</a>
              </Button>
            </div>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
