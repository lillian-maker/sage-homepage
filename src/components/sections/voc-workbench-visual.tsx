"use client";

import * as React from "react";
import { motion } from "motion/react";
import type { VocEvidenceCluster, VocOption } from "@/data/sage-data";
import { cn } from "@/lib/utils";

interface VocWorkbenchVisualProps {
  clusters: VocEvidenceCluster[];
  activeCluster: VocEvidenceCluster;
  onSelectCluster: (id: VocEvidenceCluster["id"]) => void;
  activeSage: VocOption;
  singleReturnPct: number;
  singleNetWan: number;
  sourceSplit: {
    publicCount: number;
    privateCount: number;
    publicPct: number;
    privatePct: number;
  };
  isEn: boolean;
  reducedMotion: boolean;
}

const ROOT_COLORS = ["var(--sage-steel-deep)", "var(--sage-steel)", "var(--border-strong)"];
const NOISE_CLASSES = ["bg-muted-foreground/75", "bg-muted-foreground/45", "bg-border-strong"];

function buildSmoothSpline(values: number[], w: number, h: number, padTop: number, padBottom: number) {
  const maxV = Math.max(4, ...values);
  const minV = 0;
  const usableH = h - padTop - padBottom;
  const stepX = values.length > 1 ? w / (values.length - 1) : 0;

  const pts = values.map((v, i) => ({
    x: i * stepX,
    y: padTop + (1 - (v - minV) / (maxV - minV)) * usableH,
    v,
    i,
  }));

  if (pts.length === 0) return { line: "", area: "", peak: { x: 0, y: 0, v: 0, i: 0 } };

  let line = `M${pts[0].x.toFixed(1)},${pts[0].y.toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i];
    const p1 = pts[i + 1];
    const cx = ((p0.x + p1.x) / 2).toFixed(1);
    line += ` C${cx},${p0.y.toFixed(1)} ${cx},${p1.y.toFixed(1)} ${p1.x.toFixed(1)},${p1.y.toFixed(1)}`;
  }

  const baseY = h - padBottom;
  const area = `${line} L${pts[pts.length - 1].x.toFixed(1)},${baseY.toFixed(1)} L${pts[0].x.toFixed(1)},${baseY.toFixed(1)} Z`;

  let peak = pts[0];
  for (const p of pts) {
    if (p.v > peak.v) peak = p;
  }

  return { line, area, peak };
}

export function VocWorkbenchVisual({
  clusters,
  activeCluster,
  onSelectCluster,
  activeSage,
  singleReturnPct,
  singleNetWan,
  sourceSplit,
  isEn,
  reducedMotion,
}: VocWorkbenchVisualProps) {
  const [quoteIdx, setQuoteIdx] = React.useState(0);
  const pulseGradId = React.useId().replace(/:/g, "");

  React.useEffect(() => {
    setQuoteIdx(0);
  }, [activeCluster.id]);

  const riskClusters = clusters.filter((c) => c.kind === "risk");
  const noiseClusters = clusters.filter((c) => c.kind === "blindspot");

  const spline = React.useMemo(
    () => buildSmoothSpline(activeCluster.weeklyPulse, 360, 108, 16, 12),
    [activeCluster.weeklyPulse],
  );

  const deltaVsSingleWan = Number((activeSage.netProfitWan - singleNetWan).toFixed(1));
  const retDropPts = Number((singleReturnPct - activeSage.returnRatePct).toFixed(1));
  const activeQuote = activeCluster.quotes[quoteIdx % activeCluster.quotes.length] ?? activeCluster.quote;

  const sageShortLabel = activeSage.shortLabel.replace(/^(推荐 · |备选 · |基准 · |Optimal · |Alt · |Baseline · )/, "");

  const renderSignalRow = (cluster: VocEvidenceCluster) => {
    const selected = cluster.id === activeCluster.id;
    const isRisk = cluster.kind === "risk";
    return (
      <button
        key={cluster.id}
        data-rhythm-card
        type="button"
        aria-pressed={selected}
        onClick={() => onSelectCluster(cluster.id)}
        onMouseEnter={() => onSelectCluster(cluster.id)}
        onFocus={() => onSelectCluster(cluster.id)}
        className={cn(
          "relative w-full rounded-[9px] border px-3 py-2.5 text-left transition-colors cursor-pointer",
          selected
            ? "border-[var(--sage-steel)]/35 bg-[var(--sage-steel-soft)]/70"
            : "border-transparent bg-transparent hover:border-border hover:bg-background/80",
        )}
      >
        <div className="flex items-start justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2">
            <span
              className={cn(
                "h-1.5 w-1.5 shrink-0 rounded-full",
                isRisk ? "bg-primary" : "bg-muted-foreground/60",
              )}
              aria-hidden="true"
            />
            <span className="truncate text-[13px] font-semibold text-foreground">
              {cluster.label}
            </span>
          </div>
          <span
            data-rhythm-metric
            className={cn(
              "shrink-0 text-xs font-semibold tabular-nums whitespace-nowrap",
              isRisk ? "text-[var(--sage-steel-deep)]" : "text-muted-foreground",
            )}
          >
            {cluster.sharePct}%
          </span>
        </div>

        <div className="mt-1.5 flex items-center justify-between gap-3 pl-3.5">
          <span className="text-xs text-muted-foreground tabular-nums whitespace-nowrap">
            {cluster.vsCompDelta} {isEn ? "vs med." : "较竞品"}
          </span>
          <div className="h-1.5 w-20 shrink-0 overflow-hidden rounded-full bg-border">
            <div
              style={{ width: `${Math.min(100, Math.max(8, (cluster.sharePct / 25) * 100))}%` }}
              className={cn(
                "h-full rounded-full transition-[width] duration-200",
                isRisk ? "bg-primary" : "bg-muted-foreground/60",
              )}
            />
          </div>
        </div>
      </button>
    );
  };

  return (
    <div className="space-y-4 rounded-[12px] border border-border bg-surface-subtle/60 p-4 sm:p-5">
      {/* Main Workbench Grid: Left Signal Rail + Center Bridge + Right Diagnostic Cockpit */}
      <div className="grid gap-4 lg:grid-cols-[minmax(0,0.34fr)_minmax(0,0.66fr)] lg:gap-0 lg:items-stretch">
        {/* LEFT RAIL: Prioritized Signal Stream + Source Split Bar */}
        <div className="flex flex-col justify-between gap-3 rounded-[10px] border border-border bg-background p-3 lg:rounded-r-none lg:border-r-border/70">
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-border pb-2 text-xs">
              <span className="font-semibold text-foreground">
                {isEn ? "Key Signals" : "核心问题与卖点"}
              </span>
              <span className="tabular-nums text-muted-foreground">
                {isEn ? "vs. 10 rivals" : "对标 10 款竞品"}
              </span>
            </div>

            <div className="space-y-1">
              <div className="px-1 text-xs font-medium text-muted-foreground">
                {isEn ? `Safety & key defects · ${riskClusters.length}` : `安全与核心短板 · ${riskClusters.length}`}
              </div>
              {riskClusters.map(renderSignalRow)}
            </div>

            <div className="space-y-1 border-t border-dashed border-border pt-2.5">
              <div className="px-1 text-xs font-medium text-muted-foreground">
                {isEn ? `Positive praise · ${noiseClusters.length}` : `正向高评卖点 · ${noiseClusters.length}`}
              </div>
              {noiseClusters.map(renderSignalRow)}
            </div>
          </div>

          {/* Multi-Source Omni-Channel Stacked Bar */}
          <div className="space-y-1.5 border-t border-border pt-3 text-xs">
            <div className="flex items-center justify-between gap-2 text-muted-foreground">
              <span className="font-medium text-foreground/85">
                {isEn ? "Reviews vs. tickets" : "评论与工单构成"}
              </span>
              <span className="tabular-nums">
                {sourceSplit.publicPct}% / {sourceSplit.privatePct}%
              </span>
            </div>
            <div className="flex h-2 w-full overflow-hidden rounded-full bg-border">
              <div
                style={{ width: `${sourceSplit.publicPct}%` }}
                className="h-full bg-primary"
              />
              <div
                style={{ width: `${sourceSplit.privatePct}%` }}
                className="h-full bg-muted-foreground/60"
              />
            </div>
            <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground tabular-nums">
              <span className="inline-flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
                {isEn ? `Public ${sourceSplit.publicCount.toLocaleString()}` : `公开评论 ${sourceSplit.publicCount.toLocaleString()}`}
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground/60" aria-hidden="true" />
                {isEn ? `Tickets & private ${sourceSplit.privateCount}` : `售后与私域 ${sourceSplit.privateCount}`}
              </span>
            </div>
          </div>
        </div>

        {/* RIGHT COCKPIT: 4 KPI Impact Cards + 12W Pulse Curve + Root-Cause Stacked Bar + Quote Evidence */}
        <div className="relative flex flex-col justify-between gap-3.5 rounded-[10px] border border-border bg-background p-4 sm:p-5 lg:rounded-l-none lg:border-l-0">
          {/* Desktop subtle bridge glyph */}
          <span
            aria-hidden="true"
            className="hidden lg:inline-flex items-center justify-center absolute -left-[11px] top-[76px] h-5 w-5 rounded-full border border-[var(--sage-steel)]/30 bg-background shadow-sm"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--sage-steel)]" />
          </span>

          {/* Cockpit Header */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={cn(
                    "inline-flex items-center rounded-[6px] px-2 py-0.5 text-xs font-semibold whitespace-nowrap",
                    activeCluster.kind === "risk"
                      ? "border border-[var(--sage-steel)]/20 bg-[var(--sage-steel-soft)] text-[var(--sage-steel-deep)]"
                      : "border border-border bg-surface-subtle text-muted-foreground",
                  )}
                >
                  {activeCluster.priorityTag}
                </span>
                <h4 className="text-[15px] font-semibold text-foreground">
                  {activeCluster.label}
                </h4>
              </div>
            </div>
            <span className="text-xs font-medium tabular-nums text-[var(--sage-steel-deep)] whitespace-nowrap">
              {isEn
                ? `${activeCluster.vsCompDelta} vs. 10-comp median`
                : `较 10 竞品中位 ${activeCluster.vsCompDelta}`}
            </span>
          </div>

          {/* 4-Column Quantitative Impact Cards */}
          <div className="grid grid-cols-2 gap-2.5 xl:grid-cols-4">
            <div className="rounded-[8px] border border-border/80 bg-surface-subtle/60 px-3 py-2.5">
              <div className="text-xs text-muted-foreground">
                {isEn ? "Topic share" : activeCluster.kind === "risk" ? "退货归因占比" : "好评提及占比"}
              </div>
              <div className="mt-1 flex items-baseline gap-1.5 tabular-nums">
                <span className="text-lg font-bold text-foreground">{activeCluster.sharePct}%</span>
                <span className="text-xs text-muted-foreground">{activeCluster.mentionCount}</span>
              </div>
            </div>
            <div className="rounded-[8px] border border-border/80 bg-surface-subtle/60 px-3 py-2.5">
              <div className="text-xs text-muted-foreground">
                {isEn ? "10-comp median" : "10 竞品基线"}
              </div>
              <div className="mt-1 flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5 tabular-nums">
                <span className="text-lg font-bold text-foreground">{activeCluster.compBaseline}</span>
                <span className="text-xs font-medium text-[var(--sage-steel)]">{activeCluster.vsCompDelta}</span>
              </div>
            </div>
            <div className="rounded-[8px] border border-border/80 bg-surface-subtle/60 px-3 py-2.5">
              <div className="text-xs text-muted-foreground">
                {isEn ? "Peak window" : "爆发时间窗"}
              </div>
              <div className="mt-1 text-[13px] font-semibold leading-5 text-foreground">
                {activeCluster.burstWindow}
              </div>
            </div>
            <div className="rounded-[8px] border border-border/80 bg-surface-subtle/60 px-3 py-2.5">
              <div className="text-xs text-muted-foreground">
                {isEn ? "Channels" : "来源分布"}
              </div>
              <div className="mt-1 space-y-0.5 text-xs font-medium leading-4 text-foreground/85">
                {activeCluster.channelSource.split(" · ").map((line) => (
                  <div key={line}>{line}</div>
                ))}
              </div>
            </div>
          </div>

          {/* 2-Column Rich Charts: 12-Week Mention Pulse + Top-3 Root-Cause Stacked Bar */}
          <div className="grid gap-3 md:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)]">
            {/* 12-Week Mention Pulse SVG Spline */}
            <div className="flex flex-col justify-between rounded-[9px] border border-border bg-surface-subtle/40 p-3.5">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-foreground">
                  {isEn ? "12-week mention pulse" : "12 周提及脉冲"}
                </span>
                <span className="rounded-[5px] border border-[var(--sage-steel)]/20 bg-[var(--sage-steel-soft)] px-1.5 py-0.5 text-xs font-semibold tabular-nums text-[var(--sage-steel-deep)]">
                  {activeCluster.peakLabel}
                </span>
              </div>
              <div className="mt-2">
                <svg
                  viewBox="0 0 360 108"
                  className="block h-[96px] w-full overflow-visible"
                  role="img"
                  aria-label={
                    isEn
                      ? `12-week mention pulse for ${activeCluster.label}`
                      : `${activeCluster.label} 近 12 周提及脉冲`
                  }
                >
                  <defs>
                    <linearGradient id={pulseGradId} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="var(--sage-steel)" stopOpacity="0.22" />
                      <stop offset="100%" stopColor="var(--sage-steel)" stopOpacity="0.01" />
                    </linearGradient>
                  </defs>
                  <line x1={0} y1={96} x2={360} y2={96} stroke="var(--border-strong)" strokeWidth={1} />
                  <line
                    x1={0}
                    y1={56}
                    x2={360}
                    y2={56}
                    stroke="var(--border)"
                    strokeWidth={1}
                    strokeDasharray="3 3"
                  />
                  <motion.path
                    key={`${activeCluster.id}-area`}
                    initial={reducedMotion ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.24 }}
                    d={spline.area}
                    fill={`url(#${pulseGradId})`}
                  />
                  <motion.path
                    key={`${activeCluster.id}-line`}
                    initial={reducedMotion ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.24 }}
                    d={spline.line}
                    fill="none"
                    stroke={activeCluster.kind === "risk" ? "var(--sage-steel)" : "var(--muted-foreground)"}
                    strokeWidth={2.25}
                    strokeLinecap="round"
                  />
                  <circle
                    cx={spline.peak.x}
                    cy={spline.peak.y}
                    r={4}
                    fill="var(--background)"
                    stroke={activeCluster.kind === "risk" ? "var(--sage-steel)" : "var(--muted-foreground)"}
                    strokeWidth={2.25}
                  />
                </svg>
                <div className="mt-1 flex items-center justify-between text-xs text-muted-foreground">
                  <span>{isEn ? "12w ago" : "12 周前"}</span>
                  <span>{isEn ? "6w ago" : "6 周前"}</span>
                  <span>{isEn ? "Recent" : "近期"}</span>
                </div>
              </div>
            </div>

            {/* Root-Cause 100% Horizontal Segmented Stacked Bar */}
            <div className="flex flex-col justify-between rounded-[9px] border border-border bg-surface-subtle/40 p-3.5">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-foreground">
                  {isEn ? "Root-cause split" : "根因拆解占比"}
                </span>
                <span className="text-muted-foreground">
                  {isEn ? "Top 3 drivers" : "Top 3 归因"}
                </span>
              </div>

              <div className="my-3 flex h-3.5 w-full overflow-hidden rounded-[5px] bg-border">
                {activeCluster.rootCauses.map((rc, idx) => (
                  <div
                    key={rc.label}
                    style={{
                      width: `${rc.pct}%`,
                      ...(activeCluster.kind === "risk"
                        ? { backgroundColor: ROOT_COLORS[idx] ?? "var(--border-strong)" }
                        : {}),
                    }}
                    className={cn(
                      "h-full border-r border-background/80 last:border-r-0 transition-[width] duration-300",
                      activeCluster.kind !== "risk" && (NOISE_CLASSES[idx] ?? "bg-border-strong"),
                    )}
                    title={`${rc.label} ${rc.pct}%`}
                  />
                ))}
              </div>

              <ul className="space-y-1.5 text-xs">
                {activeCluster.rootCauses.map((rc, idx) => (
                  <li key={rc.label} className="flex items-center justify-between gap-2">
                    <span className="flex min-w-0 items-center gap-2 text-foreground/85">
                      <span
                        className={cn(
                          "h-2 w-2 shrink-0 rounded-full",
                          activeCluster.kind !== "risk" && (NOISE_CLASSES[idx] ?? "bg-border-strong"),
                        )}
                        style={
                          activeCluster.kind === "risk"
                            ? { backgroundColor: ROOT_COLORS[idx] ?? "var(--border-strong)" }
                            : undefined
                        }
                        aria-hidden="true"
                      />
                      <span className="truncate">{rc.label}</span>
                    </span>
                    <span className="shrink-0 font-semibold tabular-nums text-foreground">
                      {rc.pct}%
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Highlighted Verbatim Quote + Competitor Insight + Active Strategy Resolution */}
          <div className="space-y-2 rounded-[9px] border border-border bg-surface-subtle/50 px-3.5 py-2.5 text-xs">
            <div className="flex items-start justify-between gap-3">
              <p className="text-[13px] leading-relaxed font-medium text-foreground">
                {activeQuote}
              </p>
              <div className="flex shrink-0 items-center gap-1 tabular-nums">
                <button
                  type="button"
                  aria-label={isEn ? "Previous quote" : "上一条原话"}
                  onClick={() =>
                    setQuoteIdx((prev) => (prev - 1 + activeCluster.quotes.length) % activeCluster.quotes.length)
                  }
                  className="inline-flex h-6 w-6 items-center justify-center rounded-[6px] border border-border bg-background text-muted-foreground hover:text-foreground cursor-pointer"
                >
                  ‹
                </button>
                <span className="min-w-[28px] text-center text-muted-foreground">
                  {quoteIdx + 1}/{activeCluster.quotes.length}
                </span>
                <button
                  type="button"
                  aria-label={isEn ? "Next quote" : "下一条原话"}
                  onClick={() => setQuoteIdx((prev) => (prev + 1) % activeCluster.quotes.length)}
                  className="inline-flex h-6 w-6 items-center justify-center rounded-[6px] border border-border bg-background text-muted-foreground hover:text-foreground cursor-pointer"
                >
                  ›
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1 border-t border-border/80 pt-2">
              <span className="inline-flex shrink-0 items-center rounded-[5px] border border-[var(--sage-steel)]/20 bg-[var(--sage-steel-soft)] px-1.5 py-0.5 text-xs font-semibold text-[var(--sage-steel-deep)]">
                {isEn ? "Rival Insight" : "竞品洞察"}
              </span>
              <span className="min-w-0 flex-1 leading-relaxed text-foreground/90">
                {activeCluster.compInsight}
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/70 pt-2">
              <span className="inline-flex items-center rounded-[5px] border border-border bg-background px-2 py-0.5 text-muted-foreground">
                {activeCluster.evidenceMeta}
              </span>
              <span className="font-semibold text-[var(--sage-steel-deep)]">
                {sageShortLabel}
                {isEn ? ": " : "："}
                {activeSage.resolutions[activeCluster.id]}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Dual Strategy Comparison Strip: Return Rate + 90-Day Zero-Axis Net Contribution */}
      <div className="grid gap-4 border-t border-border pt-3.5 lg:grid-cols-2 text-xs">
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="font-semibold text-foreground/85">
              {isEn ? "Return rate comparison" : "预期退货率对比"}
            </span>
            <span className="rounded-[6px] border border-[var(--sage-steel)]/20 bg-[var(--sage-steel-soft)] px-2 py-0.5 font-semibold tabular-nums text-[var(--sage-steel-deep)]">
              {isEn
                ? `-${retDropPts.toFixed(1)} pts vs. siloed AI`
                : `较普通 AI 低 ${retDropPts.toFixed(1)} 个百分点`}
            </span>
          </div>
          <div className="space-y-1.5 tabular-nums">
            <div className="grid grid-cols-[76px_1fr_46px] items-center gap-2">
              <span className="text-muted-foreground">{isEn ? "Siloed AI" : "普通 AI"}</span>
              <div className="h-3 overflow-hidden rounded-[4px] bg-border">
                <div className="h-full rounded-[4px] bg-muted-foreground/55" style={{ width: `${(singleReturnPct / 15) * 100}%` }} />
              </div>
              <span className="text-right font-semibold text-foreground">{singleReturnPct.toFixed(1)}%</span>
            </div>
            <div className="grid grid-cols-[76px_1fr_46px] items-center gap-2">
              <span className="truncate font-medium text-foreground/85">{sageShortLabel}</span>
              <div className="h-3 overflow-hidden rounded-[4px] bg-border">
                <div
                  className="h-full rounded-[4px] bg-primary transition-[width] duration-300"
                  style={{ width: `${(activeSage.returnRatePct / 15) * 100}%` }}
                />
              </div>
              <span className="text-right font-semibold text-[var(--sage-steel-deep)]">
                {activeSage.returnRatePct.toFixed(1)}%
              </span>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="font-semibold text-foreground/85">
              {isEn ? "90-day net profit vs. zero axis" : "90 天净贡献零轴对比"}
            </span>
            <span className="rounded-[6px] border border-[var(--sage-steel)]/20 bg-[var(--sage-steel-soft)] px-2 py-0.5 font-semibold tabular-nums text-[var(--sage-steel-deep)]">
              {isEn ? `Gap +¥${Math.round(deltaVsSingleWan * 10)}K` : `净差额 +¥${deltaVsSingleWan.toFixed(1)} 万`}
            </span>
          </div>
          <div className="relative mt-2 flex h-6 items-center tabular-nums">
            <div className="flex w-1/2 items-center justify-end gap-1.5 pr-1">
              <span className="whitespace-nowrap text-xs font-semibold text-foreground">
                {isEn ? `-¥${Math.round(Math.abs(singleNetWan) * 10)}K` : `-¥${Math.abs(singleNetWan).toFixed(1)} 万`}
              </span>
              <div
                className="h-4 shrink-0 rounded-l-[4px] bg-muted-foreground/55"
                style={{ width: `${(Math.abs(singleNetWan) / 10) * 72}%` }}
              />
            </div>
            <div className="h-6 w-[1.5px] shrink-0 bg-foreground/75" />
            <div className="flex w-1/2 items-center justify-start gap-1.5 pl-1">
              <div
                className="h-4 shrink-0 rounded-r-[4px] bg-primary transition-[width] duration-300"
                style={{ width: `${(activeSage.netProfitWan / 10) * 72}%` }}
              />
              <span className="whitespace-nowrap text-xs font-semibold text-primary">
                {isEn ? `+¥${Math.round(activeSage.netProfitWan * 10)}K` : `+¥${activeSage.netProfitWan.toFixed(1)} 万`}
              </span>
            </div>
          </div>
          <div className="flex justify-between text-xs text-muted-foreground tabular-nums">
            <span>{isEn ? "-¥100K" : "-¥10 万"}</span>
            <span className="font-medium text-foreground/80">¥0</span>
            <span>{isEn ? "+¥100K" : "+¥10 万"}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
