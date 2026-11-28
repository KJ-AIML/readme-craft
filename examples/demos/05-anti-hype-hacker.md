<!-- STYLE 05: ANTI-HYPE HACKER MANIFESTO (unslop, mattpocock/skills, deepseek-harness, karpathy-skills DNA) -->
<!-- WIREFRAME BLOCK 1: Left-Aligned Pure Markdown H1 — ZERO Badges, ZERO Marketing Fluff -->
# Kestrel

A fast, local git diff viewer and worktree manager built for engineers who use coding agents every day.

## The problem

Coding agents make writing code cheap and **reviewing code expensive**.

When an agent edits 30 files, you have three bad options:
- Pipe `git diff` into `less` and lose track of how changes relate across files.
- Open a 300 MB Electron git client that takes two seconds to paint a window and stalls on lockfiles.
- Push a messy branch to GitHub just to get a readable split diff, then burn 10 minutes typing line numbers back into your agent chat.

Kestrel is a single 4.8 MB Rust binary that opens in 38 ms, groups hunks by change intent, lets you inspect parallel `git worktree` checkouts side by side, and copies exact `# Re: file:line` notes back to your agent.

<!-- WIREFRAME BLOCK 2: Concrete Before vs After Code/Terminal Contrast (No Hype, Pure Proof) -->
## Before vs After

**Without Kestrel:**
```text
You: "Hey in src/auth/session.rs somewhere around the token refresh function,
     you removed the expiry check. Also check the second worktree before merging."
Agent: *guesses wrong line, edits unrelated function, leaves dirty worktree*
```

**With Kestrel:**
```markdown
# Re: src/auth/session.rs:118-126 (hunk #3)
Restore the `expires_at <= now` guard before issuing a refresh token.
Keep the new retry backoff on line 131.
```
One click on the hunk -> type one sentence -> paste into Claude Code / Codex / Antigravity.

<!-- WIREFRAME BLOCK 3: 3-Command Quickstart -->
## Install

```sh
brew install kj-aiml/tap/kestrel     # macOS
winget install KJAIML.Kestrel        # Windows
cargo install --locked kestrel-cli   # from source (Rust 1.99+)
```

Run `kestrel` inside any Git repository.

<!-- WIREFRAME BLOCK 4: Opinionated Engineering Principles / Non-Goals -->
## Principles (and non-goals)

1. **Git is the source of truth.** Kestrel reads `.git` directly with `--no-optional-locks`. No proprietary database, no hidden state, no mandatory hooks.
2. **Local means local.** Zero telemetry, zero sign-in, zero cloud sync.
3. **Dry-run before touching `main`.** Worktree merges run `git merge-tree --write-tree` first. If there is a conflict, `main` stays untouched.
4. **Non-goal: replacing your editor.** Kestrel is for *reading, judging, and steering diffs* fast — not writing 500 lines of code inside a diff pane.

## Commands

```sh
kestrel                      # open current repo diff
kestrel diff main..HEAD      # review branch against main
kestrel worktrees            # list all worktrees + dirty/ahead status
kestrel merge feat/x --dry   # check merge conflicts without touching main
```

## Contributing

Keep PRs small, run `cargo run -p xtask -- verify`, and don't add runtime dependencies without a benchmark showing why.

MIT License.
