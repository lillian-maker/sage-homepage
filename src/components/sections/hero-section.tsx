"use client";

import * as React from "react";
import { CosmicAtmosphere } from "@/components/cosmic-atmosphere";
import { Magnet } from "@/components/motion/magnet";
import { TextEffect } from "@/components/motion/text-effect";
import { HeroGlobe } from "@/components/sections/hero-globe";
import { Button } from "@/components/ui/button";
import { HERO_LIVE_PULSES } from "@/data/sage-data";
import { cn } from "@/lib/utils";

export function HeroSection() {
  const [pulseIdx, setPulseIdx] = React.useState(0);
  const [hudPaused, setHudPaused] = React.useState(false);
  const activePulse = HERO_LIVE_PULSES[pulseIdx];

  React.useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (hudPaused || mq.matches) return;
    const timer = window.setInterval(() => {
      setPulseIdx((prev) => (prev + 1) % HERO_LIVE_PULSES.length);
    }, 4200);
    return () => window.clearInterval(timer);
  }, [hudPaused, pulseIdx]);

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
            <span className="hero-title-prefix">出海品牌的 </span>
            <span className="hero-title-core">AI 原生团队</span>
          </TextEffect>

          <div className="hero-subtitle-group">
            <p className="hero-subtitle text-base text-pretty sm:text-lg">
              <span className="block">帮你接手选品、建站、增长、补货到利润复盘等经营日常。</span>
              <span className="block">
                <span className="inline-block">53 位 AI 专家分工协同、交叉复核，</span>
                <span className="inline-block">判断有据可查，关键行动由你确认。</span>
              </span>
            </p>
          </div>

          <div className="hero-cta-row">
            <Magnet>
              <Button asChild variant="primary" size="hero" className="btn-hero-primary">
                <a href="pages/download.html">下载 Sage</a>
              </Button>
            </Magnet>
            <Button asChild variant="heroSecondary" size="hero" className="btn-hero-secondary">
              <a href="pages/trial.html">免费体验</a>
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
              aria-label="切换一线协同示例"
              className="telemetry-dots"
            >
              {HERO_LIVE_PULSES.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === pulseIdx}
                  aria-label={`查看 ${item.lead} 示例`}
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
          向下探索 Sage 生态
        </a>
      </div>
      <div
        aria-hidden="true"
        className="hero-bottom-seam pointer-events-none absolute inset-x-0 bottom-0 h-px"
      />
    </section>
  );
}
