<!-- STYLE 01: HARDWARE INSTRUMENT (AGY Swap / SAMO / Kiri DNA) -->
<!-- WIREFRAME BLOCK 1: Centered Hardware Icon + Wordmark + 1-Line Contrast Pitch + 5 Curated Badges + Anchor Nav -->
<div align="center">

<img src="docs/media/kestrel-icon.svg" width="112" height="112" alt="Kestrel icon: emerald diff chevron on matte obsidian bezel">

# Kestrel

**Review git diffs and parallel worktrees at 120 FPS — without Electron eating 1 GB of RAM.**<br>
A native macOS & Windows visual diff instrument and paired CLI, built in Rust with GPUI.

[![macOS 13+](https://img.shields.io/badge/macOS-13%2B-242A33?logo=apple&logoColor=white)](#macos)
[![Windows 10/11](https://img.shields.io/badge/Windows-10%2F11-243EB5?logo=windows11&logoColor=white)](#windows)
[![Rust 2024](https://img.shields.io/badge/Rust-Ed.%202024-CE422B?logo=rust&logoColor=white)](#build)
[![GPUI](https://img.shields.io/badge/UI-GPUI%2C%204.8%20MB-10B981)](#highlights)
[![License: MIT](https://img.shields.io/badge/license-MIT-199e70)](LICENSE)

<p>
  <b><a href="#install">Install</a></b> · <a href="#highlights">Highlights</a> · <a href="#architecture">Architecture</a> · <a href="#cli">CLI</a> · <a href="#safety-guarantees">Safety (R1–R4)</a>
</p>

<br>

<!-- WIREFRAME BLOCK 2: Full-Width Animated Hero Demo (820px) + Subtle Caption -->
<img src="docs/media/kestrel-hero-demo.gif" width="820" alt="[WIREFRAME SLOT: 820x480 60fps GIF — switching Dark/Light, stepping hunks, and merging a worktree in 12s]">

<sub>Native GPU-rendered GPUI workspace (no Electron, no WebView, 4.8 MB release bundle) — Dark Obsidian &amp; Light Alabaster themes, live worktree diff, and inline AI PR notes.</sub>

</div>

<!-- WIREFRAME BLOCK 3: Crisp 2-Paragraph "What it is" -->
## What it is

Reviewing 40-file agent diffs inside a terminal scrollback or a sluggish browser tab breaks focus fast. **Kestrel** opens in **38 ms**, renders syntax-highlighted split diffs on the GPU, lets you stage individual hunks or lines, and inspects every parallel `git worktree` side by side without leaving your repo.

Built in layered Rust (`L0`–`L5`, zero `unsafe`, zero `.unwrap()`) with **zero cloud upload** — your repository never leaves disk unless you explicitly send a hunk to your own local coding agent.

<!-- WIREFRAME BLOCK 4: Scannable Highlights + 2x2 Dark/Light Screenshot Showcase Grid -->
## Highlights

- **38 ms cold boot, 4.8 MB binary.** Opens a 50,000-line diff instantly with smooth 120 FPS scrolling.
- **Parallel Worktree Deck.** See every active branch/worktree, inspect untracked files, commit, and run conflict-safe `git merge-tree` dry-runs in one click.
- **Inline Agent Review Loop.** Click any diff line, attach a comment, and copy structured `# Re: file:line` feedback straight back to Claude Code, Codex, or Antigravity.
- **Dark Obsidian & Light Alabaster + Compact Mode.** Instant theme switching and a Privacy toggle that masks repo/branch names during screen shares.

<table>
  <tr>
    <td width="50%"><img src="docs/media/overview-dark.png" alt="[WIREFRAME SLOT: 1280x800 Dark Obsidian split diff]"></td>
    <td width="50%"><img src="docs/media/overview-light.png" alt="[WIREFRAME SLOT: 1280x800 Light Alabaster split diff]"></td>
  </tr>
  <tr>
    <td align="center"><sub><b>Split Diff — Dark (Obsidian)</b> · 120 FPS hunk staging &amp; word-level highlights</sub></td>
    <td align="center"><sub><b>Split Diff — Light (Alabaster)</b> · High-contrast daylight ledger</sub></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/media/worktree-deck.png" alt="[WIREFRAME SLOT: 1280x800 Worktree Deck]"></td>
    <td width="50%"><img src="docs/media/agent-annotations.png" alt="[WIREFRAME SLOT: 1280x800 Inline agent comment]"></td>
  </tr>
  <tr>
    <td align="center"><sub><b>Worktree Deck</b> · Dry-run merge &amp; clean branch removal</sub></td>
    <td align="center"><sub><b>Agent Loop</b> · Line-pinned <code># Re:</code> replies for coding agents</sub></td>
  </tr>
</table>

<!-- WIREFRAME BLOCK 5: Dark/Light Adaptive <picture> Architecture Diagram + Compact Layer Table -->
## Architecture

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/media/arch-dark.png">
    <img src="docs/media/arch-light.png" width="820" alt="[WIREFRAME SLOT: Dark/Light adaptive isometric architecture diagram]">
  </picture>
</p>

| Layer | Crate | Responsibility |
| :---: | :--- | :--- |
| `L0–L2` | `kestrel-core` | Pure Myers/Patience diff engine, hunk parser, dry-run conflict classifier |
| `L3–L4` | `kestrel-engine` | Command registry, audit log, `R1–R4` destructive-op guardrails |
| `L5` | `kestrel-git` | Read-only `--no-optional-locks` git adapter & worktree lifecycle |
| `App` | `kestrel-ui` · `kestrel-cli` | Native GPUI desktop window + paired `kestrel` CLI |

<!-- WIREFRAME BLOCK 6: OS-Split Install + Paired CLI -->
## Install

### macOS
```sh
brew install kj-aiml/tap/kestrel
# or download AGY-Kestrel-v1.0.0-macos-arm64.dmg from GitHub Releases
```

### Windows
```powershell
winget install KJAIML.Kestrel
```

## CLI

```sh
kestrel diff                         # open working tree in GPU diff viewer
kestrel worktrees                    # inspect all active worktrees & ahead/behind counts
kestrel merge --dry-run feat/auth    # conflict-safe git merge-tree preview
```

<!-- WIREFRAME BLOCK 7: Explicit Safety Guarantees Table (R1-R4) -->
## Safety guarantees

| Rule | Guarantee |
| :---: | :--- |
| **R1** | Read-only inspection always runs with `git --no-optional-locks` — never blocks your IDE or hooks. |
| **R2** | Zero telemetry, zero cloud sync, zero OAuth reads. |
| **R3** | Destructive operations (`discard hunk`, `remove dirty worktree`) require explicit confirmation. |
| **R4** | Every mutation is recorded in a local redacted audit log (`kestrel audit`). |

## License

[MIT](LICENSE)
