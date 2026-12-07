// Deterministic renderer for a seek(t) HTML film.
// Usage (run from the film folder, needs puppeteer-core):
//   CHROME=/path/to/chrome node render-seek.mjs stills 0 0.5 1.0      -> stills/t_0.00.png ...
//   CHROME=... node render-seek.mjs draft  [out.mp4]                  -> 30 fps, 960x540
//   CHROME=... node render-seek.mjs master [out.mp4]                  -> FPS x DURATION frames, 1920x1080
// Env: FILM=index.html  FPS=60  DURATION=15  W=1920  H=1080
// The page must define window.seek(t) and set window.__ready = true when fonts and assets are loaded.
import puppeteer from 'puppeteer-core';
import { spawn } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import path from 'node:path';

const [mode = 'master', ...rest] = process.argv.slice(2);
const FILM = path.resolve(process.env.FILM || 'index.html');
const W = +(process.env.W || 1920), H = +(process.env.H || 1080);
const DURATION = +(process.env.DURATION || 15);
const FPS = mode === 'draft' ? 30 : +(process.env.FPS || 60);
const browser = await puppeteer.launch({
  executablePath: process.env.CHROME, headless: 'shell',
  args: ['--no-sandbox', '--font-render-hinting=none', '--force-color-profile=srgb', '--hide-scrollbars',
         '--disable-threaded-animation', '--run-all-compositor-stages-before-draw'],
});
const page = await browser.newPage();
await page.setViewport({ width: W, height: H, deviceScaleFactor: 1 });
await page.goto('file://' + FILM);
await page.waitForFunction('window.__ready === true', { timeout: 30000 });
const shot = async (t) => {
  await page.evaluate(async (t) => { await window.seek(t);
    await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))); }, t);
  return page.screenshot({ type: 'png' });
};
if (mode === 'stills') {
  mkdirSync('stills', { recursive: true });
  for (const s of rest) { const t = Number(s);
    const b = await shot(t);
    (await import('node:fs')).writeFileSync(`stills/t_${t.toFixed(2)}.png`, b); }
} else {
  const out = rest[0] || (mode === 'draft' ? 'draft.mp4' : 'final.mp4');
  const vf = mode === 'draft' ? ['-vf', 'scale=960:540'] : [];
  const q = mode === 'draft' ? ['-preset', 'veryfast', '-crf', '23'] : ['-preset', 'slow', '-crf', '16'];
  const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'png', '-i', '-',
    ...vf, '-an', '-c:v', 'libx264', ...q, '-pix_fmt', 'yuv420p', '-color_range', 'tv', '-colorspace', 'bt709',
    '-r', String(FPS), '-movflags', '+faststart', out], { stdio: ['pipe', 'inherit', 'inherit'] });
  const N = Math.round(FPS * DURATION);
  for (let i = 0; i < N; i++) {
    const b = await shot(i / FPS);
    if (!ff.stdin.write(b)) await new Promise(r => ff.stdin.once('drain', r));
    if (i % FPS === 0) console.log(`frame ${i}/${N}`);
  }
  ff.stdin.end(); await new Promise(r => ff.on('close', r));
  console.log('wrote', out);
}
await browser.close();
