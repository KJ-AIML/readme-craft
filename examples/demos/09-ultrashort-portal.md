<!-- STYLE 09: ULTRA-SHORT PORTAL / MONOREPO INDEX (shadcn/ui, Zed, Supabase DNA) -->
<!-- WIREFRAME BLOCK 1: Under 55 Lines Total — Wordmark + 1-Sentence Pitch + Hero + Docs Link Bar -->
<div align="center">
  <a href="https://kestrel.dev">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="docs/brand/kestrel-hero-dark.png">
      <img src="docs/brand/kestrel-hero-light.png" width="840" alt="[WIREFRAME SLOT: 840x360 brand hero banner with product preview]">
    </picture>
  </a>

  <h3>kestrel</h3>
  <p>Fast, local-first visual git diff &amp; parallel worktree studio in Rust + GPUI.</p>

  <p>
    <a href="https://kestrel.dev/docs"><b>Documentation</b></a> ·
    <a href="https://kestrel.dev/docs/quickstart">Quickstart</a> ·
    <a href="https://github.com/KJ-AIML/kestrel/releases">Releases</a> ·
    <a href="https://kestrel.dev/examples">Examples</a> ·
    <a href="https://discord.gg/kestrel">Discord</a>
  </p>
</div>

<!-- WIREFRAME BLOCK 2: 1-Line Install -->
## Quickstart

```sh
brew install kj-aiml/tap/kestrel && kestrel
```

Full installation guides for macOS, Windows, and Linux are at [kestrel.dev/docs/install](https://kestrel.dev/docs/install).

<!-- WIREFRAME BLOCK 3: Compact Monorepo Index Table -->
## Workspace packages

| Package | Description | Crate |
| :--- | :--- | :--- |
| [`crates/kestrel-core`](crates/kestrel-core) | Pure diff engine, hunk grouping, conflict classifier | [![crates.io](https://img.shields.io/crates/v/kestrel-core?style=flat-square)](https://crates.io/crates/kestrel-core) |
| [`crates/kestrel-git`](crates/kestrel-git) | Lock-free git & worktree lifecycle adapter | [![crates.io](https://img.shields.io/crates/v/kestrel-git?style=flat-square)](https://crates.io/crates/kestrel-git) |
| [`apps/kestrel-ui`](apps/kestrel-ui) | Native GPUI desktop application (`4.8 MB`) | — |
| [`apps/kestrel-cli`](apps/kestrel-cli) | Headless CLI & agent `# Re:` review bridge | [![crates.io](https://img.shields.io/crates/v/kestrel-cli?style=flat-square)](https://crates.io/crates/kestrel-cli) |

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md) and run `cargo run -p xtask -- verify` before opening a pull request.

## License

Licensed under the [MIT License](LICENSE).
