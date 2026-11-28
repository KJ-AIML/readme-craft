# Empirical Benchmark: 34 High-Star GitHub READMEs

Summary of live structural patterns audited across weekly hot repos (★4.4K–13.7K), monthly breakouts (★14K–44.5K), yearly mega-hits (★200K–480K), 16 iconic dev tools (`uv`, `bun`, `ghostty`, `zed`, `bubbletea`, `shadcn/ui`, `tauri`, `ollama`, `typst`, `lazygit`, `supabase`, `excalidraw`, `browser-use`, `ratatui`, `atuin`), and native craft benchmarks (`AGY Swap`, `Clarify`, `Century`).

## Observed Structural Rates

| Structural Signal | Observed Rate | Craft Takeaway |
| :--- | :---: | :--- |
| Centered Hero (`<div align="center">`) | **68%** | Dominant for visual apps, AI tools, and launch repos; remaining 32% are deliberate zero-badge hacker/skill repos. |
| Dark/Light `<picture>` Adaptation | **38% overall · 75% of recent breakouts** | Strongest immediate signal of visual craft on GitHub. |
| Restrained Badges (`0–6` total) | **71%** | Either `0` badges (minimalist/hacker authority) or `3–6` color-matched pills. Badge walls reduce trust. |
| Tables, Media Grids & `<details>` | **74%** | High-star READMEs replace prose paragraphs with scannable matrices, grids, and collapsible depth. |
| Global i18n Navigation Bar | **75% of mega-hit launches** | Strong multiplier for global AI/dev tools when real translations exist. |

## The 7 Laws That Drive Stars & Adoption

1. **5-Second Above-the-Fold Clarity**: Identity + status-quo contrast + visual/code proof before scroll #1.
2. **Contrast Over Description**: Name the pain you kill in line 1 instead of listing adjectives.
3. **One Proof Artifact > Five Paragraphs**: A crisp GIF, dark/light SVG diagram, benchmark chart, or 4-column strip beats walls of text.
4. **Audience-Style Fit**: Match visual density to the exact reader (visual user vs. Rust systems engineer vs. HN skeptic).
5. **Dark/Light Theme Respect**: Never ship dark-only screenshots or unreadable transparent SVGs.
6. **Early Copy-Paste Proof, Collapsible Depth**: Install/first-run early; config matrices & FAQs inside `<details>`.
7. **Radical Honesty**: Real numbers, explicit safety guarantees (`R1–R5`), and non-goals signal engineering seniority.
