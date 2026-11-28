# Pre-Ship README Audit Checklist

Run every check below before finalizing or committing a `README.md`.

## 1. Ground-Truth Integrity (Zero Hallucinations)
- [ ] Every install command (`npx`, `brew`, `cargo`, `pip`, `curl`) is verified against the repo's real package name, release repo, or entrypoint.
- [ ] Every CLI command, flag, and config key exists in the actual codebase.
- [ ] Every benchmark number or hardware figure is either measured and reproducible or omitted (never guessed).
- [ ] Every relative link (`assets/...`, `docs/...`, `LICENSE`, `./references/...`) resolves to a real file on disk.
- [ ] Every `#anchor` link matches an actual heading in the document.

## 2. First-Screen Conversion (5-Second Test)
- [ ] A first-time visitor understands **what this is** and **why it beats the status quo** within 5 seconds.
- [ ] A concrete proof artifact (hero visual, diagram, terminal preview, benchmark, or runnable snippet) appears above or at the first fold.
- [ ] Copy-paste install or quickstart appears within the first 2 screens.

## 3. Visual & Theme Hygiene
- [ ] Badges are either `0` (Styles `05`, `08`) or `3–6` style-matched pills (never a cluttered badge wall).
- [ ] Custom SVG logos, charts, and diagrams adapt cleanly to both GitHub Light and GitHub Dark via `<picture>` (or have high-contrast self-contained frames).
- [ ] Every `<details>` block has a blank line after `</summary>` so inner Markdown renders properly.
- [ ] Tables are compact (<= 4–5 columns) and readable without horizontal scroll traps.

## 4. Anti-Slop Tone Gate
- [ ] Zero AI hype clichés (*"Revolutionary"*, *"Game-changing"*, *"Seamless"*, *"Supercharge"*, *"Unleash"*, *"Cutting-edge"*, *"Elevate"*).
- [ ] No empty marketing paragraphs — every paragraph is <= 3 lines or converted into a table/list.
- [ ] Honest scope, limitations, or safety guarantees are stated clearly where relevant.
- [ ] Line count matches the chosen archetype's budget (especially Style `09` <= 55 lines).
