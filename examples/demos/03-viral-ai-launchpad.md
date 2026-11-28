<!-- STYLE 03: VIRAL AI LAUNCHPAD (2026 Mega-Star Formula: morluto/rea, browser-use, ponytail) -->
<!-- WIREFRAME BLOCK 1: Multi-Language Bar + Bold Punchy Headline + Social Proof Badges + 1-Line Install Pill -->
<div align="center">

**English** · [ไทย](docs/readme/README_th.md) · [简体中文](docs/readme/README_zh.md) · [日本語](docs/readme/README_ja.md) · [한국어](docs/readme/README_ko.md) · [Español](docs/readme/README_es.md) · [Deutsch](docs/readme/README_de.md)

# Kestrel: Visual Git & AI PR Studio

### Stop squinting at 1,200-line agent diffs. Review, annotate, and merge in 10 seconds.

**See what your AI agent actually changed. Click one hunk. Ship with zero regressions.**

[![GitHub stars](https://img.shields.io/github/stars/KJ-AIML/kestrel?style=flat-square&logo=github)](https://github.com/KJ-AIML/kestrel/stargazers)
[![Downloads](https://img.shields.io/github/downloads/KJ-AIML/kestrel/total?style=flat-square&label=downloads)](https://github.com/KJ-AIML/kestrel/releases)
[![MIT license](https://img.shields.io/badge/license-MIT-f4c430?style=flat-square)](LICENSE)
[![macOS | Windows | Linux](https://img.shields.io/badge/macOS%20%7C%20Windows%20%7C%20Linux-4493F8?style=flat-square)](#quick-start)
[![skills.sh](https://img.shields.io/badge/skills.sh-ready-10B981?style=flat-square)](https://skills.sh/)

**[Website](https://kestrel.dev) · [Live Demo](https://kestrel.dev/demo) · [Showcases](#showcases) · [FAQ](#faq) · [Discord](https://discord.gg/kestrel)**

[Quick start](#quick-start) · [Why Kestrel](#why-kestrel) · [Showcases](#showcases) · [How it works](#how-it-works) · [FAQ](#faq)

<br>

<code>npx kestrel-review init</code>

</div>

<!-- WIREFRAME BLOCK 2: Official Source / Security GFM Callout -->
> [!IMPORTANT]
> Get Kestrel only from [KJ-AIML/kestrel](https://github.com/KJ-AIML/kestrel) or [kestrel.dev](https://kestrel.dev).
> Kestrel runs 100% locally — it never uploads your source code or requires a cloud account.

<!-- WIREFRAME BLOCK 3: Centered Hero Video / GIF Showcase -->
<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/media/viral-hero-dark.gif">
    <img src="docs/media/viral-hero-light.gif" width="860" alt="[WIREFRAME SLOT: 860x480 high-impact 15s demo GIF with bold callouts]">
  </picture>
</div>

<!-- WIREFRAME BLOCK 4: 3-Line Problem -> Solution Punch -->
## Why Kestrel

AI coding agents write 10× more code than humans review. Reviewing giant diffs in plain terminal text causes two disasters:
1. **Rubber-stamping bugs** because scrolling 40 files in a terminal is exhausting.
2. **Wasting 15 minutes explaining** *"in `src/auth.ts` around line 88, don't swallow the error"* back into chat.

**Kestrel fixes both in one native window:** group hunks by feature, click a line to leave a note, copy `# Re: src/auth.ts:88` straight to your agent, and watch the fixed diff live-reload.

<!-- WIREFRAME BLOCK 5: Copy-Paste Quick Start -->
## Quick start

```sh
# 1. Install globally (macOS / Linux / Windows)
npx kestrel-review init

# 2. Launch visual review on your current repo
kestrel
```

Works out of the box with **Claude Code**, **Antigravity**, **Codex**, **Cursor**, and any standard Git repository.

<!-- WIREFRAME BLOCK 6: Real-World Showcases Grid -->
## Showcases

| Scenario | Before (Terminal `git diff`) | With Kestrel |
| :--- | :--- | :--- |
| **42-file agent refactor** | 1,800 lines of unsorted diff text | 4 collapsible intent groups + risk badges |
| **3 parallel agent worktrees** | Manual `cd` + `git status` juggling | Unified Worktree Deck + 1-click dry-run merge |
| **Requesting a surgical fix** | Copy file path, count line numbers, paste in chat | Click hunk → type note → **Copy `# Re:`** |

<!-- WIREFRAME BLOCK 7: Collapsible FAQ (<details>) for Zero Clutter -->
## FAQ

<details>
<summary><b>Does Kestrel send my code to any server?</b></summary>

No. Kestrel is a 4.8 MB native Rust binary that reads your local `.git` directory directly. Nothing leaves your machine.

</details>

<details>
<summary><b>Does it replace GitHub PRs or my IDE?</b></summary>

No — it sits right between your coding agent and `git push`. You review locally in 10 seconds, then export clean PR Markdown straight to GitHub.

</details>

<details>
<summary><b>How do I uninstall or reset cleanly?</b></summary>

Kestrel never modifies `.git/config` or installs mandatory git hooks. Uninstall with `brew uninstall kestrel` or delete the single binary.

</details>

---

<div align="center">
  If Kestrel saved you from shipping a broken agent diff, consider giving it a ⭐ on GitHub!
</div>
