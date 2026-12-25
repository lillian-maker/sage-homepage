# Sage 官网持续进化台账（Evolution Backlog）

> 配套宪法：[EVOLUTION_PROTOCOL.md](./EVOLUTION_PROTOCOL.md)  
> 线上预览根地址：https://lillian-maker.github.io/sage-homepage/  
> 最近巡检基线：`2026-12-25`（Round 02 已闭环，覆盖 `1440×900` / `1024×800` / `390×844`）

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
| **Round 02** | `L0+L1` | `A+B+C` 并行闭环：`docs.html` 移动端表格自适应与宽表柔光滚动提示 + `enterprise.html` 视觉去杂色与控制台四维滑移指示/ARIA + `pricing.html → checkout.html` 保焦点局部更新与返回参数无损回带 | `public/pages/docs.html`, `public/pages/enterprise.html`, `public/pages/pricing.html`, `public/pages/checkout.html`, `docs/EVOLUTION_BACKLOG.md` | `feat(evolve-r02)` · 2026-12-25 | [docs](https://lillian-maker.github.io/sage-homepage/pages/docs.html) · [enterprise](https://lillian-maker.github.io/sage-homepage/pages/enterprise.html) · [pricing](https://lillian-maker.github.io/sage-homepage/pages/pricing.html) · [checkout](https://lillian-maker.github.io/sage-homepage/pages/checkout.html?plan=enterprise&cycle=annual&seats=15) | **A**：`390×844` 下 `what-is-sage` 2 列表格 `0px` 溢出/0 裁切（`scrollW=348, clientW=348`），`plans`/`credits` 宽表初态右侧柔光渐隐+滑动提示可见、滑到底自动消失，TOC 平滑锚点滚动；**B**：移除全部绿色杂点（`#2c7a5f` / `#6cc5a3` / `is-green` 归零），8 张节点统一灰钢蓝，深色控制台状态点统一银蓝 `#9fc2eb`，新增 280ms 滑移指示条 `.en-con-indicator`（`1440`/`1024` 纵向、`390` 横向）+ 220ms 内容淡入 + `role="tab"`/方向键导航，`#en-security` `bottomDiffPx=0`；**C**：`pricing.html` 改为一次构建+局部更新，点击/Enter 增减席位与切换周期保焦点不丢（`activeElement` 精确留存）+ 220ms 数值微过渡，`checkout.html` 最小席位禁用 `−` 按钮并修复 `#ck-back` 回带 `entSeats`，实测 `Enterprise 12 → 15` 返回后 `cycle=annual, entSeats=15, teamsSeats=3` 不被覆盖 |

---

## 3. Next-Round Ranked Proposals [A / B / C]（待拍板高 ROI 提案池）

按 `ROI = (用户感知度 × 商业信任/转化增益) ÷ 回归风险` 排序：

### 推荐队列（Round 03 候选）

- **`A`（总监首选推荐 · `[L0]`）首页首屏以下 10 张人像图加载优化**
  - **巡检证据**：Round 01 实测首页 `y > 1200px` 处有 10 张图片未设 `loading="lazy"` 与 `decoding="async"`，首屏带宽与解码存在不必要竞争。
  - **预期收益 & 涉及页面**：为首屏以下 10 张图片补齐 `loading="lazy"` 与 `decoding="async"`，不改动首屏与排版，降低首屏资源竞争、提升加载体验。涉及：`src/components/sections/`。

- **`B`（`[L0]`）对齐 `scripts/verify-team-upgrade.mjs` 至三栏桌面工作台 `team.html`**
  - **巡检证据**：历史校验脚本 `scripts/verify-team-upgrade.mjs` 仍断言三栏桌面工作台重构前的旧版 `team.html` 选择器，尚未重新纳入自动门禁。
  - **预期收益 & 涉及页面**：同步更新脚本选择器与断言以匹配现行三栏桌面工作台 + 3 张全宽瓷白矢量图谱，恢复全量自动回归覆盖。涉及：`scripts/verify-team-upgrade.mjs`。

- **`C`（`[L1]`）`trial.html` 交互诊断体验与结果承接打磨**
  - **巡检证据**：诊断试用页作为冷启动转化的重要触点，交互步骤反馈与诊断结果向 `download.html` / `pricing.html` / `auth.html` 的承接路径仍有体验打磨空间。
  - **预期收益 & 涉及页面**：优化分步诊断微反馈、结果摘要清晰度与后续行动承接，提升新访客从体验到转化的顺滑度（需确认 L1 范围后启动）。涉及：`public/pages/trial.html`。

### 储备队列（Backlog）

- 暂无额外排队项；Round 03 完成后结合新一轮 6 维巡检补充。

---

## 4. Rejected / Deferred Ideas（已否决或暂缓项，严禁反复重提）

- **棋盘格 / 点阵工程背景、框套框 Visio 线条、万花尺旋转圆环**：用户已明确否定，违背呼吸感与纯净配色红线。
- **在 `macOS 客户端` 卡片内混放 `Windows` 下载按钮**：已改为左右对称双卡独立呈现（左 macOS / 右 Windows 暂未开放）。
- **`live-experience-section.tsx` 红色/粉红风险警告底色**：已彻底回归瓷白与灰钢蓝中性体系。
- **`team.html` 右上角「重播」按钮、假人「交付归档」节点与两字专家花名**：已彻底移除。
- **`AI 团队` / `企业服务` / `价格` 三页 H1 上方眉标小字与内部工程黑话**：严禁回流。
- **在 `按月计费 | 按年计费` 分段按钮内部塞入长促销文案**：已定稿外置轻巧徽章。
