"use client";

import * as React from "react";
import { motion } from "motion/react";

interface StockTrajectoryChartProps {
  singleLabel: string;
  singleTrajectory: number[];
  singleOutOfStockDays: number;
  sageOptionId: string;
  sageLabel: string;
  sageTrajectory: number[];
  sageOutOfStockDays: number;
  dayRange: [number, number];
  animateOnChange: boolean;
  reducedMotion: boolean;
}

const CHART_WIDTH = 1300;
const CHART_HEIGHT = 100;
const MAX_UNITS = 900;

function toPolylinePoints(values: number[]): string {
  const count = values.length;
  if (count === 0) return "";
  return values
    .map((val, index) => {
      const x = count > 1 ? (index / (count - 1)) * CHART_WIDTH : 0;
      const clamped = Math.max(0, Math.min(MAX_UNITS, val));
      const y = CHART_HEIGHT - (clamped / MAX_UNITS) * CHART_HEIGHT;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");
}

export function StockTrajectoryChart({
  singleLabel,
  singleTrajectory,
  singleOutOfStockDays,
  sageOptionId,
  sageLabel,
  sageTrajectory,
  sageOutOfStockDays,
  dayRange,
  animateOnChange,
  reducedMotion,
}: StockTrajectoryChartProps) {
  const [startDay, endDay] = dayRange;
  const step = CHART_WIDTH / 13;
  const bandX =
    startDay === endDay ? Math.max(0, (startDay - 1.5) * step) : (startDay - 1) * step;
  const bandEnd =
    startDay === endDay ? Math.min(CHART_WIDTH, (endDay - 0.5) * step) : (endDay - 1) * step;
  const bandWidth = Math.max(step, bandEnd - bandX);

  const singlePoints = React.useMemo(
    () => toPolylinePoints(singleTrajectory),
    [singleTrajectory],
  );
  const sagePoints = React.useMemo(
    () => toPolylinePoints(sageTrajectory),
    [sageTrajectory],
  );
  const sageAreaPath = React.useMemo(() => {
    const count = sageTrajectory.length;
    if (count === 0) return "";
    const coords = sageTrajectory.map((val, idx) => {
      const x = count > 1 ? (idx / (count - 1)) * CHART_WIDTH : 0;
      const clamped = Math.max(0, Math.min(MAX_UNITS, val));
      const y = CHART_HEIGHT - (clamped / MAX_UNITS) * CHART_HEIGHT;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    });
    return `M0,${CHART_HEIGHT} L${coords.join(" L")} L${CHART_WIDTH},${CHART_HEIGHT} Z`;
  }, [sageTrajectory]);

  const zeroStartIdx = singleTrajectory.findIndex((v) => v <= 0);
  const zeroEndIdx = (() => {
    let last = -1;
    for (let i = 0; i < singleTrajectory.length; i++) {
      if (singleTrajectory[i] <= 0) last = i;
    }
    return last;
  })();

  const day4X = 3 * step;
  const day12X = 11 * step;

  const gradientId = React.useId().replace(/:/g, "");

  const milestoneIndices = [0, 3, 11, sageTrajectory.length - 1].filter(
    (idx) => idx >= 0 && idx < sageTrajectory.length,
  );

  return (
    <div className="chart-terminal-frame flex h-[142px] w-full select-none flex-col xl:h-full xl:min-h-[132px]">
      {/* Top-left HTML legend positioned cleanly above the curve area */}
      <div className="mb-1.5 flex flex-wrap items-center gap-x-4 gap-y-0.5 pl-7 leading-tight">
        <span className="inline-flex items-center gap-1.5 text-micro font-medium text-muted-foreground whitespace-nowrap">
          <span
            className="h-0 w-3.5 shrink-0 border-t-2 border-dashed border-muted-foreground"
            aria-hidden="true"
          />
          <span>{singleLabel}</span>
        </span>
        <span className="inline-flex items-center gap-1.5 text-micro font-medium text-muted-foreground whitespace-nowrap">
          <span
            className="h-[2.5px] w-3.5 shrink-0 rounded-full bg-primary"
            aria-hidden="true"
          />
          <span>{sageLabel}</span>
        </span>
      </div>

      <div className="relative flex-1 min-h-0 pl-7">
        {/* Left Y-axis numeric ticks only (600 starting height & 0 baseline) */}
        <span
          style={{ top: "calc(6px + (100% - 8px) / 3)" }}
          className="pointer-events-none absolute left-0 -translate-y-1/2 pr-1.5 text-micro font-normal leading-none text-muted-foreground tabular-nums"
        >
          600
        </span>
        <span
          style={{ bottom: "0px" }}
          className="pointer-events-none absolute left-0 pr-1.5 text-micro font-normal leading-none text-muted-foreground tabular-nums"
        >
          0
        </span>

        <div className="h-full w-full pt-[6px] pb-[2px]">
          <div className="relative h-full w-full">
            <svg
              role="img"
              aria-label={`未来 14 天可售库存对比：${sageLabel}（断货 ${sageOutOfStockDays} 天）对比${singleLabel}（断货 ${singleOutOfStockDays} 天）`}
              viewBox={`0 0 ${CHART_WIDTH} ${CHART_HEIGHT}`}
              preserveAspectRatio="none"
              className="block h-full w-full overflow-visible"
            >
              <defs>
                <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--sage-steel)" stopOpacity="0.16" />
                  <stop offset="100%" stopColor="var(--sage-steel)" stopOpacity="0.01" />
                </linearGradient>
              </defs>

              {/* Horizontal dashed coordinate grid */}
              {[33.3, 66.6].map((y) => (
                <line
                  key={y}
                  x1={0}
                  y1={y}
                  x2={CHART_WIDTH}
                  y2={y}
                  stroke="rgba(15, 23, 42, 0.07)"
                  strokeWidth={1}
                  strokeDasharray="4 4"
                  vectorEffect="non-scaling-stroke"
                />
              ))}

              {/* Active stage highlight band */}
              <rect
                data-day-range={`${startDay}-${endDay}`}
                x={bandX}
                y={0}
                width={bandWidth}
                height={CHART_HEIGHT}
                fill="rgba(57, 99, 151, 0.07)"
              />

              {/* Subtle neutral slate shading when single-AI hits zero stock */}
              {singleOutOfStockDays > 0 && zeroStartIdx >= 0 && zeroEndIdx >= zeroStartIdx ? (
                <rect
                  x={zeroStartIdx * step}
                  y={0}
                  width={Math.max(step, (zeroEndIdx - zeroStartIdx + 0.5) * step)}
                  height={CHART_HEIGHT}
                  fill="rgba(100, 116, 139, 0.055)"
                />
              ) : null}

              {/* Vertical dashed replenishment milestones (Day 4 & Day 12) */}
              {[day4X, day12X].map((mx) => (
                <line
                  key={mx}
                  x1={mx}
                  y1={0}
                  x2={mx}
                  y2={CHART_HEIGHT}
                  stroke="rgba(57, 99, 151, 0.24)"
                  strokeWidth={1}
                  strokeDasharray="3 3"
                  vectorEffect="non-scaling-stroke"
                />
              ))}

              {/* Zero baseline */}
              <line
                x1={0}
                y1={CHART_HEIGHT}
                x2={CHART_WIDTH}
                y2={CHART_HEIGHT}
                strokeWidth={1}
                vectorEffect="non-scaling-stroke"
                className="stroke-border"
              />

              {/* Optimal area gradient fill */}
              <motion.path
                key={`${sageOptionId}-area`}
                initial={animateOnChange && !reducedMotion ? { opacity: 0 } : false}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.24, ease: [0.2, 0, 0, 1] }}
                d={sageAreaPath}
                fill={`url(#${gradientId})`}
              />

              {/* Single-AI dashed cool-slate curve */}
              <polyline
                points={singlePoints}
                fill="none"
                stroke="#64748b"
                strokeWidth={1.75}
                strokeDasharray="5 4"
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
              />

              {/* Optimal solid steel-blue curve */}
              <motion.polyline
                key={sageOptionId}
                initial={animateOnChange && !reducedMotion ? { opacity: 0 } : false}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.24, ease: [0.2, 0, 0, 1] }}
                points={sagePoints}
                fill="none"
                stroke="var(--sage-steel)"
                strokeWidth={2.5}
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
              />
            </svg>

            {/* Undistorted HTML hollow inflection rings anchored pixel-accurately over Day 1, 4, 12, 14 */}
            {milestoneIndices.map((idx) => {
              const val = sageTrajectory[idx] ?? 0;
              const leftPct = (idx / Math.max(1, sageTrajectory.length - 1)) * 100;
              const clamped = Math.max(0, Math.min(MAX_UNITS, val));
              const topPct = 100 - (clamped / MAX_UNITS) * 100;
              return (
                <span
                  key={idx}
                  aria-hidden="true"
                  style={{ left: `${leftPct}%`, top: `${topPct}%` }}
                  className="pointer-events-none absolute h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[var(--sage-steel)] bg-background shadow-sm"
                />
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
