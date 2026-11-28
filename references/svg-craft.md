# SVG Craft Guide for GitHub READMEs

Rules for authoring crisp, zero-clipping `<svg>` icons, workflow diagrams, and benchmark charts that render reliably in GitHub Light (`#ffffff`) and GitHub Dark (`#0d1117`).

---

## 1. Canvas & Viewport Standards

| Asset Role | Recommended `viewBox` | Embed Width | Notes |
| :--- | :---: | :---: | :--- |
| App icon / emblem | `0 0 128 128` | `84–96px` | Squircle frame (`rx="28"`), centered bold mark |
| Hero workflow / architecture | `0 0 840 270` (or `320`) | `840px` | Fits GitHub's ~890px article column with zero horizontal shrink blur |
| Benchmark bar chart | `0 0 760 230` | `760px` | Horizontal bars; left label column `180px`, value label on right |
| Wordmark banner | `0 0 540 96` | `460px` | Icon + monospace wordmark + concise tagline |

Always include explicit `xmlns="http://www.w3.org/2000/svg"`, `width`, `height`, `viewBox`, and `role="img" aria-label="..."`.

---

## 2. Calibrated GitHub Primer Color Palette

Author paired `*-dark.svg` and `*-light.svg` files embedded via `<picture>` (GitHub strips `<style>` animations and does not inherit page CSS variables inside `<img>`-loaded SVGs).

| Token | GitHub Dark (`*-dark.svg`) | GitHub Light (`*-light.svg`) |
| :--- | :---: | :---: |
| Outer card background | `#0d1117` | `#f6f8fa` |
| Inner panel / header bar | `#161b22` | `#ffffff` |
| Border stroke | `#30363d` | `#d0d7de` |
| Primary text | `#f0f6fc` | `#1f2328` |
| Muted text | `#8b949e` | `#59636e` |
| Accent emerald (primary/pass) | `#34d399` | `#059669` |
| Accent sky (input/UI) | `#38bdf8` | `#0284c7` |
| Accent amber (build/warn) | `#fbbf24` | `#d97706` |
| Accent violet (verify/agent) | `#c084fc` | `#7c3aed` |

---

## 3. Anti-Overlap & Typography Math

GitHub renders SVG `<text>` using the viewer's system fonts — never rely on webfont downloads inside SVGs.

- **Safe font stacks**:
  - UI headings: `font-family="-apple-system,BlinkMacSystemFont,Segoe UI,sans-serif"`
  - Code / labels: `font-family="ui-monospace,SFMono-Regular,Menlo,monospace"`
- **Character width budget (monospace)**:
  - At `font-size="11"`, budget **~6.8px per character** (a `174px` card with `14px` horizontal padding fits **max 21 characters** safely!).
  - At `font-size="15"` bold sans, budget **~9.2px per character** (a `174px` card fits **max 15 characters**).
- **Card spacing**: Leave at least `24–34px` horizontal gap between cards for arrows (`M x1 y H x2`), and `14–16px` inner padding inside every card.
- **No transparent floating dark text**: Always place text inside an explicit rounded card (`<rect fill="#0d1117">` / `<rect fill="#f6f8fa">`) so it stays legible even if viewed raw or inside an RSS/IDE preview.

---

## 4. Verification Before Commit

After writing or editing any SVG:
1. Check XML validity and text bounds visually (or render via headless Chromium / browser preview) to confirm zero text clipping, overlapping arrows, or unreadable contrast.
2. Confirm both `*-dark.svg` and `*-light.svg` exist and are referenced in `<picture>`.
