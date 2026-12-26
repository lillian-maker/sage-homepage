"use client";

import * as React from "react";
import { CosmicAtmosphere } from "@/components/cosmic-atmosphere";
import { Magnet } from "@/components/motion/magnet";
import { TextEffect } from "@/components/motion/text-effect";
import { HeroGlobe } from "@/components/sections/hero-globe";
import { Button } from "@/components/ui/button";
import { HERO_LIVE_PULSES } from "@/data/sage-data";
import { HERO_LIVE_PULSES_EN } from "@/data/sage-data-en";
import { useLang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function HeroSection() {
  const { lang } = useLang();
  const isEn = lang === "en";
  const pulses = isEn ? HERO_LIVE_PULSES_EN : HERO_LIVE_PULSES;
  const [pulseIdx, setPulseIdx] = React.useState(0);
  const [hudPaused, setHudPaused] = React.useState(false);
  const activePulse = pulses[pulseIdx];

  React.useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (hudPaused || mq.matches) return;
    const timer = window.setInterval(() => {
      setPulseIdx((prev) => (prev + 1) % pulses.length);
    }, 4200);
    return () => window.clearInterval(timer);
  }, [hudPaused, pulseIdx, pulses.length]);

  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="hero-stage-root text-hero-fg"
    >
      <CosmicAtmosphere variant="hero" />

      <div className="hero-inner-grid">
        <div className="hero-foreground-col">
          <TextEffect id="hero-title" className="hero-h1-single">
            {isEn ? (
              <span className="block whitespace-normal text-[clamp(27px,3.1vw,44px)] leading-[1.12] tracking-[-0.02em]">
                <span className="hero-title-core block">AI-Native Team</span>
                <span className="hero-title-prefix block">for Cross-Border Brands</span>
              </span>
            ) : (
              <>
                <span className="hero-title-prefix">出海品牌的 </span>
                <span className="hero-title-core">AI 原生团队</span>
              </>
            )}
          </TextEffect>

          <div className="hero-subtitle-group">
            <p className="hero-subtitle text-base text-pretty sm:text-lg">
              {isEn ? (
                <>
                  <span className="block">From sourcing and launch to growth, restock, and P&amp;L close.</span>
                  <span className="block">
                    <span className="inline-block">53 AI specialists collaborate and cross-check—</span>
                    <span className="inline-block">backed by evidence, approved by you.</span>
                  </span>
                </>
              ) : (
                <>
                  <span className="block">帮你接手选品、建站、增长、补货到利润复盘等经营日常。</span>
                  <span className="block">
                    <span className="inline-block">53 位 AI 专家分工协同、交叉复核，</span>
                    <span className="inline-block">判断有据可查，关键行动由你确认。</span>
                  </span>
                </>
              )}
            </p>
          </div>

          <div className="hero-cta-row">
            <Magnet>
              <Button asChild variant="primary" size="hero" className="btn-hero-primary">
                <a href="pages/download.html">{isEn ? "Download Sage" : "下载 Sage"}</a>
              </Button>
            </Magnet>
            <Button asChild variant="heroSecondary" size="hero" className="btn-hero-secondary">
              <a href="pages/trial.html">{isEn ? "Try Free" : "免费体验"}</a>
            </Button>
          </div>

          <div
            className="hero-telemetry-hud glass-top-rim"
            onMouseEnter={() => setHudPaused(true)}
            onMouseLeave={() => setHudPaused(false)}
            onFocusCapture={() => setHudPaused(true)}
            onBlurCapture={() => setHudPaused(false)}
          >
            <span className="relative inline-flex shrink-0">
              <span className="hero-avatar-frame">
                <img
                  src={activePulse.avatar}
                  alt=""
                  width={24}
                  height={24}
                />
              </span>
              <span aria-hidden="true" className="telemetry-live-dot" />
            </span>
            <span className="shrink-0 text-caption font-semibold text-hero-fg">
              {activePulse.lead}
            </span>
            <span className="telemetry-summary min-w-0 flex-1 text-caption text-hero-muted sm:truncate">
              {activePulse.summary}
            </span>
            <span className="telemetry-roi-badge">
              {activePulse.metric}
            </span>

            <div
              role="tablist"
              aria-label={isEn ? "Switch live workflow example" : "切换一线协同示例"}
              className="telemetry-dots"
            >
              {pulses.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === pulseIdx}
                  aria-label={isEn ? `View ${item.lead} example` : `查看 ${item.lead} 示例`}
                  onClick={() => setPulseIdx(idx)}
                  className={cn(
                    "telemetry-dot",
                    idx === pulseIdx && "is-active",
                  )}
                />
              ))}
            </div>
          </div>
        </div>

        <HeroGlobe />
      </div>

      <div className="hero-scroll-cue-wrap pointer-events-none absolute inset-x-0 z-10 hidden flex-col items-center min-[901px]:flex">
        <a
          href="#ecosystem"
          className="hero-scroll-cue pointer-events-auto inline-flex flex-col items-center px-3 py-0.5 text-caption font-medium text-hero-muted transition-colors hover:text-hero-fg"
        >
          {isEn ? "Explore Sage Ecosystem" : "向下探索 Sage 生态"}
        </a>
      </div>
      <div
        aria-hidden="true"
        className="hero-bottom-seam pointer-events-none absolute inset-x-0 bottom-0 h-px"
      />
    </section>
  );
}
