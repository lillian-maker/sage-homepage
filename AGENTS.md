# AGENTS.md — SageOS Official Website Homepage (Next.js Static Export)

## 1. Mission & Product Anchor

This workspace implements the redesigned **SageOS Official Website Homepage** as a standalone **Next.js (App Router) + TypeScript + Tailwind CSS v4** static-export project (`output: 'export'`).

- **Primary Design Spec**: Always read and follow `DESIGN.md` in this directory before writing or editing UI code. Run `npx -y @google/design.md lint DESIGN.md` whenever tokens or sections change (must remain `0 errors`).
- **Continuous Evolution Protocol**: Before starting any optimization/evolution round, always read [docs/EVOLUTION_PROTOCOL.md](./docs/EVOLUTION_PROTOCOL.md) and [docs/EVOLUTION_BACKLOG.md](./docs/EVOLUTION_BACKLOG.md) (one-slice-per-round, L0/L1 gating, 4 mandatory release gates, live `gh-pages` verification).
- **Live Visual Baseline (Read-Only)**: `/Users/ll/Documents/Sage/Sage官网/Sage-2.0` (`https://sagegogo.com/`). Preserve the Hero dark cosmic atmosphere, 3D Earth (`earth-texture.webp`), two-line headline structure, `#396397` / `#FFFFFF` button system, open bottom collaboration relay strip, scrolled light frosted header, and two-line minimal footer.
- **Anti-Reference (Never Copy)**: `/Users/ll/Documents/Sage/Sage官网/Sage-2.0-ui-norm/showcase/homepage-v2.html`. Never inherit its `6,898px` bloat, mid-page dark theater, closed Hero relay box, video-overlapping floating cards, fake buttons in static cards, right-side drawers, `920px` fullscreen modal, SVG connector flowcharts, or internal jargon.

## 2. Four-Layer Aesthetic Architecture & Stack Division

Every library has a strict, non-overlapping responsibility:

1. **Layer 1 · Semantic Theme Foundation (`tweakcn` tokens in `src/app/globals.css`)**:
   - Define Tailwind v4 `@theme inline` + CSS custom properties splitting **Hero/Closing Cosmic Tokens** (`--hero-bg: #030408`, `--closing-bg: #0B1220`, `--hero-fg: #F4F7FB`) and **Light Commercial Body Tokens** (`--background: #FFFFFF`, `--surface-subtle: #F6F7F9`, `--foreground: #202B38`, `--muted-foreground: #526171`, `--primary: #396397`, `--border: #E4E9EF`).
   - React components MUST use semantic Tailwind utilities (`bg-background`, `bg-surface-subtle`, `text-foreground`, `text-muted-foreground`, `bg-primary`, `border-border`) — zero hardcoded hex codes in JSX.
2. **Layer 2 · Accessible Interaction Primitives (`shadcn/ui` + `lucide-react`)**:
   - Use `shadcn/ui` (`Tabs`, `Button`, `Separator`, `Input`, `Textarea`, `Label`) for all interactive controls, keyboard navigation, and ARIA semantics.
   - Use `lucide-react` exclusively for UI icons with uniform `strokeWidth={1.75}` (`size={16}` inline, `size={20}` structural). Do not inline ad-hoc multi-stroke hand-drawn SVGs (brand logos and 3D Earth canvas excepted).
3. **Layer 3 · Restrained Atmospheric Shaders (`@paper-design/shaders-react`)**:
   - Use `@paper-design/shaders-react` ONLY as low-saturation deep-space atmosphere behind the Hero (`#030408 / #0E1B30 / #1C3558`) and inside the contained Screen 6 closing panel.
   - Automatically render a static CSS gradient fallback when `prefers-reduced-motion: reduce` is active or WebGL is unavailable. Never place shaders on light content sections.
4. **Layer 4 · Surgical Motion (`motion-primitives` + `react-bits`)**:
   - `TextEffect` (motion-primitives): Initial entrance on Hero headline only.
   - `InView` (motion-primitives): One-shot subtle upward reveal (`12px`, `320ms`) per section.
   - `SlidingNumber` (motion-primitives): Animated numeric transitions ONLY inside Screen 3's in-flow interactive scenario comparison.
   - `Magnet` (react-bits): Subtle magnetic pull (`≤ 4px`) ONLY on primary `下载 Sage` CTA buttons under `(hover: hover) and (pointer: fine)`.
   - Never apply ambient glow cards, infinite bounce/float loops, or `transition: all`.

## 3. Asset Reuse & Secondary Page Routing

- **Static Assets**: Reuse verified production assets from `/Users/ll/Documents/Sage/Sage官网/Sage-2.0-ui-norm/assets/` (copied/synced cleanly into `public/assets/` during project setup):
  - `assets/brand/sage-logo-website.svg` (light lockup for dark Hero nav)
  - `assets/brand/sage-logo-product.svg` (dark ink lockup for scrolled light nav & footer)
  - `assets/earth-texture.webp` (3D Earth globe texture)
  - `assets/video/sage-home-demo.mp4` + `assets/video/sage-home-demo-poster.jpg` (unobstructed Sage App demo)
  - `assets/people/*.webp` (real digital employee portraits for Hero relay, Screen 3 experts, and Screen 4 domain stacks)
  - `assets/favicon.svg`
- **Existing Secondary Pages (`pages/*.html`)**: Keep all deep-link routes targeting existing static HTML pages (linked cleanly in exported output so local preview resolves every route):
  - `pages/team.html` — 53 digital employees full roster & collaboration map
  - `pages/enterprise.html` (`?path=product`, `?path=fde`) — 9 business scenarios, delivery stages & FDE implementation
  - `pages/pricing.html` & `pages/billing.html` — personal/enterprise plans & Credits rules
  - `pages/docs.html` — API / MCP documentation & product guides
  - `pages/download.html`, `pages/trial.html`, `pages/auth.html`, `pages/privacy.html`, `pages/terms.html`
- **Footer Compliance**: Preserve exact live legal footer:
  - `隐私政策` · `服务条款` · `© 2026 深圳市众妙之门科技有限公司` · `粤ICP备2026173751号`

## 4. Non-Negotiable Anti-Slop & Copy Guardrails

### Visual & Layout Prohibitions
- **Height Ceiling**: Desktop `1440px` full document height MUST stay within **`4,500px–5,200px`**.
- **Surface Discipline**: No full-bleed dark theater mid-page; below Hero strictly alternate `#FFFFFF` ↔ `#F6F7F9`, with only a contained dark-cosmic echo in the closing CTA block.
- **Zero Flowchart / Slop Motifs**: No SVG dashed/connector engineering flowcharts, no glowing dot rails, no `48px` grid patterns, no `dark-glow` shadows, no eyebrow kickers, no `01 / 02` decorative numbers.
- **Zero False Affordance**: Never style non-interactive text/spans as buttons, switches, or search inputs inside static visuals. Every button-looking control MUST perform a real action.
- **Zero Occlusion & Zero Disruptive Overlays**: Never overlay floating cards on top of `sage-home-demo.mp4`. No right-side slide-over drawers and no fullscreen (`920px`) sandbox modals.

### Banned Homepage Jargon (Hard Rejection)
Never allow these strings in visible homepage copy:
`sha256`, `Hash`, `硬隔离`, `模型外权限门禁`, `Policy Gate`, `CGOv`, `MGT-001`, `AGT-001`, `DRAFT-only`, `ArtifactEnvelope`, `BusinessMatter`, `1 Credit = ¥1.00`, `ABI`, `AD-Growth`, `MCA`, `251 Skill API`, `统一企业权威控制面`, `SVC-01`.

Use commercial equivalents instead:
`独立复核不可篡改`, `外部写入需经你确认授权`, `每条结论附原声出处`, `草稿确认后再上架`, `全买 Sage App 即含全部官方能力，按需单买亦可用 App 或通过 API 接入其他 AI`.

## 5. Stage 2 Mandatory Verification Gates

Before declaring Stage 2 complete, ALL commands and audits below MUST pass with verified evidence:

1. **TypeScript, ESLint & Static Export Build**:
   - `npx tsc --noEmit` → `0 errors`
   - `npm run lint` → `0 errors, 0 warnings`
   - `npm run build` (producing `out/`) → `0 errors`
2. **Design System Spec Lint**:
   - `npx -y @google/design.md lint DESIGN.md` → `0 errors`
3. **Impeccable Anti-Slop Audit & Polish Pass**:
   - Run `node /Users/ll/.agents/skills/impeccable/scripts/detect.mjs <project-dir>` → `0 slop / 0 warnings`
   - Execute full `critique` + `polish` review cycle and document before/after refinements
4. **Real Browser Visual & Accessibility Verification (`1440×900`, `1280×800`, `390×844`)**:
   - Verify total document height (`4,500px–5,200px`), `0px` horizontal overflow across all 3 viewports
   - Verify Hero (including open bottom relay strip) fits cleanly above the fold on `1440×900` and `1280×800`
   - Verify scrolled header smoothly transitions to frosted white with dark ink and `sage-logo-product.svg`
   - Verify Screen 2 video plays cleanly with 0 overlay clipping and all 4 chapter buttons seek accurately
   - Verify Screen 3 in-flow 3-scenario Tabs + plan toggles update metrics smoothly with keyboard navigation
   - Verify Screen 6 inline consultation form validation, focus rings, contrast, and 2-line legal footer
   - Deliver verified local preview URL and screenshots
