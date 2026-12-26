"use client";

import * as React from "react";
import { motion } from "motion/react";
import { InView } from "@/components/motion/in-view";
import { SlidingNumber } from "@/components/motion/sliding-number";
import { AppIcon } from "@/components/ui/app-icon";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CASE_STOCK_CONFLICT, CASE_VOC_INSIGHT } from "@/data/sage-data";
import { CASE_STOCK_CONFLICT_EN, CASE_VOC_INSIGHT_EN } from "@/data/sage-data-en";
import { useLang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

function CaseContextBar({
  facts,
  experts,
  isEn,
}: {
  facts: Array<{ label: string; value: string; alert?: boolean }>;
  experts: Array<{ name: string; role: string; avatar: string }>;
  isEn: boolean;
}) {
  return (
    <div className="flex flex-col gap-2.5 pb-5 xl:flex-row xl:items-center xl:justify-between xl:gap-4">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-caption">
        {facts.map((fact) => (
          <div key={fact.label} className="flex items-baseline gap-1 whitespace-nowrap">
            <span className="text-muted-foreground">{fact.label}</span>
            <strong className="font-semibold tabular-nums text-foreground">
              {fact.value}
            </strong>
          </div>
        ))}
      </div>

      {/* Compact single-row avatar stack on mobile (< 640px) */}
      <div
        className="flex items-center gap-2 sm:hidden"
        aria-label={isEn ? `${experts.length} collaborating AI specialists` : `参与协同的 ${experts.length} 位 AI 专家`}
      >
        <div className="flex -space-x-2">
          {experts.slice(0, 5).map((expert) => (
            <img
              key={expert.name}
              src={expert.avatar}
              alt={`${expert.role || expert.name}`}
              width={24}
              height={24}
              loading="lazy"
              decoding="async"
              className="h-6 w-6 shrink-0 rounded-full object-cover"
            />
          ))}
        </div>
        <span className="text-sm font-medium text-muted-foreground whitespace-nowrap tabular-nums">
          {isEn
            ? `${experts[0]?.name} + ${experts.length - 1} specialists`
            : `${experts[0]?.name}等 ${experts.length} 位专家`}
        </span>
      </div>

      {/* Expanded named legend on tablet/desktop (>= 640px) */}
      <div
        className="hidden sm:flex flex-wrap items-center gap-x-3 gap-y-1.5 xl:flex-nowrap shrink-0"
        aria-label={isEn ? "Collaborating AI specialists" : "参与协同的 AI 专家"}
      >
        {experts.map((expert) => (
          <div key={expert.name} className="inline-flex items-center gap-1.5 shrink-0">
            <img
              src={expert.avatar}
              alt={`${expert.role || expert.name}`}
              width={22}
              height={22}
              loading="lazy"
              decoding="async"
              className="h-5 w-5 shrink-0 rounded-full object-cover"
            />
            <span className="text-micro font-medium text-foreground whitespace-nowrap">
              {expert.name}
              {expert.role && expert.role !== expert.name ? (
                <span className="ml-1 font-normal text-muted-foreground">· {expert.role}</span>
              ) : null}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function OptimalHeaderWithStrategyTabs({
  recommended,
  options,
  activeId,
  onChange,
  ariaLabel,
  isEn,
}: {
  recommended?: boolean;
  options: ReadonlyArray<{ id: string; shortLabel: string }>;
  activeId: string;
  onChange: (id: string) => void;
  ariaLabel: string;
  isEn: boolean;
}) {
  return (
    <div
      data-optimal-header
      className="flex flex-col gap-2 border-b border-border pb-2 sm:h-11 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:pb-0"
    >
      <span
        data-optimal-status
        className="inline-flex w-fit shrink-0 items-center gap-1.5 text-caption font-semibold text-primary"
      >
        <AppIcon name="check" size={14} className="h-3.5 w-3.5 shrink-0" />
        <span>
          {recommended
            ? isEn
              ? "Optimal Plan"
              : "全局最优"
            : isEn
              ? "Alternative"
              : "备选方案"}
        </span>
      </span>

      <Tabs value={activeId} onValueChange={onChange} className="min-w-0 max-w-full">
        <TabsList
          variant="underline"
          mobileScroll
          desktopScroll
          activeKey={activeId}
          aria-label={ariaLabel}
          className="-mb-px w-auto max-w-full gap-3 border-b-0 sm:gap-4"
        >
          {options.map((opt) => (
            <TabsTrigger
              key={opt.id}
              value={opt.id}
              variant="underline"
              className="px-0.5 py-2.5"
            >
              {opt.shortLabel}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>
    </div>
  );
}

function BlindspotFailureCard({
  label,
  headline,
  steps,
  impactLabel,
  impactValue,
  lossLabel,
  lossValue,
  isEn,
}: {
  label: string;
  headline: string;
  steps: Array<{ label: string; detail: string }>;
  impactLabel: string;
  impactValue: string;
  lossLabel: string;
  lossValue: string;
  isEn: boolean;
}) {
  return (
    <div
      data-blindspot-card
      className="sm-spot flex h-full min-w-0 flex-col justify-between rounded-lg border border-border bg-surface-subtle p-4 sm:p-5 lg:p-6"
    >
      <div className="flex flex-1 flex-col justify-between">
        <div>
          <div
            data-blindspot-header
            className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-2 sm:h-11 sm:pb-0"
          >
            <span className="inline-flex items-center gap-1.5 text-caption font-semibold text-muted-foreground">
              <AppIcon name="x" size={14} className="h-3.5 w-3.5 shrink-0" />
              <span>{isEn ? "Siloed Blindspot" : "单点误判"}</span>
            </span>
            <span className="text-caption font-medium text-foreground">{label}</span>
          </div>

          <h3 className="mt-3 text-base font-medium leading-snug tracking-normal text-balance text-foreground lg:mt-4">
            {headline}
          </h3>
        </div>

        <div className="my-auto py-4 space-y-3">
          {steps.map((step) => (
            <div key={step.label} className="flex items-start gap-2 text-sm leading-relaxed">
              <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-border-strong" aria-hidden="true" />
              <div className="min-w-0">
                <span className="font-semibold text-foreground">
                  {step.label}
                  {isEn ? ": " : "："}
                </span>
                <span className="text-muted-foreground">{step.detail}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div
        data-blindspot-footer
        className="mt-4 border-t border-border pt-3 sm:mt-5"
      >
        <div className="grid grid-cols-2 items-baseline gap-3 tabular-nums">
          <div>
            <div className="text-micro text-muted-foreground">{impactLabel}</div>
            <div className="mt-0.5 whitespace-nowrap text-xl font-bold leading-7 text-foreground">
              {impactValue}
            </div>
          </div>
          <div>
            <div className="text-micro text-muted-foreground">{lossLabel}</div>
            <div className="mt-0.5 whitespace-nowrap text-xl font-bold leading-7 text-foreground">
              {lossValue}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StockConflictSandbox({ switcher, isEn }: { switcher: React.ReactNode; isEn: boolean }) {
  const data = isEn ? CASE_STOCK_CONFLICT_EN : CASE_STOCK_CONFLICT;
  const [selectedSageId, setSelectedSageId] = React.useState<string>(
    CASE_STOCK_CONFLICT.sageOptions[0].id,
  );
  const [activeMilestoneId, setActiveMilestoneId] = React.useState<string>(
    CASE_STOCK_CONFLICT.sageOptions[0].milestones[2].id,
  );

  const singleMode = data.singleAiMode;
  const activeSage =
    data.sageOptions.find((o) => o.id === selectedSageId) ?? data.sageOptions[0];
  const activeMilestone =
    activeSage.milestones.find((m) => m.id === activeMilestoneId) ?? activeSage.milestones[2];

  const deltaVsSingleWan = Number((activeSage.netProfitWan - singleMode.netProfitWan).toFixed(1));

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-background p-4 sm:p-6 lg:p-8">
      <div className="mb-5 border-b border-border pb-4">{switcher}</div>
      <CaseContextBar facts={data.facts} experts={data.experts} isEn={isEn} />

      <div>
        <div className="grid items-stretch gap-4 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)] lg:gap-7">
          <BlindspotFailureCard
            label={singleMode.label}
            headline={singleMode.headline}
            steps={singleMode.steps}
            impactLabel={isEn ? "After Day 5 sell-out" : "第 5 天售罄后"}
            impactValue={isEn ? "7d stockout" : "断货 7 天"}
            lossLabel={isEn ? "14-day net loss" : "14 天净亏损"}
            lossValue={isEn ? "¥68K" : "¥6.8 万"}
            isEn={isEn}
          />

          {/* RIGHT: Elevated Pure White Optimal Sheet (aligned top/bottom lines & enriched grounded points) */}
          <div
            data-optimal-card
            className="surface-sheet-canvas sm-spot flex h-full min-w-0 flex-col justify-between rounded-lg bg-background p-4 sm:p-5 lg:p-6"
          >
            <div className="flex flex-1 flex-col justify-between">
              <div>
                <OptimalHeaderWithStrategyTabs
                  recommended={activeSage.recommended}
                  options={data.sageOptions}
                  activeId={activeSage.id}
                  onChange={setSelectedSageId}
                  ariaLabel={isEn ? "Switch inventory simulation strategy" : "切换全局推演策略"}
                  isEn={isEn}
                />

                <h3 className="mt-3 text-base font-medium leading-snug tracking-normal text-balance text-foreground lg:mt-4">
                  {activeSage.headline}
                </h3>
              </div>

              <div className="my-auto py-4 space-y-3">
                <div className="flex items-start gap-2 text-sm leading-relaxed">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                  <div className="min-w-0">
                    <span className="font-semibold text-foreground">
                      {isEn ? "Joint action: " : "多岗协同动作："}
                    </span>
                    <span className="text-muted-foreground">{activeSage.rationale}</span>
                  </div>
                </div>
                <div className="flex items-start gap-2 text-sm leading-relaxed">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                  <div className="min-w-0">
                    <span className="font-semibold text-foreground">
                      {isEn ? "P&L delta: " : "盈亏对照测算："}
                    </span>
                    <span className="text-muted-foreground">{activeSage.optimalReason}</span>
                  </div>
                </div>
              </div>
            </div>

            <div
              data-optimal-footer
              className="mt-4 border-t border-border pt-3 sm:mt-5"
            >
              <div className="grid grid-cols-3 items-baseline gap-3 tabular-nums">
                <div>
                  <div className="text-micro text-muted-foreground">
                    {isEn ? "14-day net" : "14 天净贡献"}
                  </div>
                  <div className="mt-0.5 whitespace-nowrap text-xl font-bold leading-7 text-primary">
                    <SlidingNumber
                      value={isEn ? Math.round(activeSage.netProfitWan * 10) : activeSage.netProfitWan}
                      decimals={isEn ? 0 : 1}
                      prefix="+¥"
                      suffix={isEn ? "K" : " 万"}
                    />
                  </div>
                </div>
                <div>
                  <div className="text-micro text-muted-foreground">
                    {isEn ? "Stockout days" : "断货天数"}
                  </div>
                  <div
                    className={cn(
                      "mt-0.5 whitespace-nowrap text-xl font-bold leading-7",
                      activeSage.dayOutOfStock > 0 ? "text-muted-foreground" : "text-foreground",
                    )}
                  >
                    <SlidingNumber
                      value={activeSage.dayOutOfStock}
                      suffix={isEn ? "d" : " 天"}
                    />
                  </div>
                </div>
                <div>
                  <div className="text-micro text-muted-foreground">
                    {isEn ? "vs. siloed AI" : "较单点多赚"}
                  </div>
                  <div className="mt-0.5 whitespace-nowrap text-xl font-bold leading-7 text-primary">
                    <SlidingNumber
                      value={isEn ? Math.round(deltaVsSingleWan * 10) : deltaVsSingleWan}
                      decimals={isEn ? 0 : 1}
                      prefix="+¥"
                      suffix={isEn ? "K" : " 万"}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Lightweight Subordinate 14-Day Decision Scrubber (low visual footprint) */}
        <div className="mt-4 border-t border-border pt-3.5 sm:mt-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
              <span className="text-sm font-semibold text-foreground">
                {isEn
                  ? "14-day pacing simulation (select a stage)"
                  : "未来 14 天节奏推演（点击阶段对比）"}
              </span>
              <span className="text-caption text-muted-foreground">
                {isEn ? "Bar: sellable stock cover" : "进度条：可售库存覆盖"}
              </span>
            </div>
            <span className="text-caption text-muted-foreground tabular-nums">
              {activeSage.summaryTag}
            </span>
          </div>

          <div className="mt-2.5 grid grid-cols-1 gap-1.5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-2.5">
            {activeSage.milestones.map((milestone) => {
              const selected = milestone.id === activeMilestone.id;
              return (
                <button
                  key={milestone.id}
                  data-rhythm-card
                  type="button"
                  aria-pressed={selected}
                  onMouseEnter={() => setActiveMilestoneId(milestone.id)}
                  onFocus={() => setActiveMilestoneId(milestone.id)}
                  onClick={() => setActiveMilestoneId(milestone.id)}
                  className={cn(
                    "flex flex-col justify-between rounded-md border px-3 py-2 text-left transition-colors cursor-pointer",
                    selected
                      ? "border-border bg-surface-subtle"
                      : "border-transparent bg-transparent hover:bg-surface-subtle/60",
                  )}
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-micro font-medium text-muted-foreground tabular-nums whitespace-nowrap">
                        {milestone.dayWindow}
                      </span>
                      <span
                        data-rhythm-metric
                        className={cn(
                          "text-micro font-semibold tabular-nums whitespace-nowrap",
                          milestone.tone === "warn" ? "text-muted-foreground" : "text-primary",
                        )}
                      >
                        {milestone.statusLabel}
                      </span>
                    </div>
                    <div className="mt-0.5 truncate text-sm font-semibold leading-snug text-foreground">
                      {milestone.title}
                    </div>
                  </div>

                  <div className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-surface-elevated">
                    <div
                      style={{ width: `${milestone.barPct}%` }}
                      className={cn(
                        "h-full rounded-full transition-[width] duration-200",
                        milestone.tone === "warn"
                          ? "bg-border-strong"
                          : milestone.tone === "caution"
                            ? "bg-primary/65"
                            : "bg-primary",
                      )}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-2.5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-caption">
            <span className="text-foreground">
              <strong className="font-semibold text-primary">
                {activeMilestone.dayWindow} · {activeSage.shortLabel}
                {isEn ? ": " : "："}
              </strong>
              <span className="text-foreground/90">{activeMilestone.sageOutcome}</span>
            </span>
            <span className="font-medium text-muted-foreground">
              {isEn ? "vs.: " : "对比："}
              {activeMilestone.singleOutcome}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function VocInsightSandbox({ switcher, isEn }: { switcher: React.ReactNode; isEn: boolean }) {
  const data = isEn ? CASE_VOC_INSIGHT_EN : CASE_VOC_INSIGHT;
  const [selectedSageId, setSelectedSageId] = React.useState<string>(
    CASE_VOC_INSIGHT.sageOptions[0].id,
  );
  const [activeClusterId, setActiveClusterId] = React.useState<string>(
    CASE_VOC_INSIGHT.clusters[0].id,
  );

  const singleMode = data.singleAiMode;
  const activeSage =
    data.sageOptions.find((o) => o.id === selectedSageId) ?? data.sageOptions[0];
  const activeCluster =
    data.clusters.find((c) => c.id === activeClusterId) ?? data.clusters[0];

  const deltaVsSingleWan = Number((activeSage.netProfitWan - singleMode.netProfitWan).toFixed(1));

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-background p-4 sm:p-6 lg:p-8">
      <div className="mb-5 border-b border-border pb-4">{switcher}</div>
      <CaseContextBar facts={data.facts} experts={data.experts} isEn={isEn} />

      <div>
        <div className="grid items-stretch gap-4 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)] lg:gap-7">
          <BlindspotFailureCard
            label={singleMode.label}
            headline={singleMode.headline}
            steps={singleMode.steps}
            impactLabel={isEn ? "Return rate" : "退货结果"}
            impactValue={isEn ? "13.8% returns" : "退货 13.8%"}
            lossLabel={isEn ? "90-day net loss" : "3 个月净亏损"}
            lossValue={isEn ? "¥84K" : "¥8.4 万"}
            isEn={isEn}
          />

          <div
            data-optimal-card
            className="surface-sheet-canvas sm-spot flex h-full min-w-0 flex-col justify-between rounded-lg bg-background p-4 sm:p-5 lg:p-6"
          >
            <div className="flex flex-1 flex-col justify-between">
              <div>
                <OptimalHeaderWithStrategyTabs
                  recommended={activeSage.recommended}
                  options={data.sageOptions}
                  activeId={activeSage.id}
                  onChange={setSelectedSageId}
                  ariaLabel={isEn ? "Switch VOC retooling strategy" : "切换 VOC 改款决策方案"}
                  isEn={isEn}
                />

                <h3 className="mt-3 text-base font-medium leading-snug tracking-normal text-balance text-foreground lg:mt-4">
                  {activeSage.headline}
                </h3>
              </div>

              <div className="my-auto py-4 space-y-3">
                <div className="flex items-start gap-2 text-sm leading-relaxed">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                  <div className="min-w-0">
                    <span className="font-semibold text-foreground">
                      {isEn ? "Cross-review: " : "跨岗复核动作："}
                    </span>
                    <span className="text-muted-foreground">{activeSage.rationale}</span>
                  </div>
                </div>
                <div className="flex items-start gap-2 text-sm leading-relaxed">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                  <div className="min-w-0">
                    <span className="font-semibold text-foreground">
                      {isEn ? "P&L delta: " : "盈亏对照测算："}
                    </span>
                    <span className="text-muted-foreground">{activeSage.optimalReason}</span>
                  </div>
                </div>
              </div>
            </div>

            <div
              data-optimal-footer
              className="mt-4 border-t border-border pt-3 sm:mt-5"
            >
              <div className="grid grid-cols-3 items-baseline gap-3 tabular-nums">
                <div>
                  <div className="text-micro text-muted-foreground">
                    {isEn ? "90-day net" : "3 个月净贡献"}
                  </div>
                  <div className="mt-0.5 whitespace-nowrap text-xl font-bold leading-7 text-primary">
                    <SlidingNumber
                      value={isEn ? Math.round(activeSage.netProfitWan * 10) : activeSage.netProfitWan}
                      decimals={isEn ? 0 : 1}
                      prefix="+¥"
                      suffix={isEn ? "K" : " 万"}
                    />
                  </div>
                </div>
                <div>
                  <div className="text-micro text-muted-foreground">
                    {isEn ? "Est. return rate" : "预期退货率"}
                  </div>
                  <div className="mt-0.5 whitespace-nowrap text-xl font-bold leading-7 text-foreground">
                    <SlidingNumber value={activeSage.returnRatePct} decimals={1} suffix="%" />
                  </div>
                </div>
                <div>
                  <div className="text-micro text-muted-foreground">
                    {isEn ? "vs. siloed AI" : "较单点多赚"}
                  </div>
                  <div className="mt-0.5 whitespace-nowrap text-xl font-bold leading-7 text-primary">
                    <SlidingNumber
                      value={isEn ? Math.round(deltaVsSingleWan * 10) : deltaVsSingleWan}
                      decimals={isEn ? 0 : 1}
                      prefix="+¥"
                      suffix={isEn ? "K" : " 万"}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Lightweight Subordinate VOC Evidence Breakdown */}
        <div className="mt-4 border-t border-border pt-3.5 sm:mt-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-sm font-semibold text-foreground">
              {isEn ? (
                <>
                  <span data-sm-count="1840" className="tabular-nums">1,840</span> reviews &amp; tickets cross-attributed (bar: share)
                </>
              ) : (
                <>
                  <span data-sm-count="1840" className="tabular-nums">1,840</span> 条评论与退货工单交叉归因（进度条：样本占比）
                </>
              )}
            </span>
            <span className="text-caption text-muted-foreground">
              {isEn
                ? "Select any cluster for buyer quotes & fix"
                : "点击任意条目查看买家原声与当前方案处理方式"}
            </span>
          </div>

          <div className="mt-2.5 grid grid-cols-1 gap-1.5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-2.5">
            {data.clusters.map((cluster) => {
              const selected = cluster.id === activeCluster.id;
              const isRisk = cluster.kind === "risk";
              return (
                <button
                  key={cluster.id}
                  data-rhythm-card
                  type="button"
                  aria-pressed={selected}
                  onMouseEnter={() => setActiveClusterId(cluster.id)}
                  onFocus={() => setActiveClusterId(cluster.id)}
                  onClick={() => setActiveClusterId(cluster.id)}
                  className={cn(
                    "flex flex-col justify-between rounded-md border px-3 py-2 text-left transition-colors cursor-pointer",
                    selected
                      ? "border-border bg-surface-subtle"
                      : "border-transparent bg-transparent hover:bg-surface-subtle/60",
                  )}
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-micro font-medium text-muted-foreground tabular-nums whitespace-nowrap">
                        {isRisk
                          ? isEn
                            ? "Defect driver"
                            : "结构诱因"
                          : isEn
                            ? "Decoy signal"
                            : "误导信号"}
                      </span>
                      <span
                        data-rhythm-metric
                        className={cn(
                          "text-micro font-semibold tabular-nums whitespace-nowrap",
                          isRisk ? "text-foreground" : "text-muted-foreground",
                        )}
                      >
                        {isRisk
                          ? isEn
                            ? `${cluster.sharePct}% returns`
                            : `退货占比 ${cluster.sharePct}%`
                          : isEn
                            ? `${cluster.sharePct}% praise`
                            : `表层好评 ${cluster.sharePct}%`}
                      </span>
                    </div>
                    <div className="mt-0.5 truncate text-sm font-semibold leading-snug text-foreground">
                      {cluster.label}
                    </div>
                  </div>

                  <div className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-surface-elevated">
                    <div
                      style={{ width: `${Math.min(100, cluster.sharePct)}%` }}
                      className={cn(
                        "h-full rounded-full transition-[width] duration-200",
                        isRisk ? "bg-primary" : "bg-border-strong",
                      )}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-2.5 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-caption">
            <span className="font-medium text-foreground">{activeCluster.quote}</span>
            <span className="font-medium text-primary">
              {activeSage.shortLabel}
              {isEn ? ": " : "："}
              {activeSage.resolutions[activeCluster.id]}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function LiveExperienceSection() {
  const { lang } = useLang();
  const isEn = lang === "en";
  const [activeCase, setActiveCase] = React.useState<"inventory" | "voc">("inventory");
  const [hasSwitched, setHasSwitched] = React.useState(false);
  const [reducedMotion, setReducedMotion] = React.useState(false);

  React.useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const caseTabs = [
    {
      id: "inventory" as const,
      code: isEn ? "Case 01" : "案例 01",
      label: isEn ? "Stockout vs. Ad Scale" : "缺货与扩量最优解",
    },
    {
      id: "voc" as const,
      code: isEn ? "Case 02" : "案例 02",
      label: isEn ? "VOC Retool Decision" : "VOC 洞察与改款决策",
    },
  ];

  const caseSwitcherNode = (
    <TabsList
      variant="segmented"
      mobileScroll
      activeKey={activeCase}
      aria-label={isEn ? "Select live case study" : "选择实景案例演示"}
      className="case-dossier-list"
    >
      {caseTabs.map((item) => (
        <TabsTrigger
          key={item.id}
          id={`case-tab-${item.id}`}
          value={item.id}
          variant="segmented"
          className="case-dossier-trigger gap-1.5"
        >
          <span className="text-micro opacity-75 tabular-nums">{item.code}</span>
          <span>{item.label}</span>
        </TabsTrigger>
      ))}
    </TabsList>
  );

  return (
    <section
      id="live-experience"
      aria-labelledby="experience-title"
      className="scroll-mt-24 section-y"
    >
      <div className="mx-auto max-w-[1260px] px-5 lg:px-8">
        <InView>
          <Tabs
            value={activeCase}
            onValueChange={(value) => {
              setHasSwitched(true);
              setActiveCase(value as "inventory" | "voc");
            }}
          >
            <div className="min-w-0">
              <h2
                id="experience-title"
                className="text-xl leading-[1.3] font-semibold tracking-normal text-balance text-foreground lg:text-section"
              >
                {isEn
                  ? "Siloed tools miss the picture; teams find the optimum"
                  : "单点只看局部，多岗联合算出最优解"}
              </h2>
              <p className="mt-3 text-base leading-[1.65] text-muted-foreground text-pretty lg:whitespace-nowrap lg:text-lg">
                {isEn
                  ? "Compare siloed AI blindspots against cross-functional simulations across two live cases."
                  : "以两组实景案例，直观对比单点 AI 盲区误判与多专家联合推演后的全局最优决策。"}
              </p>
            </div>

            <TabsContent value="inventory" id="case-panel-inventory" className="mt-8 lg:mt-10">
              <motion.div
                key="inventory"
                initial={hasSwitched && !reducedMotion ? { opacity: 0, y: 4 } : false}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.24, ease: [0.2, 0, 0, 1] }}
              >
                <StockConflictSandbox switcher={caseSwitcherNode} isEn={isEn} />
              </motion.div>
            </TabsContent>
            <TabsContent value="voc" id="case-panel-voc" className="mt-8 lg:mt-10">
              <motion.div
                key="voc"
                initial={hasSwitched && !reducedMotion ? { opacity: 0, y: 4 } : false}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.24, ease: [0.2, 0, 0, 1] }}
              >
                <VocInsightSandbox switcher={caseSwitcherNode} isEn={isEn} />
              </motion.div>
            </TabsContent>
          </Tabs>
        </InView>
      </div>
    </section>
  );
}
