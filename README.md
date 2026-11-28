<div align="center">
  <img src="assets/icon.svg" alt="readme-craft emblem" width="84" height="84">
  <h1>readme-craft</h1>
  <p><strong>Stop shipping generic AI walls of text as your GitHub README.</strong></p>
  <p>An agent skill for writing and auditing high-conversion, codebase-accurate GitHub READMEs — built from 34 top-starred repositories into 10 wireframe archetypes.</p>
  <p>
    <img src="https://img.shields.io/badge/Archetypes-10_Styles-10B981?style=flat-square" alt="10 Styles">
    <img src="https://img.shields.io/badge/Audited_Repos-34-1F6FEB?style=flat-square" alt="34 Audited Repos">
    <img src="https://img.shields.io/badge/Agent_Skill-SKILL.md-111318?style=flat-square" alt="Agent Skill">
    <img src="https://img.shields.io/badge/License-MIT-0D9488?style=flat-square" alt="License: MIT">
  </p>
  <p>
    <a href="https://kj-aiml.github.io/readme-craft/"><strong>Live Wireframe Studio ↗</strong></a> ·
    <a href="#install">Install</a> ·
    <a href="#the-10-archetypes">10 Archetypes</a> ·
    <a href="#pre-ship-auditor">Auditor CLI</a> ·
    <a href="./SKILL.md">SKILL.md</a>
  </p>
</div>

<br>

<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/hero-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="assets/hero-light.svg">
    <img alt="readme-craft 4-stage pipeline: Audit Repo, Pick Archetype, Compose Blocks, Anti-Slop Gate" src="assets/hero-dark.svg" width="840">
  </picture>
</div>

<br>

## How It Works

| 1 · Audit Repo | 2 · Pick Archetype | 3 · Compose Blocks | 4 · Anti-Slop Gate |
| :--- | :--- | :--- | :--- |
| Reads real manifests, CLI flags, license, and assets — zero invented claims. | Routes automatically to 1 of 10 star-proven styles (or blends two cleanly). | Applies `<picture>` dark/light media, grids, Mermaid, GFM alerts, and `<details>`. | Runs `scripts/audit-readme.mjs` to catch dead links, badge bloat, and AI hype. |

---

## Install

Install directly into `~/.agents/skills/readme-craft` (Antigravity, Claude Code, Codex, Cursor):

```bash
npx skills add KJ-AIML/readme-craft
```

Or clone manually:

```bash
git clone https://github.com/KJ-AIML/readme-craft.git ~/.agents/skills/readme-craft
```

### What You Can Ask

- *"Write a GitHub README for this repo using `readme-craft`."*
- *"Audit our current README and do a Surgical Upgrade without removing sponsors or Star History."*
- *"Blend Style 01 + Style 07 with dark/light `<picture>` SVG diagrams for this Rust desktop app."*
- *"Write an internal team README (Style 07 + 10, zero badges) focused on 5-minute onboarding."*

---

## Interactive Wireframe Studio

Browse all 10 archetypes live in GitHub Light & Dark mode with toggleable wireframe redlines and 1-click Markdown copy: **[kj-aiml.github.io/readme-craft ↗](https://kj-aiml.github.io/readme-craft/)**

<div align="center">
  <a href="https://kj-aiml.github.io/readme-craft/">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="assets/studio-dark.png">
      <source media="(prefers-color-scheme: light)" srcset="assets/studio-light.png">
      <img alt="Interactive 10-Style GitHub README Wireframe Studio preview" src="assets/studio-light.png" width="840">
    </picture>
  </a>
</div>

<br>

Or open [`examples/studio.html`](./examples/studio.html) offline and rebuild after editing any demo:

```bash
node examples/build-studio.mjs
```

---

## The 10 Archetypes

Every style is demonstrated side-by-side on the same reference product (`Kestrel`) in [`examples/demos/`](./examples/demos):

| # | Archetype | Star Inspirations | Signature Move | Demo |
| :-: | :--- | :--- | :--- | :--- |
| **01** | **Hardware Instrument** | AGY Swap · SAMO · Kiri · Ghostty | Centered icon + 5 pills + Hero GIF + 2×2 Dark/Light grid + Safety `R1–R4` | [01-hardware-instrument.md](./examples/demos/01-hardware-instrument.md) |
| **02** | **Workflow Storyboard** | Clarify · craft-anything | 4-column step strip (`1→2→3→4`) + workflow hero + natural prompt list | [02-workflow-storyboard.md](./examples/demos/02-workflow-storyboard.md) |
| **03** | **Viral AI Launchpad** | morluto/rea · browser-use · ponytail | Multi-language bar + 1-line `npx` pill + `[!IMPORTANT]` + FAQ `<details>` | [03-viral-ai-launchpad.md](./examples/demos/03-viral-ai-launchpad.md) |
| **04** | **Speed & Benchmark Crusher** | uv · bun · fast-anything | Contrarian hook + dark/light benchmark SVG chart + `✅/❌` matrix | [04-speed-benchmark-crusher.md](./examples/demos/04-speed-benchmark-crusher.md) |
| **05** | **Anti-Hype Hacker Manifesto** | unslop · mattpocock/skills · deepseek-harness | **0 badges** · left-aligned Markdown · Before/After contrast · Non-goals | [05-anti-hype-hacker.md](./examples/demos/05-anti-hype-hacker.md) |
| **06** | **Terminal-First TUI Showcase** | bubbletea · lazygit · ratatui · atuin | VHS/terminal frame + Vim keybinding cheat-sheet + multi-shell setup | [06-terminal-tui-showcase.md](./examples/demos/06-terminal-tui-showcase.md) |
| **07** | **Architecture-First Blueprint** | Century · tauri · xcl | Top Mermaid flowchart + Modes matrix + `[!CAUTION]` invariants | [07-architecture-blueprint.md](./examples/demos/07-architecture-blueprint.md) |
| **08** | **Editorial Gallery & Craft** | ghostty · excalidraw · typst | **0–2 badges** · calm whitespace · full-bleed `<picture>` canvas · gallery | [08-editorial-gallery.md](./examples/demos/08-editorial-gallery.md) |
| **09** | **Ultra-Short Portal / Monorepo** | shadcn/ui · zed · supabase | **Under 55 lines** · hero banner · Docs link bar · Packages index table | [09-ultrashort-portal.md](./examples/demos/09-ultrashort-portal.md) |
| **10** | **Interactive Quickstart Cookbook** | ollama · affaan-m/ECC | Copy-paste recipes by line 15 + Command/Skill catalog + `<details>` | [10-quickstart-cookbook.md](./examples/demos/10-quickstart-cookbook.md) |

---

## Pre-Ship Auditor

Run the zero-dependency validator against any `README.md` before pushing:

```bash
node scripts/audit-readme.mjs README.md --style 02 --strict
```

Checks broken local file paths, broken `#anchor` links, missing blank lines after `</summary>`, unpaired dark/light `<picture>` blocks, badge bloat/style mismatch, AI-hype clichés, and Style `09` line caps.

---

## Hybrid Blends & Modes

Pair **one primary spine** with **one signature block**, or choose **Surgical Upgrade Mode** (preserves existing sponsors/Star History) or **Internal Team Mode** (`07 + 10`, zero badges):

| Repo Scenario | Blend | Composition |
| :--- | :---: | :--- |
| Native desktop app with complex core engine | **01 + 07** | Hardware hero & 2×2 screenshots + Mermaid architecture & invariants |
| Agent skill targeting global GitHub Trending | **02 + 03** | 4-column workflow strip + instant `npx` command & collapsible FAQ |
| High-speed Rust/Go CLI with interactive TUI | **04 + 06** | Benchmark bar chart + terminal preview & keybinding cheat-sheet |
| Private / internal engineering service | **07 + 10** | Top Mermaid diagram + 5-minute onboarding & copy-paste runbooks |

---

<details>
<summary><strong>Repository Layout &amp; Empirical Research Summary</strong></summary>

```text
readme-craft/
├── SKILL.md                         # Core agent skill entrypoint (3 modes, 5-step workflow)
├── scripts/
│   └── audit-readme.mjs             # Zero-dependency pre-ship README validator CLI
├── assets/                          # Icon + dark/light <picture> SVGs & Studio screenshots
├── references/
│   ├── archetypes.md                # Block specs, line budgets & hybrid blends
│   ├── patterns.md                  # Copy-paste GitHub Markdown/HTML patterns
│   ├── svg-craft.md                 # Calibrated GitHub Dark/Light SVG palette & text math
│   ├── research-benchmark.md        # Findings from 34 audited high-star repos
│   └── audit-checklist.md           # Mandatory pre-ship verification gate
└── examples/
    ├── studio.html                  # Offline 10-Style Interactive Wireframe Studio
    ├── build-studio.mjs             # Zero-dependency studio generator
    └── demos/01-*.md .. 10-*.md     # 10 standalone GitHub README demos
```

Empirical snapshot from auditing **34 live high-star repos** (full table in [`references/research-benchmark.md`](./references/research-benchmark.md)):
- **68%** use a centered `<div align="center">` hero; **32%** use deliberate zero-badge left-aligned Markdown.
- **75%** of recent breakouts adapt logos/diagrams with `<picture>` + `prefers-color-scheme: dark`.
- **71%** keep badges to `0–6` total; badge walls are gone.
- **74%** replace prose paragraphs with tables, 2×2 grids, and `<details>`.

</details>

## License

[MIT](./LICENSE)
