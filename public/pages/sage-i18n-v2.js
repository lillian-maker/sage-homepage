/* Sage Subpage Bilingual i18n Engine (zh default <-> en) */
(function(){
"use strict";
var STORAGE_KEY="sage_lang",HAS_CJK=/[\u4e00-\u9fff]/,ATTRS=["placeholder","aria-label","title"],SKIP_TAGS={SCRIPT:1,STYLE:1,NOSCRIPT:1,TEXTAREA:1};
var TITLE_MAP={
"AI 团队 · Sage":"AI Team · Sage",
"企业服务 · Sage":"Enterprise · Sage",
"价格 · Sage":"Pricing · Sage",
"下载 Sage · 桌面客户端 · Sage":"Download Sage Desktop · Sage",
"文档中心 · Sage":"Documentation · Sage",
"文档未找到 · Sage 文档":"Article Not Found · Sage Docs",
"免费体验 · VOC 机会洞察与 Shopify 店铺诊断 · Sage":"Free Trial · VOC Insights & Shopify Audit · Sage",
"登录 | Sage - 出海品牌的 AI 原生团队":"Sign In | Sage - AI-Native Team for Cross-Border Brands",
"注册 | Sage - 出海品牌的 AI 原生团队":"Sign Up | Sage - AI-Native Team for Cross-Border Brands",
"确认订阅 · Sage":"Checkout · Sage",
"订阅与账单 · Sage":"Billing & Subscriptions · Sage",
"个人设置 · Sage":"Profile & Settings · Sage",
"通知中心 · Sage":"Notifications · Sage",
"隐私政策 · Sage":"Privacy Policy · Sage",
"服务条款 · Sage":"Terms of Service · Sage"
};
var DICT_RAW=`跳至正文内容	Skip to main content
跳转到正文	Skip to main content
Sage 首页	Sage Home
返回 Sage 首页	Back to Sage Home
主导航	Primary navigation
移动端导航	Mobile navigation
打开导航菜单	Open navigation menu
关闭导航菜单	Close navigation menu
Sage 产品	Sage Products
产品	Products
平台与商店	Platform & Store
桌面协同中枢	Desktop Command Hub
网页端	Web
工作流与能力商店	Workflow & Skill Store
工作台	Workbenches
VOC洞察	VOC Insights
广告增长	Ad Growth
Shopify运营	Shopify Ops
内容审核	Content Audit
社媒与达人运营	Social & Creators
AIGC 视频生产	AIGC Video
网页端工作台与 Sage Store 随账户订阅同步开通；三端共用一套账号、数据口径与权限。	Web workbenches and Sage Store activate with your subscription—one account, metric model, and permission layer across all surfaces.
AI 团队	AI Team
企业服务	Enterprise
价格	Pricing
文档	Docs
登录	Sign In
下载 Sage	Download
了解 Sage	Learn
订阅与账单	Billing
语言	Language
AI 专家协同，立足真实经营。	Coordinated AI specialists built for real operations.
经营场景	Use Cases
资源	Assets
API 与 MCP 接入	API & MCP
API / MCP 接入	API / MCP access
预约演示	Book a Demo
账户	Account
免费体验	Free Trial
通知	Notifications
隐私政策	Privacy Policy
服务条款	Terms of Service
© 2026 深圳市众妙之门科技有限公司	© 2026 Shenzhen Zhongmiao Zhimen Tech Co., Ltd.
深圳市众妙之门科技有限公司	Shenzhen Zhongmiao Zhimen Tech Co., Ltd.
粤ICP备2026173751号	ICP 2026173751
首页	Home
价格方案	Pricing
下载客户端	Download App
帮助文档	Documentation
个人设置	Profile
通知中心	Notifications
确认订阅	Checkout
法律条款	Legal
多位专家协作完成，关键处由你把关	Specialists execute in parallel. You approve the critical calls.
围绕经营事项组织多专岗并行与确定性核算，关键修改经你审查确认。	Orchestrate role-based specialists with deterministic calculators—every key edit awaits your sign-off.
3 位管理统筹	3 Executive Leads
8 大专业域 50 个专岗	50 Specialists · 8 Domains
修改稿 Diff 确认后回写	Cell-Level Diff Before Write
Sage 桌面工作台	Sage Desktop Workspace
进行中事项 /	Active Task /
美站新品定价核算与首批补货计划	US Launch Pricing & Initial Restock Plan
· 已绑定本机工作区	· Local Workspace Bound
待确认文件修改稿	Pending File Diff
已确认回写	Write-Back Approved
待你确认	Awaiting Approval
工作	Work
工作流	Workflows
进行中	Active
收件	Inbox
成果	Outputs
专家	Experts
知识中心	Knowledge
扩展	Extensions
自动化	Automation
牵头接单	Lead Intake
Amazon 业务经营	Amazon Operations
拆解目标与 18% 净利基线	Set goal & 18% net margin baseline
主责牵头	Single Lead
多岗同步核算	Parallel Calc
采购与合同履约	Procurement & Contracts
1688 阶梯价与头程材积重	1688 tiers & dim-weight freight
定价促销管理	Pricing & Promos
毛利与保本 ROAS 实测 19.4%	Margin & break-even ROAS: 19.4%
需求预测与补货计划	Demand & Restock Planning
35 天安全库存与箱规表	35-day safety stock & carton sheet
财务与合规交叉复核	Cross-Review
GMV 结算与对账	GMV Settlement & Recon
财务费率口径核对通过 ✓	Fee assumptions verified ✓
独立复核	Independent
产品合规与隐私	Compliance & Privacy
Listing 合规与禁词排查 ✓	Listing & restricted terms clear ✓
老板终审放行	Final Sign-Off
文件修改稿审查卡	File Diff Review Card
美站首批补货与定价表.xlsx	US_Initial_Restock_Pricing.xlsx
建议售价	Target Price
首批补货	First Restock
1,200 件	1,200 units
复核净利	Verified Margin
确认并原子回写源文件	Approve & Write Atomically
✓ 已原子回写源文件	✓ Written Atomically to Source
已原子回写源文件	Written Atomically
确认前零源文件改动	Zero source edits until approved
源文件已更新 · 变更版本已留痕	Source updated · Version logged
主责统一汇报	Single Lead Report
单一出口 · 3 条专岗侧聊已收纳	1 channel · 3 specialist threads tucked
事项立项	Task Scoped
确定性核算	Deterministic Calc
双岗独立复核	Dual Cross-Review
等待修改稿确认	Awaiting Diff Approval
修改稿已确认	Diff Approved
回写与沉淀知识中心	Write & Index Knowledge
已回写与沉淀	Written & Indexed
悬停任意专家或审查节点，查看「职责分工 → 交付依据 → 复核把关」链路	Hover any specialist or gate to trace Ownership → Evidence → Independent Review
团队编制与原则	Roster & Principles
点击切换审查状态演示	Click to toggle review state demo
工作台导航示意	Workspace navigation preview
三大协作与控场契约	Three Collaboration & Control Contracts
把分工、复核与拍板写成硬边界，多专家协同才能稳妥落地。	Hard boundaries for ownership, cross-review, and approval keep multi-agent work reliable.
效果广告 · 定价 · 补货	Ads · Pricing · Restock
并行取证	Parallel Research
↓ 汇总至唯一主责 ↓	↓ Synthesized by 1 Lead ↓
单一出口	Single Point of Contact
单一主责对口汇报	One Lead Reports to You
每个任务仅一位主责牵头拆解与交付，多专岗在后台并行取证，绝不向你多头刷屏。	One accountable lead decomposes and delivers while specialists gather evidence behind the scenes.
执行岗	Execution
产出方案与测算	Drafts & Calculations
独立复核岗	Review Seat
财务 / 合规把关	Finance / Compliance
执行与复核严格分权，禁止自我审校	Strict separation—no self-approval
异岗独立交叉复核	Independent Cross-Review
执行岗与复核岗严格分权——算账必过财务复核、上架必过合规复核，自己绝不审自己。	Execution and review are strictly separated: finance audits math, compliance audits listings.
事前	Before
事中	During
事后	After
复杂任务开工前审阅并批准目标范围、参与专岗与验收标准。	Approve scope, assigned roles, and acceptance criteria before complex runs start.
遇到数据缺口、库存冲突或指标异常时暂停推进，交由你做取舍。	Pause on missing data, stock conflicts, or anomalies for your explicit tradeoff call.
涉及报价表、补货表或规则库等关键文件回写前，逐格审查修改稿 Diff 并单次确认后原子写入。	Review cell-level diffs on pricing sheets, restock plans, or rules before atomic write-back.
事前·事中·事后三次拍板	Three Approval Gates
复杂任务开工前批计划、执行遇阻异常时做决策、关键修改回写前审查 Diff 并单次确认。	Approve plans upfront, resolve blockers mid-run, and confirm cell diffs before file writes.
三次拍板节点	Three decision gates
每一次组队与调用，都有明确依据	Every Team & Tool Call Is Grounded in Evidence
经营事项闭环	Task Lifecycle
专家图谱	Expert Graph
技能图谱	Skill Graph
知识图谱	Knowledge Graph
专家图谱架构拓扑	Expert Graph Topology
技能图谱与核算器架构拓扑	Skill Graph & Calculator Topology
知识图谱与修改稿回写拓扑	Knowledge Graph & Write-Back Topology
专家图谱 · 53 席岗位职责装配与异岗复核拓扑	Expert Graph · 53-Seat Assembly & Cross-Review Topology
一人派活 · 自动成团与交叉复核	One Prompt · Auto-Team & Cross-Review
步骤 01	Step 01
装配	Assemble
协同	Collaborate
复核交付	Review & Deliver
岗位职责装配	Role Assembly
必需职责模块	Required Modules
可选职责模块	Optional Modules
胜任评测基线	Eval Baseline
标准专岗席位	Standard Role Seat
职责模块按事项动态装配	Modules assemble dynamically per task
主责牵头与并行协同	Lead & Parallel Work
单一主责拆解	Single-Lead Plan
协作专岗 · 渠道与增长	Peer · Channel & Growth
协作专岗 · 库存与补货	Peer · Stock & Restock
协作专岗 · 采购与成本	Peer · Sourcing & Cost
主会话统一汇报 · 侧聊分离 · 数据视野隔离	Unified main thread · Isolated side chats & views
异岗独立复核与交付	Independent Review & Delivery
财务口径复核席	Finance Review Seat
合规风控复核席	Compliance Review Seat
三步标准结构化交付	3-Step Structured Output
执行与复核分权 · 过程留痕可查	Separated duties · Full audit trail
悬停任意节点查看岗位协同说明 · 从职责装配到异岗独立复核，全程留痕可追溯	Hover any node to inspect handoffs · Fully traceable from role assembly to cross-review
技能图谱 · 94 项跨境技能挂载与四大确定性核算	Skill Graph · 94 Skills & 4 Deterministic Calculators
确定性算账 · 接口异常自动兜底	Exact Math · Graceful Fallbacks
预检	Preflight
契约	Contracts
按事项挂载预检	Task Preflight
岗位技能绑定	Role-Skill Binding
连接与授权核验	Auth & Scope Check
必选项未就绪	Required Missing
自动锁止	Auto-Locked
必选项未就绪自动锁止	Auto-Locked When Missing
授权缺失提前拦截，拒绝带病执行	Blocks runs early if permissions are incomplete
94 项垂类技能契约	94 Domain Skill Contracts
前置条件校验	Precondition Check
结构化输入输出契约	Typed I/O Schema
结果验收标准	Acceptance Criteria
同契约替代路径	Fallback Skill Path
单点通道异常可平滑切换替代技能	Switches cleanly to alternate skill on outage
四大确定性核算器	4 Deterministic Calculators
毛利与保本 ROAS	Margin & Break-Even ROAS
头程材积重与运费	Dim-Weight & Freight
Listing 合规预检	Listing Compliance Check
1688 阶梯报价	1688 Tiered Pricing
系统钥匙串隔离凭证 · 零明文暴露	OS Keychain credentials · Zero plaintext
悬停任意节点查看技能校验链路 · 授权缺失提前拦截，单点异常自动切换替代路径	Hover any node for validation details · Early auth gating & automatic fallbacks
知识图谱 · 本机六层归属知识库与统一经营语义	Knowledge Graph · 6-Layer Local KB & Unified Semantics
沉淀自家公式 · 口径冲突主动预警	Custom Formulas · Conflict Alerts
索引	Index
六层语义	6-Layer Model
审查回写	Diff & Write
本机资料与智能索引	Local Files & Smart Index
本机业务文件夹	Local Business Folders
报价与箱规 .xlsx	Quotes & Cartons .xlsx
站点合规手册	Market Compliance Playbook
章节结构	Section Tree
智能索引	Smart Index
本机优先索引，原文不出域	Local-first indexing; raw files stay on device
六层归属与标准经营语义	6-Layer Ownership & Standard Entities
我的	Personal
组织	Org
业务域	Domain
业务场景	Scenario
公司	Company
Sage 知识包	Sage Pack
25 类核心经营实体 · 106 项标准术语	25 Core Entities · 106 Standard Terms
店铺	Store
商品 SKU	SKU
库存批次	Lot / Batch
合规条款	Compliance Rule
强制章节出处引用 · 本机加密存储	Mandatory citations · Encrypted local storage
文件 Diff 审查与反哺	File Diff Review & Loop
文件修改稿 Diff 审查	Cell-Level Diff Review
基于 .xlsx 单元格级对比，确认后原子回写源文件	Compare .xlsx cell-by-cell; write atomically once approved
源版本	Source
修改稿 Diff	Proposed Diff
原子回写	Atomic Write
有效产物反哺知识中心	Verified Outputs Feed KB
核准成果写回知识库，持续校准决策基线	Approved outputs calibrate future baselines
悬停任意节点查看知识沉淀流向 · 本机优先索引，修改稿逐格确认后原子回写	Hover any node to trace knowledge flow · Local-first with atomic diff writes
53 席岗位专家，覆盖出海经营全链路	53 AI Specialists Covering Full-Funnel Cross-Border Ops
53 位跨境专家，一支随叫随到的经营团队	53 Cross-Border Specialists, One On-Demand AI Team
分布于经营、产品、供应、渠道、品牌、服务、财务与数据 8 大专业域；唯一主责对口汇报，算账与合规异岗复审。	Across 8 domains—from product and supply to channels, finance, and data. One lead reports to you while finance and compliance cross-review.
结构化交付与落盘	Structured Output & Write-Back
本机知识原文不出域	Local files stay on device
3 席	3 roles
4 席	4 roles
5 席	5 roles
6 席	6 roles
7 席	7 roles
8 席	8 roles
统筹经营方向、增长策略与组织治理边界	Aligns business direction, growth strategy, and governance boundaries
负责目标拆解、任务编排、经营分析与内控审计	Handles goal decomposition, orchestration, FP&A, and internal audit
覆盖 VOC 洞察、竞品反证、新品立项与研发验证	Covers VOC insights, competitive proofs, product briefs, and R&D QA
打通采购比价、需求补货、库存周期与跨境物流	Connects sourcing quotes, replenishment, inventory cycles, and freight
精耕 Amazon、独立站、多平台拓展、定价与账号健康	Runs Amazon, DTC, new channels, pricing, localization, and account health
驱动品牌定位、内容素材、效果广告、达人与留存复购	Drives positioning, creative assets, paid ads, creators, and CRM retention
覆盖售前指导、售后补救、质量根因反馈与会员社区	Covers pre-sales, ticket recovery, quality root causes, and community
守护结算对账、资金预算、税务实体、知产与产品合规	Guards settlement recon, cash bounds, tax, IP, and product compliance
保障指标口径统一、数据质量、系统集成与权限安全	Maintains metric contracts, data quality, integrations, and access security
按经营难题	By Challenge
新品选品与 VOC 痛点	Product Discovery & VOC
首批补货与断货预警	Restock & Stockout Risk
定价促销与 Listing 增长	Pricing & Listing Growth
广告投放与达人扩量	Ads & Creator Scaling
毛利对账与站点合规	Margin Recon & Compliance
按专业域	By Domain
专业域与经营难题筛选	Filter by domain or challenge
按常见经营难题点将	Quick-select by challenge
专业域岗位目录	Domain role directory
当前专岗点将任务简报	Selected specialist brief
独立复核席	Independent Review Seat
业务协作席	Execution Seat
典型一句派活	Sample Prompt
标准交付成品	Standard Deliverable
标准交付	Deliverable
复核把关	Review Gate
本岗承担独立复核把关，不自审自批	Serves as independent reviewer—never self-approves
关键财务测算与对外修改自动挂载独立复核席	Auto-pairs independent review for finance & external edits
免费试派一次诊断 →	Try Free Diagnostic →
下载 Sage 启用	Download Sage to Enable
下载 Sage 桌面客户端	Download Sage Desktop
把 53 位跨境专家接入你的日常经营	Bring 53 Cross-Border Specialists Into Daily Ops
无需重组团队，先从一件正在发生的事试起。	No reorg required—start with one live business problem.
无需重组团队，先从一次免费专家诊断或本机桌面客户端开始。	No reorg required—start with a free diagnostic or the macOS desktop app.
53 位专岗开箱即用	53 roles ready out of the box
本地核算器 0 Credit	Local calculators: 0 Credits
关键修改确认后再写回	Human approval before writes
免费体验一次专家诊断 →	Try a Free Diagnostic →
预约企业定制演示 →	Book Enterprise Demo →
核心保障	Core Guarantees
（带出处与可追溯依据）	(with cited, traceable evidence)
管理统筹	Executive
经营与组织	Strategy & Org
产品与创新	Product & R&D
供应与履约	Supply & Fulfillment
渠道经营	Channels
品牌与增长	Brand & Growth
服务与体验	Service & CX
财务与合规	Finance & Compliance
数据与 AI 运行	Data & AI Ops
首席执行官	CEO
经营方向与全局资源统筹	Sets direction and allocates resources
经营目标与资源决策	Goals & Resource Plan
首席增长官	CGO
市场判断与增长策略制定	Defines market bets and growth strategy
市场机会与增长策略	Market & Growth Plan
首席治理官	CGovO
组织协同与责任边界治理	Governs team roles and control boundaries
组织分工与治理边界	Role & Governance Map
经营目标与资源统筹	Goal & Resource Planning
把 GMV 目标拆解为可执行优先级	Turns GMV goals into executable priorities
目标与资源决策包	Priority & Budget Pack
场景自主编排与异常协调	Workflow Orchestration
管理场景装配、阶段门禁与异常协调	Manages routing, stage gates, and exceptions
装配依据与自治异常分析	Routing & Exception Brief
经营分析与决策支持	Business Analytics
提供可追溯的经营解释与备选方案	Delivers cited variance drivers and options
带来源的经营分析包	Cited Analysis Pack
组织能力与人事行政	People & Enablement
支持人才盘点、培训与编制协同	Supports staffing, training, and capacity
能力矩阵与组织调整建议	Capability Matrix
内控审计与独立复核	Internal Audit
独立检查经营动作与评估结论可信度	Audits actions and verifies conclusion rigor
复核与整改清单	Audit & Fix Checklist
消费者需求与 VOC 研究	VOC & Consumer Insights
识别高价值未满足需求与痛点	Uncovers unmet needs and recurring pain points
VOC 痛点依据与问题地图	VOC Evidence Map
市场竞争与机会研究	Competitive Research
监测竞品变化并给出机会与反证	Tracks rivals with pro and counter evidence
机会证据与反证	Opportunity & Counter-Evidence
产品组合与新品孵化	Portfolio & Incubation
评估新品组合与继续停止条件	Scores launches with go/kill criteria
新品组合及继续停止建议	Go/Kill Portfolio Brief
产品定义与商业立项	Product Definition
将需求转化为可检验的产品定义	Translates insights into testable specs
产品定义与立项包	PRD & Case Pack
工业设计与用户体验	ID & UX Design
输出使用旅程与体验验证方案	Maps user journeys and usability tests
设计与体验验证计划	UX Validation Plan
硬件结构与材料工程	Mechanical & Materials
审查 BOM、结构可行性与制造风险	Reviews BOM, tooling, and DFM risk
技术风险与工程验证清单	DFM Risk Checklist
软件算法与应用生态	Software & Algorithms
规划软件需求、算法评估与生态	Plans app features, evals, and integrations
软件方案与验证证据	Tech Spec & Evals
产品验证与研发项目	Validation & NPI
推进测试验证与阶段缺陷闭合	Drives EVT/DVT tests and defect closure
验证报告与缺陷闭合记录	Validation & Bug Log
OEM 供应商开发与协同	OEM Sourcing
评估供应商能力、交期与产能风险	Scores supplier capacity and lead-time risk
供应商能力与风险档案	Supplier Risk Dossier
跟进采购比价、订单与交期异常	Manages RFQs, POs, and slip alerts
采购建议与交期异常	RFQ & PO Alert Pack
平衡需求、库存与产能给出补货区间	Balances demand, stock, and capacity ranges
补货方案与预测区间	Restock & Forecast Plan
库存与商品生命周期	Inventory Lifecycle
管理 SKU 状态、库龄占用与处置	Tracks aging SKUs, cash tie-up, and exits
库存风险与处置方案	Aging & Clearance Plan
生产协同与质量控制	Production & QC
定位质量异常并推进纠正措施	Isolates defects and drives CAPA plans
质量事件与纠正措施包	QC & CAPA Pack
跨境物流与关务	Logistics & Customs
统筹头程运输方案、关务与到货追踪	Plans freight lanes, duties, and ETAs
运输方案与异常处置	Freight & Exception Plan
仓储履约与退货处置	Fulfillment & Returns
协调出库交付、退货分流与库存对齐	Coordinates outbound, RMA triage, and sync
履约与退货处置记录	Fulfillment & RMA Log
统筹站点增长、广告价格与库存协同	Aligns growth, ads, pricing, and stock
Amazon 场景行动包	Amazon Action Pack
Amazon 商品与搜索运营	Amazon Listing & SEO
提升 Listing 质量与搜索可发现性	Lifts listing quality and organic rank
商品与搜索优化包	Listing & SEO Pack
独立站经营与转化	DTC Store & CRO
优化站点转化路径与经营实验	Improves funnels and runs CRO tests
独立站经营与实验包	DTC & CRO Pack
其他平台与新市场经营	New Channels & Markets
评估新平台与新市场进入验证	Validates marketplace and region expansion
新渠道进入与验证方案	Market Entry Brief
零售渠道与 B2B 拓展	Retail & B2B Sales
识别线下零售与 B2B 合作机会	Identifies wholesale and retail leads
渠道机会与合作建议	Wholesale Lead Pack
定价促销与商品组合	Pricing, Promos & Bundles
测算券后价、阶梯促销与毛利底线	Models net price, tiers, and margin floors
价格与促销决策包	Pricing & Promo Pack
店铺账号健康与规则	Account Health & Policy
监测账号健康指标与规则处置	Monitors policy health and appeal steps
账号健康与处置建议	Health & Appeal Brief
本地化与市场适配	Localization
完成多语言本地化与市场差异核对	Adapts copy and specs per locale
本地化内容与差异清单	Locale Adaptation Pack
品牌战略与传播	Brand Strategy
定义品牌原则与统一对外传播方案	Sets brand voice and messaging pillars
品牌原则与传播方案	Brand Messaging Guide
内容与创意策划	Content & Creative
策划带证据引用的内容与创意脚本	Scripts evidence-backed creative concepts
内容方案与证据引用	Creative Script Pack
视觉视频与素材生产	Visual & Video Assets
生产多版本渠道视觉与视频素材	Produces multi-format ad creative variants
带版本的渠道素材包	Versioned Asset Pack
效果广告投放	Performance Ads
词包提量、预算调优与投放复盘	Tunes keywords, bids, and budget pacing
广告行动与效果报告	Ad Action & ROAS Report
达人与联盟合作	Creators & Affiliates
筛选达人合作候选并做好归因追踪	Vets creators and tracks affiliate ROI
合作候选与归因包	Creator & Attribution Pack
CRM 留存与复购	CRM & Retention
制定客户分层、触达与复购计划	Builds lifecycle segments and winback flows
用户经营计划与实验结果	Retention Plan & Results
增长实验与增量评估	Incrementality Testing
设计对照实验评估真实增量效果	Runs holdout tests for true lift
实验协议及继续停止结论	Test Spec & Lift Readout
售前服务与购买指导	Pre-Sales Support
提供有依据的售前答复与线索跟进	Drafts grounded pre-sales answers
有依据的售前答复与线索	Pre-Sales Replies & Leads
售后客诉与服务补救	Post-Sales & Recovery
分类客诉工单并制定补救方案	Triages tickets and drafts recovery offers
客诉工单与补救建议	Ticket Triage & Recovery
体验洞察与质量反馈	CX & Quality Loop
提炼体验问题与质量根因假设	Distills CX friction into root-cause hypotheses
体验问题与根因假设	CX Root-Cause Brief
用户教育与会员社区	Education & Community
运营使用教程与会员社区反馈	Curates guides and community signals
教育内容与服务反馈	Guides & Feedback Log
GMV 结算与会计对账	GMV Settlement & Recon
核验结算、退货与仓储后的实净利	Reconciles payouts, returns, and storage fees
对账表与差异处理	Recon Sheet & Variances
经营财务与资金	FP&A & Cash Flow
把控现金流约束与资源投放边界	Enforces cash guardrails and spend caps
现金与资源约束方案	Cash Guardrail Plan
税务与跨境实体协作	Cross-Border Tax
核对多站点税务与跨境实体事项	Tracks VAT, sales tax, and entity filings
税务与实体事项清单	Tax & Entity Checklist
法务与知识产权	Legal & IP
识别专利商标与合同法律风险	Flags patent, trademark, and contract risk
法律风险与处理建议	IP & Legal Risk Brief
核查站点法规、划线价与隐私合规	Audits regional rules, pricing laws, and privacy
合规矩阵与证据缺口	Compliance Gap Matrix
业务口径与主数据	Metrics & Master Data
统一业务指标口径与主数据契约	Standardizes KPI definitions and schemas
数据口径与对象关系契约	KPI & Entity Contract
数据工程与质量	Data Engineering & QA
保障同步链路与数据质量状态	Keeps pipelines fresh and data clean
带质量状态的数据产物	QA-Checked Datasets
系统集成与业务工具	Integrations & Tools
接入店铺、ERP 与外部业务工具	Connects stores, ERPs, and internal tools
工具能力与验收包	Integration & UAT Pack
知识技能与 Playbook 治理	KB & Playbook Governance
管理企业知识、技能版本与评估	Versions enterprise KBs, skills, and evals
能力版本与评估记录	Version & Eval Log
Agent 平台与可靠运行	Agent Reliability
监控运行状态与失败自动恢复	Monitors runs and handles retries cleanly
运行状态与恢复证据	Runtime & Recovery Log
信息安全与权限	Security & Access
执行最小权限矩阵与访问审计	Enforces least-privilege access and audits
权限矩阵与访问证据	IAM Matrix & Audit Log
让 AI 读懂你的业务，而不只是一个工具	AI that understands your business—not just another tool
打通店铺、ERP 与经营规则，在一个隔离空间里落地	Unify stores, ERPs, and margin rules inside one isolated space
把分散在平台、账套和老员工脑子里的算账方法，	Turn spreadsheets, ERP data, and senior know-how 
沉淀为全团队共用的标准流程。	into one repeatable team workflow.
数据隔离存储，不用于公共模型训练	Isolated storage · Zero public model training
多品牌经营驾驶舱	Multi-Brand Command View
跨店铺、跨站点汇总毛利、库存与风险预警	Roll up margin, inventory, and risk alerts across stores
分岗位业务工作台	Role-Based Workbenches
运营、投放、供应链、财务按权限协同执行	Ops, ads, supply, and finance collaborate by role
飞书 / 企微 / 钉钉审批直推	Feishu / WeCom / DingTalk Approvals
超底线调价与预算变更，直接走既有审批链	Route margin & budget changes through existing approvers
开放 API / MCP 对接内部系统	Open API / MCP for Internal Systems
安全接入自有 BI、数据仓库与业务脚本	Connect BI, warehouses, and internal scripts securely
不推翻现有 ERP 和办公软件，让只读数据、净利口径与审批流在同张台面运转。	Keep your ERP and chat tools—run read-only data, margin rules, and approvals together.
典型落地提效	Typical Impact
多店月结对账	Multi-Store Monthly Close
3 天人工拉表 → 15 分钟统一口径出表	3 days manual spreadsheets → 15-min unified close
新品与合规预检	Launch & Compliance Preflight
提前拦下违规词与错价，减少人工漏审	Catch banned claims and bad prices before launch
老员工经验沉淀	Retain Senior Know-How
头程分摊与退货规则入库，新人同口径上手	Codify freight and return rules for consistent onboarding
默认只读连接既有系统，所有外部写入经确认批准。	Read-only by default; external writes require explicit approval.
分权与只读边界	Scoped Read-Only Access
按品牌、站点与岗位切分可见范围，建议产出与实际写入分离。	Isolate visibility by brand, site, and role—drafts never self-execute.
系统接入	Connectors
默认只读接口，零生产写入	Read-only APIs · zero prod writes
可见范围	Visibility
按品牌、站点与岗位隔离	Scoped by brand, site & role
写前确认	Pre-Write Gate
外部改动经责任人单次批准	Single approval per live write
过程审计	Audit Log
全链路读取与审批记录留痕	Full read & approval logs
数据隔离与保密承诺	Data Isolation & NDA
企业数据独立隔离，不用于任何公共模型训练。	Tenant-isolated data—never used to train public models.
业务数据与私有知识独立存储，不外流训练公共模型	Isolated storage; zero public model training
支持先行签署双向保密协议（NDA）	Mutual NDA available upfront
脱敏测试数据在评估结束 90 天内自动清除	Masked pilot data auto-purges within 90 days
灵活部署环境	Deployment Options
支持云端专享隔离空间，或部署至企业自有 VPC 与本地服务器。	Run on dedicated cloud, private VPC, or on-premise servers.
本地部署	On-Premise
三种合作方式	Three Engagement Options
按团队规模、系统对接深度与部署环境选择。	Pick the path that fits your scale, stack, and hosting.
10 席起快速开通，接入主流平台与 ERP，固化统一净毛利与合规口径。	Fast 10+ seat setup across core stores and ERPs with unified margin rules.
选择此方式 ↓	Select This Path ↓
推荐	Recommended
工程师分 4 阶段联调 ERP 与财务账套，沉淀 SOP 规则库并分岗实操带教。	4-phase rollout integrating ERPs, ledgers, SOPs, and role-based training.
部署于企业自有 VPC 或本地服务器，支持多级内网审批与全量内部审计。	Deploy in your VPC or servers with multi-stage approvals and internal audits.
配置规模并预约评估	Size Your Rollout & Book Assessment
左侧勾选团队规模与接入环境，实时匹配部署方式并同步至右侧表单，1 个工作日内联系你。	Pick your team size and stack on the left—matches sync live to the form. Reply in 1 business day.
支持先签 NDA，脱敏测试数据 90 天内清除	Mutual NDA available upfront; masked pilot data cleared within 90 days
把企业的数据、隐性知识、业务规则与系统，	Turn data, tacit know-how, rules, and systems 
变成可审计、可交付的能力。	into auditable, deliverable capability.
店铺与广告平台	Stores & Ad Platforms
只读同步	Read-Only Sync
跨境 ERP 与财务账套	ERP & Accounting
领星 · 赛盒 · 易仓 · 金蝶 · 自研库	Lingxing · Saihe · Eccang · Kingdee · Custom DB
工单与日常核算表	Tickets & Daily Sheets
只读解析	Read-Only Parse
客服工单 · 买家评论 · 飞书多维表 · Excel	Tickets · Reviews · Feishu Base · Excel
企业隐性知识与规则	Tacit Rules & Know-How
结构化沉淀	Structured KB
头程分摊算法 · 合规禁词库 · 客诉手册 · 资深 SOP	Freight Allocation · Ban Lists · SOPs
Sage 企业空间	Sage Enterprise Space
隔离内核	Isolated Core
最小权限只读网关	Least-Privilege Read Gateway
统一净毛利与业务规则库	Unified Margin & Rule Engine
多品牌 / 多店铺空间隔离	Multi-Brand / Store Isolation
数据绝不用于任何公共大模型训练	Zero Training on Customer Data
Sage App 桌面协同中枢	Sage App Desktop Hub
统一承载多专家编排、回执核验与写前确认	Orchestration, receipts, and pre-write sign-off
6 大专岗网页工作台	6 Specialist Web Workbenches
VOC · 广告 · Shopify · 审图 · 达人 · AIGC 视频	VOC · Ads · Shopify · Audit · Creators · Video
飞书 / 企微 / 钉钉审批卡直推	Feishu / WeCom / DingTalk Approvals
嵌入既有审批层级，超阈值动作直达责任人	Routes threshold actions to existing approvers
开放 API / MCP 接入自有工具链	Open API / MCP for Internal Tools
安全对接内部 BI、自动化脚本与业务系统	Connect BI, scripts, and internal workflows securely
一个空间管清数据、	One space to govern data, 
规则与审批	rules, and approvals
不推翻现有系统，把只读连接、业务口径与审批边界放进同一张控制台。	Keep your current stack—unify read-only links, KPI definitions, and approval gates.
Sage 企业空间 / 控制台	Sage Enterprise / Console
默认只读同步	Read-Only Default
数据连接	Connections
口径规则	Rules & KPIs
权限空间	Access Scopes
审批流	Approvals
只读接口	Read-Only API
Amazon 与领星 ERP 同步正常 · 零生产写入	Amazon & Lingxing ERP synced · Zero prod writes
系统	System
类别	Category
授权模式	Auth Mode
状态	Status
Amazon 店铺与广告	Amazon Stores & Ads
电商平台	Marketplace
官方 OAuth 只读（零密码/零买家 PII）	Official OAuth Read-Only (No PII)
已同步	Synced
独立站	DTC Store
官方 OAuth 只读	Official OAuth Read-Only
领星 / 赛盒 ERP	Lingxing / Saihe ERP
供应链	Supply Chain
金蝶财务账套	Kingdee Ledger
财务	Finance
Settlement 结算只读	Settlement Read-Only
已就绪	Ready
企业专属	Enterprise
规则名称	Rule
适用范围	Scope
版本	Version
Settlement 结算实收与头程材积重分摊	Settlement Net & Dim-Weight Allocation
全站点 SKU	All Market SKUs
生效中	Active
欧盟 GPSR 欧代标签与 EPR 环保合规规则	EU GPSR & EPR Compliance Rules
欧盟站点	EU Sites
资深运营 SOP 与退货折损	Senior Ops SOP & Return Haircuts
跨平台汇损折算基准	Cross-Channel FX Baseline
财务对账	Finance Recon
分权隔离	Isolated
空间 / 角色	Space / Role
数据可见范围	Visibility
写入权限	Write Access
品牌一部空间	Brand Unit 1
仅本品牌店铺	Own brand stores only
需审批放行	Approval Required
隔离中	Isolated
投放运营角色	Ads Operator
广告与商品读数	Ads & catalog metrics
已限制	Restricted
财务对账角色	Finance Controller
结算与成本明细	Settlement & cost detail
仅只读导出	Read-only export
管理统筹视图	Executive View
汇总经营快照	Rolled-up snapshots
审批决策权	Approver
写前确认	Pre-Write Gate
事项类型	Action Type
触发条件	Trigger
流转渠道	Channel
商品调价申请	Price Change
低于设定底线	Below floor margin
飞书审批卡	Feishu Card
待批拦截	Held
广告预算调整	Ad Budget Change
单次超设定阈值	Above threshold
企业微信	WeCom
新品合规上架	Compliance Listing
含未核验项	Unverified fields
钉钉审批	DingTalk
强制阻断	Blocked
历史对账归档	Recon Archive
月度结账确认	Month-end close
双人确认	Dual Sign-Off
从脱敏实测到团队上手	From Masked Backtest to Rollout
四个阶段按周推进，每一阶段都有可验收交付物。	Four weekly milestones, each with verifiable deliverables.
阶段 01	Phase 01
第 1 周	Week 1
历史脱敏数据实测	Masked Historical Backtest
取主力类目近 30 天脱敏账单，在隔离区跑通回测核验准确度。	Run a 30-day masked P&L backtest in an isolated sandbox to verify accuracy.
30 天历史数据回测与损益对比报告	30-day backtest & variance report
阶段 02	Phase 02
第 2 周	Week 2
系统打通与口径建档	Integrations & KPI Charter
工程师协助接入在用 ERP 与店铺只读接口，固化利润与合规规则。	Connect read-only ERP/store APIs and lock margin and compliance rules.
企业统一经营数据字典与净利规则库	Unified KPI dictionary & rule library
阶段 03	Phase 03
第 3 周	Week 3
核心流程与审批接入	Workflows & Approvals
围绕高频痛点配置协作流程，并将确认卡接入飞书或企微审批。	Configure top workflows and wire confirmation cards into Feishu or WeCom.
定制业务流程包与审批联动链路	Custom workflow pack & approval flow
阶段 04	Phase 04
第 4 周	Week 4
分岗带教与试运行验收	Role Training & Pilot Sign-Off
面向运营、投放、供应链与财务分岗带教，14 天试运行对账移交。	Train ops, ads, supply, and finance teams through a 14-day reconciled pilot.
分岗位上手指南与试运行验收单	Role playbooks & pilot acceptance sheet
安全与权限边界	Security & Access Boundaries
以只读方式连接既有系统，所有外部写入须经确认批准。	Read-only by default; every external write requires explicit sign-off.
权限控制	Access Control
按品牌、站点与角色隔离可见范围，建议与写入分离。	Scope visibility by brand, market, and role—suggestions never self-execute.
数据主权与合规	Data Sovereignty
严守 CTO 级隔离承诺，企业私有数据绝不外流用于模型训练。	Strict tenant isolation—private business data is never used to train models.
企业业务数据与私有知识 100% 隔离，绝不用于任何公共大模型训练	100% isolated data & KB—never used for public model training
全链路数据读取与确认卡审批日志留痕可审计	Full audit logs for reads and approval decisions
先行签署双向保密协议（NDA），测试数据 90 天自动清除	Mutual NDA upfront; pilot data auto-purges in 90 days
部署方式	Deployment Options
支持云端专享隔离空间，或同构部署至企业自有 VPC 与本地服务器。	Run on a dedicated cloud tenant, private VPC, or on-premise servers.
企业专享云	Dedicated Cloud
10 席起专享隔离空间	Isolated tenant · 10+ seats
VPC 私有云	Private VPC
企业专有云环境	Your own cloud VPC
本地同构部署	On-Premise
企业自有服务器	Customer-owned servers
合作方式与服务保障	Engagement Tracks & SLAs
按团队体量、系统对接深度与部署环境选择合适的合作路径。	Choose the rollout path matching your scale, integrations, and hosting.
服务项	Capability
企业专享云空间启用	Dedicated Cloud Activation
私有化同构与定制交付	Private Deployment & Custom
适用路径	Best For
10 席起企业级权限治理	10+ seats with enterprise RBAC
自有云 VPC / 本地服务器	Private VPC / On-Premise
平台与 ERP 只读连接	Read-Only Connectors
标准接口与表格同步	Standard APIs & sheets
工程师定制联调与内网直连	Custom integration & intranet
净毛利口径与合规禁词建档	Margin & ban-list charter
SOP / 客诉手册 / 分权规则库	SOPs, RMA playbooks & RBAC
办公审批与 API / MCP	Approvals & API / MCP
飞书 / 企微 / 钉钉审批直推	Feishu / WeCom / DingTalk cards
多级定制审批与内部网关	Multi-stage approvals & gateway
数据主权与日志审计	Sovereignty & Audit Logs
100% 隔离 · 绝不用于训练	100% isolated · Zero training
全量留存内部审计 · 驻场带教	Full internal audit & onboarding
10 席起企业级权限治理，快速接入主流店铺平台、ERP 与办公审批，将隐性规则沉淀为统一经营口径。	Enterprise RBAC for 10+ seats—fast read-only setup across stores, ERPs, and chat approvals.
预约评估	Request Assessment
私有化同构部署及驻场定制交付	Private Deployment & Delivery
部署于企业自有云 VPC 或本地服务器，包含工程师定制联调、多部门分权配置与分岗位实操带教。	Deploy inside your VPC or servers with dedicated engineers, multi-dept RBAC, and team enablement.
预约企业评估	Book Enterprise Assessment
1 个工作日内与你沟通脱敏回测与评估安排。	We'll follow up within 1 business day to scope your masked backtest.
数据与知识 100% 隔离，绝不用于公共大模型训练	100% isolated data & KB—zero public model training
全链路读取与确认卡审批日志留痕可审计	Auditable read and approval logs end-to-end
先签双向保密协议（NDA），测试数据 90 天清除	Mutual NDA first; pilot data cleared in 90 days
合作方式	Track
标准开通	Standard
企业定制实施	Custom Rollout
私有化部署	Private Deployment
在用系统	Current Stack
领星 / 赛盒	Lingxing / Saihe
金蝶 / 自研库	Kingdee / Custom DB
飞书 / 企微 / 钉钉	Feishu / WeCom / DingTalk
公司名称	Company Name
请填写公司名称	Enter your company name
联系电话	Phone
请填写联系电话	Enter a phone number
工作邮箱	Work Email
请填写有效的工作邮箱	Enter a valid work email
关注场景	Primary Focus
选择场景	Select focus
多店净利对账	Multi-Store P&L Recon
广告与补货联合测算	Ads & Restock Planning
ERP 只读对接	Read-Only ERP Sync
欧美合规预检	US/EU Compliance Check
GPSR 与 EPR 合规核查	GPSR & EPR Audit
提交预约	Submit Request
已收到预约	Request Received
1 个工作日内联系你。	We'll reach out within 1 business day.
重新填写	Submit Another
企业既有系统与业务连接拓扑	Enterprise system integration topology
企业空间视图	Enterprise console views
四个实施阶段	Four rollout phases
权限策略示例	Permission policy example
选择适合你的	Choose the right 
Sage 计划	Sage plan
从个人到企业，选择适合你的方案。	Transparent CNY pricing from solo operators to multi-brand enterprises.
按月计费	Monthly
按年计费	Annual
年付最高省 2 个月	Save up to 2 months
人民币含税价	CNY tax included
买一期用一期，不自动续费	No auto-renewal
本地核算器 0 Credit · 查看任务消耗参考 ↓	Local calculators: 0 Credits · Credit rates ↓
毛利与回本测算器 ↓	Margin & ROI Calculator ↓
计费周期	Billing cycle
免费体验与进阶个人版	Free trial & advanced personal tiers
含一次性 10 Credits，可承载已购	Includes 10 one-time Credits and runs purchased 
Store 能力。	Store skills.
Pro+ 个人进阶	Pro+ Personal
月含 320 Credits · 3 个店铺与 3 款监测商品。	320 Credits/mo · 3 stores & 3 VOC products.
Ultra 个人旗舰	Ultra Personal
月含 1,300 Credits · 10 个店铺、15 款商品与自有模型密钥。	1,300 Credits/mo · 10 stores, 15 products & BYO key.
毛利、保本 ROAS 与方案回本测算	Gross Margin, Break-Even ROAS & ROI Calculator
输入单品与月销口径，按 Sage 本地核算器同源公式实时测算净毛利与匹配档位（本地核算 0 Credit）。	Estimate net margin and best-fit plan using Sage's local calculator formulas (0 Credits).
测算预设场景	Preset scenarios
单店主力品（美站 $39.9）	Hero SKU (US $39.9)
成长型品牌（多店 $59.0）	Growth Brand ($59.0)
多品牌出海企业（矩阵 $48.0）	Multi-Brand ($48.0)
单品与团队口径	Unit & Team Inputs
0 Credit · 本地实时核算	0 Credits · Local Real-Time
客单价	Avg Order Price
月订单量	Monthly Orders
单	orders
单位采购+头程成本	COGS + Inbound Freight
平台佣金+履约费率	Referral & FBA Fee %
退货与损耗预提	Returns & Shrinkage %
目标广告费率 ACoS	Target Ad ACoS %
运营团队规模	Ops Team Size
人	people
实时测算结果	Live Estimate
保本 ROAS	Break-Even ROAS
单件净利	Net Profit / Unit
预估月 GMV	Est. Monthly GMV
预估月净贡献	Est. Monthly Net
单件营收结构拆分	Unit Economics Breakdown
匹配 Sage 方案	Recommended Plan
订阅 Pro+	Subscribe Pro+
订阅 Pro	Subscribe Pro
订阅 Teams	Subscribe Teams
订阅 Enterprise	Subscribe Enterprise
评估私有化部署 →	Assess Private Deploy →
按 1 USD = ¥7.20 估算；公式与 Sage 本地核算器一致，不消耗 Credits，仅供参考。	Converted at 1 USD = ¥7.20 using Sage's local calculator formulas (0 Credits, illustrative).
一次订阅各端通用，	One plan across every surface, 
也能按需单买	or buy workflows à la carte
一次充值多端通用，升级全量版不重复收费。	One Credit balance works everywhere—upgrading never double-charges.
全量订阅与按需单买	Subscription vs à la carte
各端共用同一份账户权益与余额。	Shared entitlements and balance across all apps.
全量订阅 Sage App	Full Sage App Plan
直接包含 Sage Store 全部官方能力。	Includes all official Sage Store capabilities.
在 Sage Store 按需单买	À la Carte on Store
免费 App 即可使用，也能通过 API / MCP 调用。	Works in free App or via API / MCP.
升级全量版不重复收费	Zero Double-Charging
剩余自充额度保留，当月单品订阅费按天折抵。	Top-up balance stays; monthly single-skill fees prorate.
本地核算不扣额度	0-Credit Local Math
本地利润、运费核算与样本不足任务均不扣费。	Profit math, freight, and thin-sample runs cost ¥0.
常用能力参考价	Reference Credit Rates
按实际任务报价执行（1 Credit = ¥1.00）。	Quoted per run before execution (1 Credit = ¥1.00).
能力 / 产品	Capability / Product
参考价格	Reference Rate
内容合规审图	Visual Compliance Audit
1 Credit / 图（首 5 张免费）	1 Credit / image (first 5 free)
外部数据采集	External Data Capture
0.1 Credit / 条	0.1 Credit / record
Shopify 预检与草稿上架	Shopify Audit & Draft Listing
VOC 满意度测算	VOC Sentiment Score
15 Credits / 份	15 Credits / report
情绪分析 / 广告诊断	Sentiment / Ad Diagnostic
20 Credits / 份	20 Credits / report
VOC 机会点洞察	VOC Opportunity Insight
25 Credits / 份	25 Credits / report
多专家联合方案（如扩量与补货联算）	Multi-Specialist Plan (e.g. Ads + Restock)
12–25 Credits / 次（含独立复核）	12–25 Credits / run (incl. review)
AIGC 视频分镜 / 15 秒成片	AIGC Storyboard / 15s Video
工作台单订（年付 9 折）	Workbench Standalone (10% off annual)
VOC洞察 ¥299/月起 · Shopify运营 ¥499/店/月 · 广告增长 ¥599/店/月	VOC ¥299+/mo · Shopify ¥499/store/mo · Ads ¥599/store/mo
套餐额度按月发放、当月有效；自充 ¥30 起，1 个自然月内有效。	Plan Credits grant monthly (same-month); top-ups start at ¥30 (1 calendar month).
各版本权益对照	Plan Feature Matrix
均为人民币含税价，各档权益一目了然。	All prices in CNY, tax included.
权益项	Feature
适用对象	Audience
个人卖家	Solo Operators
成长型团队	Growing Teams
多品牌企业	Multi-Brand Enterprises
大型企业与集团	Large Enterprises
席位门槛	Seat Minimum
1 席	1 seat
3 席起	3+ seats
10 席起	10+ seats
按企业规模配置	Tailored to scale
按需定制	Custom
按年折算	Annual Equiv.
（¥2,148/年）	(¥2,148/yr)
（买 10 送 2）	(Pay 10, get 12)
每月包含 Credits	Included Credits / mo
200 Credits / 席	200 Credits / seat
400 Credits / 席（共享池）	400 Credits / seat (pooled)
专属共享额度池	Dedicated Credit Pool
Sage Store 官方能力	Official Store Skills
全部包含	All Included
支持（个人密钥）	Yes (Personal key)
支持（团队共享）	Yes (Team shared)
支持（企业管控）	Yes (Org-governed)
支持（企业内部网关）	Yes (Internal gateway)
店铺与商品监测	Stores & VOC Tracking
1 店 / 按次监测	1 store / on-demand
5 店起 / 每席 2 款	5+ stores / 2 SKUs per seat
30 店起 / 50 款起	30+ stores / 50+ SKUs
按业务规模配置	Sized to business
权限与审批	Permissions & Approvals
个人工作区确认	Personal sign-off
多人协作与共享规则	Shared team workspace
飞书 / 企微审批接入	Feishu / WeCom approvals
多部门隔离与定制审批	Multi-dept RBAC & custom
操作记录	Audit History
任务回执记录	Task receipts
工作区操作留痕	Workspace audit log
近 90 天可导出	90-day exportable
全量留存与内部审计	Full internal retention
桌面客户端 + 云端	Desktop + Cloud
腾讯云上海托管空间	Dedicated Shanghai Cloud
托管专享空间	Isolated Managed Cloud
企业自有服务器部署	On-Premise Servers
实施与带教	Onboarding
自助上手	Self-serve
标准建区指导	Guided setup
可选专项实施	Optional rollout
专属实施与分岗带教	Dedicated rollout & training
常见计费问题	Billing FAQ
关于额度、单买、续费与开票的说明。	Details on Credits, à la carte skills, renewal, and invoicing.
1 Credit = ¥1.00 怎么扣减、有效期多久？	How are Credits (1 = ¥1.00) deducted and when do they expire?
套餐额度按月发放、当月有效（年付也是按月发放）。自充额度 ¥30 起充，1 个自然月内有效，系统优先扣最早到期的额度。	Plan Credits grant monthly and expire at month-end. Top-ups start at ¥30 (valid 1 calendar month). Soonest-expiring Credits deduct first.
只在 Sage Store 买单条工作流，能用 Sage App 吗？	Can I use Sage App if I only buy one workflow on Sage Store?
可以。免费下载 Sage App 就能使用已购能力，也能通过 API / MCP 接入其他工具。升级全量版时，剩余自充额度保留，当月单品费用按天折抵。	Yes—download the free App or call via API/MCP. Upgrading preserves top-up Credits and prorates active single-skill fees.
到期会自动续费或扣款吗？	Do plans auto-renew?
不会。所有版本均买一期用一期，到期不自动扣款；额度用完后任务暂停，充值后再继续。	No. Every term is prepaid with zero auto-charge; runs pause when Credits hit zero.
Teams 和 Enterprise 的额度池有什么区别？	How do Teams and Enterprise Credit pools differ?
Teams 按席位发放，支持加购团队共享额度。Enterprise 直接汇入企业共享池，由管理员统一分配，不扣员工个人账户。	Teams grants per seat plus optional shared top-ups. Enterprise pools everything centrally for admins.
私有化部署怎么评估和开通？	How does Private Deployment scoping work?
我们根据你的服务器环境、对接系统与团队规模制定方案。点击上方「预约评估」留下信息，1 个工作日内与你沟通。	We scope around your servers, integrations, and team size. Submit an assessment request for a 1-business-day reply.
支持对公转账、开票与退款吗？	Do you support wire transfers, invoicing, and refunds?
支持。深圳市众妙之门科技有限公司收款并按实付金额开票；付款 24 小时内未使用可全额退，年付可退未开始的整月。	Yes—invoices match actual paid amounts. Unused orders refund in full within 24h; annual plans refund unstarted full months.
需要企业对公合同转账、对接现有系统或评估私有化部署？	Need corporate invoicing, custom integrations, or private deployment?
预约企业评估 →	Book Enterprise Assessment →
Sage 0.3.0 · macOS（Apple Silicon 已公证开放下载）与 Windows 桌面客户端。	Sage 0.3.0 · Notarized macOS (Apple Silicon) and Windows desktop app.
macOS 客户端（Apple Silicon）	macOS App (Apple Silicon)
0.3.0 · 已公证	0.3.0 · Notarized
装好就有 53 位专家、94 份跨境技能和四个核算器。支持 Apple Silicon 芯片机型（Intel 暂不支持）。	Includes 53 specialists, 94 skills, and 4 local calculators. Requires Apple Silicon (Intel unsupported).
下载 Sage-0.3.0-arm64.dmg	Download Sage-0.3.0-arm64.dmg
查看安装指南	Install Guide
安装包 SHA-256 校验值与校验命令	SHA-256 Checksum & Verify Command
复制摘要	Copy Hash
复制命令	Copy Command
已复制 ✓	Copied ✓
Windows 客户端（64 位）	Windows App (64-bit)
暂未开放	Coming Soon
x64 架构	x64
三端权益互通	Unified Account
与 macOS 版共用同一套账号、53 位专家、94 份跨境技能和四个本地核算器，工作区数据与订阅权益跨端同步。	Shares the same account, 53 specialists, 94 skills, calculators, and synced workspace rights.
下载 Windows 版（暂未开放）	Windows (Coming Soon)
先用网页端体验	Try on Web First
这一版更新了什么	What's New in 0.3.0
新版桌面协同中枢	Redesigned Desktop Hub
任务、专家、知识和工具在一个窗口里。	Tasks, specialists, knowledge, and tools in one window.
53 位专家和 94 份技能	53 Specialists & 94 Skills
装好就有，按任务需要加载。	Built in and loaded dynamically per task.
四个核算器	4 Local Calculators
毛利与保本 ROAS、头程运费、Listing 合规、1688 阶梯报价。	Margin/ROAS, dim-weight freight, listing audit, and 1688 tiers.
接入 Sage Store	Sage Store Ready
Store 里选用的能力可以挂进工作区。	Mount workflows purchased from Sage Store into your workspace.
六层知识库	6-Layer Knowledge Base
按层管理权限，专家只读得到你有权看的资料。	Layered ACLs keep specialists within your authorized scope.
写回与更新更稳	Safer Writes & Updates
表格写回失败自动恢复，更新包校验通过才安装。	Atomic spreadsheet rollback and verified update packages.
安装前核对	Before You Install
系统要求	System Requirements
macOS 13 及以上（Apple Silicon）已开放下载；Intel 机型与 Windows 64 位客户端暂未开放。	macOS 13+ on Apple Silicon is available now; Intel and Windows x64 are coming soon.
首次打开	First Launch
被系统拦截时，到「系统设置 → 隐私与安全性」里选「仍要打开」。	If Gatekeeper prompts, choose Open Anyway in System Settings → Privacy & Security.
先看架构与编排	Explore Architecture
查看三端架构	View 3-Surface Architecture
查看编排流程 →	View Orchestration Flow →
想先了解多端协同与专家分工，	Want to explore multi-surface collaboration and specialist roles first? 
免费体验一次诊断	Run One Free Diagnostic
每个账号一次，在「VOC 机会洞察」和「Shopify 店铺诊断」里选一个。不用绑卡，不会转成付费。	One per account: choose VOC Insights or Shopify Audit. No card required, no auto-charge.
体验通道 01	Track 01
输入品牌 / 品类	Brand / Category
从公开用户评论与退货反馈中梳理高频痛点、使用情境、相反证据与待验证的改款建议。	Extract pain points, scenarios, counter-evidence, and testable product tweaks from public reviews.
体验通道 02	Track 02
输入公开店铺链接	Public Store URL
Shopify 店铺诊断	Shopify Store Audit
围绕公开首页、商品详情页、导航与结账前体验阻力，给出带出处的优先级改进清单。	Prioritized UX and conversion fixes across homepage, PDPs, nav, and checkout cues.
示例报告 · VOC 机会洞察（智能保温杯品类）	Sample Report · VOC Insights (Smart Tumbler)
示例报告 · Shopify 店铺诊断（公开页面）	Sample Report · Shopify Audit (Public Pages)
只读示例	Read-Only Sample
验证你的体验对象	Validate Your Target
先输入你想研究的品牌或品类。真实任务将在登录后锁定并启动，中途断开会恢复原任务。	Enter the brand or category to analyze. Sign in to lock and launch with resume support.
目标品牌或品类名称	Target Brand or Category
如：某户外保温杯品牌	e.g. Outdoor insulated tumbler brand
准备 Shopify 店铺公开链接	Enter a Public Shopify URL
仅审查可公开访问的首页、商品页与导航信息，不读取后台订单或广告成本。	Audits public storefront pages only—never reads private orders or ad spend.
Shopify 店铺公开 URL	Public Shopify URL
快速试填：	Quick fill:
校验对象并前往登录领取	Validate & Continue to Sign In
对比完整订阅方案	Compare Full Plans
对象已校验通过	Target Validated
前往登录领取 →	Sign In to Claim →
免费注册 →	Sign Up Free →
或先下载 Sage 桌面客户端	or download Sage Desktop
说明：公开页面观察不包含后台订单量、转化率、广告成本或实时库存。	Note: Public observations exclude private orders, CVR, ad spend, or live inventory.
一次资格 · 二选一	One Credit · Pick One
完整报告生成并能查看，才算用掉这一次。	Counts only after your full report renders.
不用绑卡	No Card Required
不需要银行卡，结束后自己决定是否订阅。	Decide later whether to subscribe.
正反依据并列	Balanced Evidence
每条结论附公开来源、观察时间和相反证据。	Every claim lists source, date, and counter-evidence.
体验场景选择	Select diagnostic track
快速试填示例	Quick-fill examples
请输入有效的 Shopify 店铺链接	Enter a valid Shopify store URL
请输入品牌或品类名称	Enter a brand or category name
请输入合法的公开域名链接（如 https://store.myshopify.com）	Enter a valid public URL (e.g. https://store.myshopify.com)
品牌或品类名称至少 2 个字符	Enter at least 2 characters
注册	Sign Up
使用 Google 登录	Continue with Google
使用 GitHub 登录	Continue with GitHub
使用 Google 注册	Sign up with Google
使用 GitHub 注册	Sign up with GitHub
或	or
选择登录或注册方式	Choose sign-in method
邮箱	Email
手机号	Phone
名字	First Name
请输入名字	First name
姓	Last Name
请输入姓氏	Last name
请输入个人或企业邮箱	name@company.com
中国大陆区号 +86	China country code +86
请输入 11 位中国大陆手机号	11-digit mainland mobile number
继 续	Continue
修改	Edit
邮箱验证码	Email Code
短信验证码	SMS Code
请输入 6 位验证码	6-digit code
重新发送	Resend
密码	Password
忘记密码？	Forgot password?
请输入登录密码	Enter password
显示或隐藏密码	Show or hide password
设置密码	Set Password
至少 8 位字符	At least 8 characters
登 录	Sign In
完成注册	Create Account
使用密码登录	Sign in with password
使用邮箱验证码登录	Sign in with email code
使用短信验证码登录	Sign in with SMS code
登录成功	Signed In
注册成功	Account Created
进入 Sage	Enter Sage
没有账号？	Don't have an account?
已有账号？	Already have an account?
立即注册	Sign Up
立即登录	Sign In
请输入邮箱地址	Please enter your email address
请输入有效的邮箱地址（如 name@company.com）	Enter a valid email (e.g. name@company.com)
请输入手机号	Please enter your phone number
请输入有效的 11 位中国大陆手机号	Enter a valid 11-digit mainland phone number
请先勾选同意服务条款和隐私政策	Please agree to the Terms and Privacy Policy
请输入 6 位数字验证码	Enter the 6-digit verification code
请设置至少 8 位字符的密码	Password must be at least 8 characters
密码长度至少 8 位	Password must be at least 8 characters
← 返回价格	← Back to Pricing
核对方案、席位和购买周期。买一期用一期，到期不自动续费。	Confirm plan, seats, and cycle. Prepaid term with zero auto-renewal.
个人版	Personal
人民币，含税	CNY, tax incl.
/ 月	/ mo
购买周期	Billing Cycle
切换购买周期	Switch billing cycle
按月	Monthly
按年	Annual
使用席位	Seats
每月 Sage Credits	Monthly Sage Credits
到期后	At Renewal
不自动续费，不自动扣款	No auto-renewal or auto-charge
支付方式	Payment Method
在线支付正在开通	Online checkout is opening soon
现在留下联系方式，开通当天通知你。	Leave your contact and we'll notify you on launch day.
手机号或邮箱	Phone or email
请填写手机号或邮箱。	Please enter a phone number or email.
开通时通知我	Notify Me
已记下	Saved
支付开通当天，我们按你留的联系方式通知你。	We'll message you the day online payment goes live.
更换联系方式	Change contact
支付宝	Alipay
微信支付	WeChat Pay
我已阅读并同意	I have read and agree to the 
和	 and 
确认并支付	Confirm & Pay
支付没有发起成功，请稍后再试或联系客服。	Payment could not start. Please retry or contact support.
收款方	Payee
退款	Refunds
付款 24 小时内未使用可全额退	Full refund within 24h if unused
发票	Invoicing
按实付金额开票	Issued for actual paid amount
企业对公签约不走在线支付。	Enterprise wire contracts skip online checkout.
加油包和扣减顺序见	Top-ups and deduction order on 
价格页 →	Pricing →
年付享 9 折	10% off annual
买一个月，用一个月	Pay monthly, zero commitment
单次线上最高支持 10,000 席，超出请预约企业评估	Max 10,000 seats online; contact Enterprise above that
个人信息	Profile
安全设置	Security
用量与账单	Usage & Billing
用量明细	Usage Detail
企业管理	Enterprise Admin
任务	Tasks
运行记录	Run History
待验收与申诉	Reviews & Appeals
账户中心导航	Account navigation
个人设置导航	Profile navigation
账单视图切换	Billing views
账单、Sage Credits 与开票记录归属当前验证的计费账户。	Bills, Credits, and invoices belong to your verified billing account.
查看价格方案	View Pricing
总览	Overview
订阅管理	Subscriptions
Credits 流水	Credit Ledger
订单记录	Orders
发票管理	Invoices
企业采购	Enterprise Procurement
账单总览	Billing Overview
未登录时不展示账户余额与订单数据。请验证身份后查看个人或企业计费账户。	Sign in to view balances, orders, and invoices.
账户资料仅在完成身份验证后展示。	Account details appear only after verification.
登录验证身份	Sign In to Verify
前往订阅与账单	Go to Billing
集中接收安全提醒、待审批确认卡与订单变动通知；每项待办仅提醒一次，收件与任务详情状态同步。	Central inbox for security alerts, approval cards, and billing events—synced once with task state.
待确认执行授权卡	Pending Approval Cards
涉及预算调整、改价、Listing 变更或草稿写回时集中提醒一次，点击直达对应任务确认节点。	One alert per budget, price, listing, or file-write gate linking straight to approval.
连接器与账户安全	Connectors & Security
SP-API / Shopify OAuth 令牌即将过期、异常同步中断或新设备登录时推送安全提示。	Alerts for expiring OAuth tokens, sync pauses, and new device sign-ins.
订单与额度提醒	Billing & Credit Alerts
订阅周期到期前、Sage Credits 低于安全阈值、发票开具完成或退款状态变动时同步告知。	Updates for renewals, low Credit thresholds, invoices, and refunds.
登录后同步你的待办与提醒	Sign In to Sync Your Alerts
未登录时不展示个人账户通知；验证身份后自动同步审批确认卡、连接器状态与额度变动。	Private alerts stay hidden until you verify your identity.
登录查看通知	Sign In for Alerts
文档中心 · Sage	Documentation · Sage
文档目录	Doc Directory
搜索文档	Search docs
搜索文档…	Search docs…
清空搜索	Clear search
站点导航	Site navigation
本页目录	On this page
本页内容	On this page
上下篇导航	Previous / Next
0 篇匹配结果	0 matching articles
快速开始	Getting Started
客户端与连接器	App & Connectors
AI 专家与组织	AI Team & Org
安全与授权	Security & Auth
经营场景与 Store	Scenarios & Store
企业工作区治理	Enterprise Governance
订阅与 Sage Credits	Billing & Credits
什么是 Sage	What Is Sage
了解 Sage 的产品组成、统一经营底座与使用边界。	Product architecture, shared data base, and operational boundaries.
适用人群与使用边界	Who It's For & Boundaries
标准产品与企业服务	Standard App vs Enterprise
注册与登录	Sign Up & Sign In
首次免费体验	First Free Trial
提交任务与开工确认卡	Submitting Tasks & Kickoff Cards
桌面客户端安装与公证校验	Desktop Install & Notarization
平台只读连接器接入	Read-Only Store Connectors
收件渠道与草稿分流	Inbox Triage & Drafts
本地资料导入与原声出处	Local Files & Citations
53 位 AI 专家编制与八大专业域	53 Specialists & 8 Domains
职责分离与交叉复核	Separation of Duties & Review
Agent、Skills 与 MCP 分工	Agents, Skills & MCP
成果版本、交接与常用流程	Versioning & Reusable Flows
关键行动写前确认与三级授权	Pre-Write Sign-Off & Auth Tiers
数据来源与访问范围	Data Sources & Scopes
数据处理、零训练承诺与记忆隔离	Zero-Training & Isolation
十类经营场景总览	10 Operating Scenarios
存量 GMV 增长	Existing GMV Growth
新品证据到商业验证	New Product Validation
供需补货与交付	Demand & Restock
新市场与合规上架	New Markets & Compliance
客户旅程与复购	Lifecycle & Retention
需求到数据产品与业务工具	Data Products & Tools
质量与店铺账号重大事件	Quality & Account Incidents
经营复盘与能力组合更新	Reviews & Playbook Updates
通过 API 和 MCP 使用 Store 能力	Store API & MCP Guide
账户安全与会话管理	Security & Sessions
成员角色、工作区隔离与真人席位	Roles, Isolation & Seats
工作区规则与知识中心	Workspace Rules & KB
管理员与财务权限分离	Admin vs Finance Roles
系统集成与专项实施	Integrations & Rollouts
部署方式与分步放权	Deployment & Phased Access
套餐与计费周期	Plans & Billing Cycles
Sage Credits 扣减、有效期与按需充值	Credits, Expiry & Top-Ups
余额不足与企业共享池	Zero Balance & Org Pools
改档与续购	Upgrades & Renewals
到期与续费	Expiration & Renewal
退款规则	Refund Policy
订单、发票与企业对公采购	Orders, Invoices & Wires
常见问题与状态排查	FAQ & Troubleshooting
当前浏览器未启用 JavaScript，仅展示文档概览；请启用 JavaScript 浏览完整目录与检索功能。	JavaScript is disabled—enable it to browse the full directory and search.
Sage 是面向跨境电商与出海品牌的 AI 经营协作系统。你用业务语言提出目标，由一位牵头专家按授权组织其他专业岗位、资料与工具，持续呈现依据、过程、结果与待你确认的事项。	Sage is an AI-native operations system for cross-border brands. State a goal in plain language; one accountable lead coordinates specialists, files, and tools with transparent evidence and approvals.
Sage 隐私政策	Sage Privacy Policy
一、适用范围	1. Scope
二、我们收集的信息与用途	2. Information We Collect
1. 浏览官网	2.1 Website Browsing
2. 咨询和演示	2.2 Inquiries & Demos
3. 注册与登录	2.3 Sign-Up & Sign-In
4. 账户资料	2.4 Account Profile
5. 账户安全	2.5 Security Logs
6. 企业账户	2.6 Enterprise Accounts
7. 使用 AI 服务	2.7 Using AI Services
8. 订阅与支付	2.8 Billing & Payments
9. 免费体验	2.9 Free Trial
10. 联系与通知	2.10 Support & Notices
三、Cookie 与本地存储	3. Cookies & Local Storage
四、委托处理、共享与第三方	4. Sharing & Processors
五、存储地点与保存期限	5. Storage & Retention
六、个人信息出境	6. Cross-Border Transfers
七、安全措施	7. Security Safeguards
八、你的权利	8. Your Rights
九、未成年人	9. Minors
十、AI 生成内容与自动化决策	10. AI Outputs & Decisions
十一、本政策的更新	11. Policy Updates
十二、联系我们	12. Contact Us
Sage 服务条款	Sage Terms of Service
一、服务内容	1. Services
二、账户注册与安全	2. Accounts & Security
三、使用规范	3. Acceptable Use
四、AI 生成内容	4. AI-Generated Content
五、授权执行与外部系统	5. Authorized External Actions
六、你的内容与知识产权	6. Your Content & IP
七、付费服务	7. Paid Services
八、免费体验	8. Free Trial
九、服务变更、中断与终止	9. Changes & Termination
十、责任限制	10. Limitation of Liability
十一、个人信息保护	11. Data Protection
十二、通知	12. Notices
十三、法律适用与争议解决	13. Governing Law
十四、其他	14. Miscellaneous
结合本季 Amazon 与独立站目标，梳理各业务线的资源优先级与关键阶段里程碑。	Align Q milestones and resource priorities across Amazon and DTC targets.
复盘上周经营偏差，拆分需要协同跟进的事项并列出核查依据与先后顺序。	Review last week’s variances, split follow-ups, and rank verification steps.
汇总近期欧美站点高赞与差评 VOC，提炼最值得优先改进的 3 个产品痛点与证据。	Summarize recent US/EU top and negative reviews into 3 prioritized product fixes.
基于当前库存周转与头程在途数据，测算未来 60 天安全补货区间与断货风险 SKU。	Estimate 60-day safe restock ranges and stockout-risk SKUs using inventory & inbound data.
对照竞品售价与历史转化，测算主推 SKU 的券后毛利底线并生成 Listing 优化稿。	Benchmark rivals and conversion to calculate net margin floors and draft Listing edits.
筛查近 30 天高耗低转广告词包，给出预算调优方案与可复用的达人筛选标准。	Flag 30-day high-spend low-CVR search terms and propose budget shifts plus creator criteria.
分类近期高频售后工单，区分物流与产品体验问题并给出有依据的回复与补救建议。	Classify top support tickets into logistics vs product issues with grounded recovery drafts.
核对本周期平台结算、退货及仓储扣费差异，输出带原始凭据定位的对账清单。	Reconcile payouts, returns, and storage fees into a receipt-linked variance sheet.
统一核心经营指标统计口径，核查同步链路状态并记录本次能力变更与验收结果。	Standardize core KPI definitions, verify sync health, and log capability changes.
体验版	Trial
免费壳层体验与单点能力承载	Free app shell & single-skill host
单席个人全量版	Full solo operator edition
进阶个人全量版	Advanced solo operator edition
高频重度个人旗舰版	Flagship heavy-use solo edition
成长型团队 · 3 席起	Growing teams · 3+ seats
多品牌企业 · 10 席起	Multi-brand · 10+ seats
大型企业与自有服务器	Large enterprises & on-premise
含一次性 10 Credits，无需绑卡	10 one-time Credits, no card needed
按服务器环境与对接系统范围评估	Scoped to servers & integrations
一次完整诊断体验	1 full diagnostic run
免费承载已购 Store 能力	Hosts purchased Store skills
到期不自动转付费	Never auto-converts to paid
包含 Sage Store 全部官方能力	All official Sage Store skills included
53 位 AI 专家在本机协同	53 AI specialists on desktop
含 1 个店铺接入与本地核算工具	1 store + local calculators
支持 API / MCP 调用与按需充值	API / MCP & pay-as-you-go top-ups
包含 Pro 全部权益与 Store 官方能力	Everything in Pro + Store skills
含 3 个店铺与 3 款 VOC 监测商品	3 stores & 3 VOC products
包含 Pro+ 全部权益与 Store 官方能力	Everything in Pro+ + Store skills
含 10 个店铺、15 款商品与自有模型密钥	10 stores, 15 SKUs & BYO key
多人接力协作，共享工作区规则	Multi-seat handoffs & shared rules
含 5 个店铺与每席 2 款监测商品	5 stores & 2 SKUs per seat
对外执行先确认，支持团队共享充值	Approval gates & shared top-ups
多品牌、多部门空间与权限隔离	Multi-brand & dept RBAC isolation
含 30 个店铺与 50 款监测商品	30 stores & 50 VOC products
接入飞书、企微审批与 90 天日志	Feishu/WeCom approvals & 90-day logs
企业共享额度池与对公增值税专票	Shared Credit pool & VAT invoicing
部署在企业自有服务器或专享云	Customer servers or dedicated cloud
业务数据与企业知识库留在内部	Data & KB stay inside your perimeter
对接现有店铺、ERP 与仓储系统	Connect stores, ERPs & WMS
包含团队带教与专属响应保障	Team onboarding & SLA support
当前预览环境未挂载本地 DMG 安装包（	Local DMG is not mounted in this preview (
），正式发布时将通过分发节点提供下载。你可先	); official builds ship via CDN. Try 
免费体验网页端诊断	the free web diagnostic
或查看	 or 
桌面安装指南	desktop install guide
签名校验完成后开放下载；当前可用网页端或	Opening after code signing; use web or 
个人与企业独立核算	Isolated personal & org billing
不自动扣费	Zero auto-charge
按月或按年	Monthly or annual
Sage Credits 加购与有效期	Credit Top-Ups & Expiry
先扣最早到期的	Soonest-expiring deducted first
可开票范围	Invoice eligibility
重发机制	Resend support
企业采购与对公签约	Enterprise Procurement & Wires
VOC 机会洞察	VOC Insights
准备 VOC 机会洞察对象	Set VOC Insights Target
输入品牌或品类名称。真实任务在验证身份后启动，不会自动转为付费。	Enter a brand or category. The run starts after sign-in and never converts to paid.
便携咖啡机	Portable coffee maker
智能宠物饮水机	Smart pet water fountain
高频痛点 · 样本占比 31%	Top Pain Point · 31% of sample
单手卡扣松动与渗漏反馈集中	Loose one-hand latch & leaking complaints
多条低星评论指出包内倾斜后渗水，主因集中在二段卡扣回弹公差；相反证据显示家庭桌面使用人群对该结构无明显抱怨。	Low-star reviews report leaks when tilted in bags due to two-stage latch rebound tolerance; counter-evidence shows desk users rarely report issues.
预期偏差 · 样本占比 18%	Expectation Gap · 18% of sample
电量显示在强光与低温下不易辨认	Battery display unreadable in sunlight & cold
户外通勤人群希望增大屏幕对比度并补充实体状态提示，而非仅靠顶部隐藏灯环。	Outdoor commuters want higher screen contrast and a physical status cue instead of a hidden top light ring.
待确认行动 · 经授权后再改	Pending Action · Approval Required
优先改版卡扣公差与详情页使用指引	Revise latch tolerance & PDP care guide
输出结构复核清单与详情页说明草稿，涉及供应商模具变更或线上商品页更新均需人工确认放行。	Outputs a tolerance checklist and PDP copy draft; tooling changes and live listing edits require human sign-off.
导航与转化 · 首页 / 集合页	Navigation & Conversion · Home / Collection
首屏价值主张清晰但缺乏场景筛选	Clear hero value prop, missing use-case filters
主视觉突出材质卖点，但新访客需 3 次点击才可按使用容量或配送区域筛选；建议增加 2 组轻筛选入口。	Hero highlights materials, yet new visitors need 3 clicks to filter by capacity or shipping region; add 2 lightweight filter pills.
信任信息 · 商品详情页	Trust Signals · PDP
退换与质保说明折叠过深	Returns & warranty buried too deep
欧洲站点访客在结账前高度关注 30 天退换与免税条款，当前仅存于页脚 FAQ，建议在加购按钮下方补充一行摘要。	EU shoppers look for 30-day returns and duty-free terms before checkout; currently buried in footer FAQ—add a one-line summary below Add to Cart.
证据边界 · 仅限公开面	Evidence Boundary · Public Pages Only
需授权只读连接器方可核对转化率	Read-only connector needed for conversion data
公开诊断不推断真实订单量或 ROAS；如进一步分析弃单与广告毛利，需单独完成后台只读连接授权。	Public audits never estimate real order volume or ROAS; analyzing abandoned carts or ad margin requires separate read-only backend authorization.
同一用户可拥有个人账户并加入企业账户，订阅、订单与 Sage Credits 严格隔离。	One user can hold a personal account and join an org; subscriptions, orders, and Sage Credits stay strictly isolated.
Sage Credits 用完任务会暂停，你加购后手动继续。	Runs pause when Sage Credits reach zero and resume manually after you top up.
登录查看账户数据	Sign in to view account data
阅读完整计费文档	Read full billing docs
查看当前档位、按月或按年的购买周期与已付服务截止日期。	View your current plan, monthly or annual term, and paid service end date.
买一期用一期，到期不自动续费，不自动扣款。	Pay per term—no auto-renewal and no automatic charges.
付款 24 小时内且没有使用可全额退；按年购买可退还未开始的整月。	Full refund within 24 hours if unused; annual plans refund unstarted full months.
1 Credit = ¥1.00。自充额度自付款起 1 个自然月有效，和套餐赠送额度分开计。	1 Credit = ¥1.00. Top-ups last 1 calendar month from payment and track separately from plan grants.
套餐赠送与自充额度按到期时间先后扣。Enterprise 与私有化部署采用全企共享池，不扣员工个人账户余额。	Soonest-expiring Credits deduct first. Enterprise and private deployments use a shared org pool, never personal balances.
到期与退款	Expiry & Refunds
套餐赠送额度按月发放、当月有效不结转，按年购买也是逐月发放。没用完的自充额度按比例退。	Plan grants issue monthly and do not roll over (including on annual terms). Unused top-ups refund pro-rata.
套餐发放、按需加购、任务结算与退款冻结来源独立记录，支持按批次核对。	Plan grants, top-ups, task settlements, and refund holds record separately for batch reconciliation.
零重复扣减	Zero double-charging
按任务实际消耗结算，不因重复回调事件二次扣减。	Billed on actual run usage; duplicate webhooks never charge twice.
查看明细	View ledger
请先登录后查看对应计费账户的完整流水。	Sign in to view the full ledger for this billing account.
订单创建不等于支付成功；支付中或状态未知时请查询原订单，勿重复付款。	Order creation does not confirm payment; check the original order if pending to avoid paying twice.
状态分离	Decoupled states
订单支付状态、权益开通状态与退款状态分别记录。	Payment, entitlement, and refund states are tracked independently.
记录留存	Record retention
依《电子商务法》等相关规定，交易记录不少于三年。	Transaction records are retained for at least 3 years under applicable e-commerce law.
支持从真实实付订单申请开票，填写抬头、税号与收票邮箱，审核开具后发送电子发票。	Request invoices from paid orders with company title, tax ID, and email; e-invoices send after review.
不含已退款金额与已开票部分；企业对公合同开票由财务审核处理。	Excludes refunded and already-invoiced amounts; enterprise contract invoices are processed by finance.
收票邮箱发送失败时支持重新发送，不会重复开具。	If delivery fails, you can resend the e-invoice without issuing a duplicate.
在线支付正在开通，渠道为支付宝和微信支付。企业可以对公签约。	Online payments (Alipay & WeChat Pay) are launching soon. Enterprises can pay via bank wire.
在线支付	Online payments
正在开通。开通前可在结账页留下联系方式，开通当天通知你。	Launching soon. Leave your contact on checkout to be notified on day one.
对公付款	Bank wire
企业合同客户走对公转账，按合同与实付开票。	Contract customers pay by bank transfer; invoices match contract and paid amounts.
Enterprise 10 席起，支持官网直接订阅或企业对公合同签约；私有化部署按范围单独评估。	Enterprise starts at 10 seats via online checkout or contract; private deployment is scoped separately.
签约与开通主体	Contracting entity
深圳市众妙之门科技有限公司提供合同签约、对公核验与发票开具；不启用自动续费，按合同续购。	Shenzhen Zhongmiao Zhimen Tech Co., Ltd. handles contracts, wire verification, and invoicing; zero auto-renewal.
登记企业评估	Request enterprise review
需要正式席位报价或专项实施方案，请到企业服务页留下系统与场景信息。	For formal seat quotes or custom rollout plans, share your stack and goals on the Enterprise page.
前往企业服务登记评估 →	Request Enterprise Review →
管理昵称、头像、联系方式与服务协议同意记录。	Manage display name, avatar, contact info, and service agreement records.
登录状态	Sign-in status
未登录（请先验证身份）	Signed out (verify identity first)
账户绑定	Linked accounts
支持邮箱 / 手机号 / Google 身份验证	Email, mobile, or Google verification supported
数据存储	Data residency
腾讯云上海地域（企业支持私有化）	Tencent Cloud Shanghai (private option for Enterprise)
协议版本	Agreement version
管理登录设备、会话下线、连接器授权与随时撤权。	Manage signed-in devices, session sign-out, connector scopes, and instant revocation.
活跃设备	Active devices
登录后可查看并手动踢出下线	Sign in to view and revoke active sessions
外部授权	External access
集中管理 SP-API / Shopify 只读连接范围	Manage SP-API / Shopify read-only scopes in one place
密码与验证	Password & verification
仅保存不可逆加密摘要	Only irreversible salted hashes are stored
异常提醒	Anomaly alerts
异地登录或权限变更即时记录通知	New-location sign-ins and scope changes notify immediately
用于将 Sage Store 工作流接入其他 AI 工具或内部系统。	Connect Sage Store workflows to external AI tools or internal systems.
密钥归属	Key ownership
严格绑定所在计费账户与 Sage Credits 余额	Bound strictly to the active billing account and Sage Credits balance
调用边界	Invocation boundary
遵循只读优先与写前单次确认原则	Read-only by default with one-time pre-write confirmation
安全轮换	Key rotation
登录后可创建、限制作用域与随时吊销	Sign in to create, scope, and revoke keys anytime
接入文档	Integration docs
支持 MCP 协议与标准 REST 调用	Supports MCP protocol and standard REST APIs
按任务与时间窗查看实际 Sage Credits 消耗。	Review actual Sage Credits usage by task and time window.
计量原则	Metering principle
按实际执行结算，防重复回调扣减	Metered on real execution; protected from duplicate webhooks
来源区分	Source tracking
订阅月度额度与加购批次分开记录	Monthly plan grants and top-up batches track separately
余额保护	Balance protection
额度耗尽即暂停，不产生超额账单	Runs pause at zero balance with zero overage charges
管理企业成员席位、角色权限与工作区规则。	Manage org seats, role permissions, and workspace policies.
成员权限	Member roles
编辑权与外部执行权分开，外部动作按确认卡单独授权	Editing and external execution are separate; writes need confirmation cards
空间隔离	Workspace isolation
支持按品牌、站点与角色隔离可见范围	Isolate visibility by brand, marketplace, and role
席位区分	Seat model
53 位 AI 专家不占真人席位	53 AI experts never count against human seats
查看历史任务执行状态、版本产物与外部回执。	Inspect past run statuses, versioned artifacts, and external receipts.
状态说明	Status labels
排队 / 进行中 / 待你处理 / 已暂停 / 已完成	Queued / Running / Needs Action / Paused / Completed
断点恢复	Resume support
网络中断后可从最近确认节点恢复	Resume from the latest confirmed step after network drops
结果核验	Receipt verification
外部动作以真实平台回执为准	External actions verify against real platform receipts
集中处理待确认验收的成果与异常复核申诉。	Review deliverables awaiting sign-off and exception appeals.
验收机制	Acceptance checks
按清单逐条附依据，全部满足后验收	Evidence maps item-by-item; approve once all checks pass
返工保留	Revision history
退回仅返工对应部分并保留历史版本	Rejections rework only affected items and keep prior versions
人工复核	Human review
涉及毛利底线与违规申诉强制人工签收	Margin-floor alerts and policy appeals require human sign-off`;
var EXACT_MAP=Object.create(null);
DICT_RAW.split("\n").forEach(function(line){var i=line.indexOf("\t");if(i>0)EXACT_MAP[line.slice(0,i)]=line.slice(i+1);});
DICT_RAW="";
var REGEX_MAP=[
[/^「(.+?)」已就绪。登录后锁定并启动本次体验，不自动转付费。$/,"\"$1\" is ready. Sign in to lock and start your trial—no auto-conversion to paid."],
[/^(\d+)\s*席合计\s*(¥[\d,]+)\s*\/\s*月$/,"$1 seats · $2 / mo"],
[/^(\d+)\s*席合计\s*(¥[\d,]+)\s*\/\s*年$/,"$1 seats · $2 / yr"],
[/^(\d+)\s*席起，已按\s*(\d+)\s*席计费$/,"Min $1 seats · billed for $2"],
[/^(\d+)\s*席\s*·\s*月含\s*([\d,]+)\s*Credits\s*·$/,"$1 seats · $2 Credits/mo ·"],
[/^约占月\s*GMV\s*([\d.]+%)$/,"~$1 of monthly GMV"],
[/^保本\s*ACoS\s*([\d.]+%)$/,"Break-even ACoS $1"],
[/^净利率\s*([\d.]+%)$/,"Net margin $1"],
[/^广告前毛利\s*([\d.]+%)$/,"Pre-ad margin $1"],
[/^采购\s*([\d.]+%)$/,"COGS $1"],
[/^平台\s*([\d.]+%)$/,"Fees $1"],
[/^退货\s*([\d.]+%)$/,"Returns $1"],
[/^广告\s*([\d.]+%)$/,"Ads $1"],
[/^净利\s*([\d.]+%)$/,"Net $1"],
[/^每月含\s*([\d,]+)\s*Credits（1 Credit = ¥1\.00）$/,"$1 Credits/mo (1 Credit = ¥1.00)"],
[/^¥([\d.]+)\s*万$/,function(_,n){return"¥"+(parseFloat(n)*10).toFixed(1)+"K";}],
[/^\$([\d,]+)\s*\/\s*月$/,"$$$1 / mo"],
[/^(¥[\d,]+)\s*\/\s*席\s*\/\s*月$/,"$1 / seat / mo"],
[/^(¥[\d,]+)\s*\/\s*席\s*\/\s*年$/,"$1 / seat / yr"],
[/^(¥[\d,]+)\s*\/\s*月$/,"$1 / mo"],
[/^(¥[\d,]+)\s*\/\s*年$/,"$1 / yr"],
[/^([\d,]+)\s*Credits\s*\/\s*月$/,"$1 Credits / mo"],
[/^年付\s*9\s*折\s*·\s*(¥[\d,]+)\s*\/\s*年$/,"10% off annual · $1 / yr"],
[/^年付买\s*10\s*送\s*2\s*·\s*(¥[\d,]+)\s*\/\s*席\s*\/\s*年$/,"Pay 10 get 12 · $1 / seat / yr"],
[/^(\d+)\s*席$/,"$1 seats"],
[/^第\s*(\d+)\s*步$/,"Step $1"],
[/^步骤\s*(\d+)$/,"Step $1"],
[/^(\d+)s\s*后重发$/,"Resend in $1s"],
[/^验证完成后将返回：(.+)$/,function(_,t){return"Redirects after sign-in to: "+translateStr(t);}],
[/^已向\s*(.+?)\s*发送\s*6\s*位(?:短信)?验证码（演示环境输入任意\s*6\s*位数字即可体验）$/,"6-digit code sent to $1 (enter any 6 digits in preview)"],
[/^正在连接\s*(.+?)\s*授权…$/,"Connecting to $1…"],
[/^已登记「(.+?)」（(.+?)），1 个工作日内联系你。$/,function(_,n,p){return'Registered "'+n+'" ('+translateStr(p)+"). We will reply within 1 business day.";}],
[/^预计约\s*(\d+)\s*秒$/,"~$1s est."],
[/^(\d+)\s*篇匹配结果$/,"$1 matching articles"],
[/^(.+?)\s*\((\d+)\)$/,function(m,l,n){return HAS_CJK.test(l)?translateStr(l)+" ("+n+")":m;}],
[/^(.+?)（(\d+)）$/,function(_,l,n){return translateStr(l)+" ("+n+")";}],
[/^([\d,]+)\s*条$/,"$1 items"],
[/^([\d,]+)\s*单$/,"$1 orders"],
[/^([\d,]+)\s*人$/,"$1 people"]
];
var ORIG_TEXT=new WeakMap(),LAST_TEXT=new WeakMap(),ORIG_ATTR=new WeakMap(),LAST_ATTR=new WeakMap();
var currentLang=detectInitialLang(),observer=null,mutTimer=null,applying=false;
function detectInitialLang(){
try{var q=new URLSearchParams(window.location.search).get("lang");if(q==="en"||q==="zh")return q;var s=window.localStorage.getItem(STORAGE_KEY);if(s==="en"||s==="zh")return s;}catch(_){}
return"zh";
}
function translateStr(raw){
if(!raw||!HAS_CJK.test(raw))return raw;
var lead=raw.match(/^\s*/)[0],trail=raw.match(/\s*$/)[0],tr=raw.slice(lead.length,raw.length-trail.length).replace(/\s+/g," ");
if(!tr)return raw;
if(EXACT_MAP[tr])return lead+EXACT_MAP[tr]+trail;
for(var i=0;i<REGEX_MAP.length;i++){if(REGEX_MAP[i][0].test(tr))return lead+tr.replace(REGEX_MAP[i][0],REGEX_MAP[i][1])+trail;}
return raw;
}
function t(zh,en){return currentLang==="en"?(en!==undefined?en:translateStr(zh)):zh;}
function shouldSkipNode(node){
var el=node.nodeType===1?node:node.parentElement;
while(el){if(SKIP_TAGS[el.tagName])return true;if(el.hasAttribute&&(el.hasAttribute("data-lang-toggle")||el.hasAttribute("data-lang-opt")||el.hasAttribute("data-lang-label")||el.hasAttribute("data-i18n-skip")))return true;el=el.parentElement;}
return false;
}
function applyTextNode(node,lang){
if(shouldSkipNode(node))return;
var cur=node.nodeValue;if(!cur)return;
if(lang==="en"){
if(!ORIG_TEXT.has(node)){if(!HAS_CJK.test(cur))return;ORIG_TEXT.set(node,cur);}
else if(LAST_TEXT.get(node)!==cur&&HAS_CJK.test(cur)){ORIG_TEXT.set(node,cur);}
var orig=ORIG_TEXT.get(node),next=translateStr(orig);
if(next!==orig){if(node.nodeValue!==next)node.nodeValue=next;LAST_TEXT.set(node,next);}
}else if(ORIG_TEXT.has(node)){
var r=ORIG_TEXT.get(node);if(node.nodeValue!==r)node.nodeValue=r;LAST_TEXT.delete(node);
}
}
function applyElementAttrs(el,lang){
if(!el||el.nodeType!==1||SKIP_TAGS[el.tagName])return;
if(el.hasAttribute("data-lang-toggle")||el.hasAttribute("data-i18n-skip"))return;
for(var i=0;i<ATTRS.length;i++){
var name=ATTRS[i];if(!el.hasAttribute(name))continue;
var cur=el.getAttribute(name),map=ORIG_ATTR.get(el),lmap=LAST_ATTR.get(el);
if(lang==="en"){
if(!map){map={};ORIG_ATTR.set(el,map);}
if(!lmap){lmap={};LAST_ATTR.set(el,lmap);}
if(!(name in map)){if(!HAS_CJK.test(cur))continue;map[name]=cur;}
else if(lmap[name]!==cur&&HAS_CJK.test(cur)){map[name]=cur;}
var next=translateStr(map[name]);
if(next!==map[name]&&cur!==next)el.setAttribute(name,next);
lmap[name]=next;
}else if(map&&(name in map)){
if(cur!==map[name])el.setAttribute(name,map[name]);
if(lmap)delete lmap[name];
}
}
}
function syncTitle(lang){
var cur=document.title;
if(!ORIG_TEXT.has(document)){if(HAS_CJK.test(cur))ORIG_TEXT.set(document,cur);}
else if(LAST_TEXT.get(document)!==cur&&HAS_CJK.test(cur)){ORIG_TEXT.set(document,cur);}
var orig=ORIG_TEXT.get(document)||cur;
if(lang==="en"){var next=TITLE_MAP[orig]||translateStr(orig);if(document.title!==next)document.title=next;LAST_TEXT.set(document,next);}
else if(ORIG_TEXT.has(document)){if(document.title!==orig)document.title=orig;LAST_TEXT.delete(document);}
}
function syncToggleButtons(lang){
var btns=document.querySelectorAll("[data-lang-toggle]");
for(var i=0;i<btns.length;i++){
var b=btns[i];b.setAttribute("aria-label",lang==="zh"?"Switch to English":"切换为中文");
var lbl=b.querySelector("[data-lang-label]");
if(lbl)lbl.textContent=lang==="zh"?"中文":"EN";
var opts=b.querySelectorAll("[data-lang-opt]");
for(var j=0;j<opts.length;j++)opts[j].classList.toggle("is-active",opts[j].getAttribute("data-lang-opt")===lang);
}
}
function walkAndApply(root,lang){
if(!root)return;
if(root.nodeType===3){applyTextNode(root,lang);return;}
if(root.nodeType!==1&&root.nodeType!==9)return;
if(root.nodeType===1)applyElementAttrs(root,lang);
var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT,null),n;
while((n=w.nextNode())){if(n.nodeType===3)applyTextNode(n,lang);else applyElementAttrs(n,lang);}
}
function disconnectObserver(){if(observer)observer.disconnect();}
function connectObserver(){
if(currentLang!=="en"||!document.body||typeof MutationObserver==="undefined")return;
if(!observer){observer=new MutationObserver(function(){if(applying||currentLang!=="en")return;clearTimeout(mutTimer);mutTimer=setTimeout(function(){if(currentLang==="en")apply(document.body);},40);});}
observer.observe(document.body,{childList:true,subtree:true,characterData:true});
}
function apply(root){
applying=true;disconnectObserver();
try{document.documentElement.lang=currentLang==="en"?"en":"zh-CN";syncTitle(currentLang);syncToggleButtons(currentLang);if(document.body)walkAndApply(root||document.body,currentLang);}
finally{applying=false;if(currentLang==="en")connectObserver();}
}
function setLang(next){
var lang=next==="en"?"en":"zh";currentLang=lang;
try{window.localStorage.setItem(STORAGE_KEY,lang);}catch(_){}
if(lang==="zh"){clearTimeout(mutTimer);disconnectObserver();}
apply(document.body);
window.dispatchEvent(new CustomEvent("sage:lang-change",{detail:{lang:lang}}));
return lang;
}
function toggle(){return setLang(currentLang==="en"?"zh":"en");}
function getLang(){return currentLang;}
document.addEventListener("click",function(e){
if(e._sageLangHandled)return;
var target=e.target&&e.target.closest?e.target.closest("[data-lang-toggle]"):null;
if(!target)return;
e._sageLangHandled=true;toggle();
});
window.SageI18n={getLang:getLang,setLang:setLang,toggle:toggle,apply:apply,t:t};
function init(){document.documentElement.lang=currentLang==="en"?"en":"zh-CN";syncToggleButtons(currentLang);if(currentLang==="en")apply(document.body);}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
