<!-- STYLE 07: ARCHITECTURE-FIRST SYSTEMS BLUEPRINT (Century / Tauri / XCL DNA) -->
<!-- WIREFRAME BLOCK 1: Clean Icon + H1 + Technical Value Prop + Compact Spec Strip -->
<p align="center">
  <img src="docs/media/kestrel-icon.svg" width="64" height="64" alt="Kestrel">
</p>

<h1 align="center">Kestrel</h1>

<p align="center">
  <strong>A local-first visual git diff engine, parallel worktree controller, and structured agent review bridge.</strong>
</p>

<p align="center">
  <code>macOS + Windows</code> · <code>Rust + GPUI</code> · <code>Zero Git Locks</code> · <code>Portable Binary (4.8 MB)</code> · <code>v1.0.0</code>
</p>

---

Parallel coding agents frequently edit multiple branches and worktrees at once. Standard git clients lack worktree-aware dry-run merging and structured feedback loops back into agent sessions. **Kestrel** unifies read-only git inspection, conflict-safe worktree merges, and line-referenced `# Re:` agent replies inside one layered Rust runtime.

<!-- WIREFRAME BLOCK 2: Top-Level Mermaid Architecture Flowchart (Signature Systems Move) -->
## System Architecture

```mermaid
flowchart LR
  User["Engineer (GPUI Split Diff & Worktree Deck)"] <--> Engine["L4 Kestrel Engine (CommandRegistry + R1-R4 Guards)"]
  Engine <--> Diff["L2 Diff Core (Myers/Histogram + Intent Grouping)"]
  Engine <--> Git["L5 Git Adapter (--no-optional-locks + merge-tree)"]
  Git <--> Repo[("Local .git + Parallel Worktrees")]
  Engine --> Reply["# Re: file:line Feedback Bridge"]
  Reply --> Agents["Coding Agents (Claude Code · Codex · Antigravity · Cursor)"]
```

- **Strict layered DAG (`L0`–`L5`):** Domain logic (`kestrel-core`) has zero `std::fs` or `std::process` dependencies, verified in CI by `cargo run -p xtask -- verify`.
- **Zero lock contention:** Every status/diff read uses `git --no-optional-locks` so background polls never block `git commit`, pre-commit hooks, or IDE operations.

<!-- WIREFRAME BLOCK 3: Capability x Mode Matrix Table -->
## Modes & Integrations

| Mode | Entrypoint | Capabilities |
| :--- | :--- | :--- |
| **Desktop Studio** | `kestrel` (GPUI window) | 120 FPS split/unified diff, hunk staging, worktree deck, inline review notes, PR Markdown export |
| **Headless CLI** | `kestrel diff / worktrees / merge` | Scriptable JSON/Markdown output for CI pipelines and coding agent tools |
| **Agent Skill** | `npx skills add KJ-AIML/kestrel -g` | Teaches Claude Code, Codex, and Antigravity how to open visual reviews and consume `# Re:` replies |

<!-- WIREFRAME BLOCK 4: Security & Data Invariants (GFM Alerts) -->
## Engineering Invariants

> [!TIP]
> **Conflict-safe worktree merges:** `kestrel merge <branch>` always executes `git merge-tree --write-tree` in memory first. If any conflict is detected, `main` is never modified and conflicting hunks open directly in the diff canvas.

> [!CAUTION]
> **Symlink-safe worktree removal:** Before removing a worktree directory, Kestrel verifies no dirty/unmerged commits exist (unless `--force` is confirmed) and unlinks external symlinks/NTFS junctions without recursing into targets.

<!-- WIREFRAME BLOCK 5: Grouped CLI Subcommand Reference -->
## CLI Reference

```sh
# Inspection (strictly read-only, --no-optional-locks)
kestrel diff [BASE..HEAD] [--json]
kestrel worktrees [--json]
kestrel status

# Worktree lifecycle
kestrel commit <WORKTREE> -m "message"
kestrel merge <BRANCH> --dry-run
kestrel merge <BRANCH> [--cleanup]
kestrel remove <WORKTREE> [--force]

# Agent & PR bridge
kestrel review --export-md
kestrel audit --limit 25
```

<!-- WIREFRAME BLOCK 6: Build, Test & Architecture Docs -->
## Build & Verification

```sh
cargo run -p xtask -- verify               # layer DAG + purity + clippy -D warnings + unit tests
cargo build --release -p kestrel-ui -p kestrel-cli
```

## Documentation

- [`SPEC.md`](SPEC.md) — Command contracts, JSON schemas, and git adapter invariants.
- [`docs/KNOWLEDGE.md`](docs/KNOWLEDGE.md) — Architecture decisions and non-regression rules.
- [`CHANGELOG.md`](CHANGELOG.md) — Release history and SHA-256 checksums.
