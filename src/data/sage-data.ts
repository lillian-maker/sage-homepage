export type PlatformTag = "通用" | "Shopify" | "Amazon" | "TikTok Shop" | "多平台";

export interface VideoChapter {
  id: string;
  startSeconds: number;
  timeLabel: string;
  title: string;
  summary: string;
}

export type ArchNodeId =
  | "sage-app"
  | "workbench"
  | "store"
  | "control";

export interface StockMilestone {
  id: string;
  dayWindow: string;
  dayRange: [number, number];
  title: string;
  sageOutcome: string;
  singleOutcome: string;
  statusLabel: string;
  tone: "positive" | "caution" | "warn";
  barPct: number;
}

export interface StockSimulationOption {
  id: string;
  label: string;
  shortLabel: string;
  recommended?: boolean;
  headline: string;
  rationale: string;
  optimalReason: string;
  dailyTrajectory: number[];
  dayOutOfStock: number;
  netProfitWan: number;
  cashNeededWan: number;
  summaryTag: string;
  milestones: StockMilestone[];
}

export type VocClusterId = "latch" | "led" | "guide" | "surface";

export interface VocOption {
  id: string;
  label: string;
  shortLabel: string;
  recommended?: boolean;
  headline: string;
  rationale: string;
  optimalReason: string;
  netProfitWan: number;
  returnRatePct: number;
  cashNeededWan: number;
  resolutions: Record<VocClusterId, string>;
}

export interface VocEvidenceCluster {
  id: VocClusterId;
  label: string;
  signalLabel: string;
  sharePct: number;
  kind: "risk" | "blindspot";
  quote: string;
  priorityTag: string;
  vsCompDelta: string;
  compBaseline: string;
  mentionCount: string;
  burstWindow: string;
  channelSource: string;
  weeklyPulse: number[];
  peakLabel: string;
  rootCauses: Array<{ label: string; pct: number }>;
  evidenceMeta: string;
  quotes: [string, string];
}

export interface ScenarioExpert {
  name: string;
  role: string;
  duty: "牵头" | "协作" | "独立复核";
  avatar: string;
}

export interface FocusAreaNode {
  id: string;
  title: string;
  platform: PlatformTag;
  tasks: string;
  lead: string;
  guardNote: string;
}

export interface BusinessScenarioNode {
  id: string;
  indexLabel: string;
  title: string;
  summary: string;
  question: string;
  workflowStages: string[];
  outputs: [string, string];
  focusAreas: FocusAreaNode[];
  experts: ScenarioExpert[];
}

export interface OnboardingPath {
  title: string;
  summary: string;
  href: string;
}

export interface NavProductItem {
  name: string;
  role: string;
  description: string;
  href: string;
  archFocus: ArchNodeId;
  icon: "layers" | "store";
}

export interface NavWorkbenchProduct {
  name: string;
  icon:
    | "message-square-text"
    | "trending-up"
    | "shopping-bag"
    | "shield-check"
    | "users"
    | "clapperboard";
}

export const NAV_PRODUCT_ITEMS: NavProductItem[] = [
  {
    name: "Sage App",
    role: "桌面协同中枢",
    description: "一件事从交办到验收，全在这里完成。macOS 版已发布。",
    href: "pages/download.html",
    archFocus: "sage-app",
    icon: "layers",
  },
];

export const NAV_STORE = {
  name: "Sage Store",
  role: "工作流与能力商店",
};

export const NAV_WORKBENCH_PRODUCTS: NavWorkbenchProduct[] = [
  { name: "VOC洞察", icon: "message-square-text" },
  { name: "广告增长", icon: "trending-up" },
  { name: "Shopify运营", icon: "shopping-bag" },
  { name: "内容审核", icon: "shield-check" },
  { name: "社媒与达人运营", icon: "users" },
  { name: "AIGC 视频生产", icon: "clapperboard" },
];
export interface HeroLivePulse {
  id: string;
  lead: string;
  avatar: string;
  summary: string;
  metric: string;
}

export const HERO_LIVE_PULSES: HeroLivePulse[] = [
  {
    id: "pulse-stock",
    lead: "需求预测与补货计划",
    avatar: "assets/people/AGT-016.webp",
    summary: "拦下 ROI 4.8 的加预算建议，空运 600 件衔接海运",
    metric: "多赚 ¥11.0 万",
  },
  {
    id: "pulse-voc",
    lead: "消费者需求与 VOC 研究",
    avatar: "assets/people/AGT-006.webp",
    summary: "核对 1,840 条评论，先改卡扣结构再出新色",
    metric: "退货 11.4% 降至 3.2%",
  },
  {
    id: "pulse-compliance",
    lead: "产品合规与隐私",
    avatar: "assets/people/AGT-044.webp",
    summary: "排查德国站宣称与划线价，替换 3 处风险词",
    metric: "0 违规上架",
  },
  {
    id: "pulse-finance",
    lead: "经营分析与决策支持",
    avatar: "assets/people/AGT-003.webp",
    summary: "按 Amazon 与独立站真实回款重算 14 天利润",
    metric: "实算 +¥4.1 万",
  },
];

/* Complete 52 canonical Focus Areas from 经营场景对应表 v0.3 rotating on Hero 3D Earth */
export const GLOBE_ORBIT_ROLES: string[] = [
  "进入判断",
  "开店建站",
  "商品上新",
  "上架后看护与变更",
  "证据收集与监测",
  "竞品与机会判断",
  "老品改良",
  "新品立项",
  "冷启动起量",
  "店铺问题与机会发现",
  "价格与竞品应对",
  "广告投放监控与复盘",
  "促销日历与大促",
  "评论与差评处理",
  "售前咨询",
  "售后原因与质量事件",
  "账号健康",
  "售后工单与退换货",
  "补货与库存",
  "采购成本",
  "物流与履约",
  "口径与目标",
  "周期复盘",
  "结算、税务与利润",
  "品牌定位与品牌资料",
  "品牌声量与认知",
  "公关与合作复盘",
  "品牌保护",
  "社媒与广告素材",
  "站内内容与邮件",
  "达人合作",
  "客户分层与资产盘点",
  "复购与流失预警",
  "会员、订阅与权益",
  "触达旅程与复购项目",
  "出海启动",
  "政策与关税监测",
  "Shopify · 站点转化与陈列",
  "Shopify · 多市场本地化",
  "Shopify · 渠道与 AI 购物同步",
  "Shopify · 订单风控与拒付",
  "Amazon · Listing 与品牌内容",
  "Amazon · FBA 库存与费用",
  "TikTok · 开店与冷启动",
  "TikTok · 达人分销",
  "TikTok · 短视频与直播",
  "TikTok · 投放与平台活动",
  "TikTok · 店铺健康与合规",
  "多平台 · 商品资料与价格一致",
  "多平台 · 库存分配",
  "多平台 · 跨平台复盘",
  "多平台 · 新平台开通",
];

export const PRODUCT_VIDEO_CHAPTERS: VideoChapter[] = [
  {
    id: "clarify",
    startSeconds: 0,
    timeLabel: "0:00",
    title: "先谈清楚再开工",
    summary: "对齐目标与约束再动手",
  },
  {
    id: "overview",
    startSeconds: 9.5,
    timeLabel: "0:10",
    title: "十几件事同时跑",
    summary: "每件事进展一屏看清",
  },
  {
    id: "decisions",
    startSeconds: 16,
    timeLabel: "0:16",
    title: "方案对比先看清",
    summary: "变更明细逐项核对",
  },
  {
    id: "reuse",
    startSeconds: 31,
    timeLabel: "0:31",
    title: "用完留档能复用",
    summary: "结论带依据，存成模板",
  },
];

/* Case Study 01 & 02 (Screen 4 Causal Blindspot vs Optimal Decision) */
export const CASE_STOCK_CONFLICT = {
  id: "inventory-conflict",
  codeLabel: "案例 01",
  title: "美站现货仅余 6 天，广告建议加预算 20%",
  subtitle: "同一份数据，普通 AI 和 Sage 给出两个答案。",
  facts: [
    { label: "美站现货", value: "600 件" },
    { label: "当前日销", value: "100 件（余 6 天）", alert: true },
    { label: "海运在途", value: "第 12 天到港" },
    { label: "广告 ROI", value: "4.8" },
  ],
  experts: [
    { name: "补货计划", role: "", avatar: "assets/people/AGT-016.webp" },
    { name: "广告投放", role: "", avatar: "assets/people/AGT-032.webp" },
    { name: "定价毛利", role: "", avatar: "assets/people/AGT-026.webp" },
    { name: "经营财务", role: "", avatar: "assets/people/AGT-041.webp" },
    { name: "内控审计", role: "独立复核", avatar: "assets/people/AGT-005.webp" },
  ],
  singleAiMode: {
    id: "single-ai",
    label: "普通 AI（直接加预算 +20%）",
    shortLabel: "普通 AI 误判",
    headline: "第 5 天售罄，断货 7 天",
    rationale: "只看见 ROI 4.8，没看见现货只够 6 天、海运要第 12 天才到。",
    optimalReason: "",
    steps: [
      { label: "只看见 ROI", detail: "广告 ROI 4.8，直接建议加预算" },
      { label: "没查库存和船期", detail: "现货只够 6 天、海运第 12 天才到港" },
      { label: "库存提前烧光", detail: "加预算 +20%，第 5 天卖空、排名跌落" },
    ],
    dailyTrajectory: [600, 480, 360, 240, 120, 0, 0, 0, 0, 0, 0, 0, 900, 810],
    dayOutOfStock: 7,
    netProfitWan: -6.8,
    cashNeededWan: 0,
    summaryTag: "断货 7 天 · 净亏损 ¥6.8 万",
  },
  sageOptions: [
    {
      id: "expedite",
      label: "推荐 · 空运急补 600 件",
      shortLabel: "推荐 · 空运急补",
      recommended: true,
      headline: "维持现有投放，空运 600 件无缝衔接海运",
      rationale: "先算清空运成本再动手：不断货，保住核心词排名。",
      optimalReason: "多花 ¥1.8 万空运费，换回全程有货和自然流量，比普通 AI 多赚 ¥11.0 万。",
      dailyTrajectory: [600, 500, 400, 900, 800, 700, 600, 500, 400, 300, 200, 100, 900, 800],
      dayOutOfStock: 0,
      netProfitWan: 4.2,
      cashNeededWan: 1.8,
      summaryTag: "不断货 · 净贡献 +¥4.2 万",
      milestones: [
        {
          id: "d1-3",
          dayWindow: "第 1–3 天",
          dayRange: [1, 3],
          title: "保持原预算消耗",
          sageOutcome: "现货由 600 件降至 300 件，保留稳健毛利转化",
          singleOutcome: "普通 AI 加 20% 预算，第 3 天只剩 240 件",
          statusLabel: "库存可控",
          tone: "positive",
          barPct: 68,
        },
        {
          id: "d4",
          dayWindow: "第 4 天",
          dayRange: [4, 4],
          title: "空运 600 件准点入仓",
          sageOutcome: "可用库存回升至 900 件，成功接力覆盖海运前空窗",
          singleOutcome: "普通 AI 没有补货动作，库存跌破安全线",
          statusLabel: "空运接力",
          tone: "positive",
          barPct: 86,
        },
        {
          id: "d5-11",
          dayWindow: "第 5–11 天",
          dayRange: [5, 11],
          title: "连续可售保住自然排名",
          sageOutcome: "每日保持稳定成交与坑产权重，核心大词零掉位",
          singleOutcome: "普通 AI 第 5 天卖空，连断 7 天掉排名",
          statusLabel: "0 天断货",
          tone: "positive",
          barPct: 100,
        },
        {
          id: "d12-14",
          dayWindow: "第 12–14 天",
          dayRange: [12, 14],
          title: "海运大货到港顺畅放量",
          sageOutcome: "海运大货无缝合流，14 天最终兑现净贡献 +¥4.2 万",
          singleOutcome: "普通 AI 断货后重新拉流量，净亏 ¥6.8 万",
          statusLabel: "+¥4.2 万",
          tone: "positive",
          barPct: 92,
        },
      ],
    },
    {
      id: "control",
      label: "备选 · 控投调价保供",
      shortLabel: "备选 · 控投保供",
      headline: "收缩长尾词消耗并微调售价保连续可售",
      rationale: "不垫空运的钱，主动放慢节奏，让 6 天现货撑到海运到港。",
      optimalReason: "不动用现金，但会少卖一部分，14 天比空运方案少赚 ¥1.1 万。",
      dailyTrajectory: [600, 550, 500, 450, 400, 350, 300, 250, 200, 150, 100, 50, 900, 800],
      dayOutOfStock: 0,
      netProfitWan: 3.1,
      cashNeededWan: 0,
      summaryTag: "零垫资 · 净贡献 +¥3.1 万",
      milestones: [
        {
          id: "d1-3",
          dayWindow: "第 1–3 天",
          dayRange: [1, 3],
          title: "收窄长尾低效投放",
          sageOutcome: "日均消耗降至 50 件，主动拉长 600 件现货周期",
          singleOutcome: "普通 AI 加预算，一天卖掉 120 件",
          statusLabel: "主动降速",
          tone: "caution",
          barPct: 72,
        },
        {
          id: "d4",
          dayWindow: "第 4 天",
          dayRange: [4, 4],
          title: "微调售价维持单件毛利",
          sageOutcome: "不花 ¥1.8 万空运运费，现货仍保有 450 件安全水位",
          singleOutcome: "普通 AI 只剩 120 件，第二天就要断货",
          statusLabel: "零额外垫资",
          tone: "caution",
          barPct: 65,
        },
        {
          id: "d5-11",
          dayWindow: "第 5–11 天",
          dayRange: [5, 11],
          title: "低速连续在售守住链接",
          sageOutcome: "第 11 天刚好余 100 件撑到海运，守住链接不断货",
          singleOutcome: "普通 AI 第 5 天售罄，连断 7 天",
          statusLabel: "0 天断货",
          tone: "positive",
          barPct: 78,
        },
        {
          id: "d12-14",
          dayWindow: "第 12–14 天",
          dayRange: [12, 14],
          title: "海运入仓恢复正常投放",
          sageOutcome: "释放长尾预算放量，14 天最终实现净贡献 +¥3.1 万",
          singleOutcome: "普通 AI 断货 7 天，最终净亏 ¥6.8 万",
          statusLabel: "+¥3.1 万",
          tone: "caution",
          barPct: 70,
        },
      ],
    },
    {
      id: "hold",
      label: "基准 · 维持原节奏",
      shortLabel: "基准 · 原节奏",
      headline: "不改投放与价格，第 7 天起断货 6 天",
      rationale: "什么都不做，看自然消耗会亏在哪。",
      optimalReason: "比普通 AI 多赚 ¥8.2 万，但第 7 到 12 天没货可卖。",
      dailyTrajectory: [600, 500, 400, 300, 200, 100, 0, 0, 0, 0, 0, 0, 900, 810],
      dayOutOfStock: 6,
      netProfitWan: 1.4,
      cashNeededWan: 0,
      summaryTag: "断货 6 天 · 净贡献 +¥1.4 万",
      milestones: [
        {
          id: "d1-3",
          dayWindow: "第 1–3 天",
          dayRange: [1, 3],
          title: "按自然速度售卖 300 件",
          sageOutcome: "未做加投也未控投，第 3 天现货余下 300 件",
          singleOutcome: "普通 AI 加投提前透支，只剩 240 件",
          statusLabel: "自然消耗",
          tone: "caution",
          barPct: 50,
        },
        {
          id: "d4",
          dayWindow: "第 4 天",
          dayRange: [4, 4],
          title: "既未空运也未降速",
          sageOutcome: "现货滑落至 200 件，第 6 天将自然售罄",
          singleOutcome: "普通 AI 加投后更糟，只剩 120 件",
          statusLabel: "临近见底",
          tone: "warn",
          barPct: 34,
        },
        {
          id: "d5-11",
          dayWindow: "第 5–11 天",
          dayRange: [5, 11],
          title: "海运前出现 6 天断货",
          sageOutcome: "第 7 至 12 天无货可卖，核心词排名受一定波动",
          singleOutcome: "普通 AI 多断 1 天货，还多烧广告费",
          statusLabel: "断货 6 天",
          tone: "warn",
          barPct: 24,
        },
        {
          id: "d12-14",
          dayWindow: "第 12–14 天",
          dayRange: [12, 14],
          title: "海运入仓后重新爬坡",
          sageOutcome: "重新恢复投放，14 天最终仅获净贡献 +¥1.4 万",
          singleOutcome: "普通 AI 被透支的广告反噬，净亏 ¥6.8 万",
          statusLabel: "+¥1.4 万",
          tone: "warn",
          barPct: 32,
        },
      ],
    },
  ] as StockSimulationOption[],
};

export const CASE_VOC_INSIGHT = {
  id: "voc-insight",
  codeLabel: "案例 02",
  title: "4.5 分高评畅销品，直接按好评出新款还是先改结构",
  subtitle: "同一批评论和退货单，普通 AI 和 Sage 看出两个问题。",
  facts: [
    { label: "样本范围", value: "近 90 天 1,840 条评论" },
    { label: "表面均分", value: "4.5 ★（退货率 11.4%）", alert: true },
    { label: "真实痛点", value: "卡扣松动占退货 38%" },
    { label: "目标", value: "降退货，守住改款净利" },
  ],
  experts: [
    { name: "VOC 研究", role: "", avatar: "assets/people/AGT-006.webp" },
    { name: "竞品研究", role: "", avatar: "assets/people/AGT-007.webp" },
    { name: "产品定义", role: "", avatar: "assets/people/AGT-009.webp" },
    { name: "新品孵化", role: "", avatar: "assets/people/AGT-008.webp" },
    { name: "体验反馈", role: "独立复核", avatar: "assets/people/AGT-038.webp" },
  ],
  singleAiMode: {
    id: "single-voc-ai",
    label: "普通 AI（跟风出 3 个新色）",
    shortLabel: "普通 AI 误判",
    headline: "沿用老结构铺货，退货升至 13.8%",
    steps: [
      { label: "只看了好评热词", detail: "72% 好评夸外观，直接建议出新色" },
      { label: "没对上第 14 天的退货", detail: "没把退货单和第 2 周的卡扣松动联系起来" },
      { label: "库存积压吃掉利润", detail: "老结构继续开模，高退货拖累整站利润" },
    ],
    returnRatePct: 13.8,
    netProfitWan: -8.4,
  },
  sageOptions: [
    {
      id: "retool",
      label: "推荐 · 先改卡扣和密封件",
      shortLabel: "推荐 · 先改结构",
      recommended: true,
      headline: "先改占退货 38% 的卡扣和密封件，退货率降到 3.2% 再放量",
      rationale: "先从评论里挖出第 14 天集中松动的证据，再对照竞品通病，确认是结构问题才改模。",
      optimalReason:
        "多花 ¥2.4 万改模，退货率降 8 个点，3 个月比普通 AI 多赚 ¥14.6 万。",
      netProfitWan: 6.2,
      returnRatePct: 3.2,
      cashNeededWan: 2.4,
      resolutions: {
        latch: "改模升级双卡齿结构，直接消除 38% 退货核心诱因",
        led: "顺带改暗暖白柔光指示灯，消除夜间刺眼差评",
        guide: "包装盒内嵌图解首插卡，降低首次使用误操作",
        surface: "保留最受好评的磨砂机身与便携尺寸卖点",
      },
    },
    {
      id: "kit",
      label: "备选 · 不改模，加垫片和指引",
      shortLabel: "备选 · 垫片防呆",
      headline: "不改模具，包装里加垫片和使用说明",
      rationale: "省 ¥2.4 万开模费，7 天内就能发货，先缓解装错导致的退货。",
      optimalReason:
        "不开模、不占现金，但松动隐患还在，3 个月比改模方案少赚 ¥2.3 万。",
      netProfitWan: 3.9,
      returnRatePct: 6.1,
      cashNeededWan: 0.4,
      resolutions: {
        latch: "随箱附赠硅胶限位垫片，临时减缓松动脱落幅度",
        led: "包装内增配遮光贴纸，降低夜间过亮退货率",
        guide: "盒盖内侧印制三步图文引导卡，1 周内即可落地",
        surface: "外观与颜色保持不变，同步清化现有在途库存",
      },
    },
    {
      id: "pilot",
      label: "基准 · 小批量 200 件结构试产验证",
      shortLabel: "基准 · 小批实测",
      headline: "先不备大货，抽 200 件改良版实测两周",
      rationale: "风险锁到最小，但会错过旺季前半段。",
      optimalReason:
        "不压库存，但旺季卖不动，赚得明显比前两套少。",
      netProfitWan: 1.6,
      returnRatePct: 4.8,
      cashNeededWan: 0.8,
      resolutions: {
        latch: "先送样给 60 位高退货风险历史买家实测两周寿命",
        led: "对比两档亮度样品满意度后再决定量产定版",
        guide: "根据回访反馈微调新说明书排版后再大货印刷",
        surface: "延续经典配色完成试测，大货铺货延后 3 周",
      },
    },
  ] as VocOption[],
  sourceSplit: {
    publicCount: 1324,
    privateCount: 516,
    publicPct: 72,
    privatePct: 28,
  },
  clusters: [
    {
      id: "latch",
      label: "卡扣与接口第 14 天后松动",
      signalLabel: "412 条差评集中 · 占真实退货 38%",
      sharePct: 38,
      kind: "risk",
      quote: "“前一周手感很好，用到第 14 天卡扣松了接触不良。”",
      priorityTag: "P0 结构主因",
      vsCompDelta: "+21.4pp",
      compBaseline: "16.6%",
      mentionCount: "412 条",
      burstWindow: "签收第 14 天",
      channelSource: "公开差评 248 · 退货单 164",
      weeklyPulse: [12, 15, 19, 24, 31, 44, 58, 72, 65, 84, 96, 88],
      peakLabel: "峰值 96 条/周",
      rootCauses: [
        { label: "单卡齿公差松动", pct: 52 },
        { label: "硅胶圈冷热回弹衰减", pct: 31 },
        { label: "接口镀层插拔磨损", pct: 17 },
      ],
      evidenceMeta: "Amazon US · 2★ · 退货单核验",
      quotes: [
        "“前一周手感很好，用到第 14 天卡扣松了接触不良，直接申请退货。”",
        "“合盖越来越松，装包里晃两次就自动弹开，希望能改用双卡扣。”",
      ],
    },
    {
      id: "led",
      label: "夜间电源指示灯刺眼",
      signalLabel: "196 条负面提及 · 占真实退货 19%",
      sharePct: 19,
      kind: "risk",
      quote: "“放床头整夜太亮了，希望可以直接关掉灯光。”",
      priorityTag: "P1 体验短板",
      vsCompDelta: "+9.2pp",
      compBaseline: "9.8%",
      mentionCount: "196 条",
      burstWindow: "首周夜间使用",
      channelSource: "公开差评 128 · 退货单 68",
      weeklyPulse: [18, 22, 20, 29, 34, 31, 42, 46, 39, 44, 52, 48],
      peakLabel: "峰值 52 条/周",
      rootCauses: [
        { label: "冷白光亮度无暗档", pct: 58 },
        { label: "待机常亮无法熄灭", pct: 27 },
        { label: "导光柱夜间泛光", pct: 15 },
      ],
      evidenceMeta: "Amazon US · 3★ · 卧室场景",
      quotes: [
        "“放床头整夜太亮了，拿黑胶带贴住才睡得着，希望可以直接关灯。”",
        "“功能挺稳，就是半夜指示灯刺眼，老人小孩都嫌亮。”",
      ],
    },
    {
      id: "guide",
      label: "首次配对步骤说明过深",
      signalLabel: "164 条工单询问 · 占真实退货 14%",
      sharePct: 14,
      kind: "risk",
      quote: "“前两次按错按键以为坏了，直接申请了退货。”",
      priorityTag: "P1 上手门槛",
      vsCompDelta: "+6.5pp",
      compBaseline: "7.5%",
      mentionCount: "164 条",
      burstWindow: "拆箱 24 小时内",
      channelSource: "公开差评 72 · 客服工单 92",
      weeklyPulse: [10, 14, 16, 21, 19, 25, 30, 36, 32, 28, 34, 31],
      peakLabel: "峰值 36 条/周",
      rootCauses: [
        { label: "长按 5 秒无明显提示", pct: 46 },
        { label: "折页说明书字号过小", pct: 34 },
        { label: "缺首次插电图解卡", pct: 20 },
      ],
      evidenceMeta: "客服工单 · 开箱 24h · 误退",
      quotes: [
        "“前两次按错按键以为坏了，翻半天说明书没找到配对图，直接退了。”",
        "“后来问客服才知道要长按五秒，盒盖上印三步图就不用折腾了。”",
      ],
    },
    {
      id: "surface",
      label: "外观质感与便携尺寸",
      signalLabel: "1,324 条正向热词 · 占退货仅 3%",
      sharePct: 72,
      kind: "blindspot",
      quote: "普通 AI 只盯着 72% 的好评热词，没看到上面这些退货真因。",
      priorityTag: "表面噪音",
      vsCompDelta: "+14.8pp",
      compBaseline: "57.2%",
      mentionCount: "1,324 条",
      burstWindow: "首日开箱晒图",
      channelSource: "公开好评 1,210 · 私域赞誉 114",
      weeklyPulse: [62, 66, 70, 68, 74, 71, 76, 80, 78, 82, 85, 83],
      peakLabel: "常态高位 72%",
      rootCauses: [
        { label: "磨砂壳体耐看显高级", pct: 54 },
        { label: "单手握持小巧便携", pct: 31 },
        { label: "开箱包装礼盒感强", pct: 15 },
      ],
      evidenceMeta: "Amazon US · 5★ · 外观热词",
      quotes: [
        "“颜值很高、磨砂质感摸着舒服，但普通 AI 误把开箱好评当成出新色信号。”",
        "“外观尺寸都挺满意，只可惜用两周后卡扣问题拉低了整体复购。”",
      ],
    },
  ] as VocEvidenceCluster[],
};

export const EXPERT_DIRECTORY: Record<string, { role: string; avatar: string }> = {
  经营分析与决策支持: { role: "带来源的经营解释与备选方案", avatar: "assets/people/AGT-003.webp" },
  内控审计与独立复核: { role: "独立检查经营动作与结论可信度", avatar: "assets/people/AGT-005.webp" },
  "消费者需求与 VOC 研究": { role: "识别高价值未满足需求与痛点", avatar: "assets/people/AGT-006.webp" },
  市场竞争与机会研究: { role: "监测竞品变化并给出机会与反证", avatar: "assets/people/AGT-007.webp" },
  产品组合与新品孵化: { role: "评估新品组合与继续停止条件", avatar: "assets/people/AGT-008.webp" },
  产品定义与商业立项: { role: "将需求转化为可检验产品定义", avatar: "assets/people/AGT-009.webp" },
  采购与合同履约: { role: "跟进采购比价、订单与交期异常", avatar: "assets/people/AGT-015.webp" },
  需求预测与补货计划: { role: "平衡需求、库存与产能补货区间", avatar: "assets/people/AGT-016.webp" },
  库存与商品生命周期: { role: "管理 SKU 状态、库龄占用与处置", avatar: "assets/people/AGT-017.webp" },
  生产协同与质量控制: { role: "定位质量异常并推进纠正措施", avatar: "assets/people/AGT-018.webp" },
  跨境物流与关务: { role: "统筹头程方案、关务与到货追踪", avatar: "assets/people/AGT-019.webp" },
  "Amazon 业务经营": { role: "统筹站点增长、广告价格与库存", avatar: "assets/people/AGT-021.webp" },
  "Amazon 商品与搜索运营": { role: "提升 Listing 质量与搜索可见度", avatar: "assets/people/AGT-022.webp" },
  独立站经营与转化: { role: "优化站点转化路径与经营实验", avatar: "assets/people/AGT-023.webp" },
  其他平台与新市场经营: { role: "评估新平台与新市场进入验证", avatar: "assets/people/AGT-024.webp" },
  定价促销与商品组合: { role: "测算券后价、阶梯促销与毛利", avatar: "assets/people/AGT-026.webp" },
  店铺账号健康与规则: { role: "监测账号健康指标与规则处置", avatar: "assets/people/AGT-027.webp" },
  本地化与市场适配: { role: "完成多语言本地化与差异核对", avatar: "assets/people/AGT-028.webp" },
  品牌战略与传播: { role: "定义品牌原则与统一对外传播", avatar: "assets/people/AGT-029.webp" },
  内容与创意策划: { role: "策划带证据引用的内容与脚本", avatar: "assets/people/AGT-030.webp" },
  视觉视频与素材生产: { role: "生产多版本渠道视觉与视频素材", avatar: "assets/people/AGT-031.webp" },
  效果广告投放: { role: "词包提量、预算调优与投放复盘", avatar: "assets/people/AGT-032.webp" },
  达人与联盟合作: { role: "筛选达人合作候选并追踪归因", avatar: "assets/people/AGT-033.webp" },
  "CRM 留存与复购": { role: "制定客户分层、触达与复购计划", avatar: "assets/people/AGT-034.webp" },
  售前服务与购买指导: { role: "提供有依据的售前答复与线索", avatar: "assets/people/AGT-036.webp" },
  售后客诉与服务补救: { role: "分类客诉工单并制定补救方案", avatar: "assets/people/AGT-037.webp" },
  体验洞察与质量反馈: { role: "提炼体验问题与质量根因假设", avatar: "assets/people/AGT-038.webp" },
  用户教育与会员社区: { role: "运营使用教程与会员社区反馈", avatar: "assets/people/AGT-039.webp" },
  "GMV 结算与会计对账": { role: "核验结算、退货与仓储实净利", avatar: "assets/people/AGT-040.webp" },
  经营财务与资金: { role: "把控现金流约束与资源投放边界", avatar: "assets/people/AGT-041.webp" },
  税务与跨境实体协作: { role: "核对多站点税务与跨境实体事项", avatar: "assets/people/AGT-042.webp" },
  法务与知识产权: { role: "识别专利商标与合同法律风险", avatar: "assets/people/AGT-043.webp" },
  产品合规与隐私: { role: "核查站点法规、划线价与隐私", avatar: "assets/people/AGT-044.webp" },
  业务口径与主数据: { role: "统一业务指标口径与主数据契约", avatar: "assets/people/AGT-045.webp" },
};

export function getExpertsForFocus(
  scenario: BusinessScenarioNode,
  focus: FocusAreaNode,
): ScenarioExpert[] {
  const leadProfile = EXPERT_DIRECTORY[focus.lead];
  const baseLead = scenario.experts.find((e) => e.name === focus.lead);
  const leadExpert: ScenarioExpert = {
    name: focus.lead,
    role: leadProfile?.role ?? baseLead?.role ?? "业务牵头",
    duty: "牵头",
    avatar: leadProfile?.avatar ?? baseLead?.avatar ?? "assets/people/AGT-001.webp",
  };

  const baseReviewer = scenario.experts.find((e) => e.duty === "独立复核");
  const fallbackReviewerName = focus.lead === "产品合规与隐私" ? "经营财务与资金" : "产品合规与隐私";
  const reviewerName =
    baseReviewer && baseReviewer.name !== focus.lead ? baseReviewer.name : fallbackReviewerName;
  const reviewerProfile = EXPERT_DIRECTORY[reviewerName];
  const reviewerExpert: ScenarioExpert = {
    name: reviewerName,
    role:
      baseReviewer?.name === reviewerName
        ? baseReviewer.role
        : (reviewerProfile?.role ?? "独立复核"),
    duty: "独立复核",
    avatar:
      baseReviewer?.name === reviewerName
        ? baseReviewer.avatar
        : (reviewerProfile?.avatar ?? "assets/people/AGT-044.webp"),
  };

  const collaborators = scenario.experts
    .filter((e) => e.name !== leadExpert.name && e.name !== reviewerExpert.name)
    .map<ScenarioExpert>((e) => ({ ...e, duty: "协作" }));

  const fallbackPool = [
    "经营财务与资金",
    "业务口径与主数据",
    "产品合规与隐私",
    "市场竞争与机会研究",
    "Amazon 商品与搜索运营",
  ];
  for (const candidate of fallbackPool) {
    if (collaborators.length >= 2) break;
    if (
      candidate !== leadExpert.name &&
      candidate !== reviewerExpert.name &&
      !collaborators.some((c) => c.name === candidate)
    ) {
      const p = EXPERT_DIRECTORY[candidate];
      if (p) {
        collaborators.push({
          name: candidate,
          role: p.role,
          duty: "协作",
          avatar: p.avatar,
        });
      }
    }
  }

  return [leadExpert, ...collaborators.slice(0, 2), reviewerExpert];
}

/* Complete 10 Canonical Business Scenarios × 52 Focus Areas (derived 1:1 from 经营场景对应表_v0.3.md) */
export const BUSINESS_SCENARIOS: BusinessScenarioNode[] = [
  {
    id: "market-entry",
    indexLabel: "01",
    title: "新市场进入与上架",
    summary: "评估、开店、上品、合规检查一次走完，首发即合规。",
    question: "新市场从评估到第一批货合规上架，怎么一次做对？",
    workflowStages: ["进入评估", "建站筹备", "商品事实表", "合规预检", "草稿回读"],
    outputs: ["准入与合规核查单", "多平台商品草稿包"],
    focusAreas: [
      { id: "1.1", title: "进入判断", platform: "通用", tasks: "市场进入可行性评估、渠道与模式选择、准入合规核查、落地定价测算、新市场进入", lead: "其他平台与新市场经营", guardNote: "准入和关税没查清，先不投广告。" },
      { id: "1.2", title: "开店建站", platform: "通用", tasks: "Amazon 开店资料准备、Shopify 建站方案与草稿、店铺设置清单、开店建站", lead: "Amazon 商品与搜索运营", guardNote: "主体和收款资质，先过合规和财务。" },
      { id: "1.3", title: "商品上新", platform: "通用", tasks: "商品事实表、Listing 生成与本地化、宣称预检、Shopify/Amazon 上新草稿、首批上新", lead: "Amazon 商品与搜索运营", guardNote: "敏感宣称先过审，写入前逐条回读。" },
      { id: "1.4", title: "上架后看护与变更", platform: "通用", tasks: "每日 Listing 健康巡检、商品信息变更同步", lead: "Amazon 商品与搜索运营", guardNote: "改核心参数前，先留旧版备份。" },
      { id: "SH2", title: "多市场本地化", platform: "Shopify", tasks: "多市场本地化设置与检查", lead: "本地化与市场适配", guardNote: "单位、币种、退换承诺必须前后一致。" },
      { id: "SH3", title: "渠道与 AI 购物同步", platform: "Shopify", tasks: "AI 购物渠道可见度监测", lead: "独立站经营与转化", guardNote: "商品数据先对齐真实库存和价格。" },
      { id: "AM1", title: "Listing 与品牌内容", platform: "Amazon", tasks: "A+ 页面与品牌旗舰店内容、品牌备案资料准备", lead: "Amazon 商品与搜索运营", guardNote: "品牌宣称和类目规则一起核。" },
      { id: "TT1", title: "开店与冷启动", platform: "TikTok Shop", tasks: "TikTok Shop 开店与商品卡上架、冷启动方案", lead: "其他平台与新市场经营", guardNote: "先确认类目资质和本地履约要求。" },
      { id: "MP1", title: "商品资料与价格一致", platform: "多平台", tasks: "多平台商品资料映射、价格体系、跨平台资料一致性巡检", lead: "其他平台与新市场经营", guardNote: "各站 SKU 没对齐，不准批量同步。" },
    ],
    experts: [
      { name: "其他平台与新市场经营", role: "评估新平台与新市场进入验证", duty: "牵头", avatar: "assets/people/AGT-024.webp" },
      { name: "Amazon 商品与搜索运营", role: "提升 Listing 质量与搜索可见度", duty: "协作", avatar: "assets/people/AGT-022.webp" },
      { name: "本地化与市场适配", role: "完成多语言本地化与差异核对", duty: "协作", avatar: "assets/people/AGT-028.webp" },
      { name: "产品合规与隐私", role: "核查站点法规、划线价与隐私", duty: "独立复核", avatar: "assets/people/AGT-044.webp" },
    ],
  },
  {
    id: "product-opportunity",
    indexLabel: "02",
    title: "新品机会与老品改良",
    summary: "改哪里、下一款做什么，拿真实评论和竞品证据说话。",
    question: "老品先改哪里？下一款做什么？",
    workflowStages: ["证据入池", "竞品反证", "改款分析", "企划测算", "立项评审"],
    outputs: ["机会证据与反证包", "老品改良 / 立项单"],
    focusAreas: [
      { id: "2.1", title: "证据收集与监测", platform: "通用", tasks: "机会证据入池、每周客户声音监测简报", lead: "消费者需求与 VOC 研究", guardNote: "每条结论都附原始评论和样本量。" },
      { id: "2.2", title: "竞品与机会判断", platform: "通用", tasks: "竞品洞察对比、市场机会清单", lead: "市场竞争与机会研究", guardNote: "每个机会都要附上反面证据。" },
      { id: "2.3", title: "老品改良", platform: "通用", tasks: "老品改良单、老品改良月度复盘", lead: "产品组合与新品孵化", guardNote: "先查清退货主因，再投钱改款。" },
      { id: "2.4", title: "新品立项", platform: "通用", tasks: "新品立项、供应商询价与比价", lead: "产品定义与商业立项", guardNote: "开模和首批采购，财务先签字。" },
    ],
    experts: [
      { name: "消费者需求与 VOC 研究", role: "识别高价值未满足需求与痛点", duty: "牵头", avatar: "assets/people/AGT-006.webp" },
      { name: "市场竞争与机会研究", role: "监测竞品变化并给出机会与反证", duty: "协作", avatar: "assets/people/AGT-007.webp" },
      { name: "产品组合与新品孵化", role: "评估新品组合与继续停止条件", duty: "协作", avatar: "assets/people/AGT-008.webp" },
      { name: "体验洞察与质量反馈", role: "提炼体验问题与质量根因假设", duty: "独立复核", avatar: "assets/people/AGT-038.webp" },
    ],
  },
  {
    id: "store-growth",
    indexLabel: "03",
    title: "店铺增长与促销",
    summary: "广告、价格、页面一起调，守住毛利冲销量。",
    question: "销量卡住了，怎么在毛利和库存范围内把量做起来？",
    workflowStages: ["问题诊断", "起量测算", "价格校准", "广告调优", "增量复盘"],
    outputs: ["店铺增长行动包", "保毛利大促与调价单"],
    focusAreas: [
      { id: "3.1", title: "冷启动起量", platform: "通用", tasks: "广告冷启动方案、冷启动起量", lead: "Amazon 业务经营", guardNote: "冷启动花钱，先锁死首月亏损上限。" },
      { id: "3.2", title: "店铺问题与机会发现", platform: "通用", tasks: "店铺诊断与转化优化、Shopify 数据源修复、机会雷达", lead: "Amazon 业务经营", guardNote: "先分清是流量、转化还是库存的问题。" },
      { id: "3.3", title: "价格与竞品应对", platform: "通用", tasks: "每周竞品价格与促销监控、价格与促销方案", lead: "定价促销与商品组合", guardNote: "优惠券叠大促，绝不允许亏毛利。" },
      { id: "3.4", title: "广告投放监控与复盘", platform: "通用", tasks: "每日投放监控、广告周复盘与预算建议", lead: "效果广告投放", guardNote: "亏钱的高耗词先砍，增量另有人复核。" },
      { id: "3.5", title: "促销日历与大促", platform: "通用", tasks: "年度促销日历、大促备战、联合经营行动包", lead: "定价促销与商品组合", guardNote: "大促加量前，先锁仓库安全库存。" },
      { id: "SH1", title: "站点转化与陈列", platform: "Shopify", tasks: "集合与陈列方案、页面实验计划与复盘、站点体验检查", lead: "独立站经营与转化", guardNote: "改版和结账变更，先在草稿里验证。" },
      { id: "TT4", title: "投放与平台活动", platform: "TikTok Shop", tasks: "GMV Max 设置与 ROI 测算、平台活动报名与提报", lead: "效果广告投放", guardNote: "活动低价先算毛利再报名。" },
    ],
    experts: [
      { name: "Amazon 业务经营", role: "统筹站点增长、广告价格与库存", duty: "牵头", avatar: "assets/people/AGT-021.webp" },
      { name: "独立站经营与转化", role: "优化站点转化路径与经营实验", duty: "协作", avatar: "assets/people/AGT-023.webp" },
      { name: "效果广告投放", role: "词包提量、预算调优与投放复盘", duty: "协作", avatar: "assets/people/AGT-032.webp" },
      { name: "经营财务与资金", role: "把控现金流约束与资源投放边界", duty: "独立复核", avatar: "assets/people/AGT-041.webp" },
    ],
  },
  {
    id: "service-quality",
    indexLabel: "04",
    title: "客服、售后与质量事件",
    summary: "回复先出草稿不乱承诺，客诉背后的问题追到底。",
    question: "工单、退换货和账号警告多了，怎么稳当地处理？",
    workflowStages: ["风险分级", "政策核对", "草稿生成", "根因归类", "健康守护"],
    outputs: ["工单合规回复草稿", "质量排查与申诉包"],
    focusAreas: [
      { id: "4.1", title: "评论与差评处理", platform: "通用", tasks: "每日评论与差评日报、差评回复草稿、首批评论获取方案", lead: "售后客诉与服务补救", guardNote: "回评不许利诱，赔付不许越权。" },
      { id: "4.2", title: "售前咨询", platform: "通用", tasks: "售前咨询有依据答复、客服 FAQ 知识库、未答问题汇总", lead: "售前服务与购买指导", guardNote: "售前答复只认商品事实表。" },
      { id: "4.3", title: "售后原因与质量事件", platform: "通用", tasks: "售后原因分析、质量事件排查、质量事件处置", lead: "体验洞察与质量反馈", guardNote: "批量异常可触发隔离和召回。" },
      { id: "4.4", title: "账号健康", platform: "通用", tasks: "账号健康监控、账号申诉与整改材料、账号事件处置", lead: "店铺账号健康与规则", guardNote: "申诉材料你确认后才发。" },
      { id: "4.5", title: "售后工单与退换货", platform: "通用", tasks: "每日客服工单日报、售后工单答复草稿、退换货处理", lead: "售后客诉与服务补救", guardNote: "大额补发和超额退款，你批了才放。" },
      { id: "SH4", title: "订单风控与拒付", platform: "Shopify", tasks: "高风险订单审核与拒付应诉", lead: "独立站经营与转化", guardNote: "疑似欺诈先冻结发货，等人核实。" },
      { id: "TT5", title: "店铺健康与合规", platform: "TikTok Shop", tasks: "店铺体验分与违规监控", lead: "店铺账号健康与规则", guardNote: "履约率和差评率一碰线就报警。" },
    ],
    experts: [
      { name: "售后客诉与服务补救", role: "分类客诉工单并制定补救方案", duty: "牵头", avatar: "assets/people/AGT-037.webp" },
      { name: "售前服务与购买指导", role: "提供有依据的售前答复与线索", duty: "协作", avatar: "assets/people/AGT-036.webp" },
      { name: "生产协同与质量控制", role: "定位质量异常并推进纠正措施", duty: "协作", avatar: "assets/people/AGT-018.webp" },
      { name: "店铺账号健康与规则", role: "监测账号健康指标与规则处置", duty: "独立复核", avatar: "assets/people/AGT-027.webp" },
    ],
  },
  {
    id: "replenishment",
    indexLabel: "05",
    title: "补货、采购与履约",
    summary: "不断货，也不压现金：补货节奏算到天、算到仓。",
    question: "多仓多平台、交期长短不一，补货怎么算最稳？",
    workflowStages: ["缺口预警", "采购比价", "库存分配", "物流比选", "履约核验"],
    outputs: ["分渠道补货调拨计划", "头程比价与异常处理单"],
    focusAreas: [
      { id: "5.1", title: "补货与库存", platform: "通用", tasks: "库存风险预警、补货建议", lead: "需求预测与补货计划", guardNote: "空运急补这类额外支出，先算毛利。" },
      { id: "5.2", title: "采购成本", platform: "通用", tasks: "供应商报价变动评估", lead: "采购与合同履约", guardNote: "降采购价前，先核交期和不良率。" },
      { id: "5.3", title: "物流与履约", platform: "通用", tasks: "头程物流比价、订单与履约异常处理、待承诺订单时效核算", lead: "跨境物流与关务", guardNote: "清关文件和报关单逐票核对。" },
      { id: "AM2", title: "FBA 库存与费用", platform: "Amazon", tasks: "FBA 入库与库容计划、FBA 赔偿与退货核查", lead: "Amazon 业务经营", guardNote: "索赔只凭原始签收单和重量差。" },
      { id: "MP2", title: "库存分配", platform: "多平台", tasks: "跨平台库存分配与超卖预警", lead: "需求预测与补货计划", guardNote: "预留库存即时锁定，防止超卖。" },
    ],
    experts: [
      { name: "需求预测与补货计划", role: "平衡需求、库存与产能补货区间", duty: "牵头", avatar: "assets/people/AGT-016.webp" },
      { name: "库存与商品生命周期", role: "管理 SKU 状态、库龄占用与处置", duty: "协作", avatar: "assets/people/AGT-017.webp" },
      { name: "跨境物流与关务", role: "统筹头程方案、关务与到货追踪", duty: "协作", avatar: "assets/people/AGT-019.webp" },
      { name: "采购与合同履约", role: "跟进采购比价、订单与交期异常", duty: "独立复核", avatar: "assets/people/AGT-015.webp" },
    ],
  },
  {
    id: "review-finance",
    indexLabel: "06",
    title: "经营复盘与财务",
    summary: "各平台的账拉成一本，利润按真实回款算。",
    question: "多店的钱、利润、税，怎么在一张表里对清？",
    workflowStages: ["口径对齐", "目标拆解", "周期归因", "结算对账", "利润核验"],
    outputs: ["跨站经营周/月报", "结算对账与税务准备单"],
    focusAreas: [
      { id: "6.1", title: "口径与目标", platform: "通用", tasks: "口径确认卡、目标与预算分解", lead: "经营分析与决策支持", guardNote: "口径没签认，不跨部门比数据。" },
      { id: "6.2", title: "周期复盘", platform: "通用", tasks: "经营周报与归因、月度经营复盘", lead: "经营分析与决策支持", guardNote: "结论能查到明细，缺口不许偷偷补。" },
      { id: "6.3", title: "结算、税务与利润", platform: "通用", tasks: "每月结算对账、每月利润与现金核算、销售税与 VAT 申报准备", lead: "GMV 结算与会计对账", guardNote: "调账和报税，财务和本人双签。" },
      { id: "MP3", title: "跨平台复盘", platform: "多平台", tasks: "跨平台经营周报", lead: "经营分析与决策支持", guardNote: "汇兑、佣金、退款全扣完，再算净利。" },
    ],
    experts: [
      { name: "经营分析与决策支持", role: "带来源的经营解释与备选方案", duty: "牵头", avatar: "assets/people/AGT-003.webp" },
      { name: "业务口径与主数据", role: "统一业务指标口径与主数据契约", duty: "协作", avatar: "assets/people/AGT-045.webp" },
      { name: "GMV 结算与会计对账", role: "核验结算、退货与仓储实净利", duty: "协作", avatar: "assets/people/AGT-040.webp" },
      { name: "经营财务与资金", role: "把控现金流约束与资源投放边界", duty: "独立复核", avatar: "assets/people/AGT-041.webp" },
    ],
  },
  {
    id: "brand-building",
    indexLabel: "07",
    title: "品牌建设",
    summary: "对外一个声音，遇到跟卖和侵权有人管。",
    question: "多渠道一起发声，怎么统一口径、防住跟卖？",
    workflowStages: ["品牌定调", "声量监测", "公关发声", "合作复盘", "维权防护"],
    outputs: ["品牌定位与语气手册", "舆情洞察与侵权投诉草稿"],
    focusAreas: [
      { id: "7.1", title: "品牌定位与品牌资料", platform: "通用", tasks: "品牌定位卡、品牌语气与用语规范", lead: "品牌战略与传播", guardNote: "全站、客服、外链，同一套语气。" },
      { id: "7.2", title: "品牌声量与认知", platform: "通用", tasks: "PR 与舆情周报、品牌认知月报、负面舆情应对", lead: "品牌战略与传播", guardNote: "负面舆情回应，逐级批准后发布。" },
      { id: "7.3", title: "公关与合作复盘", platform: "通用", tasks: "媒体与公关稿件、达人与公关合作效果复盘", lead: "品牌战略与传播", guardNote: "对外声明和采访稿，人审定稿。" },
      { id: "7.4", title: "品牌保护", platform: "通用", tasks: "侵权与跟卖监测、投诉材料草稿", lead: "法务与知识产权", guardNote: "证据保全后，再提投诉。" },
    ],
    experts: [
      { name: "品牌战略与传播", role: "定义品牌原则与统一对外传播", duty: "牵头", avatar: "assets/people/AGT-029.webp" },
      { name: "内容与创意策划", role: "策划带证据引用的内容与脚本", duty: "协作", avatar: "assets/people/AGT-030.webp" },
      { name: "店铺账号健康与规则", role: "监测账号健康指标与规则处置", duty: "协作", avatar: "assets/people/AGT-027.webp" },
      { name: "法务与知识产权", role: "识别专利商标与合同法律风险", duty: "独立复核", avatar: "assets/people/AGT-043.webp" },
    ],
  },
  {
    id: "content-social",
    indexLabel: "08",
    title: "内容与社媒",
    summary: "视频、图文、邮件批量产出，发出去之前先过审。",
    question: "每周要出大量素材，怎么提效又不踩宣称红线？",
    workflowStages: ["真实选题", "脚本分镜", "视觉制作", "达人联动", "合规审校"],
    outputs: ["社媒与视频分镜素材包", "达人寄样与带货归因单"],
    focusAreas: [
      { id: "8.1", title: "社媒与广告素材", platform: "通用", tasks: "社媒内容稿件、广告素材与视频分镜", lead: "内容与创意策划", guardNote: "不许编功效，不许编测试数据。" },
      { id: "8.2", title: "站内内容与邮件", platform: "通用", tasks: "落地页与官网内容、邮件营销流程文案", lead: "内容与创意策划", guardNote: "退订链接和隐私声明逐封检查。" },
      { id: "8.3", title: "达人合作", platform: "通用", tasks: "达人筛选与邀约草稿、达人寄样与佣金台账", lead: "达人与联盟合作", guardNote: "达人合同和打款，审批后放行。" },
      { id: "TT2", title: "达人分销", platform: "TikTok Shop", tasks: "达人建联与寄样、达人带货效果周报", lead: "达人与联盟合作", guardNote: "样品和佣金，按账核对。" },
      { id: "TT3", title: "短视频与直播", platform: "TikTok Shop", tasks: "短视频挂车脚本与发布计划、直播策划脚本、直播场次复盘", lead: "视觉视频与素材生产", guardNote: "挂车宣称和直播话术，不许绝对化承诺。" },
    ],
    experts: [
      { name: "内容与创意策划", role: "策划带证据引用的内容与脚本", duty: "牵头", avatar: "assets/people/AGT-030.webp" },
      { name: "视觉视频与素材生产", role: "生产多版本渠道视觉与视频素材", duty: "协作", avatar: "assets/people/AGT-031.webp" },
      { name: "达人与联盟合作", role: "筛选达人合作候选并追踪归因", duty: "协作", avatar: "assets/people/AGT-033.webp" },
      { name: "产品合规与隐私", role: "核查站点法规、划线价与隐私", duty: "独立复核", avatar: "assets/people/AGT-044.webp" },
    ],
  },
  {
    id: "retention-member",
    indexLabel: "09",
    title: "老客复购与会员",
    summary: "不靠发券换复购：分层、预警、权益，算清净利再做。",
    question: "老客要流失了怎么发现？会员权益怎么设计才不亏？",
    workflowStages: ["人群盘点", "流失预警", "权益设计", "旅程触达", "净利验收"],
    outputs: ["生命周期分层与流失包", "会员权益与触达方案"],
    focusAreas: [
      { id: "9.1", title: "客户分层与资产盘点", platform: "通用", tasks: "客户分层与生命周期定义、客户资产与复购盘点", lead: "CRM 留存与复购", guardNote: "先脱敏，先过隐私审查。" },
      { id: "9.2", title: "复购与流失预警", platform: "通用", tasks: "复购与流失预警、老客运营月报", lead: "CRM 留存与复购", guardNote: "先排查退货原因，再发挽回权益。" },
      { id: "9.3", title: "会员、订阅与权益", platform: "通用", tasks: "会员体系与权益设计、订阅商品运营方案", lead: "CRM 留存与复购", guardNote: "会员折扣，不许碰毛利红线。" },
      { id: "9.4", title: "触达旅程与复购项目", platform: "通用", tasks: "老客触达旅程设计、老客复购提升项目", lead: "CRM 留存与复购", guardNote: "自动触达遵守当地退订和频控规则。" },
    ],
    experts: [
      { name: "CRM 留存与复购", role: "制定客户分层、触达与复购计划", duty: "牵头", avatar: "assets/people/AGT-034.webp" },
      { name: "用户教育与会员社区", role: "运营使用教程与会员社区反馈", duty: "协作", avatar: "assets/people/AGT-039.webp" },
      { name: "消费者需求与 VOC 研究", role: "识别高价值未满足需求与痛点", duty: "协作", avatar: "assets/people/AGT-006.webp" },
      { name: "产品合规与隐私", role: "核查站点法规、划线价与隐私", duty: "独立复核", avatar: "assets/people/AGT-044.webp" },
    ],
  },
  {
    id: "global-readiness",
    indexLabel: "10",
    title: "出海准备与政策",
    summary: "投钱之前，先查清税务、规则和关税。",
    question: "正式投钱前，主体、税务、政策怎么一次查清？",
    workflowStages: ["启动评估", "实体合规", "关税政策", "平台开通", "启动验收"],
    outputs: ["出海准备核查总表", "关税与平台规则简报"],
    focusAreas: [
      { id: "10.1", title: "出海启动", platform: "通用", tasks: "出海准备清单、出海启动", lead: "其他平台与新市场经营", guardNote: "认证和税务登记没办好，不开店。" },
      { id: "10.2", title: "政策与关税监测", platform: "通用", tasks: "平台政策与关税变化监测", lead: "其他平台与新市场经营", guardNote: "税率和规则一变，立刻重算售价。" },
      { id: "MP4", title: "新平台开通", platform: "多平台", tasks: "新平台开通", lead: "其他平台与新市场经营", guardNote: "同时评估权限隔离、履约接口和回款周期。" },
    ],
    experts: [
      { name: "其他平台与新市场经营", role: "评估新平台与新市场进入验证", duty: "牵头", avatar: "assets/people/AGT-024.webp" },
      { name: "税务与跨境实体协作", role: "核对多站点税务与跨境实体事项", duty: "协作", avatar: "assets/people/AGT-042.webp" },
      { name: "产品合规与隐私", role: "核查站点法规、划线价与隐私", duty: "协作", avatar: "assets/people/AGT-044.webp" },
      { name: "店铺账号健康与规则", role: "监测账号健康指标与规则处置", duty: "独立复核", avatar: "assets/people/AGT-027.webp" },
    ],
  },
];

export const TRUST_INSPECTOR_DATA = {
  traceSample: {
    decisionLine: "德国站改版已通过复核，预计 14 天净赚 +¥3.6 万",
    evidenceItems: [
      { label: "原声与合规档案", value: "归纳近 30 天 412 条高分买家评论，核验环保档案 DE-481029" },
      { label: "同期风险提示", value: "移除绝对环保表述后，泛流量长尾词初期点击预计波动 3% 至 5%" },
    ],
    snapshotTag: "支持和反对的证据同框留档，随时回看",
  },
  gateSimulator: {
    targetAction: "待你确认：替换德国站主图、五点，并把预算上调 15%",
    scopeSummary: "仅改德国站这一款在售商品，已完成合规与毛利核对",
    lockedNote: "AI 只生成草稿和依据，你确认前不会改动线上店铺。",
    unlockedNote: "你已放行，改前改后的记录都存了档。",
  },
  receiptTelemetry: {
    projectedWan: 3.6,
    actualWan: 4.1,
    deltaPercent: "+13.9%",
    note: "第 14 天按真实回款重算，管用的做法存成模板，下次直接用。",
  },
};

export const DEPLOYMENT_OPTIONS = [
  { name: "托管版", detail: "开箱即用，自动托管运维", recommended: true },
  { name: "单机版", detail: "本地桌面运行，数据留存本机" },
  { name: "私有化", detail: "部署于企业自有服务器" },
];

export const ONBOARDING_PATHS: OnboardingPath[] = [
  {
    title: "标准启用",
    summary: "一个业务场景，快速跑通",
    href: "pages/enterprise.html?path=product",
  },
  {
    title: "企业专项试点",
    summary: "接入你的站点和 ERP，跑通再验收",
    href: "pages/enterprise.html?path=fde",
  },
];
