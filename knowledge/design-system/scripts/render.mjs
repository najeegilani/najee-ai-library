// Screenshots a page at 1440, 768 and 390, plus one crop per numbered section.
// Usage: node scripts/render.mjs [pageDir] [outDir]
import { mkdirSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { serve, launch } from './lib.mjs';

const pageDir = resolve(process.argv[2] || 'examples/landing-library');
const outDir = resolve(process.argv[3] || join(pageDir, 'screenshots'));
rmSync(outDir, { recursive: true, force: true });
mkdirSync(join(outDir, 'sections'), { recursive: true });

const { server, url } = await serve(pageDir);
const browser = await launch();
const HIDE_STICKY = '.nav-a{position:relative !important}.toast-region{display:none !important}';

async function open(width, height, query = '') {
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
  await page.goto(url + 'index.html' + query, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.emulateMedia({ reducedMotion: 'reduce' }); // freeze the loop on its final frame for stable shots
  await page.addStyleTag({ content: HIDE_STICKY });
  await page.waitForTimeout(300);
  return page;
}

const sizes = [['desktop', 1440, 900], ['tablet', 768, 1024], ['mobile', 390, 844]];
for (const [name, w, h] of sizes) {
  const page = await open(w, h);
  await page.screenshot({ path: join(outDir, `${name}-full.png`), fullPage: true });
  await page.screenshot({ path: join(outDir, `${name}-top.png`) });
  if (name !== 'tablet') {
    const ids = await page.$$eval('[data-sec]', (els) => els.map((e) => e.id));
    for (const id of ids) {
      const el = await page.$('#' + id);
      await el.screenshot({ path: join(outDir, 'sections', `${w}-${id}.png`) });
    }
  }
  await page.close();
}

// Interaction states worth seeing.
{
  const page = await open(390, 844);
  await page.click('.menu-btn');
  await page.waitForTimeout(200);
  await page.screenshot({ path: join(outDir, 'mobile-menu-open.png') });
  await page.close();
}
{
  const page = await open(1440, 900);
  await page.click('#overlay-btn');
  await (await page.$('#s06')).screenshot({ path: join(outDir, 'sections', '1440-s06-open.png') });
  await page.click('#f-submit');
  await (await page.$('#s19')).screenshot({ path: join(outDir, 'sections', '1440-s19-errors.png') });
  await page.click('#invert');
  await page.screenshot({ path: join(outDir, 'desktop-full-swapped.png'), fullPage: true });
  await page.close();
}
for (const p of ['grotesk', 'instrument', 'archivo']) {
  const page = await open(1440, 900, `?pairing=${p}`);
  await (await page.$('#s02')).screenshot({ path: join(outDir, `pairing-${p}-hero.png`) });
  await page.close();
}

await browser.close();
server.close();
console.log('screenshots in ' + outDir);
