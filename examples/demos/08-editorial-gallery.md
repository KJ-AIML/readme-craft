<!-- STYLE 08: EDITORIAL GALLERY & CRAFT (Ghostty, Excalidraw, Typst DNA) -->
<!-- WIREFRAME BLOCK 1: Quiet Centered Emblem + Title + Minimal Text Nav (ZERO Badges!) -->
<h1 align="center">
  <img src="docs/media/kestrel-mark.svg" width="96" alt="Kestrel">
  <br>
  Kestrel
</h1>

<p align="center">
  Fast, native, calm git diff studio for humans working alongside coding agents.<br>
  Built in Rust and GPUI. Zero Electron. Zero cloud.
  <br><br>
  <a href="#about">About</a>
  ·
  <a href="https://kestrel.dev/download">Download</a>
  ·
  <a href="#gallery">Gallery</a>
  ·
  <a href="https://kestrel.dev/docs">Documentation</a>
  ·
  <a href="CONTRIBUTING.md">Contributing</a>
</p>

<!-- WIREFRAME BLOCK 2: Single Breathtaking Full-Bleed Dark/Light Adaptive Hero Canvas -->
<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/media/editorial-hero-dark.png">
    <img src="docs/media/editorial-hero-light.png" width="880" alt="[WIREFRAME SLOT: 880x540 clean studio window shot on subtle neutral backdrop, zero visual clutter]">
  </picture>
</p>

<!-- WIREFRAME BLOCK 3: Calm, Human 2-Paragraph Editorial "About" -->
## About

Most git tools make you choose between **speed** (terminal diffs that lose structural context), **visual clarity** (heavy Electron windows that stutter on large PRs), or **agent ergonomics** (manually copying file paths and line numbers back into chat).

**Kestrel** refuses that trade-off. It launches in under 40 milliseconds, paints crisp typographic split diffs at your display's native refresh rate, keeps every parallel `git worktree` visible in one quiet rail, and turns a single click on any changed line into a clean `# Re:` instruction your coding agent can act on immediately.

<!-- WIREFRAME BLOCK 4: Curated Visual Theme & Surface Gallery -->
## Gallery

<p align="center">
  <img src="docs/media/theme-obsidian.png" width="420" alt="[WIREFRAME SLOT: Obsidian theme]">
  &nbsp;
  <img src="docs/media/theme-alabaster.png" width="420" alt="[WIREFRAME SLOT: Alabaster Paper theme]">
</p>
<p align="center">
  <sub><b>Obsidian</b> (matte carbon for late-night reviews) &nbsp;·&nbsp; <b>Alabaster</b> (warm archival paper for daylight)</sub>
</p>

<p align="center">
  <img src="docs/media/theme-blueprint.png" width="420" alt="[WIREFRAME SLOT: Technical Blueprint theme]">
  &nbsp;
  <img src="docs/media/theme-tokyo.png" width="420" alt="[WIREFRAME SLOT: Tokyo Night theme]">
</p>
<p align="center">
  <sub><b>Blueprint</b> (technical CAD hairline rules) &nbsp;·&nbsp; <b>Tokyo Night</b> (low-glare indigo contrast)</sub>
</p>

<!-- WIREFRAME BLOCK 5: Restrained Getting Started + Community -->
## Getting started

Download the signed macOS DMG or Windows portable zip from [kestrel.dev/download](https://kestrel.dev/download), or install via package manager:

```sh
brew install kj-aiml/tap/kestrel
```

To build from source, see [HACKING.md](HACKING.md).

## Community & License

Questions, themes, and architecture discussions live in [GitHub Discussions](https://github.com/KJ-AIML/kestrel/discussions).
Kestrel is open source under the [MIT License](LICENSE).
