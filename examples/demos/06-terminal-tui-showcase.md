<!-- STYLE 06: TERMINAL-FIRST TUI SHOWCASE (Charm Bubbletea, Lazygit, Ratatui, Atuin DNA) -->
<!-- WIREFRAME BLOCK 1: Crisp Terminal Banner + Minimal Tagline + Restrained Shields -->
<p align="center">
  <img src="docs/media/kestrel-tui-banner.svg" width="540" alt="[WIREFRAME SLOT: Terminal-styled SVG logo with monospace subtitle]">
</p>

<p align="center">
  <b>Keyboard-first git diff viewer &amp; parallel worktree TUI/GPU deck for terminal power users.</b>
</p>

<p align="center">
  <a href="https://crates.io/crates/kestrel-cli"><img src="https://img.shields.io/crates/v/kestrel-cli?style=flat-square" alt="crates.io"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-green?style=flat-square" alt="MIT"></a>
  <img src="https://img.shields.io/badge/keyboard-100%25%20vim%20nav-7C3AED?style=flat-square" alt="100% keyboard nav">
</p>

<!-- WIREFRAME BLOCK 2: Instant Terminal Preview (ASCII / VHS GIF Frame) -->
```text
╭─ kestrel 0.9.4 ─ feat/oauth-retry (3 worktrees) ───────── 120 FPS · 38ms ─╮
│ WORKTREES              │ SPLIT DIFF · src/auth/session.rs (+14 / -4)      │
│ ● main        clean    │  116 │   let now = Utc::now();                   │
│ ◉ feat/oauth  +4 -1    │  117 │ - if token.expired(now) {                 │
│ ○ fix/mic     +2  0    │  117 │ + if token.expired(now) && !grace {       │
│                        │  118 │ +     return Err(AuthError::Expired);     │
│ FILES (4)              │  119 │ + }                                       │
│ M src/auth/session.rs  │ ──────────────────────────────────────────────── │
│ A tests/retry.rs       │ 💬 Note on L117-119 -> [y] Copy # Re: for agent  │
╰─ j/k:move  Space:stage  c:comment  y:copy #Re  m:dry-merge  ?:keys ───────╯
```

<p align="center">
  <img src="docs/media/kestrel-vhs-demo.gif" width="780" alt="[WIREFRAME SLOT: 780x440 Charm VHS terminal recording GIF]">
</p>

<!-- WIREFRAME BLOCK 3: Keyboard Muscle-Memory Cheat Sheet (Signature TUI Move) -->
## Keybindings

Every workflow works without touching the mouse (Vim-style navigation by default):

| Key | Action | Scope |
| :---: | :--- | :--- |
| `j` / `k` | Next / previous hunk or file | Global |
| `h` / `l` | Focus Worktree rail ↔ Diff canvas | Global |
| `Space` | Stage or unstage current hunk (or visual selection) | Diff |
| `c` | Pin an inline review comment on current line range | Diff |
| `y` | Copy all review notes as `# Re: file:line` for your coding agent | Diff |
| `m` | Run conflict-safe `git merge-tree` dry-run into `main` | Worktrees |
| `t` | Cycle theme (`Obsidian` / `Alabaster` / `Tokyo Night` / `Catppuccin`) | Global |
| `?` | Toggle interactive keybinding overlay | Global |

<!-- WIREFRAME BLOCK 4: Multi-Shell Installation & Aliases -->
## Install & shell setup

```sh
brew install kj-aiml/tap/kestrel     # macOS / Linux
cargo install --locked kestrel-cli   # Rust 1.99+
```

Add a one-letter alias and optional `git diff` pager hook:

```sh
# zsh / bash (~/.zshrc or ~/.bashrc)
alias k='kestrel'
alias kw='kestrel worktrees'
```

```fish
# fish (~/.config/fish/config.fish)
abbr -a k kestrel
abbr -a kw 'kestrel worktrees'
```

```powershell
# PowerShell ($PROFILE)
Set-Alias k kestrel
```

<!-- WIREFRAME BLOCK 5: Compact Config Snippet -->
## Configuration (`~/.config/kestrel/config.toml`)

```toml
theme = "tokyo-night"
diff_style = "split"        # split | unified
show_untracked = true
agent_reply_format = "re"   # re | github-pr
```

## License

[MIT](LICENSE)
