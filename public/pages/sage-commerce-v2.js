/* Plans and payment switch shared by pricing.html and checkout.html.
   Pure CNY (tax included), 1 Credit = ¥1.00 unified pool.
   Authoritative commercialization baseline: 2026-12-17. */
(function () {
  "use strict";

  window.SAGE_COMMERCE = {
    paymentOpen: false,
    creditUnitCny: 1,

    plans: [
      {
        code: "trial",
        name: "体验版",
        audience: "personal",
        monthly: 0,
        annual: 0,
        credits: 10,
        minSeats: 1,
        desc: "免费壳层体验与单点能力承载",
        cta: "免费体验",
        note: "含一次性 10 Credits，无需绑卡",
        features: ["一次完整诊断体验", "免费承载已购 Store 能力", "到期不自动转付费"]
      },
      {
        code: "pro",
        name: "Pro",
        audience: "personal",
        monthly: 199,
        annual: 2148,
        annualMonthly: 179,
        credits: 120,
        minSeats: 1,
        desc: "单席个人全量版",
        cta: "订阅 Pro",
        annualLabel: "年付 9 折 · ¥2,148 / 年",
        features: [
          "包含 Sage Store 全部官方能力",
          "53 位 AI 专家在本机协同",
          "含 1 个店铺接入与本地核算工具",
          "支持 API / MCP 调用与按需充值"
        ]
      },
      {
        code: "pro_plus",
        name: "Pro+",
        audience: "personal",
        monthly: 499,
        annual: 5388,
        annualMonthly: 449,
        credits: 320,
        minSeats: 1,
        desc: "进阶个人全量版",
        cta: "订阅 Pro+",
        annualLabel: "年付 9 折 · ¥5,388 / 年",
        features: [
          "包含 Pro 全部权益与 Store 官方能力",
          "每月含 320 Credits（1 Credit = ¥1.00）",
          "含 3 个店铺与 3 款 VOC 监测商品",
          "支持 API / MCP 调用与按需充值"
        ]
      },
      {
        code: "ultra",
        name: "Ultra",
        audience: "personal",
        monthly: 1990,
        annual: 21480,
        annualMonthly: 1790,
        credits: 1300,
        minSeats: 1,
        desc: "高频重度个人旗舰版",
        cta: "订阅 Ultra",
        annualLabel: "年付 9 折 · ¥21,480 / 年",
        features: [
          "包含 Pro+ 全部权益与 Store 官方能力",
          "每月含 1,300 Credits（1 Credit = ¥1.00）",
          "含 10 个店铺、15 款商品与自有模型密钥",
          "支持 API / MCP 调用与按需充值"
        ]
      },
      {
        code: "teams",
        name: "Teams",
        audience: "business",
        perSeat: true,
        monthly: 599,
        annual: 5988,
        annualMonthly: 499,
        credits: 200,
        minSeats: 3,
        desc: "成长型团队 · 3 席起",
        cta: "订阅 Teams",
        annualLabel: "年付买 10 送 2 · ¥5,988 / 席 / 年",
        features: [
          "包含 Pro 全部权益与 Store 官方能力",
          "多人接力协作，共享工作区规则",
          "含 5 个店铺与每席 2 款监测商品",
          "对外执行先确认，支持团队共享充值"
        ]
      },
      {
        code: "enterprise",
        name: "Enterprise",
        audience: "business",
        perSeat: true,
        monthly: 1190,
        annual: 11880,
        annualMonthly: 990,
        credits: 400,
        minSeats: 10,
        desc: "多品牌企业 · 10 席起",
        cta: "订阅 Enterprise",
        annualLabel: "年付买 10 送 2 · ¥11,880 / 席 / 年",
        features: [
          "多品牌、多部门空间与权限隔离",
          "含 30 个店铺与 50 款监测商品",
          "接入飞书、企微审批与 90 天日志",
          "企业共享额度池与对公增值税专票"
        ]
      },
      {
        code: "private",
        name: "私有化部署",
        audience: "business",
        custom: true,
        customLabel: "按需定制",
        monthly: null,
        annual: null,
        credits: null,
        minSeats: null,
        desc: "大型企业与自有服务器",
        cta: "预约评估",
        note: "按服务器环境与对接系统范围评估",
        features: [
          "部署在企业自有服务器或专享云",
          "业务数据与企业知识库留在内部",
          "对接现有店铺、ERP 与仓储系统",
          "包含团队带教与专属响应保障"
        ]
      }
    ]
  };
})();
