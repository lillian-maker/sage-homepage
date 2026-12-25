"use client";

import * as React from "react";
import { motion } from "motion/react";
import { InView } from "@/components/motion/in-view";
import { AppIcon } from "@/components/ui/app-icon";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DEPLOYMENT_OPTIONS, TRUST_INSPECTOR_DATA } from "@/data/sage-data";
import { cn } from "@/lib/utils";

type TrustTabId = "evidence" | "gate" | "receipt";

export function TrustEnterpriseSection() {
  const [activeTab, setActiveTab] = React.useState<TrustTabId>("gate");
  const [hasSwitched, setHasSwitched] = React.useState(false);
  const [reducedMotion, setReducedMotion] = React.useState(false);
  const [gateApproved, setGateApproved] = React.useState(false);

  React.useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const trustTabs = [
    { id: "gate" as const, label: "执行前你来确认" },
    { id: "evidence" as const, label: "原声与反证并列" },
    { id: "receipt" as const, label: "14 天利润回执" },
  ];

  const deployIcons: Record<string, Parameters<typeof AppIcon>[0]["name"]> = {
    托管版: "cloud",
    单机版: "laptop",
    私有化: "server",
  };

  return (
    <section
      id="trust"
      aria-labelledby="trust-title"
      className="scroll-mt-24 section-y"
    >
      <div className="mx-auto max-w-[1260px] px-5 lg:px-8">
        <InView>
          <Tabs
            value={activeTab}
            onValueChange={(value) => {
              setHasSwitched(true);
              setActiveTab(value as TrustTabId);
            }}
          >
            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div className="min-w-0">
                <h2
                  id="trust-title"
                  className="text-xl leading-[1.3] font-semibold tracking-normal text-balance text-foreground lg:text-section"
                >
                  为什么敢把真实执行交给 Sage
                </h2>
                <p className="mt-3 text-base leading-[1.65] text-muted-foreground text-pretty xl:whitespace-nowrap lg:text-lg">
                  分析与方案由 AI 产出，关键授权、依据复核与盈亏核验归人掌控。
                </p>
              </div>

              <div className="min-w-0 max-w-full shrink-0">
                <TabsList
                  variant="segmented"
                  mobileScroll
                  activeKey={activeTab}
                  aria-label="交互式信任机制验真"
                  className="trust-console-tabs"
                >
                  {trustTabs.map((tab) => (
                    <TabsTrigger
                      key={tab.id}
                      id={`trust-tab-${tab.id}`}
                      value={tab.id}
                      variant="segmented"
                      className="trust-console-trigger"
                    >
                      <span>{tab.label}</span>
                    </TabsTrigger>
                  ))}
                </TabsList>
              </div>
            </div>

            <div className="trust-governance-window mt-7 lg:mt-8">
              <div className="trust-window-bar" aria-hidden="true">
                <span className="trust-window-dots">
                  <i />
                  <i />
                  <i />
                </span>
                <span
                  className={cn(
                    "h-2 w-2 rounded-full transition-colors",
                    activeTab === "gate" && !gateApproved
                      ? "bg-muted-foreground"
                      : "bg-primary",
                  )}
                />
              </div>

              <div className="p-5 lg:p-6">
                <TabsContent value="gate" id="trust-panel-gate">
                  <motion.div
                    key="gate"
                    initial={hasSwitched && !reducedMotion ? { opacity: 0, y: 4 } : false}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.24, ease: [0.2, 0, 0, 1] }}
                    className="grid items-stretch gap-5 lg:grid-cols-[minmax(0,1.06fr)_minmax(0,0.94fr)] lg:gap-7"
                  >
                    <div className="flex min-w-0 flex-col justify-between py-0.5">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-sm font-semibold text-foreground">
                            改写线上店铺先等你确认
                          </span>
                          <span
                            data-status-badge
                            className={gateApproved ? "badge-steel-ok" : "badge-slate-gate"}
                          >
                            <span
                              aria-hidden="true"
                              className={cn(
                                "h-1.5 w-1.5 rounded-full",
                                gateApproved
                                  ? "bg-primary"
                                  : "bg-muted-foreground",
                              )}
                            />
                            <span>{gateApproved ? "已确认" : "待确认"}</span>
                          </span>
                        </div>

                        <h3 className="mt-3 text-base font-semibold leading-snug tracking-normal text-balance text-foreground">
                          {TRUST_INSPECTOR_DATA.gateSimulator.targetAction}
                        </h3>
                        <p className="mt-1.5 text-sm text-muted-foreground">
                          {TRUST_INSPECTOR_DATA.gateSimulator.scopeSummary}
                        </p>
                      </div>

                      <div className="mt-4 rounded-xl border border-border bg-surface-subtle px-4">
                        <div className="flex flex-col gap-1 border-b border-border py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                          <span className="shrink-0 text-sm font-semibold text-foreground">
                            待审内容
                          </span>
                          <span className="trust-diff-value tabular-nums">
                            主图 6 张 · 五点 · 预算 +15%
                          </span>
                        </div>

                        <div className="flex flex-col gap-1 border-b border-border py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                          <span className="shrink-0 text-sm font-semibold text-foreground">
                            AI 权限
                          </span>
                          <span className="text-sm text-muted-foreground">
                            只出草稿和依据，不会直接写入。
                          </span>
                        </div>

                        <div className="flex flex-col gap-1 py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                          <span
                            className={cn(
                              "shrink-0 text-sm font-semibold",
                              gateApproved ? "text-primary" : "text-foreground",
                            )}
                          >
                            {gateApproved ? "变更存档" : "执行边界"}
                          </span>
                          <span className="text-sm text-muted-foreground">
                            {gateApproved
                              ? "已存改前改后记录，随时可查。"
                              : "你点击放行后，再执行写入。"}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div
                      className={cn(
                        "trust-lock-pod flex min-w-0 flex-col justify-between p-5 lg:p-6",
                        gateApproved && "is-released",
                      )}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <div className="inline-flex items-center gap-2 text-base font-semibold text-hero-fg">
                            <span
                              className={cn(
                                "inline-flex h-7 w-7 items-center justify-center rounded-md border",
                                gateApproved
                                  ? "border-primary/45 bg-primary/20 text-hero-silver"
                                  : "border-hero-silver/30 bg-hero-surface/90 text-hero-silver",
                              )}
                              aria-hidden="true"
                            >
                              <AppIcon
                                name={gateApproved ? "unlock" : "lock"}
                                size={14}
                              />
                            </span>
                            <span>线上写入拦截</span>
                          </div>
                          <span
                            data-status-badge
                            className={gateApproved ? "badge-dark-released" : "badge-dark-hold"}
                          >
                            <span>{gateApproved ? "已放行" : "已拦下"}</span>
                          </span>
                        </div>

                        <p className="mt-2.5 text-sm leading-relaxed text-hero-muted">
                          调价、改预算及上新在你确认前不会自动发出。
                        </p>

                        <div className="trust-lock-telemetry mt-4 space-y-2 text-caption text-hero-fg tabular-nums">
                          <div className="flex items-center justify-between gap-2 text-hero-muted">
                            <span>影响范围</span>
                            <span className="text-hero-silver">德国站单品</span>
                          </div>
                          <div className="flex items-center justify-between gap-2 border-t border-white/10 pt-2">
                            <span className="text-hero-muted">当前状态</span>
                            <strong
                              className={cn(
                                "font-semibold",
                                gateApproved
                                  ? "text-ai-cyan-glow"
                                  : "text-hero-silver",
                              )}
                            >
                              {gateApproved ? "你已确认 · 允许写入" : "等你确认 · 暂不写入"}
                            </strong>
                          </div>
                        </div>
                      </div>

                      <div className="mt-5 flex flex-wrap items-center gap-3.5">
                        {!gateApproved ? (
                          <button
                            type="button"
                            onClick={() => setGateApproved(true)}
                            className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.22)] transition-colors hover:bg-primary-hover cursor-pointer"
                          >
                            <AppIcon name="check" size={16} />
                            <span>模拟人工确认</span>
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setGateApproved(false)}
                            className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-hero-silver/35 bg-primary/20 px-4 py-2 text-sm font-medium text-hero-fg transition-colors hover:bg-primary/30 cursor-pointer"
                          >
                            <AppIcon name="rotate-ccw" size={16} />
                            <span>重置待确认状态</span>
                          </button>
                        )}
                        <span
                          className={cn(
                            "text-caption tabular-nums",
                            gateApproved ? "text-ai-cyan-glow" : "text-hero-muted",
                          )}
                        >
                          {gateApproved ? "记录已存档" : "未经确认 0 写入"}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                </TabsContent>

                <TabsContent value="evidence" id="trust-panel-evidence">
                  <motion.div
                    key="evidence"
                    initial={hasSwitched && !reducedMotion ? { opacity: 0, y: 4 } : false}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.24, ease: [0.2, 0, 0, 1] }}
                  >
                    <h3 className="text-base font-semibold tracking-normal text-balance text-foreground">
                      {TRUST_INSPECTOR_DATA.traceSample.decisionLine}
                    </h3>

                    <div className="mt-5 grid gap-4 sm:grid-cols-2">
                      <div className="trust-evidence-card-pro flex h-full flex-col justify-between">
                        <div className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
                          <AppIcon name="file-search" size={16} className="shrink-0" />
                          <span>{TRUST_INSPECTOR_DATA.traceSample.evidenceItems[0].label}</span>
                        </div>
                        <p className="mt-3 text-sm font-normal leading-relaxed text-foreground tabular-nums">
                          {TRUST_INSPECTOR_DATA.traceSample.evidenceItems[0].value}
                        </p>
                      </div>

                      <div className="trust-evidence-card-warn flex h-full flex-col justify-between">
                        <div className="inline-flex items-center gap-2 text-sm font-semibold text-foreground">
                          <AppIcon name="alert-triangle" size={16} className="shrink-0 text-muted-foreground" />
                          <span>{TRUST_INSPECTOR_DATA.traceSample.evidenceItems[1].label}</span>
                        </div>
                        <p className="mt-3 text-sm font-normal leading-relaxed text-foreground tabular-nums">
                          {TRUST_INSPECTOR_DATA.traceSample.evidenceItems[1].value}
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border bg-surface-subtle px-4 py-2.5 text-caption text-muted-foreground tabular-nums">
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                        <span className="inline-flex items-center gap-1.5 font-semibold text-primary">
                          <AppIcon name="shield-check" size={14} className="shrink-0" />
                          <span>独立复核通过 · 留痕不可删改</span>
                        </span>
                        <span>独立复核：产品合规与隐私 · 内控审计与独立复核</span>
                      </div>
                      <span className="font-medium text-foreground">
                        {TRUST_INSPECTOR_DATA.traceSample.snapshotTag}
                      </span>
                    </div>
                  </motion.div>
                </TabsContent>

                <TabsContent value="receipt" id="trust-panel-receipt">
                  <motion.div
                    key="receipt"
                    initial={hasSwitched && !reducedMotion ? { opacity: 0, y: 4 } : false}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.24, ease: [0.2, 0, 0, 1] }}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <h3 className="text-base font-semibold tracking-normal text-balance text-foreground">
                        14 天实际利润对照当初预估
                      </h3>
                      <span data-status-badge className="badge-steel-ok tabular-nums">
                        <AppIcon name="check-circle" size={13} className="shrink-0" />
                        <span>已核对 14 天回款</span>
                      </span>
                    </div>

                    <div className="mt-4 grid gap-4 lg:grid-cols-[minmax(0,0.94fr)_minmax(0,1.06fr)] lg:gap-6">
                      {/* Left: Settlement Plaque + Dashed Accounting Rows */}
                      <div className="space-y-3">
                        <div className="trust-receipt-plaque flex items-center justify-between gap-4 tabular-nums">
                          <div>
                            <div className="text-caption text-muted-foreground">预估基准</div>
                            <div className="mt-0.5 text-xl font-bold text-foreground">
                              +¥{TRUST_INSPECTOR_DATA.receiptTelemetry.projectedWan.toFixed(1)} 万
                            </div>
                          </div>
                          <AppIcon name="arrow-right" size={18} className="text-primary" />
                          <div>
                            <div className="text-caption font-medium text-primary">
                              14 天实算净贡献
                            </div>
                            <div className="mt-0.5 text-2xl font-bold text-primary">
                              +¥{TRUST_INSPECTOR_DATA.receiptTelemetry.actualWan.toFixed(1)} 万
                            </div>
                          </div>
                        </div>

                        <div className="rounded-xl border border-border bg-surface-subtle px-4 py-1 text-sm tabular-nums">
                          <div className="trust-ledger-row flex items-center justify-between py-2.5">
                            <span className="text-muted-foreground">净贡献增量</span>
                            <strong className="font-bold text-primary">+¥0.5 万</strong>
                          </div>
                          <div className="trust-ledger-row flex items-center justify-between py-2.5">
                            <span className="text-muted-foreground">违规损耗</span>
                            <strong className="font-bold text-foreground">¥0</strong>
                          </div>
                          <div className="flex items-center justify-between py-2.5">
                            <span className="text-muted-foreground">沉淀规则</span>
                            <strong className="font-bold text-primary">2 条</strong>
                          </div>
                        </div>
                      </div>

                      {/* Right: Precision Gauge + Audit Note */}
                      <div className="flex flex-col justify-center gap-5 rounded-xl border border-border bg-surface-subtle p-4 lg:p-5">
                        <div className="flex flex-col justify-center">
                          <div className="mb-2 flex justify-end text-caption font-medium text-muted-foreground tabular-nums">
                            <span>预估基准 +¥3.6 万</span>
                          </div>
                          <div className="relative h-2.5 w-full overflow-hidden rounded-full bg-surface-elevated">
                            <div className="h-full w-full rounded-full bg-primary" />
                            <span
                              aria-hidden="true"
                              className="absolute inset-y-0 left-[88%] w-0.5 bg-background"
                            />
                          </div>
                          <div className="mt-2 flex justify-between text-micro text-muted-foreground tabular-nums">
                            <span>起点 ¥0</span>
                            <span className="font-semibold text-primary">
                              14 天实算：+¥4.1 万
                            </span>
                          </div>
                        </div>

                        <p className="mt-4 border-t border-dashed border-border pt-3.5 text-sm leading-relaxed text-muted-foreground">
                          {TRUST_INSPECTOR_DATA.receiptTelemetry.note}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </TabsContent>
              </div>
            </div>
          </Tabs>

          {/* Enterprise Deployment Spec Matrix */}
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {DEPLOYMENT_OPTIONS.map((opt) => (
              <div key={opt.name} className="deploy-spec-card flex flex-col justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="deploy-icon-box" aria-hidden="true">
                    <AppIcon name={deployIcons[opt.name] ?? "server"} size={16} />
                  </span>
                  <div className="text-sm font-semibold text-foreground">{opt.name}</div>
                </div>
                <p className="mt-2.5 text-caption leading-snug text-muted-foreground">
                  {opt.detail}
                </p>
              </div>
            ))}

            <a href="pages/enterprise.html" className="deploy-cta-card group">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-semibold text-primary">接入方案与部署</span>
                <AppIcon
                  name="arrow-right"
                  size={16}
                  className="shrink-0 text-primary transition-transform duration-150 group-hover:translate-x-0.5"
                />
              </div>
              <span className="mt-2.5 block h-1 w-10 rounded-full bg-primary/35" aria-hidden="true" />
            </a>
          </div>
        </InView>
      </div>
    </section>
  );
}
