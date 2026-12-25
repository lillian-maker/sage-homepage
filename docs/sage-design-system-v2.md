# Sage Official Website Design System v2.0 (Subpages Unified Specification)

## 1. Visual Architecture & Unified Polarity

Homepage (`src/`) retains its finalized dark cosmic Hero (`#050811`) and closing echo. **All 13 active subpages** (`docs.html` plus `team.html`, `enterprise.html`, `pricing.html`, `download.html`, `checkout.html`, `trial.html`, `billing.html`, `profile.html`, `notifications.html`, `auth.html`, `privacy.html`, `terms.html`) follow a single unified architectural system:

- **Light Canvas**: Porcelain white (`#FFFFFF`) alternating with cool mist (`#F7F9FC`) separated by `1px` hairline borders (`rgba(15, 23, 42, 0.08)`). Only `auth.html` uses `body.canvas-mist` as the backdrop behind its single centered login card.
- **Left-Aligned `1260px` Ruler**: Every page header, section heading (`H1` / `H2`), lead paragraph, and content stage is left-aligned to `--ruler-max: 1260px` (`padding-inline: 32px` at `>= 1024px`, `20px` below `1024px`). At `1440px` desktop viewport, page `H1` and `H2` left edges sit at `x = 122px` (`auth.html` centered login card excepted). `text-align: center` is restricted to button labels, avatars, and empty-state prompts.
- **Color Palette**: Strictly original muted **Sage Steel** (`--sage-steel: #396397`, `--sage-steel-deep: #2B4C78`, `--sage-steel-soft: #F3F7FC`, `--sage-steel-rim: rgba(57, 99, 151, 0.28)`) plus neutral grays.
- **Forbidden Patterns (Removed Site-Wide)**:
  - Zero capsule eyebrow kickers (`.mn-badge`), dot-grid textures, radial glows, or CSS `gradient` declarations on subpages.
  - Zero amber/warm warning tones (`#fef3c7`, `#b45309`, `#fffbeb`, `#92400e`, `#fffcf2`). Role tone `独立复核` uses white background + `--sage-steel-rim` inset stroke + `--sage-steel-deep` ink.
  - Zero colored shadows, glowing dots, `translateY` hover/selection lifts, or dot-on-line timelines.
  - Zero double-bezel wrapper trays (`.ds-bezel` / `.ds-bezel-inner` removed).
  - Zero subpage dark hero headers.

---

## 2. Exact Color Tokens (`public/pages/sage-ds-v2.css`)

| Token | Value | Usage |
|---|---|---|
| `--bg-porcelain` | `#FFFFFF` | Primary light canvas, top-level cards, white sections |
| `--bg-mist` | `#F7F9FC` | Alternating mist bands, recessed inner blocks, table sticky headers |
| `--bg-recessed` | `#EEF2F7` | Segmented control tracks (`.ds-seg-track`) |
| `--ink-primary` | `#0F172A` | Headings, active labels, primary values |
| `--ink-secondary` | `#334155` | Body copy, table cells, list items |
| `--ink-muted` | `#526171` | Lead copy, inactive tab labels, captions |
| `--ink-subtle` | `#64748B` | Supporting metadata, legal kickers |
| `--border-hairline` | `rgba(15, 23, 42, 0.08)` | `1px` section dividers, card borders, internal rows |
| `--border-strong` | `rgba(15, 23, 42, 0.14)` | Secondary buttons, interactive borders |
| `--border-control` | `rgba(15, 23, 42, 0.16)` | Inputs, search boxes, selectable pills |
| `--sage-steel` | `#396397` | Primary CTAs, selected card border, active tab underline |
| `--sage-steel-deep` | `#2B4C78` | High-contrast steel text on light surfaces |
| `--sage-steel-soft` | `#F3F7FC` | Active nav item, selected seat, highlighted core column |
| `--sage-steel-rim` | `rgba(57, 99, 151, 0.28)` | Active seat/node/review rim stroke |
| `--status-neutral-bg` / `-fg` | `#F1F5F9` / `#334155` | Neutral role tag (`协作`) |

---

## 3. Page Header (`.mn-hero`), Band Rhythm & Ruler

- **`.mn-hero`** (used by `team.html`, `enterprise.html`, `pricing.html`):
  - Pure `#FFFFFF` background, zero background images or pseudo-elements.
  - Vertical padding: `72px 0 40px` (`>= 1024px`) / `40px 0 28px` (`<= 1023px`).
  - **`.mn-hero-inner`**: `max-width: 1260px`, `padding-inline: 32px` (`20px` below `1024px`), left-aligned 2-slot grid: `.mn-hero-text` (`H1` + `.mn-sub`) and `.mn-hero-aside` (right-aligned data strip / CTA pair / controls at `>= 1100px`; stacks cleanly below text under `1100px`).
  - **`.mn-h1`**: `clamp(29px, 4vw, 52px)`, `line-height: 1.16`, `font-weight: 600`, `letter-spacing: -0.02em`, `text-align: left`.
  - **`.mn-sub`**: `margin: 16px 0 0`, `max-width: 620px`, `clamp(15px, 1.35vw, 18px)`, `text-align: left`.
- **Section Band Spacing**:
  - `.mn-band-white` / `.mn-band-mist`: `72px 0` (`>= 1024px`) / `48px 0` (`<= 1023px`). Mist bands include `1px` top and bottom `--border-hairline`.
  - `.mn-band-stage`: `0 0 72px` (`>= 1024px`) / `0 0 48px` (`<= 1023px`).
  - `.mn-sec-head`: left-aligned, full ruler width, `margin: 0 0 32px` (`24px` below `1024px`).
  - `.mn-h2`: `clamp(26px, 2.8vw, 38px)`, `font-weight: 600`, left-aligned. `.mn-sec-sub`: `clamp(15px, 1.2vw, 16px)`, `max-width: 720px`, left-aligned.

---

## 4. Radii, Shadows, State Expression & Typography

- **Page-Level 5-Tier Border Radii**: `16px` (major panels/cards, `.ds-sheet`, `.mn-surface`), `12px` (inner blocks, info cards, flow nodes, table wrappers), `8px` (small controls, buttons, inputs), `6px` (tags/role pills), `9999px` (avatars, dots, pills). Existing shared primitive radii (`7px / 9px / 10px` on `.ds-btn`, `.ds-input`, `.ds-seg-*`, `.ds-tag`) remain intact.
- **3-Token Shadow System (Black/Gray Only)**:
  - `--shadow-sheet`: top-level single-layer panels and cards.
  - `--shadow-card`: selectable track cards (`trial.html`).
  - `--shadow-control`: active segmented control thumb inside `.ds-seg-track`.
  - No shadowed child elements inside an already-shadowed panel (active segmented thumb excepted).
- **State Expression (Selection / Highlight / Recommendation)**:
  - Expressed strictly via **`1px` `--sage-steel` border** or **`--sage-steel-soft` background + `--sage-steel-rim` border** — zero box-shadow emphasis, zero top gradient bars, zero `translateY` shift.
- **Typography Precision**:
  - Integer `px` font-size declarations across all 12 subpages and the `.mn-*` / `Account Shell` CSS blocks.
  - All `<button>` elements explicitly declare `font-size` or inherit cleanly (zero browser-default `13.333px` inside `<main>`).
  - `font-variant-numeric: tabular-nums` on timestamps, stats, prices, and indices.
  - Icons use inline Lucide SVGs (`stroke-width="1.75"`).

---

## 5. Equal-Height Column Rules & Exemptions

At desktop widths (`1440px`, and side-by-side `1024px`), adjacent columns must align top and bottom edges within **`<= 1px`**, and internal stretched slack must not exceed **`24px`**:

- Fill naturally first (`flex: 1` list items, `object-fit: cover` media), relocate overflow strips full-width below (`download.html` checklist, `checkout.html` legal notice), and scroll long lists inside absolute-positioned grid cells (`team.html` roster matched to dossier height).
- **Approved Exemptions**:
  1. `team.html` roster whitespace when filtered to very few experts.
  2. `pricing.html` personal plan cards (up to `32px` internal slack, with CTA button top `y` strictly aligned).
  3. Form height growth when validation errors are visible.
  4. Reader-style sidebars (`billing`, `profile`, `notifications`, `privacy`, `terms`) shorter than main content.
  5. Single-column stacked layouts at `<= 1023px`.

---

## 6. Core Subpage Shells & Controls

- **Segmented Controls (`.ds-seg-track` + `.ds-seg-btn`)**: Content-width (`inline-flex`), recessed `--bg-recessed` track, white active thumb with `--shadow-control`, zero dark/black active pills. Mobile `<= 1023px` clickable height `>= 40px`.
- **Account Shell (`.ac-*` in `public/pages/sage-ds-v2.css`)**: Used by `billing.html`, `profile.html`, and `notifications.html` — isomorphic to `docs.html`:
  - White page body, zero card wrapping around sidebar or main pane.
  - `>= 900px`: `256px minmax(0, 1fr)` grid with `1px` right hairline divider on `.ac-side`; `.ac-pane` uses `max-width: 908px` and `padding: 32px 0 80px 44px`.
  - `< 900px`: single-column `minmax(0, 1fr)` with a single-row horizontally scrollable `40px`-tall link bar above the pane (group titles hidden, scrollbar hidden).
  - `billing.html` view switcher uses underline tabs (`2px` `--sage-steel` bottom bar on active tab, `1px` track divider).
- **Legal Pages (`privacy.html`, `terms.html`)**: `minmax(0, 1fr)` default / `220px minmax(0, 1fr)` at `>= 960px`, unboxed TOC (left-border sticky on desktop, 2-column grid above article below `960px`), plain `12px` `.legal-kicker`, `clamp(26px, 2.6vw, 34px)` `H1`.

---

## 7. Monumental Centered (`team.html` / `enterprise.html` / `pricing.html`)

These three core showcase subpages are **exempt from the left-aligned `x = 122px` rule** and use the `.mv-*` block appended to `public/pages/sage-ds-v2.css`:

- **Composition & Rhythm**: Centered Hero (`padding: clamp(112px, 13vh, 144px) 0 64px` accounting for fixed topbar), centered `H1` (`clamp(36px, 4.2vw, 56px)`), centered section `H2` (`clamp(28px, 3.1vw, 40px)`) with single-sentence leads (`<= 36` chars), alternating `#FFFFFF` and `#F6F8FB` bands with `clamp(96px, 9vw, 128px)` desktop padding (`72px` at `<= 1023px`).
- **Hero Surface**: Subtle radial steel-blue wash (`rgba(57, 99, 151, 0.10)`) over a masked `64px` architectural grid (`rgba(57, 99, 151, 0.05)`), restricted strictly to `.mv-hero`.
- **Max 2-Layer Nesting**: Borderless recessed tray `.mv-tray` (`#F1F5F9`, radius `20px`) containing sculpted floating white panels `.mv-panel` (`#FFFFFF`, radius `16px`, dual-layer ambient shadow). Internal separations use `1px` hairlines (`rgba(15, 23, 42, 0.08)`) and negative space only.
- **Color Restraint**: Muted steel-blue (`--sage-steel: #396397`) throughout; zero `#0F172A` dead black pills, zero electric blue, zero loud red/green washes. Exception: soft amber (`#FBF6EC` background, `#8A6A2F` ink) is reserved strictly for the `独立复核` duty tag.
- **Navigation Product Model**: All pages share the **Three-Ends-One-Base** (`Sage App` / `Sage Store` / `工作台`) two-column Mega-Dropdown where only `Sage App` links to `download.html`, while `Sage Store` and the 7 workbench products (`VOC洞察`, `广告增长`, `Shopify运营`, `内容审核`, `社媒与达人运营`, `AIGC 视频生产`, `AIGC 内容创作`) remain non-clickable (`aria-disabled="true"`, `cursor: default`, `opacity: 1`).
