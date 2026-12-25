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
    description: "把一件经营任务从提出做到验收。macOS 版已发布。",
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
    summary: "拦下 ROI 4.8 扩量，空运 600 件衔接第 12 天海运",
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
    summary: "完成德国站主图、五点及预算 +15% 预检",
    metric: "等你确认后写入",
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
    title: "明确目标边界",
    summary: "定范围与验收后组队",
  },
  {
    id: "overview",
    startSeconds: 9.5,
    timeLabel: "0:10",
    title: "多任务并行",
    summary: "多事项并发实时汇总",
  },
  {
    id: "decisions",
    startSeconds: 16,
    timeLabel: "0:16",
    title: "关键变更待审",
    summary: "关键改动需确认授权",
  },
  {
    id: "reuse",
    startSeconds: 31,
    timeLabel: "0:31",
    title: "核验与沉淀",
    summary: "结论附依据可存模板",
  },
];

/* Case Study 01 & 02 (Screen 4 Causal Blindspot vs Optimal Decision) */
export const CASE_STOCK_CONFLICT = {
  id: "inventory-conflict",
  codeLabel: "案例 01",
  title: "美站现货仅余 6 天，广告建议加预算 20%",
  subtitle: "同一份站点数据下，对比单点盲区误判与多岗联合推演出的全局最优解。",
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
    label: "单点 AI（加预算 +20%）",
    shortLabel: "单点误判",
    headline: "第 5 天售罄，断货 7 天",
    rationale: "只看广告 ROI 4.8，漏看 6 天现货与第 12 天海运到港时间。",
    optimalReason: "",
    steps: [
      { label: "只看单点信号", detail: "看到广告 ROI 4.8，直接判定追加预算" },
      { label: "漏看仓库与海运", detail: "没核对现货仅剩 6 天、海运第 12 天到港" },
      { label: "加速烧光库存", detail: "加预算 +20%，第 5 天卖空、排名跌落" },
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
      label: "Sage 最优 · 空运急补 600 件",
      shortLabel: "最优 · 空运急补",
      recommended: true,
      headline: "维持现有投放，空运 600 件无缝衔接海运",
      rationale: "先核算空运成本再执行，全程不断货、保住核心词自然权重。",
      optimalReason: "多花 ¥1.8 万空运运费，但换回 0 断货与持续自然流量，较单点扩量多赚 ¥11.0 万。",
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
          singleOutcome: "错误方案扩量 20% 日耗激增，第 3 天仅余 240 件",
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
          singleOutcome: "错误方案无补货动作，跌破安全库存触发告警",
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
          singleOutcome: "错误方案第 5 天归零，连续 7 天断货掉排名",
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
          singleOutcome: "错误方案重爬链接流量，累计净亏损 ¥6.8 万",
          statusLabel: "+¥4.2 万",
          tone: "positive",
          barPct: 92,
        },
      ],
    },
    {
      id: "control",
      label: "Sage 备选 · 控投调价保供",
      shortLabel: "备选 · 控投保供",
      headline: "收缩长尾词消耗并微调售价保连续可售",
      rationale: "零额外空运垫资，主动降速拉长 6 天现货覆盖 12 天海运期。",
      optimalReason: "不占额外现金流但少卖一部分高转化单量，14 天净贡献比空运方案低 ¥1.1 万。",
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
          singleOutcome: "错误方案加预算烧光库存，日耗放大至 120 件",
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
          singleOutcome: "错误方案仅剩 120 件高危库存，次日面临断货",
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
          singleOutcome: "错误方案第 5 天售罄停售，连断 7 天失权",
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
          singleOutcome: "错误方案断货损失重创，最终净亏损 ¥6.8 万",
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
      rationale: "用于对照自然消耗与海运前断货造成的权重损失。",
      optimalReason: "比单点扩量多赚 ¥8.2 万，但第 7 至第 12 天无货可售，丧失大促前爬坡节奏。",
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
          singleOutcome: "错误方案加投提前透支，只剩 240 件现货",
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
          singleOutcome: "错误方案加投恶化，仅剩 120 件库存",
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
          singleOutcome: "错误方案多断 1 天并多烧广告费，损失更重",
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
          singleOutcome: "错误方案受广告透支反噬，净亏损达 ¥6.8 万",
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
  subtitle: "同一批用户原声与退货工单下，对比单点 AI 盲目出新色与 VOC 跨岗改款最优解。",
  facts: [
    { label: "样本范围", value: "近 90 天 1,840 条评论" },
    { label: "表面均分", value: "4.5 ★（退货率 11.4%）", alert: true },
    { label: "真实痛点", value: "卡扣松动占退货 38%" },
    { label: "协同目标", value: "降退货并守住改款净利" },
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
    label: "单点 AI（跟风出 3 个新色）",
    shortLabel: "单点误判",
    headline: "沿用老结构铺货，退货升至 13.8%",
    steps: [
      { label: "只扫热词好评", detail: "见到 72% 好评夸外观，直接建议出新色" },
      { label: "漏看第 14 天退货原因", detail: "未把退货工单和第 2 周卡扣松动关联" },
      { label: "库存积压拉低利润", detail: "原结构继续开模，高退货拖累整站投产" },
    ],
    returnRatePct: 13.8,
    netProfitWan: -8.4,
  },
  sageOptions: [
    {
      id: "retool",
      label: "Sage 最优 · 基于 VOC 先改卡扣与密封件",
      shortLabel: "最优 · 先改结构",
      recommended: true,
      headline: "改造占比 38% 的卡扣与密封件，退货率降至 3.2% 再放量",
      rationale: "消费者需求与 VOC 研究拆出第 14 天集中松动证据并由市场竞争与机会研究核验竞品通病后，先补强结构再上市。",
      optimalReason:
        "多投入 ¥2.4 万改模费，但退货率降 8.2 个百分点且复购抬升，3 个月净贡献较单点多赚 ¥14.6 万。",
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
      label: "Sage 备选 · 零改模先加防呆垫片与指引",
      shortLabel: "备选 · 垫片防呆",
      headline: "不动主体模具，老款包装增配加强卡扣垫片与图文说明",
      rationale: "节省 ¥2.4 万开模费并可在 7 天内切入发货，优先缓解误装型退货。",
      optimalReason:
        "免除开模现金占用但结构疲劳隐患仍在，3 个月净贡献比直接改模方案低 ¥2.3 万。",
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
      headline: "暂缓大货备库，先抽样 200 件结构改善版回访复测",
      rationale: "严格锁住备货风险，但错过旺季窗口前半段爬坡时间。",
      optimalReason:
        "避免大额试错库存积压，但旺季窗口受限，阶段净贡献显著低于前两套方案。",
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
  clusters: [
    {
      id: "latch",
      label: "卡扣与接口第 14 天后松动",
      signalLabel: "412 条差评集中 · 占真实退货 38%",
      sharePct: 38,
      kind: "risk",
      quote: "“前一周手感很好，用到第 14 天卡扣松了接触不良。”",
    },
    {
      id: "led",
      label: "夜间电源指示灯刺眼",
      signalLabel: "196 条负面提及 · 占真实退货 19%",
      sharePct: 19,
      kind: "risk",
      quote: "“放床头整夜太亮了，希望可以直接关掉灯光。”",
    },
    {
      id: "guide",
      label: "首次配对步骤说明过深",
      signalLabel: "164 条工单询问 · 占真实退货 14%",
      sharePct: 14,
      kind: "risk",
      quote: "“前两次按错按键以为坏了，直接申请了退货。”",
    },
    {
      id: "surface",
      label: "外观质感与便携尺寸（表层误导信号）",
      signalLabel: "1,324 条正向热词 · 占退货仅 3%",
      sharePct: 72,
      kind: "blindspot",
      quote: "单点 AI 仅被 72% 好评热词吸引，忽略了上方合计 71% 退货诱因。",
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
    summary: "准入合规、建站开店与商品资料校对一体协同，首发即合规。",
    question: "新市场与新站点从评估到首批合规上架如何一步到位？",
    workflowStages: ["进入评估", "建站筹备", "商品事实表", "合规预检", "草稿回读"],
    outputs: ["准入与合规核查单", "多平台商品草稿包"],
    focusAreas: [
      { id: "1.1", title: "进入判断", platform: "通用", tasks: "市场进入可行性评估、渠道与模式选择、准入合规核查、落地定价测算、新市场进入", lead: "其他平台与新市场经营", guardNote: "准入认证与关税前提未核清不建议启动投放。" },
      { id: "1.2", title: "开店建站", platform: "通用", tasks: "Amazon 开店资料准备、Shopify 建站方案与草稿、店铺设置清单、开店建站", lead: "Amazon 商品与搜索运营", guardNote: "站点主体与收款资质先经合规与财务复核。" },
      { id: "1.3", title: "商品上新", platform: "通用", tasks: "商品事实表、Listing 生成与本地化、宣称预检、Shopify/Amazon 上新草稿、首批上新", lead: "Amazon 商品与搜索运营", guardNote: "敏感宣称先过产品合规与隐私预检，写入前必须回读核对。" },
      { id: "1.4", title: "上架后看护与变更", platform: "通用", tasks: "每日 Listing 健康巡检、商品信息变更同步", lead: "Amazon 商品与搜索运营", guardNote: "核心参数改写先保留旧版本快照。" },
      { id: "SH2", title: "多市场本地化", platform: "Shopify", tasks: "多市场本地化设置与检查", lead: "本地化与市场适配", guardNote: "计量单位、币种与退换承诺前后一致。" },
      { id: "SH3", title: "渠道与 AI 购物同步", platform: "Shopify", tasks: "AI 购物渠道可见度监测", lead: "独立站经营与转化", guardNote: "结构化商品数据优先对齐真实库存价格。" },
      { id: "AM1", title: "Listing 与品牌内容", platform: "Amazon", tasks: "A+ 页面与品牌旗舰店内容、品牌备案资料准备", lead: "Amazon 商品与搜索运营", guardNote: "品牌宣称与类目规则同步核验。" },
      { id: "TT1", title: "开店与冷启动", platform: "TikTok Shop", tasks: "TikTok Shop 开店与商品卡上架、冷启动方案", lead: "其他平台与新市场经营", guardNote: "类目资质与本地履约要求先行确认。" },
      { id: "MP1", title: "商品资料与价格一致", platform: "多平台", tasks: "多平台商品资料映射、价格体系、跨平台资料一致性巡检", lead: "其他平台与新市场经营", guardNote: "多站 SKU 主数据映射未对齐禁止批量同步。" },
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
    summary: "用真实评论证据和竞品反证做决策，不靠拍脑袋立项或改款。",
    question: "下一款做什么产品，老品高频差评应该优先改哪里？",
    workflowStages: ["证据入池", "竞品反证", "改款分析", "企划测算", "立项评审"],
    outputs: ["机会证据与反证包", "老品改良 / 立项单"],
    focusAreas: [
      { id: "2.1", title: "证据收集与监测", platform: "通用", tasks: "机会证据入池、每周客户声音监测简报", lead: "消费者需求与 VOC 研究", guardNote: "每条结论均须附原始评论时间与样本量。" },
      { id: "2.2", title: "竞品与机会判断", platform: "通用", tasks: "竞品洞察对比、市场机会清单", lead: "市场竞争与机会研究", guardNote: "每个机会结论强制附带反面证据与空白缺口。" },
      { id: "2.3", title: "老品改良", platform: "通用", tasks: "老品改良单、老品改良月度复盘", lead: "产品组合与新品孵化", guardNote: "退货高频诱因先行归因再安排改款投入。" },
      { id: "2.4", title: "新品立项", platform: "通用", tasks: "新品立项、供应商询价与比价", lead: "产品定义与商业立项", guardNote: "新品开模与首批采购须经财务复核签收。" },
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
    summary: "拉通流量、定价、促销、页面转化与库存约束，围绕净贡献调优。",
    question: "销量增长受阻时，如何在毛利与库存边界内调投放、调价、改页面？",
    workflowStages: ["问题诊断", "起量测算", "价格校准", "广告调优", "增量复盘"],
    outputs: ["店铺增长行动包", "保毛利大促与调价单"],
    focusAreas: [
      { id: "3.1", title: "冷启动起量", platform: "通用", tasks: "广告冷启动方案、冷启动起量", lead: "Amazon 业务经营", guardNote: "冷启动扩量严格锁定首月盈亏边界。" },
      { id: "3.2", title: "店铺问题与机会发现", platform: "通用", tasks: "店铺诊断与转化优化、Shopify 数据源修复、机会雷达", lead: "Amazon 业务经营", guardNote: "诊断先区分流量不足、转化漏损或库存限制。" },
      { id: "3.3", title: "价格与竞品应对", platform: "通用", tasks: "每周竞品价格与促销监控、价格与促销方案", lead: "定价促销与商品组合", guardNote: "严防优惠券与大促折上折导致负毛利。" },
      { id: "3.4", title: "广告投放监控与复盘", platform: "通用", tasks: "每日投放监控、广告周复盘与预算建议", lead: "效果广告投放", guardNote: "低毛利高耗词组先截流，增量由增长实验与增量评估复核。" },
      { id: "3.5", title: "促销日历与大促", platform: "通用", tasks: "年度促销日历、大促备战、联合经营行动包", lead: "定价促销与商品组合", guardNote: "大促加量需同步锁定仓库备货安全线。" },
      { id: "SH1", title: "站点转化与陈列", platform: "Shopify", tasks: "集合与陈列方案、页面实验计划与复盘、站点体验检查", lead: "独立站经营与转化", guardNote: "页面改版与结账变更先在预发布草稿验证。" },
      { id: "TT4", title: "投放与平台活动", platform: "TikTok Shop", tasks: "GMV Max 设置与 ROI 测算、平台活动报名与提报", lead: "效果广告投放", guardNote: "平台活动低价锁价先经毛利测算确认。" },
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
    summary: "只出合规回复草稿不乱承诺，同时将客诉与账号风险实时归因拦截。",
    question: "大量售前售后工单、退换货与账号健康警告如何稳妥处置？",
    workflowStages: ["风险分级", "政策核对", "草稿生成", "根因归类", "健康守护"],
    outputs: ["工单合规回复草稿", "质量排查与申诉包"],
    focusAreas: [
      { id: "4.1", title: "评论与差评处理", platform: "通用", tasks: "每日评论与差评日报、差评回复草稿、首批评论获取方案", lead: "售后客诉与服务补救", guardNote: "评论回应严禁违规利诱或越权赔付。" },
      { id: "4.2", title: "售前咨询", platform: "通用", tasks: "售前咨询有依据答复、客服 FAQ 知识库、未答问题汇总", lead: "售前服务与购买指导", guardNote: "售前答复严格依据商品事实表。" },
      { id: "4.3", title: "售后原因与质量事件", platform: "通用", tasks: "售后原因分析、质量事件排查、质量事件处置", lead: "体验洞察与质量反馈", guardNote: "批量异常支持触发高风险隔离开关与召回。" },
      { id: "4.4", title: "账号健康", platform: "通用", tasks: "账号健康监控、账号申诉与整改材料、账号事件处置", lead: "店铺账号健康与规则", guardNote: "平台申诉材料须经人工确认后才可外发。" },
      { id: "4.5", title: "售后工单与退换货", platform: "通用", tasks: "每日客服工单日报、售后工单答复草稿、退换货处理", lead: "售后客诉与服务补救", guardNote: "大额补发与超额退款需人工授权放行。" },
      { id: "SH4", title: "订单风控与拒付", platform: "Shopify", tasks: "高风险订单审核与拒付应诉", lead: "独立站经营与转化", guardNote: "高危欺诈特征先行冻结发货待人工核实。" },
      { id: "TT5", title: "店铺健康与合规", platform: "TikTok Shop", tasks: "店铺体验分与违规监控", lead: "店铺账号健康与规则", guardNote: "紧盯物流履约率与差评率阈值预警。" },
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
    summary: "结合预测需求、供应商报价、海空运时效与跨平台配额，兼顾不断货与现金周转。",
    question: "多仓、多平台与长短交期交织时，怎么算补货节奏与头程成本？",
    workflowStages: ["缺口预警", "采购比价", "库存分配", "物流比选", "履约核验"],
    outputs: ["分渠道补货调拨计划", "头程比价与异常处理单"],
    focusAreas: [
      { id: "5.1", title: "补货与库存", platform: "通用", tasks: "库存风险预警、补货建议", lead: "需求预测与补货计划", guardNote: "空运急补等超额方案须经毛利校准。" },
      { id: "5.2", title: "采购成本", platform: "通用", tasks: "供应商报价变动评估", lead: "采购与合同履约", guardNote: "采购降本优先核验交期稳定性与不良率。" },
      { id: "5.3", title: "物流与履约", platform: "通用", tasks: "头程物流比价、订单与履约异常处理、待承诺订单时效核算", lead: "跨境物流与关务", guardNote: "清关文件与报关申报逐票复核一致。" },
      { id: "AM2", title: "FBA 库存与费用", platform: "Amazon", tasks: "FBA 入库与库容计划、FBA 赔偿与退货核查", lead: "Amazon 业务经营", guardNote: "索赔材料基于原始入仓签收与重量差核验。" },
      { id: "MP2", title: "库存分配", platform: "多平台", tasks: "跨平台库存分配与超卖预警", lead: "需求预测与补货计划", guardNote: "预留库存同步锁定，避免跨平台超卖。" },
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
    summary: "拉齐多平台统计口径，将结算对账、利润与税务核对统一到同一份真实数据。",
    question: "多站资金、利润、税负与目标进度怎么在一张视图下对清楚？",
    workflowStages: ["口径对齐", "目标拆解", "周期归因", "结算对账", "利润核验"],
    outputs: ["跨站经营周/月报", "结算对账与税务准备单"],
    focusAreas: [
      { id: "6.1", title: "口径与目标", platform: "通用", tasks: "口径确认卡、目标与预算分解", lead: "经营分析与决策支持", guardNote: "统计口径确认卡未签署不允许跨部门比对数据。" },
      { id: "6.2", title: "周期复盘", platform: "通用", tasks: "经营周报与归因、月度经营复盘", lead: "经营分析与决策支持", guardNote: "结论直接穿透至明细，禁止静默补齐缺口数据。" },
      { id: "6.3", title: "结算、税务与利润", platform: "通用", tasks: "每月结算对账、每月利润与现金核算、销售税与 VAT 申报准备", lead: "GMV 结算与会计对账", guardNote: "调账入账与税务申报必经财务及真人审核签字。" },
      { id: "MP3", title: "跨平台复盘", platform: "多平台", tasks: "跨平台经营周报", lead: "经营分析与决策支持", guardNote: "汇兑、佣金、退款与退货损耗全额扣除重算净利。" },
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
    summary: "统一品牌定位、语气规范、公关发声与全球商标侵权维权保护。",
    question: "多渠道同时对外发声时，如何统一品牌资产、把控公关并防侵权？",
    workflowStages: ["品牌定调", "声量监测", "公关发声", "合作复盘", "维权防护"],
    outputs: ["品牌定位与语气手册", "舆情洞察与侵权投诉草稿"],
    focusAreas: [
      { id: "7.1", title: "品牌定位与品牌资料", platform: "通用", tasks: "品牌定位卡、品牌语气与用语规范", lead: "品牌战略与传播", guardNote: "全站内容、客服与外链宣传共同遵循同一语气规范。" },
      { id: "7.2", title: "品牌声量与认知", platform: "通用", tasks: "PR 与舆情周报、品牌认知月报、负面舆情应对", lead: "品牌战略与传播", guardNote: "负面舆情应对方案强制逐级授权后才发布。" },
      { id: "7.3", title: "公关与合作复盘", platform: "通用", tasks: "媒体与公关稿件、达人与公关合作效果复盘", lead: "品牌战略与传播", guardNote: "对外正式声明与采访定稿强人工确认。" },
      { id: "7.4", title: "品牌保护", platform: "通用", tasks: "侵权与跟卖监测、投诉材料草稿", lead: "法务与知识产权", guardNote: "版权侵权证据保全后再输出平台维权投诉单。" },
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
    summary: "规模化输出社媒稿件、广告分镜、站内邮件与 TikTok 达人带货内容，每份内容先审后发。",
    question: "多平台每周需要海量视频、图片与邮件素材，怎样提效又不踩宣称红线？",
    workflowStages: ["真实选题", "脚本分镜", "视觉制作", "达人联动", "合规审校"],
    outputs: ["社媒与视频分镜素材包", "达人寄样与带货归因单"],
    focusAreas: [
      { id: "8.1", title: "社媒与广告素材", platform: "通用", tasks: "社媒内容稿件、广告素材与视频分镜", lead: "内容与创意策划", guardNote: "创意严禁脱离产品事实虚构功效或测试数据。" },
      { id: "8.2", title: "站内内容与邮件", platform: "通用", tasks: "落地页与官网内容、邮件营销流程文案", lead: "内容与创意策划", guardNote: "退订链接与当地隐私合规声明逐封核验。" },
      { id: "8.3", title: "达人合作", platform: "通用", tasks: "达人筛选与邀约草稿、达人寄样与佣金台账", lead: "达人与联盟合作", guardNote: "达人合同条款与打款金额均需审批放行。" },
      { id: "TT2", title: "达人分销", platform: "TikTok Shop", tasks: "达人建联与寄样、达人带货效果周报", lead: "达人与联盟合作", guardNote: "样品库存扣除与实际带货佣金对账核实。" },
      { id: "TT3", title: "短视频与直播", platform: "TikTok Shop", tasks: "短视频挂车脚本与发布计划、直播策划脚本、直播场次复盘", lead: "视觉视频与素材生产", guardNote: "挂车商品宣称与直播话术禁止绝对化承诺。" },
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
    summary: "用生命周期分层与合理权益设计替代盲目发券，盘活老客资产并守住毛利。",
    question: "怎样识别老客流失信号、设计订阅与会员权益，真正提升净复购收益？",
    workflowStages: ["人群盘点", "流失预警", "权益设计", "旅程触达", "净利验收"],
    outputs: ["生命周期分层与流失包", "会员权益与触达方案"],
    focusAreas: [
      { id: "9.1", title: "客户分层与资产盘点", platform: "通用", tasks: "客户分层与生命周期定义、客户资产与复购盘点", lead: "CRM 留存与复购", guardNote: "数据脱敏与跨端用户隐私合规先行审查。" },
      { id: "9.2", title: "复购与流失预警", platform: "通用", tasks: "复购与流失预警、老客运营月报", lead: "CRM 留存与复购", guardNote: "先排查产品退货诱因再发送挽回权益。" },
      { id: "9.3", title: "会员、订阅与权益", platform: "通用", tasks: "会员体系与权益设计、订阅商品运营方案", lead: "CRM 留存与复购", guardNote: "会员折扣上限受定价促销与商品组合毛利红线严格约束。" },
      { id: "9.4", title: "触达旅程与复购项目", platform: "通用", tasks: "老客触达旅程设计、老客复购提升项目", lead: "CRM 留存与复购", guardNote: "自动营销触达须符合当地退订与发送频控规则。" },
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
    summary: "在真实投入资金前先对齐税务实体、平台规则与关税变化监测，筑牢启动底座。",
    question: "准备出海或开通新平台前，怎么用最低风险跑通主体、税务、政策与启动清单？",
    workflowStages: ["启动评估", "实体合规", "关税政策", "平台开通", "启动验收"],
    outputs: ["出海准备核查总表", "关税与平台规则简报"],
    focusAreas: [
      { id: "10.1", title: "出海启动", platform: "通用", tasks: "出海准备清单、出海启动", lead: "其他平台与新市场经营", guardNote: "核心认证与境外主体税务登记未就绪不放行开店。" },
      { id: "10.2", title: "政策与关税监测", platform: "通用", tasks: "平台政策与关税变化监测", lead: "其他平台与新市场经营", guardNote: "税率与平台规则变更实时重算售价与盈亏边际。" },
      { id: "MP4", title: "新平台开通", platform: "多平台", tasks: "新平台开通", lead: "其他平台与新市场经营", guardNote: "同步评估账号权限隔离、履约接口与回款周期。" },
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
    decisionLine: "德国站主推改版已通过独立审校，14 天预计净贡献 +¥3.6 万",
    evidenceItems: [
      { label: "原声与合规档案", value: "归纳近 30 天 412 条高分买家评论，核验环保档案 DE-481029" },
      { label: "同期风险提示", value: "移除绝对环保表述后，泛流量长尾词初期点击预计波动 3% 至 5%" },
    ],
    snapshotTag: "支持与反向依据同框留档，支持回溯",
  },
  gateSimulator: {
    targetAction: "待你确认：替换德国站主图、五点，并把预算上调 15%",
    scopeSummary: "仅改德国站这一款在售商品，已完成合规与毛利核对",
    lockedNote: "AI 只生成草稿和依据，你确认前不会改动线上店铺。",
    unlockedNote: "你已确认放行本次调整，改前与改后记录均已存档。",
  },
  receiptTelemetry: {
    projectedWan: 3.6,
    actualWan: 4.1,
    deltaPercent: "+13.9%",
    note: "运行满 14 天按真实回款重算净贡献，验证有效的方法沉淀给你的团队复用。",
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
    summary: "单业务场景快速跑通",
    href: "pages/enterprise.html?path=product",
  },
  {
    title: "企业专项试点",
    summary: "站点与 ERP 联合对接验收",
    href: "pages/enterprise.html?path=fde",
  },
];
