// Prints the brief to PDF with headless Chrome and, with --png, saves every page as a PNG.
//   npm run render -- --out <folder> [--png] [--theme light]
// The page size comes from the CSS (@page); fonts load from node_modules (npm install).
import { mkdirSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { chromium } from 'playwright-core';
import { serve } from './server.mjs';

const args = process.argv.slice(2);
const opt = (name, fallback) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : fallback;
};
const OUT = resolve(opt('--out', 'out'));
const theme = opt('--theme', 'dark');
const name = theme === 'dark' ? 'pick-your-ai-discord-brief' : `pick-your-ai-discord-brief-${theme}`;
mkdirSync(OUT, { recursive: true });

const server = await serve();
const browser = await chromium.launch({
  ...(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: 'chrome' }),
  headless: true,
  args: ['--force-color-profile=srgb', '--hide-scrollbars'],
});
// Device scale 2: the page PNGs stay legible when zoomed (the PDF itself is vector text).
const page = await (await browser.newContext({ deviceScaleFactor: 2 })).newPage();
page.on('pageerror', (e) => console.error(e.message));
page.on('requestfailed', (r) => console.error(`failed: ${r.url()}`));
await page.goto(`${server.url}${theme === 'dark' ? '' : `?theme=${theme}`}`);
await page.emulateMedia({ media: 'print' });
await page.evaluate(async () => {
  await document.fonts.ready;
  await Promise.all([...document.images].map((img) => img.decode()));
});

// Layout check: a page whose content is taller than the sheet would be clipped in print.
const pages = await page.evaluate(() =>
  [...document.querySelectorAll('.page')].map((p) => ({ id: p.id, over: p.scrollHeight - p.clientHeight })),
);
for (const p of pages) if (p.over > 1) console.warn(`overflow: #${p.id} by ${p.over}px`);

const pdf = join(OUT, `${name}.pdf`);
await page.pdf({ path: pdf, printBackground: true, preferCSSPageSize: true, tagged: true, outline: true });
console.log(`${pdf}: ${pages.length} pages, ${(statSync(pdf).size / 1024 / 1024).toFixed(2)} MB`);

if (args.includes('--png')) {
  const { width } = await page.evaluate(() => document.querySelector('.page').getBoundingClientRect());
  await page.setViewportSize({ width: Math.ceil(width), height: 1200 });
  const shots = await page.$$('.page');
  for (const [i, el] of shots.entries()) {
    const file = join(OUT, `${name}-page-${i + 1}.png`);
    await el.screenshot({ path: file, scale: 'device' });
    console.log(file);
  }
}

await browser.close();
server.close();
