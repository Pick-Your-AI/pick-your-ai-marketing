// The isometric build plate (after the voice builder's bench) and the parts that snap onto it.
// One geometry draws the SVG and samples the outline the cloud's points flow onto, so the points
// land exactly on the lines that replace them.

import { PLATE } from './config.js';
import { mulberry32 } from './cloud.js';

const C30 = Math.cos(Math.PI / 6);
const NS = 'http://www.w3.org/2000/svg';

/** Iso projection, in units; the caller scales and centres. */
const iso = (x, y, z) => [(x - y) * C30, (x + y) * 0.5 - z];

function boxFaces(x, y, z, w, d, h) {
  const top = [
    [x, y, z + h],
    [x + w, y, z + h],
    [x + w, y + d, z + h],
    [x, y + d, z + h],
  ];
  const right = [
    [x + w, y, z + h],
    [x + w, y + d, z + h],
    [x + w, y + d, z],
    [x + w, y, z],
  ];
  const front = [
    [x, y + d, z + h],
    [x + w, y + d, z + h],
    [x + w, y + d, z],
    [x, y + d, z],
  ];
  return { top, right, front };
}

/** The visible silhouette and crease edges of a box, as 3D segments. */
function boxEdges(x, y, z, w, d, h) {
  const t = z + h;
  return [
    [[x, y, t], [x + w, y, t]],
    [[x + w, y, t], [x + w, y + d, t]],
    [[x + w, y + d, t], [x, y + d, t]],
    [[x, y + d, t], [x, y, t]],
    [[x + w, y, t], [x + w, y, z]],
    [[x + w, y + d, t], [x + w, y + d, z]],
    [[x, y + d, t], [x, y + d, z]],
    [[x + w, y, z], [x + w, y + d, z]],
    [[x + w, y + d, z], [x, y + d, z]],
  ];
}

export class Plate {
  /** unit: px per iso unit. The plate is centred on (0, 0) of its own group. */
  constructor(svg, unit) {
    this.svg = svg;
    this.unit = unit;
    const { w, d, h } = PLATE;
    // Centre of the plate's projected bounds.
    const xs = [iso(0, d, 0)[0], iso(w, 0, 0)[0]];
    const ys = [iso(0, 0, 0)[1], iso(w, d, -h)[1]];
    this.cx = (xs[0] + xs[1]) / 2;
    this.cy = (ys[0] + ys[1]) / 2;
    this.group = this.el('g', {}, svg);
    this.base = this.el('g', {}, this.group);
    this.drawPlate();
    this.parts = PLATE.parts.map((p) => this.drawPart(p));
  }

  /** Iso units to plate px (relative to the plate centre). */
  p(x, y, z) {
    const [sx, sy] = iso(x, y, z);
    return [(sx - this.cx) * this.unit, (sy - this.cy) * this.unit];
  }

  el(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
    parent.appendChild(e);
    return e;
  }

  poly(pts3, attrs, parent) {
    const pts = pts3.map((q) => this.p(...q).map((v) => v.toFixed(2)).join(',')).join(' ');
    return this.el('polygon', { points: pts, ...attrs }, parent);
  }

  line(a, b, attrs, parent) {
    const [x1, y1] = this.p(...a);
    const [x2, y2] = this.p(...b);
    return this.el('line', { x1, y1, x2, y2, ...attrs }, parent);
  }

  drawPlate() {
    const { w, d, h } = PLATE;
    const f = boxFaces(0, 0, -h, w, d, h);
    this.fills = this.el('g', {}, this.base);
    this.poly(f.front, { class: 'face-front' }, this.fills);
    this.poly(f.right, { class: 'face-right' }, this.fills);
    this.poly(f.top, { class: 'face-top' }, this.fills);
    // A rim inset round the top, as on the voice builder's bench.
    const r = 0.35;
    this.poly(
      [
        [r, r, 0],
        [w - r, r, 0],
        [w - r, d - r, 0],
        [r, d - r, 0],
      ],
      { class: 'rim' },
      this.fills,
    );
    // Bays: where each part will go.
    for (const q of PLATE.parts) {
      const m = 0.18;
      this.poly(
        [
          [q.x - m, q.y - m, 0],
          [q.x + q.w + m, q.y - m, 0],
          [q.x + q.w + m, q.y + q.d + m, 0],
          [q.x - m, q.y + q.d + m, 0],
        ],
        { class: 'bay' },
        this.fills,
      );
    }
    // Corner screws.
    for (const [x, y] of [
      [0.75, 0.75],
      [w - 0.75, 0.75],
      [w - 0.75, d - 0.75],
      [0.75, d - 0.75],
    ]) {
      const [cx, cy] = this.p(x, y, 0);
      this.el('ellipse', { cx, cy, rx: 0.16 * this.unit * 1.2, ry: 0.16 * this.unit * 0.7, class: 'screw' }, this.fills);
    }
    // A ruler along the front edge: ticks only, no figures.
    for (let i = 0; i <= 40; i++) {
      const x = 1.2 + (i * (w - 2.4)) / 40;
      const len = i % 5 === 0 ? 0.32 : 0.16;
      this.line([x, d - 0.12, 0], [x, d - 0.12 - len, 0], { class: 'tick' }, this.fills);
    }
    // The outline: drawn on as the points land.
    this.outline = this.el('g', { class: 'outline' }, this.base);
    this.edges = boxEdges(0, 0, -h, w, d, h);
    for (const [a, b] of this.edges) this.line(a, b, { pathLength: 1 }, this.outline);
  }

  drawPart(q) {
    const g = this.el('g', { class: `part part-${q.kind}` }, this.group);
    const inner = this.el('g', {}, g);
    const f = boxFaces(q.x, q.y, 0, q.w, q.d, q.h);
    this.poly(f.front, { class: 'p-front' }, inner);
    this.poly(f.right, { class: 'p-right' }, inner);
    this.poly(f.top, { class: 'p-top' }, inner);
    const t = q.h;
    if (q.kind === 'chip') {
      const m = 0.55;
      this.poly(
        [
          [q.x + m, q.y + m, t],
          [q.x + q.w - m, q.y + m, t],
          [q.x + q.w - m, q.y + q.d - m, t],
          [q.x + m, q.y + q.d - m, t],
        ],
        { class: 'die' },
        inner,
      );
      for (let i = 1; i < 6; i++) {
        const y = q.y + (i * q.d) / 6;
        this.line([q.x + q.w, y, t * 0.25], [q.x + q.w, y, t * 0.75], { class: 'pin' }, inner);
        const x = q.x + (i * q.w) / 6;
        this.line([x, q.y + q.d, t * 0.25], [x, q.y + q.d, t * 0.75], { class: 'pin' }, inner);
      }
    } else if (q.kind === 'box') {
      for (let i = 1; i <= 7; i++) {
        const z = 0.3 + (i * (q.h - 0.6)) / 8;
        this.line([q.x + q.w, q.y + 0.4, z], [q.x + q.w, q.y + q.d - 0.4, z], { class: 'vent' }, inner);
      }
      const [lx, ly] = this.p(q.x + 0.45, q.y + q.d, q.h - 0.35);
      this.el('circle', { cx: lx, cy: ly, r: 0.09 * this.unit, class: 'led' }, inner);
      this.line([q.x + 0.9, q.y + q.d, q.h - 0.35], [q.x + q.w - 0.4, q.y + q.d, q.h - 0.35], { class: 'vent' }, inner);
    } else if (q.kind === 'fins') {
      for (let i = 1; i < 8; i++) {
        const x = q.x + (i * q.w) / 8;
        this.line([x, q.y + 0.2, t], [x, q.y + q.d - 0.2, t], { class: 'fin' }, inner);
      }
    } else if (q.kind === 'meter') {
      // An illustrative level, deliberately without figures.
      const m = 0.25;
      const fill = 0.42;
      this.poly(
        [
          [q.x + m, q.y + m, t],
          [q.x + q.w - m, q.y + m, t],
          [q.x + q.w - m, q.y + q.d - m, t],
          [q.x + m, q.y + q.d - m, t],
        ],
        { class: 'meter-track' },
        inner,
      );
      this.poly(
        [
          [q.x + m, q.y + m, t],
          [q.x + m + (q.w - 2 * m) * fill, q.y + m, t],
          [q.x + m + (q.w - 2 * m) * fill, q.y + q.d - m, t],
          [q.x + m, q.y + q.d - m, t],
        ],
        { class: 'meter-fill' },
        inner,
      );
    }
    const [ax, ay] = this.p(q.x + q.w / 2, q.y + q.d / 2, q.h);
    return { g, inner, q, anchor: [ax, ay] };
  }

  /**
   * One target per point, on the plate's outline and its rim (plate px at scale 1). The order is
   * shuffled by the seed, so neighbours in the cloud land apart and the outline fills evenly.
   */
  targets(count, seed) {
    const rnd = mulberry32(seed ^ 0x5eed);
    const { w, d } = PLATE;
    const r = 0.35;
    const segs = [
      ...this.edges,
      [[r, r, 0], [w - r, r, 0]],
      [[w - r, r, 0], [w - r, d - r, 0]],
      [[w - r, d - r, 0], [r, d - r, 0]],
      [[r, d - r, 0], [r, r, 0]],
    ];
    for (const q of PLATE.parts) {
      const m = 0.18;
      const c = [
        [q.x - m, q.y - m, 0],
        [q.x + q.w + m, q.y - m, 0],
        [q.x + q.w + m, q.y + q.d + m, 0],
        [q.x - m, q.y + q.d + m, 0],
      ];
      for (let i = 0; i < 4; i++) segs.push([c[i], c[(i + 1) % 4]]);
    }
    const proj = segs.map(([a, b]) => [this.p(...a), this.p(...b)]);
    const lens = proj.map(([a, b]) => Math.hypot(b[0] - a[0], b[1] - a[1]));
    const total = lens.reduce((s, l) => s + l, 0);
    const out = new Float32Array(count * 2);
    const onLines = Math.floor(count * 0.86);
    for (let i = 0; i < count; i++) {
      let x;
      let y;
      if (i < onLines) {
        let pick = rnd() * total;
        let k = 0;
        while (pick > lens[k] && k < lens.length - 1) pick -= lens[k++];
        const [a, b] = proj[k];
        const s = pick / lens[k];
        x = a[0] + (b[0] - a[0]) * s + (rnd() - 0.5) * 1.2;
        y = a[1] + (b[1] - a[1]) * s + (rnd() - 0.5) * 1.2;
      } else {
        [x, y] = this.p(rnd() * w, rnd() * d, 0);
      }
      const j = Math.floor(rnd() * (i + 1));
      out[i * 2] = out[j * 2];
      out[i * 2 + 1] = out[j * 2 + 1];
      out[j * 2] = x;
      out[j * 2 + 1] = y;
    }
    return out;
  }
}
