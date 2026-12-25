# Sage 官网持续进化台账（Evolution Backlog）

> 配套宪法：[EVOLUTION_PROTOCOL.md](./EVOLUTION_PROTOCOL.md)  
> 线上预览根地址：https://lillian-maker.github.io/sage-homepage/  
> 最近巡检基线：`2026-12-25`（Round 01 六维实机审计，覆盖 `1440×900` / `1024×800` / `390×844`）

---

## 1. Frozen & Protected Baseline（已定稿受保护资产清单）

以下资产已通过核准并上线，后续轮次**严禁破坏或擅自回退**：

- **首页首屏深空宇宙视觉与 3D Earth**：`src/components/sections/hero-globe.tsx`（含缓存命中时的 TDZ 防护 `b1f4a4e`）、双行 H1、按钮体系与底部开放协作条。
- **全站顶栏「产品 ∨」下拉规则**：仅 `Sage App` 可点击跳转；`Sage Store` 与 6 款网页工作台（不含“AIGC内容创作”）严格不可点击；`>= 920px` 保持完整横向导航不折叠。
- **`pages/team.html` 三栏桌面工作台 + 三张全宽矢量图谱**：左导航 / 中 4 列编排 DAG（含真实头像与文件修改稿 Diff 授权卡） / 右 5 步竖向汇报轨；下方 `01 专家图谱`、`02 技能图谱`、`03 知识图谱` 全宽开放瓷白矢量图谱；无 `重播` 按钮、无两字花名、无工程黑话。
- **`pages/enterprise.html` 精密分层隔离内核舱与无报价双轨路径**：首屏居中 H1 零眉标、无首屏 `预约评估` 按钮、中央隔离内核舱（零万花尺旋转圈）、4 项企业审计要素补全、全页无具体价格数字。
- **`pages/pricing.html` 中性 Pro 档与外置年付徽章**：Pro 档无特殊染色高亮；分段切换器内部仅纯净 `按月计费 | 按年计费`，优惠胶囊外置右侧；年付规则精准落位于对应卡片说明行。
- **`pages/auth.html` Qoder 对标独立登录注册流**：纯白居中无营销顶底栏、`+86` 国内手机号与邮箱双通道、SMS 60s 倒计时与 basePath 安全回跳（`5167702`）。
- **页脚合规信息与双路径 CI/CD**：`隐私政策 · 服务条款 · © 2026 深圳市众妙之门科技有限公司 · 粤ICP备2026173751号`；`next.config.ts` 动态 `PAGES_BASE_PATH` + `.github/workflows/deploy-pages.yml`。

---

## 2. Completed Evolution Rounds（已完成进化轮次）

| 轮次 | 级别 | 单点切口名称 | 涉及文件 | Commit SHA | 线上直达预览 | 核心收益 |
| --- | --- | --- | --- | --- | --- | --- |
| **Round 01** | `L0` | 建立持续进化协议 + `download.html` 双卡多视口基线对齐、子路径 DMG 链接修复与校验命令一键复制 | `docs/EVOLUTION_PROTOCOL.md`, `docs/EVOLUTION_BACKLOG.md`, `AGENTS.md`, `public/pages/download.html` | `feat(evolve-r01)` · 2026-12-25 | https://lillian-maker.github.io/sage-homepage/pages/download.html#main | 消除 `1024×800` 左卡徽章折行、元数据折行与右卡按钮换行造成的基线错位（卡片高差 `0px`、按钮顶边差 `0px`、卡高 `404.3px → 310.5px`）；修复全站最后 1 处根相对路径 `/downloads/...` 兼容 `/sage-homepage/` 子路径；`390×844` 移动端按钮等宽铺满（`300px`）；校验命令补齐一键复制反馈（`已复制 ✓`） |

---

## 3. Next-Round Ranked Proposals [A / B / C]（待拍板高 ROI 提案池）

按 `ROI = (用户感知度 × 商业信任/转化增益) ÷ 回归风险` 排序：

### 推荐队列（Round 02 候选）

- **`A`（总监首选推荐 · `[L0]`）`docs.html` 移动端表格裁切修复与宽表滚动柔光提示**
  - **巡检证据**：`390×844` 下 `docs-articles` 表格容器因 `min-width: 480px` 造成 2 列表格实际溢出 `132px`（`wrapW: 350`, `tblW: 480`），右侧文字在无滚动提示下直接被裁断。
  - **预期收益 & 涉及页面**：2 列表格在移动端改为自适应折行无裁切，3+ 列宽表附右侧柔光渐隐滚动提示与阅读锚点微打磨，不改动桌面端版式与文案。涉及：`public/pages/docs.html`。

- **`B`（`[L0]`）`enterprise.html` 视觉去杂色精修与控制台四维切换阻尼打磨**
  - **巡检证据**：首屏右侧第 4 张卡 `开放 API / MCP` 存在孤立绿点（`.en-hc-dot.is-green`），深色控制台状态点亦使用绿色 `#6cc5a3`，与灰钢蓝白名单存在轻微视觉噪点；控制台切换尚缺交叉淡入与指示滑移。
  - **预期收益 & 涉及页面**：收敛孤立绿点至原厂灰钢蓝 / 银白光学色阶，提升企业架构图的Apple/Linear级克制统一感；补齐控制台四维切换丝滑过渡。涉及：`public/pages/enterprise.html`。

- **`C`（`[L1]`）`pricing.html → checkout.html` 计费切换与席位增减保焦点无缝升级**
  - **巡检证据**：当前点击席位 `+/-` 或切换 `按月计费 / 按年计费` 时整块执行 `grid.innerHTML = ...`，导致键盘焦点丢失且价格数字生硬跳变；从 `checkout.html` 返回修改时参数回带体验待打磨。
  - **预期收益 & 涉及页面**：升级为保焦点局部 DOM 更新 + 轻量数值平滑过渡 + 结账页返回参数无损回填，显著提升付费决策路径质感与无障碍体验。涉及：`public/pages/pricing.html`、`public/pages/checkout.html`。

### 储备队列（Backlog）

- **`D`（`[L0]`）首页首屏以下 10 张人像图加载优化**：Round 01 实测首页 `y > 1200px` 处有 10 张图片未设 `loading="lazy"` 与 `decoding="async"`，优化后可进一步降低首屏带宽竞争。涉及：`src/components/sections/`。
- **`E`（`[L0]`）历史校验脚本对齐**：`scripts/verify-team-upgrade.mjs` 仍断言三栏桌面工作台重构前的旧版 `team.html` 选择器，待更新以重新纳入全自动门禁。涉及：`scripts/verify-team-upgrade.mjs`。

---

## 4. Rejected / Deferred Ideas（已否决或暂缓项，严禁反复重提）

- **棋盘格 / 点阵工程背景、框套框 Visio 线条、万花尺旋转圆环**：用户已明确否定，违背呼吸感与纯净配色红线。
- **在 `macOS 客户端` 卡片内混放 `Windows` 下载按钮**：已改为左右对称双卡独立呈现（左 macOS / 右 Windows 暂未开放）。
- **`live-experience-section.tsx` 红色/粉红风险警告底色**：已彻底回归瓷白与灰钢蓝中性体系。
- **`team.html` 右上角「重播」按钮、假人「交付归档」节点与两字专家花名**：已彻底移除。
- **`AI 团队` / `企业服务` / `价格` 三页 H1 上方眉标小字与内部工程黑话**：严禁回流。
- **在 `按月计费 | 按年计费` 分段按钮内部塞入长促销文案**：已定稿外置轻巧徽章。
