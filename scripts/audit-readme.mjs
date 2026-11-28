#!/usr/bin/env node
// Zero-dependency GitHub README pre-ship auditor for readme-craft.
// Usage: node scripts/audit-readme.mjs [path/to/README.md] [--style 01..10] [--strict]
import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
let targetPath = 'README.md';
let styleId = null;
let strict = false;

for (let i = 0; i < args.length; i++) {
  if (args[i] === '--style' && args[i + 1]) {
    styleId = args[++i].padStart(2, '0');
  } else if (args[i] === '--strict') {
    strict = true;
  } else if (!args[i].startsWith('-')) {
    targetPath = args[i];
  }
}

const absPath = path.resolve(targetPath);
if (!fs.existsSync(absPath)) {
  console.error(`ERROR: File not found: ${absPath}`);
  process.exit(1);
}

const repoDir = path.dirname(absPath);
const raw = fs.readFileSync(absPath, 'utf8').replace(/\r\n/g, '\n');
const lines = raw.split('\n');
const errors = [];
const warnings = [];

// Strip fenced code blocks when scanning prose/links/headings
const nonCodeLines = [];
let inFence = false;
for (let i = 0; i < lines.length; i++) {
  if (/^\s*```/.test(lines[i])) {
    inFence = !inFence;
    nonCodeLines.push('');
  } else {
    nonCodeLines.push(inFence ? '' : lines[i]);
  }
}
const nonCode = nonCodeLines.join('\n');

// 1. Heading slugs (GitHub GFM slugger)
function slugify(text) {
  return text
    .replace(/<[^>]+>/g, '')
    .replace(/[`*_~]/g, '')
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .replace(/\s+/g, '-');
}

const slugs = new Set();
const slugCounts = new Map();
for (const line of nonCodeLines) {
  const m = line.match(/^#{1,6}\s+(.+)$/);
  if (m) {
    const base = slugify(m[1]);
    const c = slugCounts.get(base) || 0;
    slugs.add(c === 0 ? base : `${base}-${c}`);
    slugCounts.set(base, c + 1);
  }
  const hm = line.match(/<h[1-6][^>]*>(.*?)<\/h[1-6]>/i);
  if (hm) {
    const base = slugify(hm[1]);
    if (base) slugs.add(base);
  }
  for (const idm of line.matchAll(/\bid="([^"]+)"/g)) {
    slugs.add(idm[1].toLowerCase());
  }
}

// 2. Local file links & #anchor checks
const linkMatches = [
  ...[...nonCode.matchAll(/\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g)].map((m) => m[1]),
  ...[...nonCode.matchAll(/\b(?:src|srcset|href)="([^"]+)"/gi)].map((m) => m[1]),
];

for (const href of linkMatches) {
  if (/^(https?:|mailto:|tel:|data:)/i.test(href)) continue;
  if (href.startsWith('#')) {
    const anchor = href.slice(1).toLowerCase();
    if (anchor && !slugs.has(anchor)) {
      errors.push(`Broken internal anchor: ${href}`);
    }
    continue;
  }
  const [filePart] = href.split('#');
  if (!filePart) continue;
  const resolved = path.resolve(repoDir, filePart);
  if (!fs.existsSync(resolved)) {
    errors.push(`Broken local path: ${href}`);
  }
}

// 3. Badge count & style consistency
const badgeUrls = [...nonCode.matchAll(/https?:\/\/img\.shields\.io\/[^\s"')]+/gi)].map((m) => m[0]);
if (badgeUrls.length > 6) {
  warnings.push(`Badge bloat: found ${badgeUrls.length} shields.io badges (recommended: 0 or 3–6 max).`);
}
if ((styleId === '05' || styleId === '08') && badgeUrls.length > (styleId === '05' ? 0 : 2)) {
  warnings.push(`Style ${styleId} expects ${styleId === '05' ? '0' : '0–2'} badges, found ${badgeUrls.length}.`);
}
const badgeStyles = new Set(badgeUrls.map((u) => (u.match(/[?&]style=([^&]+)/i) || [])[1] || 'default'));
if (badgeUrls.length >= 2 && badgeStyles.size > 1) {
  warnings.push(`Inconsistent badge styles: ${[...badgeStyles].join(', ')} (use one consistent ?style=).`);
}

// 4. <details> blank line after </summary> (GitHub Markdown parsing requirement)
for (let i = 0; i < nonCodeLines.length - 1; i++) {
  if (/<\/summary>/i.test(nonCodeLines[i])) {
    const next = nonCodeLines[i + 1];
    if (next && next.trim() !== '' && !/<\/details>/i.test(next)) {
      errors.push(`Line ${i + 1}: missing blank line after </summary> (GitHub won't parse inner Markdown without it).`);
    }
  }
}

// 5. <picture> dark/light pairing check
for (const pic of nonCode.matchAll(/<picture>([\s\S]*?)<\/picture>/gi)) {
  const body = pic[1];
  if (!/prefers-color-scheme:\s*dark/i.test(body) || !/prefers-color-scheme:\s*light/i.test(body)) {
    warnings.push('<picture> block is missing paired dark and light prefers-color-scheme <source> tags.');
  }
  if (!/<img\b[^>]*\balt="[^"]+"/i.test(body)) {
    warnings.push('<picture> fallback <img> is missing descriptive alt text.');
  }
}

// 6. Banned AI-slop hype phrases
const slopPatterns = [
  /\brevolutionary\b/i,
  /\bgame[- ]changing\b/i,
  /\bseamless(?:ly)?\b/i,
  /\bsupercharge\b/i,
  /\bunleash\b/i,
  /\bunlock the power of\b/i,
  /\bnext[- ]generation\b/i,
  /\bcutting[- ]edge\b/i,
  /\belevate your\b/i,
];
for (let i = 0; i < nonCodeLines.length; i++) {
  const line = nonCodeLines[i];
  // Ignore lines that are literally documenting/quoting banned words
  if (/anti-slop|clich[eé]|banned|hype/i.test(line)) continue;
  for (const re of slopPatterns) {
    const m = line.match(re);
    if (m) {
      warnings.push(`Line ${i + 1}: AI-hype cliché "${m[0]}" — replace with concrete behavior or contrast.`);
    }
  }
}

// 7. Line budget & above-the-fold proof check
if (styleId === '09' && lines.length > 55) {
  errors.push(`Style 09 hard cap is 55 lines, found ${lines.length} lines.`);
}
const first45 = lines.slice(0, 45).join('\n');
const hasVisualOrCodeEarly = /<img|<picture|```|\| :---|\| :-:/i.test(first45);
if (!hasVisualOrCodeEarly) {
  warnings.push('Above-the-fold warning: no visual (<img/<picture>), table, or code snippet found in the first 45 lines.');
}

// Summary report
console.log(`README Audit: ${path.relative(process.cwd(), absPath) || targetPath} (${lines.length} lines, ${badgeUrls.length} badges${styleId ? `, style ${styleId}` : ''})`);
if (errors.length === 0 && warnings.length === 0) {
  console.log('PASS: 0 errors, 0 warnings.');
  process.exit(0);
}

for (const e of errors) console.error(`  [ERROR] ${e}`);
for (const w of warnings) console.warn(`  [WARN]  ${w}`);
console.log(`Summary: ${errors.length} error(s), ${warnings.length} warning(s).`);

if (errors.length > 0 || (strict && warnings.length > 0)) {
  process.exit(1);
}
