# The 10 GitHub README Archetypes & Hybrid Mixing Guide

Every archetype below is distilled from live high-star repositories and paired with a full standalone wireframe demo in `examples/demos/`.

---

## Quick Comparison Matrix

| # | Archetype | Line Budget | Badge Budget | Alignment | Signature Visual Move |
| :-: | :--- | :---: | :---: | :---: | :--- |
| **01** | **Hardware Instrument** | 95–135 | 4–6 pills | Centered hero | App icon + Hero GIF + 2×2 Dark/Light grid + Safety `R1–R5` table |
| **02** | **Workflow Storyboard** | 100–140 | 3–5 pills | Centered hero | 4-column step strip (`1→2→3→4`) + animated flow + natural prompts |
| **03** | **Viral AI Launchpad** | 85–120 | 3–5 pills | Centered hero | Multi-language bar + 1-line `npx` pill + `[!IMPORTANT]` + FAQ `<details>` |
| **04** | **Speed & Benchmark Crusher** | 75–105 | 2–4 pills | Centered or left | Contrarian hook + `<picture>` bar chart + Competitor `✅/❌` matrix |
| **05** | **Anti-Hype Hacker Manifesto** | 55–85 | **0** | Left-aligned | Pure Markdown + Before/After contrast + Explicit non-goals |
| **06** | **Terminal-First TUI Showcase** | 75–110 | 0–4 pills | Centered/ASCII | VHS/terminal frame + Keybinding cheat-sheet + Multi-shell setup |
| **07** | **Architecture-First Blueprint** | 80–120 | 0–4 pills | Left or clean top | Top Mermaid flowchart + Modes matrix + `[!CAUTION]` invariants |
| **08** | **Editorial Gallery & Craft** | 60–90 | **0–2** | Centered calm | Full-bleed `<picture>` canvas + 2-para editorial About + Theme gallery |
| **09** | **Ultra-Short Portal / Monorepo** | **30–55** | 0–3 pills | Centered minimal | Hero banner + Prominent Docs link bar + Packages index table |
| **10** | **Interactive Quickstart Cookbook** | 80–115 | 0–3 pills | Left-aligned | Copy-paste recipes by line 15 + Command/Skill catalog + `<details>` |

---

## Block-by-Block Wireframe Specifications

### 01 · Hardware Instrument *(AGY Swap · SAMO · Kiri · Ghostty)*
- **Best for**: Native desktop apps, macOS/Windows utilities, menu-bar instruments, local-first visual tools.
- **Blocks**:
  1. Centered app icon (`88–112px`) + clean title + 1-line contrast pitch + 4–6 color-matched badges + anchor nav.
  2. Full-width Hero GIF or window screenshot (`800–840px`) with a single muted caption line.
  3. 2×2 HTML table showcasing Dark vs. Light surfaces or 4 key modes (`<picture>` or paired shots).
  4. Fast Install (OS-grouped commands / DMG / Homebrew / direct Releases link).
  5. Safety & Guarantees table (`R1–R5` invariants, zero-telemetry / local-only proof).
  6. Compact Architecture / CLI / Troubleshooting inside `<details>`.

### 02 · Workflow Storyboard *(Clarify · craft-anything)*
- **Best for**: AI agent skills, visual compilers, creative pipelines, multi-step automation tools.
- **Blocks**:
  1. Centered emblem + punchy 1-liner + quick-action links (`Install · Examples · Reference`).
  2. Animated workflow hero or dark/light `<picture>` pipeline diagram.
  3. **4-Column Step Strip** (`1. Input → 2. Analyze → 3. Generate → 4. Verify`) in a clean table.
  4. 1-line install + "What you can ask" natural-language prompt list.
  5. Output gallery / before-after showcase + `<details>` deep reference.

### 03 · Viral AI Launchpad *(morluto/rea · browser-use · ponytail)*
- **Best for**: AI agents, MCP servers, open-source skills aiming for GitHub Trending & global reach.
- **Blocks**:
  1. Compact **i18n bar** (`English · ไทย · 简体中文 · 日本語 · 한국어`) — only include languages that actually exist!
  2. Centered hero mark + memorable problem-killing hook + 3–5 pills + CTA links.
  3. Single copy-paste command (`npx ...` / `uvx ...`) immediately visible above or right at the fold.
  4. `> [!IMPORTANT]` trust/scope callout + Hero GIF/screenshot.
  5. 3–5 crisp capability bullets + FAQ / Config inside `<details>`.

### 04 · Speed & Benchmark Crusher *(astral-sh/uv · oven-sh/bun · fast-anything)*
- **Best for**: Rust/Zig/Go CLIs, package managers, parsers, runtimes, drop-in fast replacements.
- **Blocks**:
  1. Contrarian 1-liner (*"Don't rewrite everything. Replace the bottleneck."*) + minimal pills.
  2. **Proof-first benchmark**: adaptive `<picture>` SVG bar chart + exact hardware/repro footnote.
  3. Instant 1-line install (`curl` / `brew` / `cargo`).
  4. Feature & performance comparison table (`Tool A` vs `Tool B` vs `This Tool`, honest `✅ / ⚠️ / ❌`).
  5. Reproducible benchmark command in `<details>`.

### 05 · Anti-Hype Hacker Manifesto *(unslop · mattpocock/skills · deepseek-harness)*
- **Best for**: Senior-engineer tools, Hacker News launches, opinionated agent rules, zero-fluff utilities.
- **Blocks**:
  1. Plain `# Title` (left-aligned, **0 badges**, **0 emojis**).
  2. Sharp 2-sentence thesis stating what's broken in existing tools.
  3. Blunt **Before / After** code or workflow contrast.
  4. Exact install & usage in 10 lines.
  5. **Non-Goals / Trade-offs** list (honesty earns instant credibility).

### 06 · Terminal-First TUI Showcase *(bubbletea · lazygit · ratatui · atuin)*
- **Best for**: Terminal UIs, git/docker/k8s CLIs, shell plugins, keyboard-driven tools.
- **Blocks**:
  1. Clean wordmark or ASCII banner + 1-line pitch.
  2. Full-width VHS/terminal GIF or framed ANSI screenshot.
  3. Multi-package-manager install (`brew`, `cargo`, `winget`, `nix`) + multi-shell init (`zsh`, `bash`, `fish`, `PowerShell`).
  4. **Keybinding Cheat-Sheet Table** (`Key` | `Action` | `Mode`).
  5. Theme / config snippet inside `<details>`.

### 07 · Architecture-First Blueprint *(Century · tauri · xcl)*
- **Best for**: Multi-component systems, local-first platforms, contributor-heavy repos, RFC-grade engineering.
- **Blocks**:
  1. Clean header + 1-line architectural summary + concise anchor nav.
  2. Top-level **Mermaid flowchart** showing real components and data boundaries.
  3. Modes / Capabilities matrix table (`Component` | `Responsibility` | `Boundary`).
  4. `> [!TIP]` / `> [!CAUTION]` system invariants & security model.
  5. Grouped CLI / API quick reference + local dev setup.

### 08 · Editorial Gallery & Craft *(ghostty · excalidraw · typst)*
- **Best for**: Editors, design tools, canvas apps, typography engines, aesthetic-first software.
- **Blocks**:
  1. Unhurried centered wordmark + generous whitespace + **0–2 badges**.
  2. Full-bleed `<picture>` dark/light hero canvas.
  3. Crisp 2-paragraph editorial *About* section (human voice, zero marketing clichés).
  4. Visual gallery (themes, layouts, or exports in a clean 2-column or 3-column table).
  5. Minimal install + links to docs & community.

### 09 · Ultra-Short Portal / Monorepo *(shadcn/ui · zed · supabase)*
- **Best for**: Frameworks, component libraries, and monorepos that already have a rich docs website.
- **Blocks**:
  1. Centered wordmark + 1-sentence identity + single Hero visual.
  2. Prominent link bar (`Documentation · Quickstart · Examples · Discord`).
  3. Compact **Monorepo Packages Table** (`Package` | `Description` | `Version/Path`).
  4. 3-line Contributing + License footer. **Hard cap: 55 lines.**

### 10 · Interactive Quickstart Cookbook *(ollama · affaan-m/ECC)*
- **Best for**: SDKs, plugin hubs, skill collections, daily developer CLI references.
- **Blocks**:
  1. Minimal header + 1-line install (done by line 15!).
  2. **Copy-Paste Task Recipes** (`Do X`, `Do Y`, `Do Z` — runnable snippets).
  3. Scannable **Command / Plugin / Skill Catalog Table** with links.
  4. Advanced flags, env vars, and troubleshooting tucked in `<details>`.

---

## Hybrid Mixing Recipes (When One Pure Style Isn't Enough)

Pick **one primary spine** and borrow **at most one signature block** from a secondary style:

| Repo Scenario | Recommended Blend | How to Combine Cleanly |
| :--- | :--- | :--- |
| Native app with complex backend/engine | **01 + 07** | Style 01 hero & 2×2 visual grid + Style 07 Mermaid architecture & invariants |
| Agent skill targeting viral adoption | **02 + 03** | Style 02 4-column workflow strip + Style 03 instant `npx` command & FAQ `<details>` |
| Fast Rust CLI with interactive TUI | **04 + 06** | Style 04 benchmark bar chart + Style 06 VHS terminal demo & keybinding table |
| Opinionated dev CLI with rich recipes | **05 + 10** | Style 05 zero-badge candid opener & non-goals + Style 10 copy-paste recipes |
| Visual creative tool with external docs | **08 + 09** | Style 08 full-bleed `<picture>` hero + Style 09 ultra-short docs gateway |
