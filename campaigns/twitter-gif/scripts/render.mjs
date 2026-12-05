// Deterministic render: seeks the timeline to t = frame / FPS, captures each frame with headless
// Chrome and pipes it to ffmpeg. Nothing plays in real time.
//
//   npm run render -- --out <dir>                 MP4s (1080×1080, 1600×900), square GIF, posters, check frames
//   npm run render -- --out <dir> --still 1.4,7.9 just those moments, as PNGs (quick look)
//   --format square|wide   one format only
//
// Needs Chrome (or set CHROME_PATH) and ffmpeg on PATH.

import { spawn } from 'node:child_process';
import { mkdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { chromium } from 'playwright-core';
import { DURATION, FPS } from '../src/config.js';
import { ROOT, serve } from './server.mjs';

const GIF_MAX = 15 * 1024 * 1024;
const POSTER_MAX = 1024 * 1024;
/** Moments shown in the check frames: one per beat, plus the morph. */
const CHECK_TIMES = [1.6, 4.6, 6.1, 8.2, 10.2, 12.6];
const POSTER_T = 12.6;
const GIF_FPS = 15;
/** GIF palettes, tried in order until the file fits GIF_MAX. */
const GIF_TRIES = [
  { colors: 256, dither: 'sierra2_4a' },
  { colors: 192, dither: 'sierra2_4a' },
  { colors: 128, dither: 'sierra2_4a' },
  { colors: 128, dither: 'bayer:bayer_scale=5' },
];

const args = process.argv.slice(2);
const opt = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : fallback;
};
const OUT = resolve(opt('out', join(ROOT, 'renders')));
const formats = opt('format') ? [opt('format')] : ['square', 'wide'];
const still = opt('still')?.split(',').map(Number);
/** The lossless masters are large (hundreds of MB); keep them only to re-encode without a render. */
const keepMasters = args.includes('--keep-masters');
mkdirSync(OUT, { recursive: true });

function ffmpeg(argv, { input } = {}) {
  const p = spawn('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', ...argv], {
    stdio: [input ? 'pipe' : 'ignore', 'inherit', 'inherit'],
  });
  const done = new Promise((ok, fail) =>
    p.on('close', (code) => (code === 0 ? ok() : fail(new Error(`ffmpeg exited ${code}: ${argv.join(' ')}`)))),
  );
  return { stdin: p.stdin, done };
}
const write = (stream, buf) => new Promise((ok) => (stream.write(buf) ? ok() : stream.once('drain', ok)));
const mb = (file) => (statSync(file).size / 1024 / 1024).toFixed(2);
const tag = (t) => t.toFixed(2).replace('.', 's');

const server = await serve();
const browser = await chromium.launch({
  ...(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: 'chrome' }),
  headless: true,
  // Software GL and a fixed colour profile: the same frame every time, on any machine.
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--force-color-profile=srgb', '--hide-scrollbars'],
});

/** Opens the page for a format; `frame(t)` returns that moment as PNG bytes. */
async function open(format, gif = false) {
  const page = await browser.newPage();
  page.on('pageerror', (e) => console.error(`[${format}] ${e.message}`));
  await page.goto(`${server.url}?format=${format}${gif ? '&gif' : ''}`);
  await page.evaluate(() => window.ready);
  const { width, height } = await page.evaluate(() => window.timeline);
  await page.setViewportSize({ width, height });
  const cdp = await page.context().newCDPSession(page);
  const frame = async (t) => {
    await page.evaluate((s) => window.seek(s), t);
    const { data } = await cdp.send('Page.captureScreenshot', { format: 'png', fromSurface: true });
    return Buffer.from(data, 'base64');
  };
  return { page, frame, width, height };
}

/** A lossless master of the whole timeline at `fps`; delivery files are encoded from it. */
async function master(format, file, { fps = FPS, gif = false } = {}) {
  const { page, frame, width, height } = await open(format, gif);
  const enc = ffmpeg(['-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'png', '-i', '-', '-c:v', 'ffv1', '-level', '3', '-pix_fmt', 'bgr0', file], { input: true });
  const frames = Math.round(DURATION * fps);
  const started = Date.now();
  for (let f = 0; f < frames; f++) {
    await write(enc.stdin, await frame(f / fps));
    if (f % 60 === 0) console.log(`[${format}] frame ${f}/${frames} (${((Date.now() - started) / 1000).toFixed(0)} s)`);
  }
  enc.stdin.end();
  await enc.done;
  await page.close();
  return { width, height };
}

try {
  for (const format of formats) {
    if (still) {
      const { page, frame } = await open(format);
      for (const t of still) {
        const file = join(OUT, `still-${format}-${tag(t)}.png`);
        writeFileSync(file, await frame(t));
        console.log(file);
      }
      await page.close();
      continue;
    }

    const masterFile = join(OUT, `master-${format}.mkv`);
    const { width, height } = await master(format, masterFile);

    const name = `pick-your-ai-${width}x${height}`;
    const mp4 = join(OUT, `${name}.mp4`);
    await ffmpeg([
      '-i', masterFile,
      '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p',
      '-c:v', 'libx264', '-preset', 'slow', '-crf', '18', '-r', String(FPS),
      '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv',
      '-movflags', '+faststart', mp4,
    ]).done;
    console.log(`${mp4} ${mb(mp4)} MB`);

    const poster = join(OUT, `poster-${width}x${height}.png`);
    await ffmpeg(['-ss', String(POSTER_T), '-i', masterFile, '-frames:v', '1', poster]).done;
    console.log(`${poster} ${mb(poster)} MB`);
    for (const t of CHECK_TIMES) {
      await ffmpeg(['-ss', String(t), '-i', masterFile, '-frames:v', '1', join(OUT, `check-${format}-${tag(t)}.png`)]).done;
    }

    if (format === 'square') {
      // The repository copy of the poster: 256-colour PNG so it stays under the 1 MB policy.
      const small = join(ROOT, 'poster.png');
      await ffmpeg(['-i', poster, '-vf', 'split[a][b];[a]palettegen=max_colors=256[p];[b][p]paletteuse=dither=sierra2_4a', small]).done;
      console.log(`${small} ${mb(small)} MB${statSync(small).size > POSTER_MAX ? ' (over 1 MB: do not commit)' : ''}`);

      // The GIF gets its own master: drawn at its frame rate with a lighter cloud (fewer, larger
      // points), because a GIF's size grows with every pixel that changes between frames.
      const gifMaster = join(OUT, 'master-square-gif.mkv');
      await master('square', gifMaster, { fps: GIF_FPS, gif: true });
      const gif = join(OUT, 'pick-your-ai-720.gif');
      for (const g of GIF_TRIES) {
        const vf =
          `scale=720:-1:flags=area,split[a][b];` +
          `[a]palettegen=max_colors=${g.colors}:stats_mode=diff[p];` +
          `[b][p]paletteuse=dither=${g.dither}:diff_mode=rectangle`;
        await ffmpeg(['-i', gifMaster, '-vf', vf, '-loop', '0', gif]).done;
        console.log(`${gif} ${mb(gif)} MB (${GIF_FPS} fps, ${g.colors} colours, ${g.dither})`);
        if (statSync(gif).size <= GIF_MAX) break;
      }
      if (statSync(gif).size > GIF_MAX) throw new Error('GIF is over 15 MB with every setting tried');
      if (!keepMasters) rmSync(gifMaster);
    }
    if (!keepMasters) rmSync(masterFile);
  }
} finally {
  await browser.close();
  server.close();
}
