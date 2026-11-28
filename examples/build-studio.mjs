// Builds the standalone, zero-dependency 10-Style GitHub README Wireframe Studio (studio.html)
// directly from demos/01-*.md .. demos/10-*.md with authentic GitHub Primer Light/Dark styling,
// live <picture> dark/light SVG wireframe mockups, toggleable Wireframe Blueprint redlines, and Raw Markdown view.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const DEMOS = path.join(ROOT, 'demos');

const STYLES = [
  {
    id: '01',
    file: '01-hardware-instrument.md',
    name: 'Hardware Instrument',
    tag: 'AGY Swap / SAMO DNA',
    inspired: 'AGY Swap · SAMO · Kiri · Ghostty',
    bestFor: 'Native desktop apps, menu-bar tools, visual dev utilities',
    signature: 'Centered icon + 5 curated pills + Hero GIF + 2×2 Dark/Light grid + Safety R1–R4 table',
    vibe: 'Precision matte product page',
  },
  {
    id: '02',
    file: '02-workflow-storyboard.md',
    name: 'Workflow Storyboard',
    tag: 'Clarify DNA',
    inspired: 'Clarify · craft-anything (★44K)',
    bestFor: 'AI agent skills, visual compilers, multi-step pipelines',
    signature: '4-column step strip (1→2→3→4) + animated workflow hero + natural prompt list',
    vibe: 'Visual pipeline narrative',
  },
  {
    id: '03',
    file: '03-viral-ai-launchpad.md',
    name: 'Viral AI Launchpad',
    tag: '2026 Mega-Star',
    inspired: 'morluto/rea (★480K) · browser-use · ponytail (★200K)',
    bestFor: 'AI agents, MCP servers, skills targeting GitHub Trending & X',
    signature: 'Multi-language bar + punchy hook + 1-line npx pill + [!IMPORTANT] + FAQ <details>',
    vibe: 'High-conversion global launch',
  },
  {
    id: '04',
    file: '04-speed-benchmark-crusher.md',
    name: 'Speed & Benchmark Crusher',
    tag: 'Rust / Infra',
    inspired: 'astral-sh/uv · oven-sh/bun · fast-anything (★4.4K)',
    bestFor: 'Rust/Zig/Go CLIs, runtimes, compilers, infra replacements',
    signature: 'Contrarian 1-liner + Dark/Light benchmark chart (42×) + Competitor ✅/❌ matrix',
    vibe: 'Proof-first performance',
  },
  {
    id: '05',
    file: '05-anti-hype-hacker.md',
    name: 'Anti-Hype Hacker Manifesto',
    tag: 'Zero Badges',
    inspired: 'unslop (★22K) · mattpocock/skills (★334K) · deepseek-harness (★288K)',
    bestFor: 'Hacker News / senior-dev crowd, CLAUDE.md/skills, opinionated tools',
    signature: '0 badges · Left-aligned pure Markdown · Blunt Before/After contrast · Non-goals',
    vibe: 'Senior-engineer candor',
  },
  {
    id: '06',
    file: '06-terminal-tui-showcase.md',
    name: 'Terminal-First TUI Showcase',
    tag: 'CLI / Charm',
    inspired: 'bubbletea · lazygit · ratatui · atuin',
    bestFor: 'TUIs, git CLIs, shell tools, terminal multiplexers',
    signature: 'ASCII/VHS terminal preview + Vim keybinding cheat-sheet + multi-shell setup',
    vibe: 'Keyboard craft & muscle memory',
  },
  {
    id: '07',
    file: '07-architecture-blueprint.md',
    name: 'Architecture-First Blueprint',
    tag: 'Century / RFC',
    inspired: 'Century · tauri · xcl-dev/xcl (★8.7K)',
    bestFor: 'Complex multi-component systems, local-first platforms, contributor repos',
    signature: 'Top Mermaid flowchart + Modes matrix + [!TIP]/[!CAUTION] invariants + grouped CLI',
    vibe: 'Systems engineering spec',
  },
  {
    id: '08',
    file: '08-editorial-gallery.md',
    name: 'Editorial Gallery & Craft',
    tag: 'Design Studio',
    inspired: 'ghostty · excalidraw · typst',
    bestFor: 'Design tools, editors, canvas/typography/creative apps',
    signature: '0 badges · Calm whitespace · Full-bleed <picture> canvas · 2-para About · Theme gallery',
    vibe: 'Museum-grade restraint',
  },
  {
    id: '09',
    file: '09-ultrashort-portal.md',
    name: 'Ultra-Short Portal / Monorepo',
    tag: '< 55 Lines',
    inspired: 'shadcn/ui · zed · supabase',
    bestFor: 'Frameworks, UI libraries, monorepos with a dedicated docs website',
    signature: 'Under 55 lines total · Hero banner · Prominent Docs link bar · Packages index table',
    vibe: 'Zero-fat docs gateway',
  },
  {
    id: '10',
    file: '10-quickstart-cookbook.md',
    name: 'Interactive Quickstart Cookbook',
    tag: 'Daily Cheat Sheet',
    inspired: 'ollama · affaan-m/ECC (★311K) · mattpocock/skills',
    bestFor: 'SDKs, plugin ecosystems, skill hubs, daily developer cheat-sheet CLIs',
    signature: 'Copy-paste task recipes by line 15 + Command/Skill catalog + <details> advanced config',
    vibe: 'Instant copy-paste utility',
  },
];

function esc(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// Generate crisp inline SVG wireframe art for every demo image/badge slot (100% offline, theme-aware!)
function makeWireframeSvg(src, alt, widthAttr) {
  // Shields.io badge -> crisp offline inline SVG badge
  if (/img\.shields\.io/i.test(src)) {
    const label = alt || 'badge';
    let color = '#1f6feb';
    if (/10B981|199e70|green|0D9488/i.test(src)) color = '#10b981';
    else if (/CE422B/i.test(src)) color = '#ce422b';
    else if (/E2862A|f4c430/i.test(src)) color = '#d97706';
    else if (/7C3AED/i.test(src)) color = '#7c3aed';
    else if (/242A33|555/i.test(src)) color = '#475569';
    return `<span class="wf-badge" style="--bcol:${color}">${esc(label)}</span>`;
  }

  const w = Number(widthAttr) || 780;
  const lower = `${src} ${alt}`.toLowerCase();

  // App icon / emblem
  if (lower.includes('icon') || lower.includes('emblem') || lower.includes('mark') || w <= 160) {
    const sz = Math.min(w, 128);
    return `<svg class="wf-icon-svg" width="${sz}" height="${sz}" viewBox="0 0 120 120" role="img" aria-label="${esc(alt)}"><rect x="6" y="6" width="108" height="108" rx="26" fill="var(--svg-icon-bg)" stroke="var(--svg-icon-stroke)" stroke-width="2.5"/><g opacity="0.22" fill="#34d399"><circle cx="34" cy="34" r="3"/><circle cx="60" cy="34" r="3"/><circle cx="86" cy="34" r="3"/><circle cx="34" cy="60" r="3"/><circle cx="86" cy="60" r="3"/><circle cx="34" cy="86" r="3"/><circle cx="60" cy="86" r="3"/><circle cx="86" cy="86" r="3"/></g><path d="M40 36 L66 60 L40 84" fill="none" stroke="#34d399" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><path d="M62 46 L82 60 L62 74" fill="none" stroke="#38bdf8" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round" opacity="0.9"/></svg>`;
  }

  // Wordmark SVG
  if (lower.includes('wordmark') || lower.includes('tui-banner')) {
    return `<svg class="wf-media-svg" viewBox="0 0 540 96" style="max-width:${Math.min(w, 460)}px" role="img" aria-label="${esc(alt)}"><rect x="2" y="2" width="536" height="92" rx="14" fill="var(--surface-2)" stroke="var(--border)" stroke-width="1.5"/><rect x="26" y="22" width="52" height="52" rx="13" fill="#111318"/><path d="M42 36 L58 48 L42 60" fill="none" stroke="#34d399" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/><text x="96" y="55" font-family="ui-monospace,SFMono-Regular,Menlo,monospace" font-size="34" font-weight="800" fill="var(--fg)">KESTREL</text><text x="278" y="53" font-family="ui-monospace,SFMono-Regular,Menlo,monospace" font-size="13" fill="var(--fg-muted)">// 120 FPS GIT DIFF &amp; WORKTREES</text></svg>`;
  }

  // Benchmark horizontal bar chart SVG
  if (lower.includes('benchmark') || lower.includes('diff-50k')) {
    return `<svg class="wf-media-svg" viewBox="0 0 760 230" style="max-width:${Math.min(w, 760)}px" role="img" aria-label="${esc(alt)}"><rect x="1" y="1" width="758" height="228" rx="12" fill="var(--surface-2)" stroke="var(--border)" stroke-width="1.5"/><text x="24" y="34" font-family="ui-sans-serif,system-ui" font-size="13" font-weight="700" fill="var(--fg)">Cold Open + 50,000-Line Syntax Split Diff (ms · lower is better)</text><text x="24" y="82" font-family="ui-monospace,monospace" font-size="13" font-weight="700" fill="#10b981">Kestrel (Rust)</text><rect x="190" y="65" width="22" height="24" rx="5" fill="#10b981"/><text x="222" y="82" font-family="ui-monospace,monospace" font-size="13" font-weight="800" fill="#10b981">38 ms  (42x faster)</text><text x="24" y="132" font-family="ui-monospace,monospace" font-size="12.5" fill="var(--fg-muted)">Electron Git GUI</text><rect x="190" y="115" width="350" height="24" rx="5" fill="var(--svg-bar1)"/><text x="550" y="132" font-family="ui-monospace,monospace" font-size="12.5" fill="var(--fg-muted)">1,620 ms</text><text x="24" y="182" font-family="ui-monospace,monospace" font-size="12.5" fill="var(--fg-muted)">Browser PR Tab</text><rect x="190" y="165" width="490" height="24" rx="5" fill="var(--svg-bar2)"/><text x="690" y="182" font-family="ui-monospace,monospace" font-size="12.5" fill="var(--fg-muted)">2,410 ms</text></svg>`;
  }

  // Architecture / Workflow diagram SVG
  if (lower.includes('arch') || lower.includes('flow')) {
    return `<svg class="wf-media-svg" viewBox="0 0 820 220" style="max-width:${Math.min(w, 820)}px" role="img" aria-label="${esc(alt)}"><rect x="1" y="1" width="818" height="218" rx="12" fill="var(--surface-2)" stroke="var(--border)" stroke-width="1.5"/><g font-family="ui-monospace,monospace" font-size="12" text-anchor="middle"><rect x="34" y="72" width="150" height="72" rx="10" fill="var(--surface)" stroke="#38bdf8" stroke-width="2"/><text x="109" y="103" font-weight="700" fill="var(--fg)">GPUI / CLI</text><text x="109" y="123" font-size="10.5" fill="var(--fg-muted)">120 FPS Canvas</text><path d="M186 108 L234 108" stroke="#38bdf8" stroke-width="2.5"/><rect x="238" y="64" width="168" height="88" rx="10" fill="var(--surface)" stroke="#10b981" stroke-width="2"/><text x="322" y="96" font-weight="700" fill="var(--fg)">L4 Engine</text><text x="322" y="116" font-size="10.5" fill="#10b981">R1–R4 Guards</text><text x="322" y="134" font-size="10" fill="var(--fg-muted)">Intent Grouping</text><path d="M408 108 L456 108" stroke="#10b981" stroke-width="2.5"/><rect x="460" y="72" width="150" height="72" rx="10" fill="var(--surface)" stroke="#f59e0b" stroke-width="2"/><text x="535" y="103" font-weight="700" fill="var(--fg)">L5 Git Adapter</text><text x="535" y="123" font-size="10.5" fill="var(--fg-muted)">merge-tree dry-run</text><path d="M612 108 L652 108" stroke="#f59e0b" stroke-width="2.5"/><rect x="656" y="72" width="132" height="72" rx="10" fill="var(--surface)" stroke="#a855f7" stroke-width="2"/><text x="722" y="103" font-weight="700" fill="var(--fg)">Agent Loop</text><text x="722" y="123" font-size="10.5" fill="var(--fg-muted)"># Re: file:line</text></g><text x="20" y="202" font-family="ui-monospace,monospace" font-size="10.5" fill="var(--fg-muted)">WIREFRAME SLOT · Adaptive Dark/Light &lt;picture&gt; Diagram</text></svg>`;
  }

  // Default: Rich Hero / Screenshot Window Wireframe Mockup
  const isLightShot = lower.includes('light') || lower.includes('alabaster');
  const isGif = lower.includes('.gif') || lower.includes('gif');
  const bg = isLightShot ? '#f8f9fb' : '#0d1117';
  const panel = isLightShot ? '#ffffff' : '#161b22';
  const stroke = isLightShot ? '#d0d7de' : '#30363d';
  const fg = isLightShot ? '#1f2328' : '#e6edf3';
  const muted = isLightShot ? '#59636e' : '#8b949e';
  const badge = isGif ? '▶ ANIMATED GIF SLOT' : '🖼 SCREENSHOT SLOT';
  const cleanCaption = alt.replace(/^\[WIREFRAME SLOT:\s*/i, '').replace(/\]$/, '');

  return `<svg class="wf-media-svg" viewBox="0 0 820 340" style="max-width:${Math.min(w, 840)}px" role="img" aria-label="${esc(alt)}"><rect x="1" y="1" width="818" height="338" rx="14" fill="${bg}" stroke="${stroke}" stroke-width="1.5"/><rect x="1" y="1" width="818" height="36" rx="14" fill="${panel}"/><circle cx="22" cy="19" r="5" fill="#ff5f56"/><circle cx="38" cy="19" r="5" fill="#ffbd2e"/><circle cx="54" cy="19" r="5" fill="#27c93f"/><text x="76" y="23" font-family="ui-monospace,monospace" font-size="11.5" font-weight="600" fill="${muted}">Kestrel · feat/oauth-retry — 3 worktrees · 38 ms</text><rect x="656" y="8" width="148" height="22" rx="11" fill="rgba(16,185,129,0.16)" stroke="#10b981"/><text x="730" y="23" font-family="ui-monospace,monospace" font-size="10.5" font-weight="700" fill="#10b981" text-anchor="middle">${badge}</text><rect x="18" y="52" width="188" height="236" rx="8" fill="${panel}" stroke="${stroke}"/><text x="32" y="76" font-family="ui-monospace,monospace" font-size="10.5" font-weight="700" fill="${muted}">WORKTREES</text><rect x="28" y="88" width="168" height="28" rx="6" fill="rgba(16,185,129,0.15)"/><text x="38" y="106" font-family="ui-monospace,monospace" font-size="11" font-weight="700" fill="#10b981">● feat/oauth (+14 -4)</text><text x="38" y="136" font-family="ui-monospace,monospace" font-size="11" fill="${muted}">○ main (clean)</text><text x="38" y="160" font-family="ui-monospace,monospace" font-size="11" fill="${muted}">○ fix/mic (+2 0)</text><text x="32" y="198" font-family="ui-monospace,monospace" font-size="10.5" font-weight="700" fill="${muted}">INTENT GROUPS</text><text x="38" y="220" font-family="ui-monospace,monospace" font-size="11" fill="${fg}">▸ Auth Guard (2)</text><text x="38" y="242" font-family="ui-monospace,monospace" font-size="11" fill="${fg}">▸ Retry Tests (1)</text><rect x="220" y="52" width="582" height="236" rx="8" fill="${panel}" stroke="${stroke}"/><text x="236" y="76" font-family="ui-monospace,monospace" font-size="11" font-weight="700" fill="${fg}">src/auth/session.rs · Hunk 1 of 3</text><rect x="234" y="92" width="554" height="26" rx="4" fill="rgba(248,81,73,0.15)"/><text x="244" y="109" font-family="ui-monospace,monospace" font-size="11.5" fill="#f85149">- 117  if token.expired(now) { return Err(Expired); }</text><rect x="234" y="122" width="554" height="26" rx="4" fill="rgba(46,160,67,0.16)"/><text x="244" y="139" font-family="ui-monospace,monospace" font-size="11.5" fill="#3fb950">+ 117  if token.expired(now) &amp;&amp; !grace_window(now) {</text><rect x="234" y="152" width="554" height="26" rx="4" fill="rgba(46,160,67,0.16)"/><text x="244" y="169" font-family="ui-monospace,monospace" font-size="11.5" fill="#3fb950">+ 118      return Err(AuthError::SessionExpired);</text><rect x="234" y="196" width="554" height="72" rx="8" fill="rgba(56,189,248,0.10)" stroke="#38bdf8"/><text x="248" y="218" font-family="ui-monospace,monospace" font-size="11" font-weight="700" fill="#38bdf8">💬 Inline Note · # Re: src/auth/session.rs:117-118</text><text x="248" y="240" font-family="ui-sans-serif,system-ui" font-size="12" fill="${fg}">Add unit test covering the 30s grace boundary before merge.</text><text x="248" y="258" font-family="ui-monospace,monospace" font-size="10.5" fill="#10b981">[Copy reply for agent]   [Dry-run Merge into main]</text><text x="18" y="318" font-family="ui-monospace,monospace" font-size="11" fill="${muted}">${esc(cleanCaption.slice(0, 98))}</text></svg>`;
}

// Lightweight GFM -> HTML renderer tuned specifically for our 10 demos (zero external deps!)
function renderMarkdown(md) {
  let text = md.replace(/\r\n/g, '\n');

  // 1. Convert WIREFRAME BLOCK comments into toggleable blueprint banners
  text = text.replace(/<!--\s*STYLE\s+[^>]+-->\n?/g, '');
  text = text.replace(/<!--\s*WIREFRAME BLOCK\s+(\d+):\s*([^>]+)-->/g, (_, num, desc) => {
    return `\n<div class="wf-callout" data-wf="1"><span class="wf-pill">BLOCK ${num}</span> ${esc(desc.trim())}</div>\n`;
  });

  // 2. Replace <picture>...</picture> and <img> with protected media slots (prevents inline markdown mangling)
  const mediaSlots = [];
  const stashMedia = (html) => {
    const idx = mediaSlots.length;
    mediaSlots.push(html);
    return `@@MEDIA_${idx}@@`;
  };
  text = text.replace(/<picture>[\s\S]*?<img\s+([^>]+)>[\s\S]*?<\/picture>/gi, (_, attrs) => {
    const src = (attrs.match(/src="([^"]+)"/i) || [])[1] || '';
    const alt = (attrs.match(/alt="([^"]*)"/i) || [])[1] || '';
    const width = (attrs.match(/width="([^"]+)"/i) || [])[1] || '';
    return stashMedia(makeWireframeSvg(src, alt, width));
  });

  // 3. Replace standalone <img ...> tags with protected inline SVGs / badges
  text = text.replace(/<img\s+([^>]+?)\/?>/gi, (_, attrs) => {
    const src = (attrs.match(/src="([^"]+)"/i) || [])[1] || '';
    const alt = (attrs.match(/alt="([^"]*)"/i) || [])[1] || '';
    const width = (attrs.match(/width="([^"]+)"/i) || [])[1] || '';
    return stashMedia(makeWireframeSvg(src, alt, width));
  });

  // 4. Protect fenced code blocks (including mermaid!)
  const codeBlocks = [];
  text = text.replace(/```([a-zA-Z0-9_-]*)\n([\s\S]*?)```/g, (_, lang, code) => {
    const idx = codeBlocks.length;
    if (lang === 'mermaid') {
      codeBlocks.push(`<div class="mermaid-box"><div class="mermaid-lbl">Mermaid Flowchart (rendered natively by GitHub)</div>${makeWireframeSvg('arch-diagram', 'Mermaid architecture flowchart', '820')}<pre class="mermaid-src"><code>${esc(code.trimEnd())}</code></pre></div>`);
    } else {
      codeBlocks.push(`<pre class="gh-pre"><code class="lang-${esc(lang || 'text')}">${esc(code.trimEnd())}</code></pre>`);
    }
    return `\n@@CODE_${idx}@@\n`;
  });

  // 5. GFM Alerts (> [!NOTE|TIP|IMPORTANT|WARNING|CAUTION])
  text = text.replace(/(^|\n)> \[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\n((?:> .*(?:\n|$))+)/g, (_, lead, kind, body) => {
    const clean = body.replace(/^> ?/gm, '').trim();
    const titles = { NOTE: 'Note', TIP: 'Tip', IMPORTANT: 'Important', WARNING: 'Warning', CAUTION: 'Caution' };
    return `${lead}<div class="gh-alert gh-alert-${kind.toLowerCase()}"><div class="gh-alert-title">${titles[kind]}</div><p>${inlineMd(clean)}</p></div>\n`;
  });

  // 6. Process line-by-line for headings, lists, markdown tables, hrs, paragraphs
  const lines = text.split('\n');
  const out = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) { i++; continue; }

    // Pass-through raw HTML blocks & code/media placeholders
    if (/^\s*(<div|<\/div|<p|<\/p|<h[1-6]|<\/h[1-6]|<table|<\/table|<tr|<\/tr|<td|<\/td|<details|<\/details|<summary|<br|<hr|<a |<svg|<span|@@CODE_|@@MEDIA_)/i.test(line)) {
      out.push(inlineHtmlLine(line));
      i++;
      continue;
    }

    // Horizontal rule
    if (/^---+$/.test(line.trim())) {
      out.push('<hr>');
      i++;
      continue;
    }

    // Markdown headings
    const hm = line.match(/^(#{1,4})\s+(.+)$/);
    if (hm) {
      const lvl = hm[1].length;
      out.push(`<h${lvl}>${inlineMd(hm[2])}</h${lvl}>`);
      i++;
      continue;
    }

    // Markdown pipe tables
    if (line.trim().startsWith('|') && i + 1 < lines.length && /^\s*\|[\s:|-]+\|/.test(lines[i + 1])) {
      const headers = line.trim().slice(1, -1).split('|').map(c => c.trim());
      const aligns = lines[i + 1].trim().slice(1, -1).split('|').map(c => {
        const t = c.trim();
        if (t.startsWith(':') && t.endsWith(':')) return 'center';
        if (t.endsWith(':')) return 'right';
        return 'left';
      });
      i += 2;
      const rows = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        rows.push(lines[i].trim().slice(1, -1).split('|').map(c => c.trim()));
        i++;
      }
      let tbl = '<table class="gh-table"><thead><tr>';
      headers.forEach((h, idx) => { tbl += `<th style="text-align:${aligns[idx] || 'left'}">${inlineMd(h)}</th>`; });
      tbl += '</tr></thead><tbody>';
      for (const r of rows) {
        tbl += '<tr>';
        r.forEach((c, idx) => { tbl += `<td style="text-align:${aligns[idx] || 'left'}">${inlineMd(c)}</td>`; });
        tbl += '</tr>';
      }
      tbl += '</tbody></table>';
      out.push(tbl);
      continue;
    }

    // Unordered list
    if (/^-\s+/.test(line)) {
      let ul = '<ul>';
      while (i < lines.length && /^-\s+/.test(lines[i])) {
        ul += `<li>${inlineMd(lines[i].replace(/^-\s+/, ''))}</li>`;
        i++;
      }
      ul += '</ul>';
      out.push(ul);
      continue;
    }

    // Ordered list
    if (/^\d+\.\s+/.test(line)) {
      let ol = '<ol>';
      while (i < lines.length && /^\d+\.\s+/.test(lines[i])) {
        ol += `<li>${inlineMd(lines[i].replace(/^\d+\.\s+/, ''))}</li>`;
        i++;
      }
      ol += '</ol>';
      out.push(ol);
      continue;
    }

    // Paragraph (collect consecutive text lines)
    const para = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !/^\s*(#{1,4}\s|-\s|\d+\.\s|---+$|\||<div|<\/div|<p|<\/p|<h[1-6]|<table|<details|<\/details|<summary|@@CODE_)/i.test(lines[i])
    ) {
      para.push(lines[i]);
      i++;
    }
    out.push(`<p>${inlineMd(para.join(' '))}</p>`);
  }

  let html = out.join('\n');
  html = html.replace(/@@CODE_(\d+)@@/g, (_, idx) => codeBlocks[Number(idx)]);
  html = html.replace(/@@MEDIA_(\d+)@@/g, (_, idx) => mediaSlots[Number(idx)]);
  return html;
}

function inlineMd(s) {
  let x = s;
  // Markdown badge link [![alt](img)](href)
  x = x.replace(/\[!\[([^\]]*)\]\(([^)]+)\)\]\(([^)]+)\)/g, (_, alt, img, href) => {
    return `<a href="${esc(href)}" target="_blank" rel="noreferrer">${makeWireframeSvg(img, alt, '')}</a>`;
  });
  // Markdown image ![alt](img)
  x = x.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, (_, alt, img) => makeWireframeSvg(img, alt, ''));
  // Inline code
  x = x.replace(/`([^`]+)`/g, (_, c) => `<code>${esc(c)}</code>`);
  // Bold
  x = x.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  // Italic
  x = x.replace(/(^|[^*])\*([^*]+)\*(?!\*)/g, '$1<em>$2</em>');
  // Links [label](url)
  x = x.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noreferrer">$1</a>');
  return x;
}

function inlineHtmlLine(line) {
  if (/^\s*<svg|^\s*<div class="wf-callout"|^\s*@@CODE_/.test(line)) return line;
  return line
    .replace(/\[!\[([^\]]*)\]\(([^)]+)\)\]\(([^)]+)\)/g, (_, alt, img, href) => `<a href="${esc(href)}" target="_blank" rel="noreferrer">${makeWireframeSvg(img, alt, '')}</a>`)
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/`([^`]+)`/g, (_, c) => `<code>${esc(c)}</code>`)
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noreferrer">$1</a>');
}

const compiled = STYLES.map((st) => {
  const raw = fs.readFileSync(path.join(DEMOS, st.file), 'utf8');
  return {
    ...st,
    lines: raw.split('\n').length,
    raw,
    html: renderMarkdown(raw),
  };
});

const tabButtonsHtml = compiled.map((s, idx) => `
  <button type="button" role="tab" id="tab-${s.id}" aria-selected="${idx === 0 ? 'true' : 'false'}" class="style-tab">
    <span class="tab-num">${s.id}</span>
    <span class="tab-copy">
      <span class="tab-title">${esc(s.name)}</span>
      <span class="tab-sub">${esc(s.tag)} · ${s.lines} lines</span>
    </span>
  </button>`).join('\n');

const tabPanelsHtml = compiled.map((s, idx) => `
  <div role="tabpanel" id="panel-${s.id}" aria-labelledby="tab-${s.id}" ${idx === 0 ? 'tabindex="0"' : 'hidden="until-found"'}>
    <div class="panel-inner">
      <section class="meta-strip">
        <div class="meta-top">
          <div>
            <div class="meta-kicker">STYLE ${s.id} · ${esc(s.tag)}</div>
            <h2 class="meta-name">${esc(s.name)}</h2>
          </div>
          <div class="meta-actions">
            <button type="button" class="btn btn-copy" data-copy="${s.id}">Copy Markdown</button>
          </div>
        </div>
        <div class="meta-grid">
          <div><b>Inspired by:</b> ${esc(s.inspired)}</div>
          <div><b>Best for:</b> ${esc(s.bestFor)}</div>
          <div><b>Signature move:</b> ${esc(s.signature)}</div>
        </div>
      </section>

      <div class="gh-chrome">
        <div class="gh-chrome-bar">
          <div class="gh-repo">
            <span class="gh-dot"></span>
            <span>KJ-AIML</span> / <b>kestrel</b>
            <span class="gh-file-pill">README.md</span>
          </div>
          <div class="gh-chrome-meta">${s.lines} lines · Demo product: Kestrel</div>
        </div>
        <article class="markdown-body view-rendered">${s.html}</article>
        <pre class="raw-md view-raw"><code>${esc(s.raw)}</code></pre>
      </div>
    </div>
  </div>`).join('\n');

const studioHtml = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light dark">
<script>
try {
  const qp = new URLSearchParams(location.search).get("theme");
  const saved = (qp === "dark" || qp === "light") ? qp : localStorage.getItem("readme-studio-scheme");
  document.querySelector('meta[name="color-scheme"]').content = saved || "light dark";
} catch {}
</script>
<title>GitHub README Craft Studio — 10 Star-Winning Wireframe Styles</title>
<style>
:root {
  color-scheme: light dark;
  &:has(> head > meta[name="color-scheme"][content="dark"]) { color-scheme: dark; }
  &:has(> head > meta[name="color-scheme"][content="light"]) { color-scheme: light; }

  --canvas: light-dark(#f6f8fa, #010409);
  --surface: light-dark(#ffffff, #0d1117);
  --surface-2: light-dark(#f6f8fa, #161b22);
  --border: light-dark(#d0d7de, #30363d);
  --border-muted: light-dark(#e5e7eb, #21262d);
  --fg: light-dark(#1f2328, #e6edf3);
  --fg-muted: light-dark(#59636e, #8b949e);
  --accent: light-dark(#0969da, #58a6ff);
  --emerald: light-dark(#059669, #34d399);
  --wf-bg: light-dark(#fff7ed, rgba(249,115,22,0.12));
  --wf-border: light-dark(#fb923c, #f97316);
  --wf-fg: light-dark(#9a3412, #fdba74);
  --svg-icon-bg: light-dark(#111318, #161b22);
  --svg-icon-stroke: light-dark(#2a313c, #30363d);
  --svg-bar1: light-dark(#cbd5e1, #30363d);
  --svg-bar2: light-dark(#94a3b8, #21262d);
  --mono: ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, monospace;
  --sans: -apple-system, BlinkMacSystemFont, "Segoe UI", "Noto Sans", Helvetica, Arial, sans-serif;
}

* { box-sizing: border-box; }
body {
  margin: 0;
  font-family: var(--sans);
  background: var(--canvas);
  color: var(--fg);
  line-height: 1.5;
}

.topbar {
  position: sticky; top: 0; z-index: 20;
  display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px;
  padding: 12px 20px;
  background: var(--surface);
  border-bottom: 1px solid var(--border);
}
.brand { display: flex; align-items: center; gap: 10px; }
.brand-mark {
  width: 28px; height: 28px; border-radius: 7px;
  background: #111318; color: #34d399;
  display: grid; place-items: center; font: 800 14px var(--mono);
  border: 1px solid #30363d;
}
.brand h1 { margin: 0; font-size: 15px; font-weight: 700; }
.brand p { margin: 0; font-size: 12px; color: var(--fg-muted); }

.controls { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.seg {
  display: inline-flex; padding: 2px; border-radius: 8px;
  background: var(--surface-2); border: 1px solid var(--border);
}
.seg button {
  border: 0; background: transparent; color: var(--fg-muted);
  padding: 5px 10px; border-radius: 6px; font-size: 12px; font-weight: 600; cursor: pointer;
}
.seg button[aria-pressed="true"] {
  background: var(--surface); color: var(--fg);
  box-shadow: 0 1px 2px rgba(0,0,0,0.12);
}
.btn {
  border: 1px solid var(--border); background: var(--surface-2); color: var(--fg);
  padding: 6px 12px; border-radius: 7px; font-size: 12px; font-weight: 600; cursor: pointer;
}
.btn:hover { border-color: var(--accent); color: var(--accent); }
.btn[aria-pressed="true"] {
  background: var(--wf-bg); border-color: var(--wf-border); color: var(--wf-fg);
}

.layout {
  display: grid;
  grid-template-columns: 290px minmax(0, 1fr);
  min-height: calc(100vh - 58px);
}
@media (max-width: 960px) {
  .layout { grid-template-columns: 1fr; }
  .sidebar { border-right: 0; border-bottom: 1px solid var(--border); max-height: 240px; }
}

.sidebar {
  background: var(--surface);
  border-right: 1px solid var(--border);
  padding: 12px;
  overflow-y: auto;
  display: flex; flex-direction: column; gap: 4px;
}
.sidebar-hdr {
  font: 700 11px var(--mono); letter-spacing: 0.06em; text-transform: uppercase;
  color: var(--fg-muted); padding: 4px 8px 8px;
}
.style-tab {
  position: relative;
  display: flex; align-items: center; gap: 10px; width: 100%;
  text-align: left; border: 1px solid transparent; background: transparent; color: var(--fg);
  padding: 9px 10px; border-radius: 8px; cursor: pointer;
}
.style-tab:hover { background: var(--surface-2); }
.style-tab[aria-selected="true"] {
  background: var(--surface-2);
  border-color: var(--border);
}
.style-tab[aria-selected="true"]::after {
  content: "";
  position: absolute;
  inset: 6px auto 6px 0;
  border-inline-start: 3px solid var(--emerald);
  border-radius: 2px;
}
.tab-num {
  flex: none; width: 24px; height: 24px; border-radius: 6px;
  display: grid; place-items: center;
  font: 700 11px var(--mono);
  background: var(--canvas); border: 1px solid var(--border); color: var(--fg-muted);
}
.style-tab[aria-selected="true"] .tab-num { color: var(--emerald); border-color: var(--emerald); }
.tab-copy { display: flex; flex-direction: column; min-width: 0; }
.tab-title { font-size: 13px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.tab-sub { font-size: 11px; color: var(--fg-muted); }

.stage { padding: 20px 24px 56px; min-width: 0; }
/* Keep panels in the same grid cell without gap or padding on panel element itself (hidden=until-found compliant) */
.panels-host { display: grid; }
.panels-host > [role="tabpanel"] { grid-area: 1 / 1; }
.panel-inner { max-width: 980px; margin: 0 auto; display: flex; flex-direction: column; gap: 16px; }

.meta-strip {
  background: var(--surface); border: 1px solid var(--border); border-radius: 10px; padding: 14px 18px;
}
.meta-top { display: flex; justify-content: space-between; align-items: flex-start; gap: 12px; margin-bottom: 10px; }
.meta-kicker { font: 700 11px var(--mono); color: var(--emerald); letter-spacing: 0.05em; }
.meta-name { margin: 2px 0 0; font-size: 18px; }
.meta-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; font-size: 12.5px; color: var(--fg-muted); }
.meta-grid b { color: var(--fg); display: block; font-size: 11px; text-transform: uppercase; letter-spacing: 0.04em; margin-bottom: 2px; }
@media (max-width: 760px) { .meta-grid { grid-template-columns: 1fr; } }

.gh-chrome {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 10px;
  overflow: hidden;
}
.gh-chrome-bar {
  display: flex; justify-content: space-between; align-items: center;
  padding: 10px 16px; background: var(--surface-2); border-bottom: 1px solid var(--border);
  font-size: 12.5px;
}
.gh-repo { display: flex; align-items: center; gap: 6px; }
.gh-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--emerald); }
.gh-file-pill {
  margin-left: 6px; padding: 1px 8px; border-radius: 999px;
  font: 600 11px var(--mono); background: var(--surface); border: 1px solid var(--border);
}
.gh-chrome-meta { font: 500 11.5px var(--mono); color: var(--fg-muted); }

/* Authentic GitHub Primer Markdown Body */
.markdown-body { padding: 32px 36px; font-size: 15px; line-height: 1.65; }
@media (max-width: 640px) { .markdown-body { padding: 20px 16px; } }
.markdown-body h1 { font-size: 2em; padding-bottom: 0.3em; border-bottom: 1px solid var(--border-muted); margin: 0.6em 0 0.5em; }
.markdown-body h2 { font-size: 1.45em; padding-bottom: 0.25em; border-bottom: 1px solid var(--border-muted); margin: 1.4em 0 0.6em; }
.markdown-body h3 { font-size: 1.18em; margin: 1.2em 0 0.45em; }
.markdown-body [align="center"] h1 { border-bottom: 0; padding-bottom: 0; }
.markdown-body p { margin: 0.65em 0; }
.markdown-body a { color: var(--accent); text-decoration: none; }
.markdown-body a:hover { text-decoration: underline; }
.markdown-body hr { border: 0; border-top: 1px solid var(--border); margin: 22px 0; }
.markdown-body code {
  font-family: var(--mono); font-size: 86%;
  padding: 0.18em 0.42em; border-radius: 6px;
  background: var(--surface-2); border: 1px solid var(--border-muted);
}
.markdown-body pre.gh-pre {
  background: var(--surface-2); border: 1px solid var(--border-muted);
  border-radius: 8px; padding: 14px 16px; overflow-x: auto; margin: 12px 0;
}
.markdown-body pre.gh-pre code { background: none; border: 0; padding: 0; font-size: 13px; line-height: 1.55; }
.markdown-body ul, .markdown-body ol { padding-left: 1.6em; margin: 0.6em 0; }
.markdown-body li { margin: 0.3em 0; }
.markdown-body table { border-collapse: collapse; width: 100%; margin: 14px 0; font-size: 13.5px; }
.markdown-body table.gh-table th, .markdown-body table.gh-table td {
  border: 1px solid var(--border); padding: 8px 12px;
}
.markdown-body table.gh-table th { background: var(--surface-2); font-weight: 600; }
.markdown-body table:not(.gh-table) td {
  border: 1px solid var(--border-muted); padding: 10px 12px; vertical-align: top;
}
.markdown-body details {
  border: 1px solid var(--border); border-radius: 8px; padding: 10px 14px; margin: 10px 0;
  background: var(--surface-2);
}
.markdown-body summary { cursor: pointer; }
.markdown-body sub { font-size: 12px; color: var(--fg-muted); }

/* GFM Alerts */
.gh-alert {
  border-left: 4px solid var(--accent); border-radius: 0 6px 6px 0;
  padding: 10px 14px; margin: 14px 0; background: var(--surface-2);
}
.gh-alert-title { font-weight: 700; font-size: 13px; margin-bottom: 4px; color: var(--accent); }
.gh-alert-tip { border-left-color: #1a7f37; }
.gh-alert-tip .gh-alert-title { color: light-dark(#1a7f37, #3fb950); }
.gh-alert-important { border-left-color: #8250df; }
.gh-alert-important .gh-alert-title { color: light-dark(#8250df, #a371f7); }
.gh-alert-caution { border-left-color: #cf222e; }
.gh-alert-caution .gh-alert-title { color: light-dark(#cf222e, #f85149); }

/* Offline Wireframe Media & Badges */
.wf-badge {
  display: inline-flex; align-items: center;
  padding: 2px 8px; margin: 2px 2px; border-radius: 4px;
  font: 600 11px var(--mono); color: #fff; background: var(--bcol, #1f6feb);
  vertical-align: middle;
}
.wf-media-svg { display: block; width: 100%; height: auto; margin: 8px auto; }
.wf-icon-svg { display: inline-block; vertical-align: middle; }
.mermaid-box { border: 1px solid var(--border); border-radius: 10px; padding: 12px; margin: 14px 0; background: var(--surface-2); }
.mermaid-lbl { font: 700 11px var(--mono); color: var(--emerald); margin-bottom: 6px; }
.mermaid-src { display: none; margin: 10px 0 0; padding: 10px; border-radius: 6px; background: var(--surface); font-size: 11.5px; overflow-x: auto; }
body.wireframe-on .mermaid-src { display: block; }

/* Wireframe Blueprint Redline Mode */
.wf-callout {
  display: none;
  margin: 18px 0 8px; padding: 6px 10px;
  border: 1.5px dashed var(--wf-border); border-radius: 7px;
  background: var(--wf-bg); color: var(--wf-fg);
  font: 600 11.5px var(--mono);
}
.wf-pill {
  display: inline-block; padding: 1px 6px; border-radius: 4px; margin-right: 6px;
  background: var(--wf-border); color: #fff; font-weight: 800;
}
body.wireframe-on .wf-callout { display: block; }

/* Raw Markdown toggle */
.view-raw { display: none; margin: 0; padding: 24px 28px; overflow-x: auto; font: 12.5px/1.6 var(--mono); background: var(--surface); }
body.raw-mode .view-rendered { display: none; }
body.raw-mode .view-raw { display: block; }
</style>
</head>
<body class="wireframe-on">
<header class="topbar">
  <div class="brand">
    <div class="brand-mark">&gt;_</div>
    <div>
      <h1>GitHub README Craft Studio</h1>
      <p>10 Star-Winning Archetypes · Demo Product: <b>Kestrel</b> (based on 34 audited top repos)</p>
    </div>
  </div>
  <div class="controls">
    <button type="button" class="btn" id="btn-wireframe" aria-pressed="true">Wireframe Redlines: ON</button>
    <div class="seg" role="group" aria-label="View mode">
      <button type="button" id="view-rendered-btn" aria-pressed="true">Preview</button>
      <button type="button" id="view-raw-btn" aria-pressed="false">Raw .md</button>
    </div>
    <div class="seg" role="group" aria-label="Color scheme">
      <button type="button" data-scheme="light dark" aria-pressed="true">System</button>
      <button type="button" data-scheme="light" aria-pressed="false">Light</button>
      <button type="button" data-scheme="dark" aria-pressed="false">Dark</button>
    </div>
  </div>
</header>

<div class="layout">
  <aside class="sidebar">
    <div class="sidebar-hdr">10 Wireframe Styles</div>
    <div role="tablist" aria-label="GitHub README Styles" aria-orientation="vertical">
      ${tabButtonsHtml}
    </div>
  </aside>
  <main class="stage">
    <div class="panels-host">
      ${tabPanelsHtml}
    </div>
  </main>
</div>

<script>
const RAW_BY_ID = ${JSON.stringify(Object.fromEntries(compiled.map(c => [c.id, c.raw])))};

// 1. Accessible Tabs with arrow-key support + hidden="until-found" beforematch sync
const tabs = [...document.querySelectorAll('[role="tab"]')];
const panels = [...document.querySelectorAll('[role="tabpanel"]')];

function selectTab(targetTab, moveFocus = false) {
  const id = targetTab.id.replace('tab-', '');
  for (const t of tabs) {
    const active = t === targetTab;
    t.setAttribute('aria-selected', String(active));
    t.tabIndex = active ? 0 : -1;
  }
  for (const p of panels) {
    const active = p.id === 'panel-' + id;
    if (active) {
      p.removeAttribute('hidden');
      p.tabIndex = 0;
    } else {
      p.setAttribute('hidden', 'until-found');
      p.removeAttribute('tabindex');
    }
  }
  if (moveFocus) targetTab.focus();
  window.scrollTo({ top: 0, behavior: 'instant' });
}

tabs.forEach((tab, idx) => {
  tab.tabIndex = idx === 0 ? 0 : -1;
  tab.addEventListener('click', () => selectTab(tab));
  tab.addEventListener('keydown', (e) => {
    let next = idx;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = (idx + 1) % tabs.length;
    else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = (idx - 1 + tabs.length) % tabs.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = tabs.length - 1;
    else return;
    e.preventDefault();
    selectTab(tabs[next], true);
  });
});

panels.forEach((panel) => {
  panel.addEventListener('beforematch', () => {
    const tab = document.getElementById('tab-' + panel.id.replace('panel-', ''));
    if (tab) selectTab(tab);
  });
});

// 2. Wireframe Redline toggle
const wfBtn = document.getElementById('btn-wireframe');
wfBtn.addEventListener('click', () => {
  const on = document.body.classList.toggle('wireframe-on');
  wfBtn.setAttribute('aria-pressed', String(on));
  wfBtn.textContent = on ? 'Wireframe Redlines: ON' : 'Wireframe Redlines: OFF';
});

// 3. Preview vs Raw Markdown toggle
const btnPrev = document.getElementById('view-rendered-btn');
const btnRaw = document.getElementById('view-raw-btn');
function setRawMode(isRaw) {
  document.body.classList.toggle('raw-mode', isRaw);
  btnPrev.setAttribute('aria-pressed', String(!isRaw));
  btnRaw.setAttribute('aria-pressed', String(isRaw));
}
btnPrev.addEventListener('click', () => setRawMode(false));
btnRaw.addEventListener('click', () => setRawMode(true));

// 4. Tri-state Color Scheme toggle synced with <meta name="color-scheme"> + cross-tab storage
const metaScheme = document.querySelector('meta[name="color-scheme"]');
const schemeBtns = [...document.querySelectorAll('[data-scheme]')];
function applyScheme(val, persist) {
  const norm = (val === 'light' || val === 'dark') ? val : 'light dark';
  metaScheme.content = norm;
  schemeBtns.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.scheme === norm)));
  if (persist) {
    try {
      if (norm === 'light dark') localStorage.removeItem('readme-studio-scheme');
      else localStorage.setItem('readme-studio-scheme', norm);
    } catch {}
  }
}
applyScheme(metaScheme.content, false);
schemeBtns.forEach(b => b.addEventListener('click', () => applyScheme(b.dataset.scheme, true)));
window.addEventListener('storage', (e) => {
  if (e.key === 'readme-studio-scheme') applyScheme(e.newValue || 'light dark', false);
});

// 5. Copy Raw Markdown buttons
document.querySelectorAll('.btn-copy').forEach((btn) => {
  btn.addEventListener('click', async () => {
    const raw = RAW_BY_ID[btn.dataset.copy] || '';
    try {
      await navigator.clipboard.writeText(raw);
      const old = btn.textContent;
      btn.textContent = 'Copied ✓';
      setTimeout(() => { btn.textContent = old; }, 1400);
    } catch {
      btn.textContent = 'Switch to Raw .md';
    }
  });
});
</script>
</body>
</html>
`;

fs.writeFileSync(path.join(ROOT, 'studio.html'), studioHtml, 'utf8');
console.log(`Built ${path.join(ROOT, 'studio.html')} (${(Buffer.byteLength(studioHtml) / 1024).toFixed(1)} KB, ${compiled.length} styles)`);
