// Automated checks for a page built on this design system.
// Usage: node scripts/critic.mjs [pageDir] [reportPath]
// Exit code 1 if any check fails.
import { readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, resolve, relative, extname } from 'node:path';
import { serve, launch } from './lib.mjs';

const repo = resolve(new URL('..', import.meta.url).pathname);
const pageDir = resolve(process.argv[2] || join(repo, 'examples/landing-library'));
const reportPath = resolve(process.argv[3] || join(repo, 'critic-report.md'));
const tokens = JSON.parse(readFileSync(join(repo, 'tokens.json'), 'utf8'));
const results = [];
const add = (name, ok, details = []) => results.push({ name, ok, details });

/* ---------- 1. Token contrast pairs, both (all) modes ---------- */
function lum(hex) {
  const n = hex.replace('#', '');
  const c = [0, 2, 4].map((i) => parseInt(n.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const pairRows = [];
let pairFails = 0;
for (const [mode, def] of Object.entries(tokens.modes)) {
  const c = def.colors;
  const pairs = [];
  for (const fg of ['text', 'text-2', 'muted', 'link', 'accent', 'danger', 'success', 'warning']) for (const bg of ['bg', 'surface', 'surface-2']) pairs.push([fg, bg, 4.5]);
  pairs.push(['on-accent', 'accent', 4.5], ['on-accent', 'accent-hover', 4.5], ['on-highlight', 'highlight', 4.5], ['bg', 'text', 4.5]);
  pairs.push(['danger', 'danger-bg', 4.5], ['success', 'success-bg', 4.5], ['warning', 'warning-bg', 4.5], ['text', 'danger-bg', 4.5], ['text', 'success-bg', 4.5], ['text', 'warning-bg', 4.5], ['text-2', 'success-bg', 4.5], ['text-2', 'danger-bg', 4.5], ['text-2', 'warning-bg', 4.5]);
  pairs.push(['focus', 'bg', 3], ['line-strong', 'bg', 3]);
  for (const [fg, bg, min] of pairs) {
    const r = ratio(c[fg], c[bg]);
    const ok = r >= min;
    if (!ok) pairFails++;
    pairRows.push(`| ${mode} | ${fg} ${c[fg]} | ${bg} ${c[bg]} | ${r.toFixed(2)} | ${min} | ${ok ? 'pass' : 'FAIL'} |`);
  }
}
add('WCAG AA contrast, token pairs in every mode', pairFails === 0, [`${pairRows.length} pairs checked, ${pairFails} failing.`, '', '| Mode | Foreground | Background | Ratio | Min | Result |', '|---|---|---|---|---|---|', ...pairRows]);

/* ---------- 2. Static scans of page source ---------- */
function walk(dir) { return readdirSync(dir).flatMap((f) => { const p = join(dir, f); return statSync(p).isDirectory() ? (f === 'screenshots' || f === 'node_modules' ? [] : walk(p)) : [p]; }); }
const srcFiles = walk(pageDir).filter((f) => ['.html', '.css', '.js'].includes(extname(f)));
const rawColor = /#[0-9a-fA-F]{3,8}\b|\brgba?\(|\bhsla?\(|\boklch\(/;
const rawHits = [];
for (const f of srcFiles) {
  if (f.endsWith('tokens.css')) continue;
  readFileSync(f, 'utf8').split('\n').forEach((line, i) => {
    const clean = line.replace(/href="#[^"]*"/g, '').replace(/aria-controls="[^"]*"/g, '').replace(/#(s\d\d|i-[a-z]+|logo-[a-f]|[a-z][\w-]*)\b(?=["'\s,)>])/g, '');
    if (rawColor.test(clean)) rawHits.push(`${relative(repo, f)}:${i + 1}: ${line.trim().slice(0, 120)}`);
  });
}
add('No raw hex, rgb or hsl colors outside tokens.css', rawHits.length === 0, rawHits);

const docFiles = [...walk(repo).filter((f) => f.endsWith('.md') && !f.includes('node_modules')), ...srcFiles];
const banned = [
  [/\u2014|&mdash;|&#8212;/, 'em dash'],
  [/\u2013|&ndash;|&#8211;/, 'en dash'],
  [/[\u2018\u2019\u201C\u201D]|&[lr][sd]quo;/, 'curly quote'],
];
const banHits = [];
for (const f of docFiles) readFileSync(f, 'utf8').split('\n').forEach((line, i) => { for (const [re, name] of banned) if (re.test(line)) banHits.push(`${relative(repo, f)}:${i + 1}: ${name}`); });
const cssText = srcFiles.filter((f) => f.endsWith('.css')).map((f) => readFileSync(f, 'utf8')).join('\n');
for (const rule of cssText.split('}')) if (/text-transform\s*:\s*uppercase/i.test(rule) && /letter-spacing/i.test(rule)) banHits.push('css: uppercase with letter-spacing in rule ' + rule.trim().slice(0, 80));
add('Banned characters in page and docs (em dash, en dash, curly quotes, uppercase plus tracking)', banHits.length === 0, banHits);

/* ---------- 3. Rendered checks ---------- */
const { server, url } = await serve(pageDir);
const browser = await launch();
const failedAssets = [];

async function open(width, opts = {}) {
  const ctx = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: opts.reduce ? 'reduce' : 'no-preference' });
  const page = await ctx.newPage();
  page.on('requestfailed', (r) => failedAssets.push(`${r.url()} ${r.failure()?.errorText}`));
  page.on('response', (r) => { if (r.status() >= 400) failedAssets.push(`${r.url()} HTTP ${r.status()}`); });
  page.on('pageerror', (e) => failedAssets.push(`JS error: ${e.message}`));
  await page.goto(url + 'index.html', { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  return { page, ctx };
}

// In-page helpers, injected as a string so they run in the browser.
const HELPERS = `
window.__vis = (el) => { const s = getComputedStyle(el); if (s.display === 'none' || s.visibility === 'hidden' || +s.opacity === 0) return false; const r = el.getBoundingClientRect(); if (r.width === 0 || r.height === 0) return false; if (el.closest('[hidden],.sr-only,[aria-hidden="true"]')) return false; let p = el; while (p) { const ps = getComputedStyle(p); if (ps.display === 'none') return false; p = p.parentElement; } return true; };
window.__textEls = () => Array.from(document.querySelectorAll('body *')).filter((el) => Array.from(el.childNodes).some((n) => n.nodeType === 3 && n.textContent.trim().length > 0) && window.__vis(el));
window.__parse = (c) => { const m = c.match(/rgba?\\(([^)]+)\\)/); if (!m) { const d = c.match(/color\\(srgb ([^)]+)\\)/); if (!d) return null; const v = d[1].split(/[ /]+/).map(Number); return [v[0]*255, v[1]*255, v[2]*255, v[3] ?? 1]; } const v = m[1].split(/[ ,/]+/).filter(Boolean).map(Number); return [v[0], v[1], v[2], v[3] ?? 1]; };
window.__bg = (el) => { const stack = []; let p = el; while (p) { const s = getComputedStyle(p); const c = window.__parse(s.backgroundColor); if (c && c[3] > 0) { stack.push(c); if (c[3] >= 1) break; } p = p.parentElement; } let out = [255,255,255]; for (let i = stack.length - 1; i >= 0; i--) { const c = stack[i]; out = [0,1,2].map((k) => c[k]*c[3] + out[k]*(1-c[3])); } return out; };
window.__lum = (c) => { const v = c.slice(0,3).map((x) => { x /= 255; return x <= 0.03928 ? x/12.92 : ((x+0.055)/1.055)**2.4; }); return 0.2126*v[0]+0.7152*v[1]+0.0722*v[2]; };
window.__ratio = (a, b) => { const x = window.__lum(a), y = window.__lum(b); return (Math.max(x,y)+0.05)/(Math.min(x,y)+0.05); };
`;

// 3a. Runtime contrast for every visible text element, default modes and swapped modes.
const contrastFails = [];
for (const width of [1440, 390]) for (const swapped of [false, true]) {
  const { page, ctx } = await open(width, { reduce: true });
  await page.addScriptTag({ content: HELPERS });
  if (swapped) { await page.click('#invert'); await page.waitForTimeout(300); }
  const fails = await page.evaluate(() => window.__textEls().filter((el) => !el.closest('[disabled],.is-disabled,.choice.disabled,[aria-disabled="true"]') && !(el.matches('input,select,textarea') && el.disabled)).map((el) => {
    const s = getComputedStyle(el); const fg = window.__parse(s.color); const bg = window.__bg(el);
    const blended = [0,1,2].map((k) => fg[k]*fg[3] + bg[k]*(1-fg[3]));
    const r = window.__ratio(blended, bg); const size = parseFloat(s.fontSize); const bold = parseInt(s.fontWeight) >= 700;
    const min = size >= 24 || (size >= 18.66 && bold) ? 3 : 4.5;
    return r + 0.005 < min ? `${el.closest('[data-sec]')?.dataset.sec ?? '00'} <${el.tagName.toLowerCase()} class="${el.className}"> "${el.textContent.trim().slice(0, 40)}" ratio ${r.toFixed(2)} < ${min}` : null;
  }).filter(Boolean));
  fails.forEach((f) => contrastFails.push(`${width}px${swapped ? ', modes swapped' : ''}: ${f}`));
  await ctx.close();
}
add('WCAG AA contrast, every rendered text element (1440 and 390, default and swapped modes)', contrastFails.length === 0, [...new Set(contrastFails)]);

// 3b. Overflow and sizes at 390, 768, 1440.
const overflowFails = [], sizeFails = [], targetFails = [];
for (const width of [390, 768, 1440]) {
  const { page, ctx } = await open(width, { reduce: true });
  await page.addScriptTag({ content: HELPERS });
  const r = await page.evaluate((width) => {
    const out = { page: null, over: [], small: [], body: [], targets: [] };
    const sw = document.documentElement.scrollWidth;
    if (sw > window.innerWidth) out.page = `document scrollWidth ${sw} > viewport ${window.innerWidth}`;
    const all = Array.from(document.querySelectorAll('body *')).filter(window.__vis);
    const tag = (el) => `${el.closest('[data-sec]')?.dataset.sec ?? '00'} <${el.tagName.toLowerCase()} class="${typeof el.className === 'string' ? el.className : ''}">`;
    for (const el of all) {
      const s = getComputedStyle(el);
      const rect = el.getBoundingClientRect();
      if (el.closest('.table-wrap,.tablist') && !el.matches('.table-wrap,.tablist')) continue;
      if (rect.right > window.innerWidth + 1 || rect.left < -1) { if (!el.closest('.toast-region')) out.over.push(`${tag(el)} sticks out of the viewport (${Math.round(rect.left)} to ${Math.round(rect.right)})`); continue; }
      if (['auto', 'scroll'].includes(s.overflowX) || el.matches('svg,svg *,input,select,textarea')) continue;
      if (el.scrollWidth > el.clientWidth + 1 && el.clientWidth > 0) out.over.push(`${tag(el)} content wider than box (${el.scrollWidth} > ${el.clientWidth})${s.overflowX === 'hidden' ? ', clipped' : ''}`);
    }
    for (const el of window.__textEls()) {
      const fs = parseFloat(getComputedStyle(el).fontSize);
      if (fs < 13) out.small.push(`${tag(el)} "${el.textContent.trim().slice(0, 30)}" ${fs}px`);
      if (el.tagName === 'P' && !el.matches('.t-small,.t-label,.hint,.t-small *') && !el.closest('.t-small,.cell,.steps,.card,.alert,.case,.tier,.wall') && fs < 16) out.body.push(`${tag(el)} body copy "${el.textContent.trim().slice(0, 30)}" ${fs}px`);
    }
    if (width === 390) {
      const ctrls = Array.from(document.querySelectorAll('a,button,select,input,textarea,[role="tab"]')).filter(window.__vis);
      for (const el of ctrls) {
        if (el.tagName === 'A' && el.closest('p')) continue; // inline links are exempt
        let box = el;
        if (el.matches('input[type="checkbox"],input[type="radio"]')) box = el.closest('label') || el;
        const b = box.getBoundingClientRect();
        if (b.height < 43.5 || b.width < 43.5) out.targets.push(`${tag(el)} "${(el.textContent || el.getAttribute('aria-label') || el.value || '').trim().slice(0, 30)}" ${Math.round(b.width)}x${Math.round(b.height)}`);
      }
    }
    return out;
  }, width);
  if (r.page) overflowFails.push(`${width}px: ${r.page}`);
  r.over.forEach((x) => overflowFails.push(`${width}px: ${x}`));
  r.small.forEach((x) => sizeFails.push(`${width}px: ${x}`));
  r.body.forEach((x) => sizeFails.push(`${width}px: ${x}`));
  r.targets.forEach((x) => targetFails.push(`${width}px: ${x}`));
  await ctx.close();
}
add('No horizontal overflow and no element overflowing its box (390, 768, 1440)', overflowFails.length === 0, overflowFails);
add('Font sizes: nothing under 13px, body copy 16px or more', sizeFails.length === 0, sizeFails);
add('Touch targets 44px or more at 390 (inline links exempt)', targetFails.length === 0, targetFails);

// 3c. Banned rendered patterns: uppercase, italic headings, spaced hyphen dashes in visible text.
{
  const { page, ctx } = await open(1440, { reduce: true });
  await page.addScriptTag({ content: HELPERS });
  const r = await page.evaluate(() => {
    const out = [];
    for (const el of document.querySelectorAll('body *')) {
      const s = getComputedStyle(el);
      if (s.textTransform === 'uppercase') out.push(`uppercase text-transform on <${el.tagName.toLowerCase()} class="${el.className}">`);
      if (el.matches('h1,h2,h3,h4,h5,h6,h1 *,h2 *,h3 *,h4 *,.t-display,.t-h1,.t-h2') && s.fontStyle !== 'normal') out.push(`italic in heading: "${el.textContent.trim().slice(0, 40)}"`);
    }
    const text = document.body.innerText + ' ' + Array.from(document.querySelectorAll('[aria-label],[placeholder],[title],[alt]')).map((e) => ['aria-label', 'placeholder', 'title', 'alt'].map((a) => e.getAttribute(a) || '').join(' ')).join(' ');
    if (/\s-\s/.test(text)) out.push('spaced hyphen used as a dash: "' + text.match(/.{0,30}\s-\s.{0,30}/)[0] + '"');
    if (/[\u2014\u2013\u2018\u2019\u201C\u201D]/.test(text)) out.push('dash or curly quote in rendered text');
    return out;
  });
  add('Banned rendered patterns (uppercase, italic headings, spaced hyphen, dashes)', r.length === 0, r);

  // 3d. Focus ring on every keyboard stop.
  const noRing = [];
  for (let i = 0; i < 140; i++) {
    await page.keyboard.press('Tab');
    const f = await page.evaluate(() => {
      const el = document.activeElement; if (!el || el === document.body) return null;
      const s = getComputedStyle(el);
      const ring = (s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) >= 2) || (s.boxShadow && s.boxShadow !== 'none');
      return ring ? null : `${el.closest('[data-sec]')?.dataset.sec ?? '00'} <${el.tagName.toLowerCase()}> "${(el.textContent || el.getAttribute('aria-label') || '').trim().slice(0, 30)}"`;
    });
    if (f) noRing.push(f);
  }
  add('Visible focus ring on the first 140 keyboard stops', noRing.length === 0, [...new Set(noRing)]);
  await ctx.close();
}

// 3e. Interactions work.
{
  const { page, ctx } = await open(390);
  const out = [];
  await page.click('.menu-btn'); if (!(await page.isVisible('#mnav li a'))) out.push('mobile menu did not open');
  await page.click('.menu-btn');
  await page.click('#overlay-btn'); if (!(await page.isVisible('#overlay-b ol a'))) out.push('nav B overlay did not open');
  await page.click('#q2b'); await page.waitForTimeout(400); if ((await page.getAttribute('#q2b', 'aria-expanded')) !== 'true') out.push('accordion did not open');
  await page.click('#t2'); if (await page.isHidden('#tp2')) out.push('tab 2 panel did not show');
  await page.click('[data-bill="y"]'); if (!(await page.textContent('.tier.pick .per')).includes('year')) out.push('pricing toggle did not switch');
  await page.click('#f-submit'); if (!(await page.isVisible('#f-email-e'))) out.push('form errors did not show');
  await page.fill('#f-name', 'Test'); await page.fill('#f-email', 'test@example.com'); await page.selectOption('#f-size', { index: 1 }); await page.check('#f-ok');
  await page.click('#f-submit'); await page.waitForTimeout(1200); if (!(await page.isVisible('#book-done'))) out.push('form success did not show');
  await page.click('#invert'); if ((await page.getAttribute('#s02', 'data-mode')) !== 'ink') out.push('mode swap did not flip section 02');
  await page.selectOption('#pairing', 'archivo'); if ((await page.getAttribute('html', 'data-pairing')) !== 'archivo') out.push('pairing switch failed');
  await page.click('[data-toast]'); if (!(await page.isVisible('#toasts .toast'))) out.push('toast did not appear');
  add('Interactions (menus, accordion, tabs, pricing toggle, form errors and success, mode swap, pairing, toast)', out.length === 0, out);
  await ctx.close();
}

// 3f. Reduced motion stops the loop.
{
  const { page, ctx } = await open(1440, { reduce: true });
  const r = await page.evaluate(() => { const n = document.querySelector('.stage .node'); const s = getComputedStyle(n); return { anim: s.animationName, op: s.opacity }; });
  add('prefers-reduced-motion stops the motion loop on its final frame', r.anim === 'none' && r.op === '1', [`animation ${r.anim}, opacity ${r.op}`]);
  await ctx.close();
}

// 3g. Assets, including every font face after cycling pairings.
{
  const { page, ctx } = await open(1440);
  for (const p of ['instrument', 'archivo', 'grotesk']) { await page.selectOption('#pairing', p); await page.evaluate(() => document.fonts.ready); }
  await page.evaluate(() => document.querySelector('code')?.scrollIntoView());
  await page.waitForTimeout(500);
  const fonts = await page.evaluate(async () => { await document.fonts.ready; return Array.from(document.fonts).map((f) => `${f.family} ${f.status}`); });
  const bad = fonts.filter((f) => !f.endsWith('loaded'));
  add('All assets load (no failed requests, no JS errors, every font face loaded)', failedAssets.length === 0 && bad.length === 0, [...failedAssets, ...bad.map((b) => 'font not loaded: ' + b), `fonts: ${fonts.join(', ')}`]);
  await ctx.close();
}

await browser.close();
server.close();

const fails = results.filter((r) => !r.ok).length;
const stamp = new Date().toLocaleString('en-GB', { timeZone: 'Asia/Karachi' });
const md = [`# Critic report`, '', `Page: \`${relative(repo, pageDir)}\`. Run ${stamp} PKT. ${results.length - fails} of ${results.length} checks pass.`, ''];
for (const r of results) {
  md.push(`## ${r.ok ? 'PASS' : 'FAIL'}: ${r.name}`, '');
  const det = r.details.filter((d) => d !== undefined);
  if (det.length) { if (det[0]?.startsWith('|') || det.some((d) => d.startsWith('|'))) md.push(...det); else md.push(...det.slice(0, 60).map((d) => '- ' + d)); if (det.length > 60 && !det[0].startsWith('|')) md.push(`- and ${det.length - 60} more`); }
  else md.push('Nothing found.');
  md.push('');
}
writeFileSync(reportPath, md.join('\n'));
for (const r of results) console.log(`${r.ok ? 'PASS' : 'FAIL'}  ${r.name}${r.ok ? '' : '  (' + r.details.filter((d) => !d.startsWith('|')).length + ')'}`);
console.log(`report: ${reportPath}`);
process.exit(fails ? 1 : 0);
