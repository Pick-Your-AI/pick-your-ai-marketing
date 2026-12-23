// The timeline. `seek(t)` sets every element and draws the cloud for time t; nothing animates on
// its own, so the render (scripts/render.mjs) can step frame by frame. Open the page with
// `?format=square|wide` and `&play` to watch it in real time.

import { COPY, DURATION, FADE, FORMATS, PLATE, SEED, TIMING as T } from './config.js';
import { Cloud } from './cloud.js';
import { Plate } from './plate.js';

const params = new URLSearchParams(location.search);
const formatName = params.get('format') in FORMATS ? params.get('format') : 'square';
const F = FORMATS[formatName];
// `?gif`: a lighter cloud for the GIF pass, whose file size grows with every pixel that changes.
const LITE = params.has('gif');
const POINTS = LITE ? 12000 : 34000;

const $ = (id) => document.getElementById(id);
const stage = $('stage');
stage.classList.add(formatName);
stage.style.width = `${F.w}px`;
stage.style.height = `${F.h}px`;
$('art').setAttribute('viewBox', `0 0 ${F.w} ${F.h}`);
$('art').setAttribute('width', F.w);
$('art').setAttribute('height', F.h);

// Copy, with `*…*` set in the accent colour.
const esc = (s) => s.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]);
const rich = (s) => esc(s).replace(/\*(.+?)\*/g, '<em>$1</em>');
$('hook').innerHTML = rich(COPY.hook);
$('ask').innerHTML = rich(COPY.ask);
$('compare').innerHTML = rich(COPY.compare);
$('headline').innerHTML = rich(COPY.headline);
$('tag').textContent = COPY.demoTag;
$('url').textContent = COPY.url;
$('status').textContent = COPY.status;
const CHECK =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#69e5bd"/><path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="#072b25" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
$('routes').innerHTML = COPY.routes
  .map((r, i) => `<li>${esc(r)}${i === COPY.fitsRoute ? `<span class="fits">${CHECK}${esc(COPY.fits)}</span>` : ''}</li>`)
  .join('');
const routeEls = [...$('routes').children];
const fitsEl = routeEls[COPY.fitsRoute].querySelector('.fits');
const labelEls = COPY.parts.map((name) => {
  const el = document.createElement('div');
  el.className = 'label';
  el.textContent = name;
  $('labels').appendChild(el);
  return el;
});
const endEls = [document.querySelector('.lockup'), $('headline'), $('url'), $('status')];

// Easing and windows.
const clamp = (x) => Math.min(1, Math.max(0, x));
const ramp = (t, a, b) => clamp((t - a) / (b - a));
const smooth = (x) => x * x * (3 - 2 * x);
const inOut = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const outCubic = (x) => 1 - Math.pow(1 - x, 3);
const outBack = (x) => 1 + 2.70158 * Math.pow(x - 1, 3) + 1.70158 * Math.pow(x - 1, 2);
const lerp = (a, b, k) => a + (b - a) * k;
/** 0 → 1 → 0 over [a, b] with fades of length f; also returns the entry progress. */
function vis(t, [a, b], f = FADE) {
  const i = smooth(ramp(t, a, a + f));
  return { o: i * (1 - smooth(ramp(t, b - f, b))), i };
}
function show(el, v, rise = 22) {
  el.style.opacity = v.o.toFixed(4);
  el.style.transform = `translateY(${((1 - v.i) * rise).toFixed(2)}px)`;
  el.style.visibility = v.o > 0.001 ? 'visible' : 'hidden';
}

let cloud;
let plate;
const leaderEls = [];

async function init() {
  await Promise.all(
    ['700 80px "Space Grotesk"', '500 34px "DM Sans"', '400 30px "IBM Plex Mono"', '600 30px "IBM Plex Mono"'].map((f) =>
      document.fonts.load(f),
    ),
  );
  await document.fonts.ready;
  cloud = new Cloud($('gl'), {
    count: POINTS,
    size: LITE ? 1.2 : 1,
    gain: LITE ? 1.5 : 1,
    seed: SEED,
    stage: F,
    words: COPY.categories,
    font: '"IBM Plex Mono"',
  });
  plate = new Plate($('plate'), F.plate.unit);
  cloud.setTargets(plate.targets(POINTS, SEED));
  const ns = 'http://www.w3.org/2000/svg';
  for (let i = 0; i < PLATE.parts.length; i++) {
    const g = document.createElementNS(ns, 'g');
    const line = document.createElementNS(ns, 'line');
    const dot = document.createElementNS(ns, 'circle');
    dot.setAttribute('r', 5);
    g.append(line, dot);
    $('leaders').appendChild(g);
    leaderEls.push({ g, line, dot });
  }
}

export function seek(t) {
  // Beat 1: hook, and the category words drifting through the cloud as particles.
  show($('hook'), vis(t, T.hook));
  const words = F.words.map((w, i) => {
    const [a, b] = T.words[i];
    const o = smooth(ramp(t, a, a + 0.7)) * (1 - smooth(ramp(t, b - 0.7, b)));
    return {
      x: F.cloud.x + w.x * F.cloud.r + w.dir * (t - (a + b) / 2) * 26,
      y: F.cloud.y + w.y * F.cloud.r,
      alpha: o,
      scale: w.size * F.cloud.r,
    };
  });

  // Beat 2: the request.
  show($('ask'), vis(t, T.ask));
  show($('demo-tag'), vis(t, T.tag));
  show($('request'), vis(t, T.chip));
  const n = Math.round(ramp(t, ...T.typing) * COPY.request.length);
  $('typed').textContent = COPY.request.slice(0, n);
  $('untyped').textContent = COPY.request.slice(n);
  const typing = t >= T.typing[0] && t <= T.typing[1];
  document.querySelector('.caret').style.opacity = typing || Math.floor(t * 2.4) % 2 === 0 ? 1 : 0;
  const ring = document.querySelector('.mic .ring');
  const listen = ramp(t, T.chip[0], T.typing[1] + 0.5);
  const pulse = ((t - T.chip[0]) * 1.4) % 1;
  ring.style.transform = `scale(${(1 + pulse * 0.6).toFixed(3)})`;
  ring.style.opacity = listen > 0 && listen < 1 ? ((1 - pulse) * 0.8).toFixed(3) : 0;

  // Beat 3: the cloud gathers, condenses onto the plate's outline and hands over to the drawing.
  const release = ramp(t, ...T.release);
  const gather = inOut(ramp(t, ...T.gather)) * (1 - inOut(release));
  const morph = ramp(t, ...T.morph) * (1 - release);
  const handoff = smooth(ramp(t, ...T.handoff)) * (1 - smooth(ramp(t, T.release[0] - 0.1, T.release[0] + 0.25)));
  const move = inOut(ramp(t, ...T.plateMove));
  const P = {
    x: lerp(F.plate.x, F.plateCompare.x, move),
    y: lerp(F.plate.y, F.plateCompare.y, move),
    scale: lerp(1, F.plateCompare.scale, move),
  };
  plate.group.setAttribute('transform', `translate(${P.x.toFixed(2)} ${P.y.toFixed(2)}) scale(${P.scale.toFixed(4)})`);
  const plateOut = 1 - smooth(ramp(t, T.release[0] - 0.1, T.release[0] + 0.3));
  const draw = ramp(t, ...T.plateDraw);
  plate.outline.style.opacity = (draw > 0 ? 1 : 0) * plateOut;
  for (const line of plate.outline.children) line.style.strokeDashoffset = (1 - inOut(draw)).toFixed(4);
  plate.fills.style.opacity = (smooth(ramp(t, T.handoff[0], T.handoff[1] + 0.1)) * plateOut).toFixed(4);

  plate.parts.forEach((part, i) => {
    const t0 = T.parts.start + i * T.parts.step;
    const k = ramp(t, t0, t0 + T.parts.drop);
    const fall = (1 - outCubic(k)) * -120;
    part.g.style.opacity = (smooth(ramp(t, t0, t0 + 0.14)) * plateOut).toFixed(4);
    part.inner.setAttribute('transform', `translate(0 ${fall.toFixed(2)})`);
    // A bright edge as it seats.
    const seat = Math.exp(-Math.pow((t - t0 - T.parts.drop) * 7, 2));
    part.g.style.filter = seat > 0.02 ? `drop-shadow(0 0 ${(seat * 14).toFixed(1)}px #69e5bd)` : 'none';

    const labelOut = F.labelsOnCompare
      ? plateOut
      : 1 - smooth(ramp(t, T.plateMove[0] - 0.1, T.plateMove[0] + 0.15));
    const la = smooth(ramp(t, t0 + 0.2, t0 + 0.45)) * labelOut;
    const [ox, oy] = PLATE.parts[i].label;
    const ax = P.x + part.anchor[0] * P.scale;
    const ay = P.y + part.anchor[1] * P.scale;
    const lx = ax + ox;
    const ly = ay + oy + (1 - smooth(ramp(t, t0 + 0.2, t0 + 0.45))) * 12 * Math.sign(oy);
    const el = labelEls[i];
    el.style.left = `${lx.toFixed(1)}px`;
    el.style.top = `${ly.toFixed(1)}px`;
    el.style.opacity = la.toFixed(4);
    el.style.visibility = la > 0.001 ? 'visible' : 'hidden';
    // Leader from the part's top to the label's near edge.
    const L = leaderEls[i];
    const len = Math.hypot(lx - ax, ly - ay);
    const stop = Math.max(0, len - 30) / (len || 1);
    L.line.setAttribute('x1', ax);
    L.line.setAttribute('y1', ay);
    L.line.setAttribute('x2', ax + (lx - ax) * stop);
    L.line.setAttribute('y2', ay + (ly - ay) * stop);
    L.dot.setAttribute('cx', ax);
    L.dot.setAttribute('cy', ay);
    L.g.style.opacity = la.toFixed(4);
  });

  // Beat 4: the shortlist.
  show($('compare'), vis(t, T.compare));
  routeEls.forEach((el, i) => {
    const a = T.routes.start + i * T.routes.step;
    show(el, vis(t, [a, T.compare[1]]), 30);
  });
  const fk = ramp(t, T.fits, T.fits + 0.35);
  fitsEl.style.opacity = smooth(ramp(t, T.fits, T.fits + 0.15)).toFixed(4);
  fitsEl.style.transform = `scale(${(0.6 + 0.4 * outBack(fk)).toFixed(4)})`;
  routeEls[COPY.fitsRoute].classList.toggle('fit', t >= T.fits);

  // Beat 5: the end card.
  endEls.forEach((el, i) => show(el, vis(t, [T.end[0] + i * T.endStagger, T.end[1]]), 26));
  const endOn = smooth(ramp(t, T.end[0] - 0.2, T.end[0] + 0.4)) * (1 - smooth(ramp(t, T.end[1] - 0.2, DURATION)));

  // The cloud's brightness: a touch lower while the words pass, low behind the end card, and full
  // at both ends of the loop.
  const wordsDim = 0.3 * smooth(ramp(t, 0, 0.6)) * (1 - smooth(ramp(t, 2.6, 3.4)));
  const alpha = (1 - wordsDim) * (1 - 0.55 * endOn);
  const r = F.w < F.h + 1 ? [100, 230, F.w - 100, 870] : [300, 150, F.w - 300, 760];
  // Behind the end card the cloud sits centred; it returns for the loop.
  const home = inOut(ramp(t, ...T.release)) * (1 - inOut(ramp(t, T.end[1] - 0.5, DURATION)));
  const C = {
    x: lerp(F.cloud.x, F.endCloud.x, home),
    y: lerp(F.cloud.y, F.endCloud.y, home),
    r: lerp(F.cloud.r, F.endCloud.r, home),
  };

  cloud.draw({
    t,
    cloud: C,
    plate: P,
    gather,
    morph,
    handoff,
    alpha,
    dimRect: r,
    dim: 0.6 * endOn,
    words,
  });
}

window.seek = seek;
window.timeline = { DURATION, format: formatName, width: F.w, height: F.h };
window.ready = init().then(() => {
  seek(Number(params.get('t') ?? 0));
  if (params.has('play')) {
    const t0 = performance.now();
    const loop = (now) => {
      seek((((now - t0) / 1000) % DURATION + DURATION) % DURATION);
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }
});
