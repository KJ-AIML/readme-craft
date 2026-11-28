# GitHub README Craft Pattern Library

Battle-tested Markdown + GitHub-safe HTML blocks that render cleanly in both GitHub Light (`#ffffff`) and GitHub Dark (`#0d1117`).

---

## 1. Adaptive Dark/Light `<picture>` (Hero, Logo, Diagram, Chart)

GitHub natively honors `prefers-color-scheme` inside `<picture>` elements:

```html
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/hero-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="assets/hero-light.svg">
  <img alt="Descriptive alt text explaining what the visual proves" src="assets/hero-dark.svg" width="840">
</picture>
```

**Rules:**
- Always include a fallback `<img>` with meaningful `alt` text and an explicit `width`.
- When authoring SVG diagrams, bake an explicit rounded card background (`#0d1117`/`#161b22` for dark; `#f6f8fa`/`#ffffff` for light) so transparent text never becomes illegible.

---

## 2. Centered Product Hero (`01`, `02`, `03`, `08`, `09`)

```html
<div align="center">
  <img src="assets/icon.svg" alt="Product icon" width="88" height="88">
  <h1>Product Name</h1>
  <p><strong>One sharp contrast sentence killing the status quo.</strong></p>
  <p>
    <img src="https://img.shields.io/badge/macOS-13%2B-111318?style=flat-square" alt="macOS 13+">
    <img src="https://img.shields.io/badge/Rust-2024-CE422B?style=flat-square" alt="Rust 2024">
    <img src="https://img.shields.io/badge/License-MIT-10B981?style=flat-square" alt="License: MIT">
  </p>
  <p>
    <a href="#install"><strong>Install</strong></a> ·
    <a href="#how-it-works">How It Works</a> ·
    <a href="#architecture">Architecture</a> ·
    <a href="#safety">Safety</a>
  </p>
</div>
```

**Rules:**
- Max `6` badges total; keep `?style=flat-square` (or all `for-the-badge`) consistent across the entire row.
- Anchor links must match exact GitHub heading slugs.

---

## 3. 2×2 Screenshot / Mode Grid (`01`, `08`)

```html
<table>
  <tr>
    <td align="center" width="50%">
      <img src="assets/shot-dark.png" alt="Dark Obsidian mode" width="400"><br>
      <sub><strong>Dark Obsidian</strong> — high-contrast hunk focus</sub>
    </td>
    <td align="center" width="50%">
      <img src="assets/shot-light.png" alt="Light Alabaster mode" width="400"><br>
      <sub><strong>Light Alabaster</strong> — daylight editorial reading</sub>
    </td>
  </tr>
</table>
```

---

## 4. 4-Column Workflow Storyboard Strip (`02`)

```markdown
| 1 · Inspect | 2 · Select | 3 · Compose | 4 · Verify |
| :--- | :--- | :--- | :--- |
| Reads real manifests, CLI flags, and assets. | Picks the best-fit archetype (or hybrid). | Writes scannable blocks with dark/light media. | Audits commands, links, and zero-hype tone. |
```

---

## 5. GitHub Flavored Markdown Alerts (`03`, `07`)

Use sparingly (at most 1–2 per README) for genuine trust, safety, or prerequisite callouts:

```markdown
> [!IMPORTANT]
> Runs 100% locally. No source code leaves your machine.

> [!CAUTION]
> Never point `--root` at a live production volume without `--dry-run`.
```

Supported types: `NOTE`, `TIP`, `IMPORTANT`, `WARNING`, `CAUTION`.

---

## 6. Native Mermaid Architecture Diagram (`07`)

Keep diagrams horizontal (`flowchart LR`) or compact vertical (`flowchart TD`) with 4–7 nodes max so they stay legible without zooming:

````markdown
```mermaid
flowchart LR
  A[Input Repo] --> B[Ground-Truth Audit]
  B --> C{Archetype Router}
  C --> D[Wireframe Draft]
  D --> E[Pre-Ship Audit]
```
````

---

## 7. Collapsible Depth via `<details>` (`01`, `03`, `06`, `10`)

Always include a blank line after `</summary>` so GitHub parses inner Markdown tables and code blocks properly:

```html
<details>
<summary><strong>Advanced flags &amp; environment variables</strong></summary>

| Flag | Default | Purpose |
| :--- | :--- | :--- |
| `--dry-run` | `false` | Preview changes without writing |
| `--json` | `false` | Machine-readable output |

</details>
```

---

## 8. Multi-Language Bar (`03` — Only When Translations Actually Exist)

```html
<p align="center">
  <strong>English</strong> ·
  <a href="./docs/README.th.md">ไทย</a> ·
  <a href="./docs/README.zh-CN.md">简体中文</a> ·
  <a href="./docs/README.ja.md">日本語</a>
</p>
```

Never add dead translation links to look international.
