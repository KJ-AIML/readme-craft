<!-- STYLE 10: INTERACTIVE QUICKSTART COOKBOOK (Ollama, affaan-m/ECC, mattpocock/skills DNA) -->
<!-- WIREFRAME BLOCK 1: Clean Compact Top -> Straight Into Copy-Paste Recipes by Line 15! -->
<div align="center">
  <img src="docs/media/kestrel-icon.svg" width="72" height="72" alt="Kestrel">
  <h1>Kestrel</h1>
  <p>Visual git diff, parallel worktree manager &amp; AI PR review recipes — local, fast, zero Electron.</p>
</div>

## Install

```sh
brew install kj-aiml/tap/kestrel          # macOS / Linux
winget install KJAIML.Kestrel             # Windows
npx skills add KJ-AIML/kestrel -g         # Agent skill (Claude / Codex / Antigravity / Cursor)
```

<!-- WIREFRAME BLOCK 2: Copy-Paste Task Cookbook (Immediate Daily Utility) -->
## Recipes

### 1. Review an AI agent's working-tree edits in 10 seconds
```sh
kestrel review --group-by intent
```
Click any risky hunk → leave a 1-line note → press `y` to copy `# Re: file:line` straight back into your agent.

### 2. Inspect and conflict-check 3 parallel agent worktrees
```sh
kestrel worktrees                         # see dirty status + ahead/behind for every branch
kestrel merge feat/billing --dry-run      # simulate merge in memory without touching main
kestrel merge feat/billing --cleanup      # merge cleanly & remove finished worktree
```

### 3. Generate a GitHub PR description from local diffs
```sh
kestrel review main..HEAD --export-md | pbcopy
```

### 4. Gate pull requests in GitHub Actions (zero-config risk summary)
```yaml
- name: Kestrel Diff Summary
  run: kestrel review origin/main..HEAD --export-md >> "$GITHUB_STEP_SUMMARY"
```

<!-- WIREFRAME BLOCK 3: Searchable Command / Skill Catalog Table -->
## Command & skill catalog

| Recipe / Command | What it does | Output |
| :--- | :--- | :--- |
| `kestrel` | Launch interactive 120 FPS split diff studio | Native GPUI window |
| `kestrel review --group-by intent` | Cluster changed files by feature/risk instead of path | Grouped board |
| `kestrel worktrees` | Audit every local worktree, dirty files, and branch drift | Table / `--json` |
| `kestrel merge <br> --dry-run` | Run `git merge-tree --write-tree` conflict check | Exit `0` clean / `2` conflicts |
| `kestrel md` | Emit GitHub-flavored PR summary + Mermaid impact graph | Markdown stdout |
| `/kestrel-review` *(agent skill)* | Ask Claude/Codex/Antigravity to open & resolve `# Re:` notes | Closed-loop edits |

<!-- WIREFRAME BLOCK 4: Expandable Advanced Recipes (<details>) -->
## Advanced recipes

<details>
<summary><b>Use Kestrel as your default <code>git difftool</code></b></summary>

```sh
git config --global diff.tool kestrel
git config --global difftool.kestrel.cmd 'kestrel diff "$LOCAL" "$REMOTE"'
git config --global difftool.prompt false
```

</details>

<details>
<summary><b>Custom ignore patterns for generated lockfiles &amp; snapshots</b></summary>

Create `.kestrelignore` in your repository root:
```gitignore
pnpm-lock.yaml
Cargo.lock
**/*.snap
```

</details>

<details>
<summary><b>Export JSON telemetry for custom review bots</b></summary>

```sh
kestrel diff main..HEAD --json | jq '.hunks[] | select(.risk == "high")'
```

</details>

## License

[MIT](LICENSE)
