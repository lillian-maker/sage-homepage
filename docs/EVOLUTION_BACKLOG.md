# Sage 官网持续进化台账（Evolution Backlog）

> 配套宪法：[EVOLUTION_PROTOCOL.md](./EVOLUTION_PROTOCOL.md)  
> 线上预览根地址：https://lillian-maker.github.io/sage-homepage/  
> 最近巡检基线：`2026-12-26`（Round 05 已闭环，覆盖 `1440×900` / `1024×800` / `390×844`）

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
| **Round 03** | `L0+L1` | `A+B+C` 并行闭环：首页首屏以下图片懒加载 + 对齐 `verify-team-upgrade.mjs` 恢复 5 脚本全绿门禁（同步修复 `verify-full-audit-upgrade.mjs` 懒加载滚动校验） + `trial.html` 交互切换/快速试填/结果承接升级 | `src/components/sections/team-section.tsx`, `src/components/sections/live-experience-section.tsx`, `src/components/sections/closing-contact-section.tsx`, `scripts/verify-team-upgrade.mjs`, `scripts/verify-full-audit-upgrade.mjs`, `docs/EVOLUTION_PROTOCOL.md`, `public/pages/trial.html`, `docs/EVOLUTION_BACKLOG.md` | `feat(evolve-r03)` · 2026-12-25 | [home](https://lillian-maker.github.io/sage-homepage/) · [team](https://lillian-maker.github.io/sage-homepage/pages/team.html) · [trial](https://lillian-maker.github.io/sage-homepage/pages/trial.html) | **A**：首页首屏 5 张图保持 eager（`aboveFoldLazyCount=0`），首屏以下 15 个图片节点全部补齐 `loading="lazy" decoding="async"`（`imgsBelowFoldWithoutLazy=0`、`imgsBelowFoldWithoutAsync=0`），滚动后 `0` 破图；**B**：`scripts/verify-team-upgrade.mjs` 对齐三栏工作台、3 张全宽矢量图谱、9-tab 53 专家头像轮播与 `#en-security`（`bottomDiffPx=0`），`verify-full-audit-upgrade.mjs` 补齐懒加载瞬时滚动与隐藏响应式副本跳过，5 项脚本全绿（`verify-full-audit-upgrade` 57/57）；**C**：`trial.html` 三视口 `ov=0`、`role="tab"`+`ArrowLeft/ArrowRight` 键盘切换与 `.ds-tag-steel` 动态联动、新增 `快速试填` 示例芯片与 `#tr-ready-msg` 双按钮承接卡（含 `download.html` 次级入口），保留全站 `siteBase` 约定 `return=/pages/trial.html?track=...`，实测 `auth.html` 正确展示 `验证完成后将返回：免费体验` 且 `0` 错误 |
| **Round 04** | `L0+L1` | `A+B+C` 并行闭环：`billing.html`/`profile.html` 横向 Tab 边缘渐隐、键盘 ARIA 与淡入微过渡 + `sage-shell-v2.js` 页脚 Logo 懒加载与 `privacy.html`/`terms.html` 宽表滚动提示/TOC 联动 + 清理 5 个零引用遗留 JS | `public/pages/billing.html`, `public/pages/profile.html`, `public/pages/sage-shell-v2.js`, `public/pages/privacy.html`, `public/pages/terms.html`, 删除 `public/pages/{billing,profile,docs-page,docs-articles-en,auth}.js`, `docs/EVOLUTION_BACKLOG.md` | `feat(evolve-r04)` · 2026-12-25 | [billing](https://lillian-maker.github.io/sage-homepage/pages/billing.html) · [profile](https://lillian-maker.github.io/sage-homepage/pages/profile.html) · [privacy](https://lillian-maker.github.io/sage-homepage/pages/privacy.html) · [terms](https://lillian-maker.github.io/sage-homepage/pages/terms.html) | **A**：`billing.html` `#bl-tabs` 补齐 `role="tablist"`/`role="tab"`/`aria-selected`/`aria-current="page"`、`ArrowLeft`/`ArrowRight`/`Home`/`End` 焦点移动与 `220ms` `bl-panel-in` 淡入微过渡，`390×844` 初态 `.has-fade-right`（`600 > 350`）、滑到底切为 `.has-fade-left`；`profile.html` 侧栏支持 `ArrowUp`/`ArrowDown` 切换并同步更新 `#pf-login-btn` return hash，三视口 `ov=0`；**B**：`sage-shell-v2.js` 页脚 Logo 设 `loading="lazy" decoding="async"`（顶栏 Logo 保持 eager），`privacy.html` 两张宽表（`520 > 348`）补齐 `.lg-table-fade` + `.lg-table-hint`（滑到底自动隐藏渐隐），`privacy.html` 与 `terms.html` `.lg-toc` 支持平滑滚动与 `IntersectionObserver` 高亮（`.is-active` + `aria-current="location"`），三视口 `ov=0`；**C**：安全移除 5 个零引用遗留 JS，共释放 **560,319 bytes（547.2 KiB）**（`billing.js` 260,343B、`profile.js` 136,023B、`docs-page.js` 57,999B、`docs-articles-en.js` 57,391B、`auth.js` 48,563B），全站路由 `0` 404、`0` console error、`0` page error，5 项活跃脚本全绿 |
| **Round 05** | `L1` | `team.html` S4 商业点将台（经营难题快捷条 + 标准交付卡 + 零跳高点将简报卡）与 S5 深空转化收口舱 | `public/pages/team.html`, `docs/EVOLUTION_BACKLOG.md` | `feat(evolve-r05)` · 2026-12-26 | [team#roster](https://lillian-maker.github.io/sage-homepage/pages/team.html#roster) · [team](https://lillian-maker.github.io/sage-homepage/pages/team.html) | **S4 点将台**：新增 `.tm-problem-bar`（5 枚常见经营难题芯片联动对应专业域与专岗，`aria-pressed` 同步）；`.tm-role-card` 升级为交互 `<button>` 并露出 `标准交付` 底栏（同步消除 `tab2 row0` 原交付名“求证”子串碰撞，改为 `VOC 痛点依据与问题地图`）；新增零跳高 `.tm-spotlight` 简报卡（位于 `#tm-roster-panel` 之外，`heightJumpPx=0` 恒定 `368px`，含 9 域专属派活示例、交付物、复核把关与 `trial.html?track=shopify\|voc` / `download.html` 入口）；修复 `@media (max-width: 1120px)` 规则顺序缺陷，实测 `1024×800` 下 9 枚 Tab 单行完整呈现零裁切（`scrollW=960, clientW=960`）。**S5 收口舱**：升级为 `#0B1220` 圆角深空转化舱，含钢蓝径向光晕、3 项信任徽章与三路转化动作（`trial.html`、`download.html`、`enterprise.html#contact` 均 HTTP 200）。**验证**：`tsc --noEmit` / `npm run lint` / 双构建通过，5 项活跃脚本全绿（`totalRoles=53`、`brokenImgs=[]`、`nicknameHits=[]`、`autoAdvanced=true`、`pausedOnHover=true`、`motionWhitelistViolations=[]`），三视口 `ov=0`、`0` 外来色、`0` 报错/404 |

---

## 3. Next-Round Ranked Proposals [A / B / C]（待拍板高 ROI 提案池）

按 `ROI = (用户感知度 × 商业信任/转化增益) ÷ 回归风险` 排序：

### 推荐队列（Round 06 候选）

- **`A`（总监首选推荐 · `[L0]`）**：`notifications.html` 与 `profile.html` 移动端单列导航折叠与空态引导打磨。

- **`B`（`[L0]`）**：全站关键页面 Open Graph / Twitter 分享卡片元信息补齐（提升微信/飞书/X 分享预览质感）。

- **`C`（`[L1]`）**：`team.html` 可选 Pillar 1/2 深化（如后续需要将 S1/S3 也进一步商业化表达）。

### 储备队列（Backlog）

- 暂无额外排队项；Round 05 完成后结合新一轮 6 维巡检补充。

---

## 4. Rejected / Deferred Ideas（已否决或暂缓项，严禁反复重提）

- **棋盘格 / 点阵工程背景、框套框 Visio 线条、万花尺旋转圆环**：用户已明确否定，违背呼吸感与纯净配色红线。
- **在 `macOS 客户端` 卡片内混放 `Windows` 下载按钮**：已改为左右对称双卡独立呈现（左 macOS / 右 Windows 暂未开放）。
- **`live-experience-section.tsx` 红色/粉红风险警告底色**：已彻底回归瓷白与灰钢蓝中性体系。
- **`team.html` 右上角「重播」按钮、假人「交付归档」节点与两字专家花名**：已彻底移除。
- **`AI 团队` / `企业服务` / `价格` 三页 H1 上方眉标小字与内部工程黑话**：严禁回流。
- **在 `按月计费 | 按年计费` 分段按钮内部塞入长促销文案**：已定稿外置轻巧徽章。
