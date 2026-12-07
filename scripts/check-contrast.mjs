// Contrast check for Saffron Kiln tokens, light and dark.
//
//   npm run check:contrast
//
// Compiles _tokens.scss, reads the light (:root with color-scheme: light) and
// dark (:root.dark) blocks, resolves var() chains, and checks every
// foreground/background pair the kit uses against WCAG 2.x ratios:
//   4.5:1 text, 3:1 UI edges (input borders, focus ring).
// Exits 1 if any pair fails.

import * as sass from 'sass';
import { fileURLToPath } from 'node:url';

const tokensFile = fileURLToPath(
  new URL('../projects/saffron-kiln-kit/src/styles/_tokens.scss', import.meta.url),
);
const css = sass.compile(tokensFile).css;

// ---------- Read the theme blocks ----------
function block(selector, mustContain) {
  const re = new RegExp(`(^|\\n)${selector.replace(/[.]/g, '\\.')} \\{([^}]*)\\}`, 'g');
  for (const m of css.matchAll(re)) {
    if (!mustContain || m[2].includes(mustContain)) return parseDecls(m[2]);
  }
  throw new Error(`No "${selector}" block found in compiled tokens`);
}

function parseDecls(body) {
  const vars = {};
  for (const m of body.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) vars[m[1]] = m[2].trim();
  return vars;
}

const themes = {
  light: block(':root', 'color-scheme: light'),
  dark: block(':root.dark'),
};

function resolve(vars, name, seen = new Set()) {
  if (seen.has(name)) throw new Error(`Circular var: ${name}`);
  seen.add(name);
  const value = vars[name];
  if (value === undefined) throw new Error(`Undefined token: ${name}`);
  const ref = value.match(/^var\((--[\w-]+)(?:,\s*(.+))?\)$/);
  if (ref) return vars[ref[1]] !== undefined ? resolve(vars, ref[1], seen) : ref[2];
  return value;
}

// ---------- WCAG math ----------
function hexToRgb(hex) {
  let h = hex.replace('#', '');
  if (h.length === 3) h = [...h].map((c) => c + c).join('');
  if (!/^[0-9a-f]{6}$/i.test(h)) throw new Error(`Not a hex color: ${hex}`);
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
}

function luminance(hex) {
  const [r, g, b] = hexToRgb(hex).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function ratio(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

// ---------- Pairs the kit uses ----------
const TEXT = 4.5;
const UI = 3;
const statuses = ['primary', 'secondary', 'success', 'warning', 'danger', 'info'];
const surfaces = ['bg', 'surface', 'surface-tonal', 'surface-hover'];

const pairs = [];
for (const s of surfaces) {
  pairs.push(['text', s, TEXT, 'body text']);
  pairs.push(['text-muted', s, TEXT, 'muted text']);
}
pairs.push(['text-on-inverse', 'surface-inverse', TEXT, 'inverse surface']);
pairs.push(['on-primary-soft', 'primary-soft', TEXT, 'selection']);
for (const s of ['bg', 'surface', 'surface-tonal']) {
  pairs.push(['border-strong', s, UI, 'input edge']);
  pairs.push(['focus', s, UI, 'focus ring']);
}
for (const c of statuses) {
  pairs.push([`on-${c}`, c, TEXT, `btn-${c}`]);
  pairs.push([`on-${c}`, `${c}-hover`, TEXT, `btn-${c}:hover`]);
  pairs.push([`on-${c}-soft`, `${c}-soft`, TEXT, `soft ${c} (badge/alert)`]);
  for (const s of ['bg', 'surface', 'surface-tonal']) {
    pairs.push([c, s, TEXT, `${c} as text (outline/ghost/link)`]);
  }
  pairs.push([c, 'surface-hover', TEXT, `btn-ghost-${c}:hover`]);
}

// ---------- Run ----------
let failures = 0;
for (const [theme, vars] of Object.entries(themes)) {
  console.log(`\n${theme.toUpperCase()}`);
  for (const [fg, bg, min, use] of pairs) {
    const f = resolve(vars, `--color-${fg}`);
    const b = resolve(vars, `--color-${bg}`);
    const r = ratio(f, b);
    const ok = r >= min;
    if (!ok) failures++;
    const mark = ok ? 'pass' : 'FAIL';
    console.log(
      `  ${mark}  ${r.toFixed(2).padStart(5)}:1 (min ${min})  ${fg} on ${bg}`.padEnd(72) +
        `${f} / ${b}  · ${use}`,
    );
  }
}

console.log(failures ? `\n${failures} pair(s) below minimum.` : '\nAll pairs pass.');
process.exit(failures ? 1 : 0);
