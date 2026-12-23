// Everything a reviewer may want to change lives here: the copy, the timings and the two layouts.
// Every on-screen statement and its source is listed in ../README.md ("On-screen facts").
// Times are seconds on the timeline; the render samples it at t = frame / FPS.

export const FPS = 30;
export const DURATION = 13.8;
/** Seeds the point cloud, the word particles and the plate's point targets. */
export const SEED = 20261204;

export const COPY = {
  // Beat 1: hook. `*…*` marks the words set in the accent colour (as the site's h1 does).
  hook: 'There’s a lot of *AI.*',
  categories: ['apps', 'APIs', 'hosted models', 'GPUs', 'hardware'],
  // Beat 2: turn. Wording from the voice builder README ("Say what you need and it compares the
  // ways to run it"). The request is an example caption from the voice builder's own input
  // placeholder, labelled as a demo of a prototype.
  ask: 'Say what *you need.*',
  demoTag: 'Voice builder demo · prototype',
  request: 'I want to run the new Qwen model at home',
  // Beat 3: build. Labels only, no numbers.
  parts: ['model', 'machine', 'engine', 'cost'],
  // Beat 4: shortlist. Route names only.
  compare: 'Compare the ways\n*to run it.*',
  routes: ['App', 'API', 'Your own machine'],
  fitsRoute: 2,
  fits: 'fits',
  // Beat 5: end card. The headline is the live h1 on https://pickyour.ai/ (fetched 2026-12-04),
  // with its line break and accent as the site sets them.
  headline: 'Great AI starts\nwith the *right stack.*',
  url: 'pickyour.ai',
  status: 'A volunteer project · preview',
};

/** Fade length for text in and out. */
export const FADE = 0.32;

export const TIMING = {
  hook: [0.15, 2.75],
  // Each category word drifts through the cloud in its own window.
  words: [
    [0.0, 2.3],
    [0.25, 2.7],
    [0.1, 2.95],
    [0.45, 3.0],
    [0.3, 2.55],
  ],
  ask: [2.95, 5.45],
  tag: [3.1, 11.0],
  chip: [3.1, 8.75],
  typing: [3.35, 4.55],
  gather: [3.3, 5.3],
  morph: [5.2, 6.7],
  /** Points hand the outline over to the drawn plate. */
  handoff: [6.3, 6.9],
  plateDraw: [6.0, 6.85],
  /** Each part snaps in at start + i * step and takes `drop` seconds. */
  parts: { start: 6.9, step: 0.3, drop: 0.42 },
  compare: [8.9, 11.0],
  /** The plate makes room for the shortlist (square layout only). */
  plateMove: [8.75, 9.35],
  routes: { start: 9.2, step: 0.16 },
  fits: 9.85,
  /** The plate lets go: points fly back into the cloud behind the end card. */
  release: [10.85, 12.1],
  end: [11.2, 13.4],
  endStagger: 0.13,
};

// Two stages. All sizes are CSS px of the stage, which the render captures at 1:1.
// cloud: centre and radius; plate: centre and iso unit; plateCompare: where the plate moves for
// the shortlist; labels: per-part label offset from the part's top centre.
export const FORMATS = {
  square: {
    w: 1080,
    h: 1080,
    cloud: { x: 540, y: 620, r: 330 },
    endCloud: { x: 540, y: 600, r: 330 },
    plate: { x: 540, y: 560, unit: 50 },
    plateCompare: { x: 540, y: 462, scale: 0.6 },
    labelsOnCompare: false,
    words: [
      { x: -0.62, y: -0.5, dir: 1, size: 0.2 },
      { x: 0.42, y: -0.62, dir: -1, size: 0.18 },
      { x: -0.05, y: 0.02, dir: 1, size: 0.2 },
      { x: 0.52, y: 0.5, dir: -1, size: 0.18 },
      { x: -0.5, y: 0.62, dir: 1, size: 0.19 },
    ],
  },
  wide: {
    w: 1600,
    h: 900,
    cloud: { x: 1170, y: 470, r: 280 },
    endCloud: { x: 800, y: 450, r: 300 },
    plate: { x: 1150, y: 490, unit: 42 },
    plateCompare: { x: 1150, y: 490, scale: 1 },
    labelsOnCompare: true,
    words: [
      { x: -0.66, y: -0.5, dir: 1, size: 0.2 },
      { x: 0.4, y: -0.66, dir: -1, size: 0.18 },
      { x: -0.08, y: 0.02, dir: 1, size: 0.2 },
      { x: 0.5, y: 0.52, dir: -1, size: 0.18 },
      { x: -0.52, y: 0.66, dir: 1, size: 0.19 },
    ],
  },
};

/** The build plate and its parts, in iso units (x right-back, y left-back, z up). */
export const PLATE = {
  w: 12,
  d: 6.5,
  h: 0.45,
  parts: [
    { name: 'model', kind: 'chip', x: 1.0, y: 1.0, w: 2.6, d: 2.6, h: 0.35, label: [-150, -70] },
    { name: 'machine', kind: 'box', x: 4.6, y: 0.9, w: 3.4, d: 2.8, h: 1.7, label: [0, -110] },
    { name: 'engine', kind: 'fins', x: 9.0, y: 0.9, w: 2.2, d: 2.2, h: 0.9, label: [120, -90] },
    { name: 'cost', kind: 'meter', x: 4.4, y: 4.7, w: 6.2, d: 1.1, h: 0.22, label: [0, 96] },
  ],
};
