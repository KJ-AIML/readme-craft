<!-- STYLE 04: SPEED & BENCHMARK CRUSHER (astral-sh/uv, oven-sh/bun, fast-anything, kiri DNA) -->
<!-- WIREFRAME BLOCK 1: Compact Centered Wordmark + Contrarian 1-Liner + 3 Minimal Badges -->
<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/brand/kestrel-wordmark-dark.svg">
  <img src="docs/brand/kestrel-wordmark-light.svg" width="260" alt="[WIREFRAME SLOT: Dark/Light SVG wordmark]">
</picture>

<h3>Electron git GUIs burn 900 MB RAM and stall on large diffs.<br>Kestrel boots in 38 ms and renders 50,000 lines at 120 FPS.</h3>

[![CI](https://img.shields.io/github/actions/workflow/status/KJ-AIML/kestrel/ci.yml?style=flat-square&label=CI)](https://github.com/KJ-AIML/kestrel/actions)
[![Release](https://img.shields.io/github/v/release/KJ-AIML/kestrel?style=flat-square)](https://github.com/KJ-AIML/kestrel/releases)
[![MIT](https://img.shields.io/badge/license-MIT-blue?style=flat-square)](LICENSE)

</div>

<!-- WIREFRAME BLOCK 2: Dark/Light Adaptive Benchmark Bar Chart Right Above the Fold (Signature `uv` Move) -->
<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/benchmarks/diff-50k-dark.svg">
    <img src="docs/benchmarks/diff-50k-light.svg" width="760" alt="[WIREFRAME SLOT: Horizontal benchmark bar chart — Kestrel 38ms (42x faster) vs Electron GUI 1,620ms vs Web PR 2,410ms]">
  </picture>
  <br>
  <i>Cold open + syntax-highlighted split diff of a 50,000-line Rust monorepo commit on Apple M3 Pro (lower is better).</i>
</p>

<!-- WIREFRAME BLOCK 3: Tight, High-Density Highlights List (uv-style) -->
## Highlights

- 🚀 **42× faster cold startup** (`38 ms` vs `1.6 s`) and **18× lower idle RAM** (`48 MB` vs `890 MB`).
- ⚡ **Zero-copy Myers & Histogram diff engine** written in pure Rust (`kestrel-core`), with incremental tree-sitter highlighting off the UI thread.
- 🌿 **Parallel git worktree studio** with conflict-safe `git merge-tree --write-tree` dry-runs before touching `main`.
- 🤖 **Line-pinned agent feedback (`# Re:`)** for Claude Code, Codex, Antigravity, and Cursor.
- 🔒 **Zero background git locks** (`--no-optional-locks`), zero Electron, zero telemetry.
- 📦 **Single 4.8 MB static binary** — install via `brew`, `curl`, `cargo`, or `winget`.

<!-- WIREFRAME BLOCK 4: Multi-Package-Manager 1-Line Install Block (First 60 Lines!) -->
## Installation

```sh
# macOS & Linux (standalone installer)
curl -LsSf https://kestrel.dev/install.sh | sh

# Homebrew
brew install kj-aiml/tap/kestrel

# Cargo
cargo install --locked kestrel-cli
```

```powershell
# Windows
winget install KJAIML.Kestrel
```

<!-- WIREFRAME BLOCK 5: Brutally Honest Benchmark & Feature Comparison Matrix -->
## Benchmarks & comparison

| Metric / Capability | **Kestrel** | Electron Git GUI | Browser PR Tab | Terminal `git diff` |
| :--- | :---: | :---: | :---: | :---: |
| **Cold open (50k lines)** | **38 ms** | 1,620 ms | 2,410 ms | 110 ms |
| **Idle memory** | **48 MB** | 890 MB | 640 MB | 12 MB |
| **Binary size** | **4.8 MB** | 285 MB | — | Built-in |
| **Intent-grouped hunks** | ✅ | ❌ | ⚠️ Manual | ❌ |
| **Parallel worktree dry-run merge** | ✅ | ⚠️ Partial | ❌ | ⚠️ CLI only |
| **Line-pinned `# Re:` agent replies** | ✅ | ❌ | ❌ | ❌ |
| **Works 100% offline** | ✅ | ✅ | ❌ | ✅ |

<details>
<summary><b>Benchmark methodology &amp; reproduction script</b></summary>

Measured with `hyperfine --warmup 3` on macOS 15 (Apple M3 Pro, 36 GB RAM) against a synthetic 50,000-line diff across 120 files. Reproduce locally with `./scripts/bench.sh`.

</details>

## Usage

```sh
kestrel                          # open GPU diff viewer on current repository
kestrel diff main..HEAD          # compare branch range
kestrel worktrees                # inspect dirty worktrees & dry-run merge status
kestrel review --export-md       # emit GitHub PR Markdown summary to stdout
```

## License

Dual-licensed under [MIT](LICENSE-MIT) or [Apache-2.0](LICENSE-APACHE).
