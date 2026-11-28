---
name: readme-craft
description: >-
  Write, redesign, audit, or upgrade GitHub README.md files into high-conversion,
  star-worthy documentation. Use whenever the user asks to write a README, polish or
  redesign a GitHub repository landing page, add dark/light visuals or architecture
  diagrams to a README, or choose a README style for an app, CLI, AI skill, library,
  or monorepo.
---

# README Craft

Design, write, and audit GitHub `README.md` files grounded in real codebase truth and empirical patterns from high-star repositories (desktop tools, AI skills, Rust/Go CLIs, frameworks, internal services, and monorepos).

## Core Principles

1. **Ground Truth Only**: Read the real repository before writing a single line. Never invent CLI flags, install commands, benchmark numbers, license names, platform support, or screenshot filenames that do not exist.
2. **Pass the 5-Second Above-the-Fold Test**: Before scrolling once, a visitor must see *(a)* what it is, *(b)* what painful status quo it replaces, and *(c)* immediate visual or code proof.
3. **Kill the Status Quo in Line 1**: Lead with crisp contrast, never vague slogans. Ban generic AI filler (*"Revolutionary"*, *"Seamless"*, *"Supercharge"*, *"Unlock the power of"*, *"Next-generation"*).
4. **Match Style to Audience**: Select one of the **10 Archetypes** (or an intentional primary + secondary blend) that fits the repo's real audience — never slap 15 flashy badges onto a minimalist compiler or ship a bare text wall for a visual desktop app.
5. **Native Dark & Light Discipline**: Use `<picture><source media="(prefers-color-scheme: dark)">` for custom logos, diagrams, and charts. Keep badges to `0` (minimalist/hacker) or `3–6` color-matched pills max.
6. **Progressive Disclosure**: Put copy-paste install or first-run proof within the first two screens. Tuck deep flags, environment variables, troubleshooting, and FAQ behind `<details><summary>`.

---

## Operating Modes

Choose the mode that matches the repository's current state:

- **Greenfield / Full Redesign** *(default)*: New repo or weak existing README — author the full target archetype from scratch.
- **Surgical Upgrade Mode**: Established repo with existing stars/community — upgrade hero, clarity, visuals, and scannability while **explicitly preserving** real institutional sections (sponsors, Star History, contributor walls, citations, security disclosures, legal notices).
- **Internal / Private Team Mode**: Private org repo where viral hooks and badges are noise — prioritize 5-minute onboarding, env vars, architecture diagram, and operational runbooks (**Blend `07 + 10`** with `0` marketing badges).

---

## Workflow

### Step 1 — Audit the Real Repository
Inspect the workspace before choosing a layout:
- Manifest & metadata (`package.json`, `Cargo.toml`, `pyproject.toml`, `go.mod`, `LICENSE`, `SKILL.md`)
- Entry points, CLI help/subcommands, config files, and existing `README.md`
- Existing visual assets (`assets/`, `docs/`, `images/`, screenshots, GIFs, SVGs)
- Real engineering guarantees, architecture boundaries, or measured benchmarks (if any)

If a critical visual asset (hero screenshot, GIF, or benchmark) does not exist yet, either generate clean dark/light SVG diagrams/icons directly in `assets/` or give the user an explicit asset checklist — **never ship silently broken image links**.

### Step 2 — Choose or Blend an Archetype
Read [references/archetypes.md](./references/archetypes.md) for full wireframe block specs and hybrid recipes. Use this quick routing matrix to recommend the best fit (or ask the user if multiple styles fit equally well):

| Repo Type | Primary Style | Optional Blend | Reference Demo |
| :--- | :--- | :--- | :--- |
| Native desktop / menu-bar app | **01 Hardware Instrument** | `+ 07` Architecture | [01-hardware-instrument.md](./examples/demos/01-hardware-instrument.md) |
| AI agent skill / multi-step visual pipeline | **02 Workflow Storyboard** | `+ 03` Launchpad | [02-workflow-storyboard.md](./examples/demos/02-workflow-storyboard.md) |
| Viral AI agent / MCP server / global launch | **03 Viral AI Launchpad** | `+ 02` Storyboard | [03-viral-ai-launchpad.md](./examples/demos/03-viral-ai-launchpad.md) |
| High-speed CLI / Rust-Go-Zig runtime / compiler | **04 Speed & Benchmark Crusher** | `+ 06` TUI | [04-speed-benchmark-crusher.md](./examples/demos/04-speed-benchmark-crusher.md) |
| Senior-dev / HN tool / opinionated `CLAUDE.md` | **05 Anti-Hype Hacker Manifesto** | `+ 10` Cookbook | [05-anti-hype-hacker.md](./examples/demos/05-anti-hype-hacker.md) |
| TUI / git CLI / shell / keyboard-first tool | **06 Terminal-First TUI Showcase** | `+ 04` Benchmarks | [06-terminal-tui-showcase.md](./examples/demos/06-terminal-tui-showcase.md) |
| Multi-component system / local-first platform | **07 Architecture-First Blueprint** | `+ 01` Instrument | [07-architecture-blueprint.md](./examples/demos/07-architecture-blueprint.md) |
| Design tool / editor / typography / creative app | **08 Editorial Gallery & Craft** | `+ 01` Instrument | [08-editorial-gallery.md](./examples/demos/08-editorial-gallery.md) |
| Framework / UI library / monorepo with docs site | **09 Ultra-Short Portal / Monorepo** | — | [09-ultrashort-portal.md](./examples/demos/09-ultrashort-portal.md) |
| SDK / plugin hub / daily cheat-sheet CLI | **10 Interactive Quickstart Cookbook** | `+ 05` Anti-Hype | [10-quickstart-cookbook.md](./examples/demos/10-quickstart-cookbook.md) |
| Private / internal team service | **07 + 10** *(Internal Mode)* | 0 badges | [07-architecture-blueprint.md](./examples/demos/07-architecture-blueprint.md) |

### Step 3 — Draft Using Verified GitHub Patterns
Load [references/patterns.md](./references/patterns.md) when building:
- Centered `<div align="center">` heroes vs. crisp left-aligned hacker layouts
- `<picture>` dark/light adaptive SVG logos, diagrams, and charts
- 2×2 screenshot grids, 4-column workflow strips, and `✅/❌` comparison matrices
- GitHub-native Mermaid flowcharts and GFM Alerts (`[!NOTE]`, `[!TIP]`, `[!IMPORTANT]`, `[!WARNING]`, `[!CAUTION]`)
- Collapsible `<details><summary>` sections (always with a blank line after `</summary>`) and optional multi-language bars

### Step 4 — Generate Missing Brand/Diagram SVGs (When Helpful)
When a repo lacks visual proof and would benefit from a clean mark, workflow, benchmark, or architecture diagram:
- Read [references/svg-craft.md](./references/svg-craft.md) for calibrated GitHub Dark/Light hex tokens, `840px` safe width, and anti-overlap text math.
- Author paired `*-dark.svg` and `*-light.svg` files in `assets/` and embed via `<picture>`.
- For live app screenshots or screen recordings that require runtime capture, tell the user exact dimensions (e.g., `820px` hero GIF, `400px` 2×2 dark/light PNGs) and never leave dead paths untracked.

### Step 5 — Run Automated Audit + Pre-Ship Checklist
Before delivering or committing `README.md`, run the bundled validator script against the target README:

```bash
node scripts/audit-readme.mjs /path/to/README.md --style <01..10>
```

Fix every `[ERROR]` (broken local paths, broken `#anchor` links, missing blank line after `</summary>`, Style `09` line-cap overflow) and review any `[WARN]` (badge bloat, AI-hype clichés, unpaired `<picture>`, above-the-fold proof). Then verify remaining judgment checks in [references/audit-checklist.md](./references/audit-checklist.md).

---

## Reference Library & Helpers (Load On Demand)

- [scripts/audit-readme.mjs](./scripts/audit-readme.mjs) — Zero-dependency automated pre-ship README validator CLI
- [references/archetypes.md](./references/archetypes.md) — Detailed wireframe blocks, line budgets, badge budgets, and hybrid mixing recipes for all 10 styles
- [references/patterns.md](./references/patterns.md) — Copy-paste GitHub Markdown & HTML craft components (`<picture>`, tables, Mermaid, GFM alerts, `<details>`, i18n bars)
- [references/svg-craft.md](./references/svg-craft.md) — Calibrated GitHub Dark/Light SVG palette, viewBox standards, and anti-overlap typography rules
- [references/research-benchmark.md](./references/research-benchmark.md) — Empirical findings from auditing 34 high-star GitHub repositories
- [references/audit-checklist.md](./references/audit-checklist.md) — Mandatory pre-ship verification checklist
- [examples/studio.html](./examples/studio.html) — Interactive offline 10-Style Wireframe Studio comparing all 10 styles on one product (`Kestrel`)
