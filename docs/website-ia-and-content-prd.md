# Sage Official Website v2.0 — Information Architecture, Navigation & Subpage Content PRD

## 1. Product Truth Baseline (Single Source of Truth)

All homepage screens, global navigation panels, and subpages share a single verified business baseline aligned with the finalized homepage (`/index.html`):

### 1.1 四端一底座（Product Ecosystem）
- **Sage App（日常工作台）**：承接目标拆解、53 位专家协同、审批与复盘，是团队日常任务编排中枢。
- **管理驾驶舱（经营总览）**：**总览跨站营收利润、库存与口碑，经营异常直达一线**。
- **单项工具（专岗工具）**：内容创作、广告投放、独立站运营与内容审计四类深度作业入口。
- **Sage Store（能力商店）**：按工作流单买，支持 Sage App 和 API 接入其他 AI。
- **统一经营数据与权限底座**：同口径供数、任务编排与留痕、写前确认，一次权益全端互通。

> **术语红线**：全站禁止使用已淘汰标签（`全局统筹`、`全端共用 · 不单卖`），禁止出现内部工程/调试术语（如 `sha256`、`Policy Gate`、`CGOv`、`DRAFT-only`、`完整功能演示（含推算表）`、`纯真实数据模式`），禁止出现 Emoji 伪图标、占位文案（`Lorem ipsum`、`TODO`、`敬请期待`）及任何内部开发进度标记。

### 1.2 组织与经营场景规模
- **53 位 AI 专家**：按 `牵头`、`协作`、`独立复核` 三类职责协作交付，覆盖真实人名代号与岗位头像（`assets/people/AGT-*.webp`）。
- **10 大核心经营场景**：覆盖跨境出海 **52 项细分业务、117 项实际工作**（适用平台：通用、Shopify、Amazon、TikTok Shop、多平台）。

### 1.3 三大治理护栏
1. **执行前你来确认**：调价、改预算、发品或替换线上素材前自动拦截，未经人工确认 0 写入。
2. **原声与反证并列**：正反依据同屏呈现，附原始评论、工单与经营数据来源，留痕不可删改。
3. **14 天利润回执**：按真实回款、头程运费与退货率复盘净贡献，并把验证有效的规则沉淀至团队模板。

### 1.4 三种部署形态
- **托管版**：开箱即用，自动托管运维。
- **单机版**：本地桌面运行，数据留存本机。
- **私有化**：部署于企业自有服务器，支持多站点与 ERP 联合对接验收。

---

## 2. Global Navigation & Conversion Architecture

### 2.1 顶栏一级导航（5 Pillars + Instant Conversion）
- **左侧品牌**：`Sage` 徽标（深空底使用 `sage-logo-website.svg`，浅瓷白底使用 `sage-logo-product.svg`）。
- **居中 5 大一级支柱**：`产品 ∨` · `AI 团队` · `企业服务` · `价格` · `文档`（当前页面自动高亮 `aria-current="page"`）。
- **右侧即时转化动作**（全站首屏立即可见，无须滚至页脚）：
  1. `登录`（轻量纯文本链接 → `auth.html?return=...`）
  2. `免费体验`（线框/浅银次按钮 → `trial.html`）
  3. `下载 Sage`（原厂灰钢蓝实心主按钮 → `download.html`）

### 2.2 `产品 ∨` 双栏 Mega-Dropdown
- **左栏（四端协同矩阵）**：`Sage App · 日常工作台`、`管理驾驶舱 · 经营总览`、`单项工具 · 专岗工具`、`Sage Store · 能力商店`。
- **右栏（高频经营场景直达）**：
  - `新市场进入与上架` → `pages/team.html?scenario=market-entry`
  - `缺货补货与扩量协同` → `pages/team.html?scenario=supply-replenishment`
  - `客户声音与老品改良` → `pages/team.html?scenario=voc-quality`
  - `多平台利润与合规复盘` → `pages/team.html?scenario=finance-compliance`
  - 底部直达链接：`浏览全部十大场景与 53 位专家 →`（`pages/team.html#catalog`）
- **通栏底部底座条**：`统一经营数据与权限底座（一次权益全端互通）` + `了解企业部署与安全边界 →`（`pages/enterprise.html`）。

### 2.3 企业级四列页脚（Global Enterprise Footer）
- **左区**：`Sage` 品牌标识 + `AI 专家协同，立足真实经营。`
- **右区四列**：
  1. `产品与终端`：Sage App / 管理驾驶舱 / 单项工具 / Sage Store
  2. `场景与 AI 团队`：AI 团队总览 / 新市场与开店 / 缺货与扩量协同 / 客户声音与改款
  3. `方案与定价`：价格方案 / 订阅与账单 / 企业服务 / 企业专项试点
  4. `资源与支持`：文档中心 / 下载 Sage / 免费体验 / 账号登录
- **底部合规栏**：`隐私政策` · `服务条款` · `© 2026 深圳市众妙之门科技有限公司` · `粤ICP备2026173751号`。

---

## 3. Subpage Blueprints & Commercial Copy Specifications

### 3.1 `pages/team.html` — AI 团队
- **首屏（Dark `#050811`）**：H1 `53 位 AI 专家，按十大经营场景协同编排`；副标说明 `牵头`、`协作`、`独立复核` 分工机制与跨平台覆盖；首屏双 CTA（`免费体验` / `下载 Sage`）+ 4 项关键指标（`53 位 AI 专家`、`10 大核心场景`、`52 项细分业务`、`117 项实际工作`）。
- **核心交互区（`#catalog`）**：按 **十大场景下拉/快捷切换 + 职责筛选（全部 / 牵头 / 协作 / 独立复核） + 平台筛选（全部 / 通用 / Shopify / Amazon / TikTok Shop / 多平台） + 实时关键词检索** 动态过滤真实专家工位卡、头像、职责、典型交付物与复核边界（支持 URL `?scenario=...` 直达）。
- **交叉复核实录（`#governance`）**：采用原厂灰钢蓝 vs 中性冷灰对照排版（禁用大面积红绿块），展示“单一工具误判 vs 多专家联合核算”的典型决策落差（现货仅余 6 天 vs ROI 4.8 扩量；1,840 条评论退货归因改款）。
- **交付资产与 App 衔接（`#collaboration` / `#assets` / `#in-app`）**：说明草稿、核查单与复盘回执如何自动回流 Sage App，并在底部衔接转化收口。

### 3.2 `pages/enterprise.html` — 企业服务
- **首屏（Dark `#050811`）**：H1 `企业级数据主权与受控执行架构`；副标强调只读供数、关键动作写前确认、全链路留痕与私有化部署能力；双 CTA（`预约企业专项试点` / `了解标准启用`）。
- **部署架构对比矩阵（`托管版 / 单机版 / 私有化`）**：交互切换 + 完整规格表（数据落盘位置、网络隔离、站点与 ERP 联调、更新运维、权限审计、适用团队规模），支持 `?path=product` / `?path=fde` 联动预选。
- **四层安全与治理边界（`#collaboration`）**：① 只读授权供数；② 写前人工确认（未经确认 0 写入）；③ 正反原声与不可删改留痕；④ 脱敏测试环境 90 天内清除。
- **4 步专项试点交付路径 + 立体预约表单舱（`#cooperation` / `#standard` / `#pilot`）**：根据 URL hash `#standard` 或 `#pilot` 自动预选合作意向，提供公司、联系人、手机号、工作邮箱、业务目标校验与提交反馈。

### 3.3 `pages/pricing.html` — 价格方案
- **首屏（Porcelain `#FFFFFF`）**：H1 `一次权益全端互通，按真实业务弹性扩展`；副标 `共享统一经营数据与权限底座`；`按月 / 按年（省 20%）` 周期切换；3 档版本卡片（`个人专业版`、`成长团队版`、`企业定制版`），每张卡首屏均带明确转化 CTA。
- **全功能细项分组对比表（`#compare`）**：覆盖四端终端权限、AI 专家编排数量、治理与审批边界、数据部署形态、服务与支持响应。
- **Sage Store 与 Credits 透明账单（`#credits`）**：说明“按工作流单买，支持 Sage App 与 API 接入其他 AI”，立项先预估、确认开工后按实扣减、逐笔明细可查。
- **采购与计费 FAQ 手风琴（`#faq`）**：覆盖发票开具、团队增减席位、单机/私有化报价、数据留存与取消策略。

### 3.4 `pages/billing.html` — 订阅与账单
- **首屏（Porcelain `#FFFFFF`）**：H1 `订阅权益与 Credits 用量透明中心`；首屏展示当前权益结构说明及快捷入口（`查看价格方案` / `确认或升级方案`）。
- **交互式 Credits 业务量估算器（`#credits`）**：调节“月度经营任务量 / 商品合规审校批次 / VOC 评论归因规模”，实时测算月度推荐 Credits 区间与适用版本。
- **计费闭环 4 步说明（`#rules`）**：立项预估 → 人工确认开工 → 按实消耗记账 → 14 天利润回执对照。
- **企业结算、对公转账与发票规范（`#invoice`）**：专票/普票、季度与年度采购、账单导出与异常复核说明。

### 3.5 `pages/download.html` — 下载 Sage
- **首屏（Dark `#050811`）**：H1 `下载 Sage 桌面客户端`；零滚动直接呈现 **macOS（Apple Silicon）**、**macOS（Intel）** 与 **Windows（x64）** 架构切换与一键下载卡片（含版本号、系统要求、文件大小与安装指引），同时保留 `免费体验` 网页入口。
- **四端协同工作台预览（`#workspace`）**：展示 Sage App、管理驾驶舱、单项工具与 Sage Store 如何围绕同一本数据协同流转。
- **单机版与托管版数据模式对照 + 3 步快速启用（`#quickstart`）**：安装登录 → 只读连接站点 → 发起首个经营任务并核验写前确认。

### 3.6 `pages/trial.html` — 免费体验
- **首屏（Porcelain `#FFFFFF`）**：H1 `无需安装，即刻体验真实经营协同`；提供两条自解释商业入口：**精选跨境经营实景即刻体验** 与 **预约自有站点脱敏数据实测**（严禁内部工程模式术语）。
- **交互式三场景演练台（`#walkthrough`）**：切换三大真实经营场景（`美站现货紧缺与扩量协同` / `1,840 条评论与退货归因改款` / `德国站新品合规预检与上架`），按 **1. 目标拆解与专家组队 → 2. 写前拦截与本人放行 → 3. 14 天利润回执复盘** 逐帧体验，支持点击 `[模拟本人确认放行]` 真实翻转状态。
- **预约自有站点脱敏数据实测（`#sandbox-booking`）**：轻量预约引导卡片直连企业试点表单与下载入口。

### 3.7 `pages/docs.html` — 文档中心
- **Stripe/Linear Docs 级布局**：顶部即时关键字搜索（`#sd-search`）+ 3 张「5 分钟快速上手」导览卡（首屏可见 CTA）+ 左侧分类目录树（`快速上手与四端架构`、`平台只读连接器配置`、`写前确认与权限边界`、`十大场景与 53 位专家调用`、`Sage Store 与 API / MCP 接入`、`订阅账单与安全合规`）+ 右侧结构化正文与代码/配置片段。
- 支持 URL `?article=...` 深链与历史 `#doc-readable-*` 锚点兼容。

### 3.8 `pages/product.html`、`pages/checkout.html`、`pages/auth.html`、`pages/privacy.html`、`pages/terms.html`、`pages/profile.html`、`pages/notifications.html`
- 所有辅助页均统一挂载 `sage-ds-v2.css` 与 `sage-shell-v2.js`（共享相同顶栏 Mega-Dropdown、右侧转化三入口与四列页脚），确保全站零视觉断层、零死链、零简陋占位页。
