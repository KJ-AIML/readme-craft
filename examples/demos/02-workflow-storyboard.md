<!-- STYLE 02: WORKFLOW STORYBOARD (Clarify / craft-anything DNA) -->
<!-- WIREFRAME BLOCK 1: Centered Emblem + Clear 3-Line Value Story + Restrained Badges + Anchor Nav -->
<p align="center">
  <img src="docs/assets/kestrel-emblem.svg" width="148" height="148" alt="[WIREFRAME SLOT: 148x148 square brand emblem SVG]">
</p>

<h1 align="center">kestrel</h1>

<p align="center"><b>Turn messy AI-generated git diffs into structured visual reviews, worktree maps, and line-pinned agent replies.</b><br>
Your coding agent edits ten files across two worktrees; Kestrel groups the changes by intent, highlights risky hunks,<br>
and sends surgical <code># Re: file:line</code> feedback straight back to your agent — completely offline.</p>

<p align="center">
  <img src="https://img.shields.io/badge/Rust-native%204.8%20MB-CE422B" alt="Native Rust binary">
  <img src="https://img.shields.io/badge/runtime%20deps-0-0D9488" alt="Zero runtime dependencies">
  <a href="https://skills.sh/"><img src="https://img.shields.io/badge/npx%20skills-compatible-2563EB" alt="npx skills compatible"></a>
  <img src="https://img.shields.io/badge/themes-6%20built--in-E2862A" alt="6 built-in themes">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-555" alt="MIT license"></a>
</p>

<p align="center">
  <b><a href="#quick-start">Quick start</a></b> · <a href="#how-a-review-flows">Workflow</a> · <a href="#core-capabilities">Capabilities</a> · <a href="#cli-reference">CLI</a> · <a href="#design-notes">Design notes</a><br>
  <sub>Works with Antigravity · Claude Code · Codex · Cursor · Gemini CLI</sub>
</p>

<!-- WIREFRAME BLOCK 2: 4-Column Pipeline Storyboard Table (Signature Clarify Move) -->
<table>
  <tr>
    <td width="25%" valign="top">
      <b>1. Group by Intent</b><br>
      Clusters changed hunks by architectural role (API, UI, tests, migrations) instead of alphabetical file order.
    </td>
    <td width="25%" valign="top">
      <b>2. Inspect &amp; Trace</b><br>
      Step through call-site impacts, side-by-side split diffs, and untracked files in one native 120 FPS canvas.
    </td>
    <td width="25%" valign="top">
      <b>3. Pin Review Notes</b><br>
      Click any hunk, pick an option (<code>Approve</code> / <code>Request fix</code>), and write one line of feedback on the exact range.
    </td>
    <td width="25%" valign="top">
      <b>4. Reply &amp; Merge</b><br>
      Click <b>Copy reply for agent</b> for line-referenced <code># Re:</code> fixes, then dry-run merge the worktree cleanly.
    </td>
  </tr>
</table>

<!-- WIREFRAME BLOCK 3: Full-Width Animated Workflow Hero GIF -->
<p align="center">
  <img src="docs/assets/kestrel-workflow.gif" width="840" alt="[WIREFRAME SLOT: 840x500 end-to-end GIF showing Group -> Annotate -> Copy reply -> Live reload -> Merge]">
  <br>
  <sub>Kestrel reviewing its own PR: grouped hunks, inline comment on <code>src/diff.rs:142</code>, structured <code># Re:</code> reply, and conflict-safe merge.</sub>
</p>

<!-- WIREFRAME BLOCK 4: Copy-Paste Prompt + 1-Line Install Quick Start -->
## Quick start

Paste this into Antigravity, Claude Code, Codex, or Cursor:

```text
Install kestrel with `npx skills add KJ-AIML/kestrel -g`.
Then open a visual diff review of my current branch before I commit.
```

Or install the skill & CLI directly:

```sh
npx skills add KJ-AIML/kestrel -g     # install globally for all coding agents
brew install kj-aiml/tap/kestrel      # optional native GPU desktop viewer
```

Then ask your agent naturally:

- *"Open Kestrel to walk me through every security-sensitive hunk in this PR."*
- *"Compare worktree `feat/cache` against `main` and flag merge conflicts before merging."*
- *"Export this diff review as GitHub PR Markdown with a risk summary."*

<!-- WIREFRAME BLOCK 5: Secondary Visual Showcase -->
## How a review flows

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/assets/worktree-flow-dark.png">
    <img src="docs/assets/worktree-flow-light.png" width="820" alt="[WIREFRAME SLOT: Dark/Light adaptive annotated workflow diagram]">
  </picture>
  <br>
  <sub>Every worktree stays isolated on its own branch until <code>git merge-tree --write-tree</code> proves a clean merge.</sub>
</p>

<!-- WIREFRAME BLOCK 6: Scannable Capability Table -->
## Core capabilities

| Capability | What it gives you |
| :--- | :--- |
| **Intent-grouped diffs** | Reads edits in story order (schema → backend → UI → tests) instead of raw `git diff` noise. |
| **Two-way agent reply loop** | Click any hunk to attach notes; **Copy reply for agent** emits `# Re: path:line` blocks your agent fixes in one shot. |
| **Worktree lifecycle studio** | Diff untracked files, commit, dry-run merge, and safely remove worktrees without touching `main`. |
| **PR Markdown export** | One click copies a clean GitHub PR summary with Mermaid diagrams and risk callouts. |
| **6 built-in themes** | `Obsidian`, `Alabaster`, `Paper`, `Blueprint`, `Tokyo Night`, and `Nord` — instant switch, zero reload. |

<!-- WIREFRAME BLOCK 7: Grouped CLI Reference -->
## CLI reference

| Command | Purpose |
| :--- | :--- |
| `kestrel review [base..head]` | Open visual grouped diff & annotation board for a branch or working tree |
| `kestrel worktrees` | List worktrees, dirty status, and ahead/behind counts |
| `kestrel merge <branch> --dry-run` | Run conflict-free merge simulation without modifying `main` |
| `kestrel md` | Export review notes and impact summary as GitHub PR Markdown |

<!-- WIREFRAME BLOCK 8: Collapsible Deep-Dive Notes (<details>) + GFM Note -->
## Design notes

> [!NOTE]
> Kestrel never sends repository diffs to external servers. All diffing, syntax highlighting, and worktree checks run 100% locally.

<details>
<summary><b>Architecture, performance budget &amp; git lock safety</b></summary>

- **Zero lock contention:** All background status/diff probes invoke git with `--no-optional-locks`.
- **Frame budget:** Syntax highlighting runs incrementally off the UI thread so scrolling stays locked at 120 FPS even on 50k-line lockfile diffs.
- **Symlink safety:** Deleting a worktree never recurses across external symlinks or NTFS junctions.

</details>
