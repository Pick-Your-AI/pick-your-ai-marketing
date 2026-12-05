// The mint particle cloud, after the website's landing cloud (feat/landing-live-marble,
// src/features/landing/cloud.ts) and the voice builder's opening cloud (app/cloud.js): a flock of
// points rounded into one body that stretches along a turning axis, twists, carries a wave of
// density and drifts on an fBm field; lit deep teal through mint and aqua to cool white.
//
// Here it is a pure function of the timeline: every uniform is derived from t, and all motion runs
// on integer multiples of one loop phase, so frame N always draws the same image and the last
// frame flows into the first. Points can also leave the cloud for a target in stage pixels (the
// build plate's outline) and come back.

import { DURATION } from './config.js';

export function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const NOISE = `
float hash(vec3 p) {
  p = fract(p * 0.3183099 + 0.1);
  p *= 17.0;
  return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}
float noise(vec3 x) {
  vec3 i = floor(x);
  vec3 f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(hash(i), hash(i + vec3(1,0,0)), f.x), mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x), mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y), f.z);
}
float fbm(vec3 p) {
  return 0.5 * noise(p) + 0.3 * noise(p * 2.03 + 11.0) + 0.2 * noise(p * 4.01 + 23.0);
}
vec3 fbm3(vec3 p) { return vec3(fbm(p), fbm(p + 17.0), fbm(p + 31.0)) - 0.5; }
vec3 rotY(vec3 v, float a) { float c = cos(a), s = sin(a); return vec3(c * v.x + s * v.z, v.y, -s * v.x + c * v.z); }
vec3 rotX(vec3 v, float a) { float c = cos(a), s = sin(a); return vec3(v.x, c * v.y - s * v.z, s * v.y + c * v.z); }
const vec3 WHITE = vec3(0.82, 1.0, 0.94);
const vec3 AQUA = vec3(0.4, 1.0, 0.78);
const vec3 MINT = vec3(0.14, 0.78, 0.51);
const vec3 TEAL = vec3(0.05, 0.62, 0.45);
const vec3 SPARK = vec3(0.7, 1.0, 0.92);
const vec3 DEEP = vec3(0.02, 0.32, 0.27);
`;

const CLOUD_VERT = `#version 300 es
precision highp float;
layout(location = 0) in vec3 aRest;
layout(location = 1) in float aSeed;
layout(location = 2) in vec2 aTarget;
uniform vec2 uStage;
uniform vec3 uCloud;   // centre x, y and radius, stage px
uniform vec3 uPlate;   // plate centre x, y (stage px) and scale
uniform float uPh;     // loop phase, 0..2pi over the whole timeline
uniform float uGather, uMorph, uHandoff, uAlpha, uHalo, uSizeScale;
uniform vec4 uDimRect; // stage px rect where points dim (copy stays legible)
uniform float uDim;
out vec3 vCol;
out float vAlpha;
out float vCover;
${NOISE}
void main() {
  if (uHalo > 0.5 && fract(aSeed * 7.13) > 0.14) { gl_Position = vec4(2.0); gl_PointSize = 0.0; return; }
  // A circle through the noise field: the drift is loopable.
  vec3 orbit = vec3(cos(uPh), sin(uPh), 0.5 * sin(2.0 * uPh)) * 1.3;
  vec3 q = aRest;
  q += fbm3(q * 1.05 + orbit) * 0.62;
  // A flock has no corners: round the body off.
  q = mix(q, normalize(q + 1e-4) * (0.5 + 0.5 * length(q)), 0.35);
  // Stretch along a turning axis, twist with height, carry a wave of density.
  vec3 ax = normalize(vec3(cos(uPh), 0.35 * sin(2.0 * uPh), sin(uPh)));
  q += ax * dot(q, ax) * (0.32 * sin(2.0 * uPh + 0.6) + 0.18);
  q = rotY(q, q.y * 0.85 * sin(uPh + 1.3));
  vec3 wd = normalize(vec3(sin(uPh + 0.4), 0.45, cos(uPh + 0.4)));
  float ph = dot(q, wd) * 2.4 - uPh * 4.0;
  q += wd * 0.14 * sin(ph);
  q += fbm3(aRest * 2.3 + orbit * 2.0) * 0.12;

  // Gather: each point on its own schedule, so the cloud streams in rather than scales.
  float lag = fract(aSeed * 23.7) * 0.35;
  float g = smoothstep(lag, lag + 0.65, uGather);
  q *= mix(1.0, 0.46 + 0.14 * fract(aSeed * 7.7), g);
  q = rotY(q, uPh + g * 2.2);
  q = rotX(q, -0.32);
  float persp = 3.4 / (3.4 - q.z);
  vec2 sc = uCloud.xy + vec2(q.x, -q.y) * persp * uCloud.z;

  // Morph: flow onto the plate's outline (target in plate px, scaled about the plate centre).
  float ml = fract(aSeed * 91.3) * 0.42;
  float m = smoothstep(ml, ml + 0.58, uMorph);
  vec2 tgt = uPlate.xy + aTarget * uPlate.z;
  vec2 d = tgt - sc;
  vec2 pos = mix(sc, tgt, m) + vec2(-d.y, d.x) * 0.35 * sin(3.14159 * m) * (fract(aSeed * 5.3) - 0.35);

  // Colour: bands drawn by the same field (they drift with the points), lit from inside.
  vec3 w = fbm3(aRest * 0.9 + 3.1);
  float lum = smoothstep(0.015, 0.07, abs(w.x + 0.6 * w.y));
  float shimmer = 0.5 + 0.5 * cos(ph);
  float k = clamp(0.45 * lum + 0.55 * shimmer - 0.06 + 0.25 * g, 0.0, 1.0);
  vec3 lit = mix(DEEP, TEAL, smoothstep(0.0, 0.4, k));
  lit = mix(lit, MINT, smoothstep(0.35, 0.7, k));
  lit = mix(lit, AQUA * vec3(1.0, 1.0, 0.85 + 0.3 * fract(aSeed * 5.1)), smoothstep(0.65, 1.0, k));
  lit *= 0.56 + 0.36 * k;
  vec3 col = lit;
  if (aSeed > 0.972) {
    float tw = 0.75 + 0.25 * sin(uPh * floor(6.0 + 10.0 * fract(aSeed * 31.0)) + aSeed * 40.0);
    col = (fract(aSeed * 57.0) < 0.35 ? SPARK * 2.2 : WHITE * 2.6) * tw;
  }
  // On the outline the points turn to the plate's mint line.
  col = mix(col, mix(MINT, AQUA, 0.6) * 1.1, m * 0.7);
  float alpha = mix(0.45, 1.0, k);
  alpha = mix(alpha, 0.95, m);
  float size = mix(1.9, 4.0, fract(aSeed * 13.7)) * uSizeScale * persp * mix(1.0, 0.55, m);
  float cover = 0.78;
  if (uHalo > 0.5) {
    size *= 7.0;
    col = mix(TEAL, MINT, 0.6) * 1.1;
    alpha = 0.06 * (1.0 - m);
    cover = 0.0;
  }
  alpha = min(alpha * uAlpha, 1.0) * (1.0 - uHandoff * m);
  vec2 inR = smoothstep(uDimRect.xy - 60.0, uDimRect.xy + 60.0, pos) * (1.0 - smoothstep(uDimRect.zw - 60.0, uDimRect.zw + 60.0, pos));
  alpha *= 1.0 - uDim * inR.x * inR.y;
  vec2 ndc = pos / uStage * 2.0 - 1.0;
  gl_Position = vec4(ndc.x, -ndc.y, 0.0, 1.0);
  gl_PointSize = size;
  vCol = col;
  vAlpha = alpha;
  vCover = cover;
}`;

const WORD_VERT = `#version 300 es
precision highp float;
layout(location = 0) in vec2 aOff;
layout(location = 1) in float aWord;
layout(location = 2) in float aSeed;
uniform vec2 uStage;
uniform vec4 uWords[5]; // x, y, alpha, scale
uniform float uPh;
out vec3 vCol;
out float vAlpha;
out float vCover;
${NOISE}
void main() {
  vec4 wv = uWords[int(aWord + 0.5)];
  float a = wv.w > 0.0 ? wv.z : 0.0;
  // Ragged arrival and departure: each point condenses out of the cloud and dissolves back.
  float own = smoothstep(fract(aSeed * 13.1) * 0.5, fract(aSeed * 13.1) * 0.5 + 0.5, a);
  vec2 drift = (vec2(noise(vec3(aOff * 0.05, aSeed * 9.0)), noise(vec3(aOff * 0.05 + 7.0, aSeed * 9.0))) - 0.5);
  vec2 scatter = normalize(vec2(fract(aSeed * 71.3) - 0.5, fract(aSeed * 37.9) - 0.5) + 1e-3) * (0.4 + fract(aSeed * 3.7));
  vec2 jitter = vec2(sin(uPh * 9.0 + aSeed * 50.0), cos(uPh * 7.0 + aSeed * 31.0)) * 0.6;
  vec2 pos = wv.xy + aOff * wv.w + jitter + (drift * 90.0 + scatter * 70.0) * (1.0 - own);
  vec2 ndc = pos / uStage * 2.0 - 1.0;
  gl_Position = vec4(ndc.x, -ndc.y, 0.0, 1.0);
  gl_PointSize = mix(2.4, 3.2, fract(aSeed * 5.7));
  vCol = mix(AQUA, WHITE, 0.6 + 0.3 * fract(aSeed * 3.1)) * 2.0;
  vAlpha = own;
  vCover = 0.6;
}`;

const FRAG = `#version 300 es
precision mediump float;
in vec3 vCol;
in float vAlpha;
in float vCover;
out vec4 outColor;
vec3 aces(vec3 x) { return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); }
void main() {
  vec2 d = gl_PointCoord * 2.0 - 1.0;
  float r = dot(d, d);
  if (r > 1.0) discard;
  float a = vAlpha * exp(-r * 2.6);
  outColor = vec4(pow(aces(vCol), vec3(1.0 / 2.2)) * a, a * vCover);
}`;

function program(gl, vs, fs) {
  const p = gl.createProgram();
  for (const [type, src] of [
    [gl.VERTEX_SHADER, vs],
    [gl.FRAGMENT_SHADER, fs],
  ]) {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
    gl.attachShader(p, s);
  }
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
  const u = {};
  const n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
  for (let i = 0; i < n; i++) {
    const name = gl.getActiveUniform(p, i).name.replace(/\[0\]$/, '');
    u[name] = gl.getUniformLocation(p, name);
  }
  return { p, u };
}

function buffer(gl, data, loc, size) {
  const b = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, b);
  gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0);
  return b;
}

/** A body of points: a ball weighted towards its shell, slightly flattened. */
function restPoints(n, rnd) {
  const rest = new Float32Array(n * 3);
  const seed = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const u = rnd() * 2 - 1;
    const a = rnd() * Math.PI * 2;
    const s = Math.sqrt(1 - u * u);
    // Mostly a thin shell (it folds into sheets, like the landing cloud's block faces), some inside.
    const r = rnd() < 0.75 ? 0.82 + 0.18 * rnd() : 0.25 + 0.6 * Math.pow(rnd(), 0.6);
    rest[i * 3] = s * Math.cos(a) * r * 1.1;
    rest[i * 3 + 1] = u * r * 0.82;
    rest[i * 3 + 2] = s * Math.sin(a) * r;
    seed[i] = rnd();
  }
  return { rest, seed };
}

/**
 * Word particles: each category word rasterised in the mono face, sampled to points (offsets in
 * px about the word's centre at scale 1).
 */
function wordPoints(words, font, rnd) {
  const c = document.createElement('canvas');
  const ctx = c.getContext('2d', { willReadFrequently: true });
  const size = 100;
  const step = 3;
  const off = [];
  const idx = [];
  const seed = [];
  words.forEach((word, wi) => {
    ctx.font = `600 ${size}px ${font}`;
    const w = Math.ceil(ctx.measureText(word).width) + 20;
    const h = Math.ceil(size * 1.4);
    c.width = w;
    c.height = h;
    ctx.font = `600 ${size}px ${font}`;
    ctx.fillStyle = '#fff';
    ctx.textBaseline = 'middle';
    ctx.fillText(word, 10, h / 2);
    const img = ctx.getImageData(0, 0, w, h).data;
    for (let y = 0; y < h; y += step) {
      for (let x = 0; x < w; x += step) {
        const jx = x + Math.floor(rnd() * step);
        const jy = y + Math.floor(rnd() * step);
        if (img[(jy * w + jx) * 4 + 3] > 128) {
          off.push((jx - w / 2) / size, (jy - h / 2) / size);
          idx.push(wi);
          seed.push(rnd());
        }
      }
    }
  });
  return { off: new Float32Array(off), idx: new Float32Array(idx), seed: new Float32Array(seed) };
}

export class Cloud {
  /** size and gain draw a lighter cloud (fewer points, larger and brighter) for the GIF. */
  constructor(canvas, { count, seed, stage, words, font, size = 1, gain = 1 }) {
    this.size = size;
    this.gain = gain;
    const gl = canvas.getContext('webgl2', {
      premultipliedAlpha: true,
      alpha: true,
      antialias: false,
      preserveDrawingBuffer: true,
    });
    if (!gl) throw new Error('WebGL2 is required');
    this.gl = gl;
    this.stage = stage;
    canvas.width = stage.w;
    canvas.height = stage.h;
    const rnd = mulberry32(seed);
    this.count = count;
    this.cloudProg = program(gl, CLOUD_VERT, FRAG);
    this.wordProg = program(gl, WORD_VERT, FRAG);

    const { rest, seed: seeds } = restPoints(count, rnd);
    this.cloudVao = gl.createVertexArray();
    gl.bindVertexArray(this.cloudVao);
    buffer(gl, rest, 0, 3);
    buffer(gl, seeds, 1, 1);
    this.targetBuf = buffer(gl, new Float32Array(count * 2), 2, 2);

    const wp = wordPoints(words, font, rnd);
    this.wordCount = wp.idx.length;
    this.wordVao = gl.createVertexArray();
    gl.bindVertexArray(this.wordVao);
    buffer(gl, wp.off, 0, 2);
    buffer(gl, wp.idx, 1, 1);
    buffer(gl, wp.seed, 2, 1);
    gl.bindVertexArray(null);
  }

  /** Plate-relative targets (px at plate scale 1), one per point. */
  setTargets(targets) {
    const gl = this.gl;
    gl.bindBuffer(gl.ARRAY_BUFFER, this.targetBuf);
    gl.bufferData(gl.ARRAY_BUFFER, targets, gl.STATIC_DRAW);
  }

  /**
   * s: { t, cloud: {x,y,r}, plate: {x,y,scale}, gather, morph, handoff, alpha, dimRect, dim,
   * words: [{x, y, alpha, scale}] }
   */
  draw(s) {
    const gl = this.gl;
    gl.viewport(0, 0, this.stage.w, this.stage.h);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    const ph = (s.t / DURATION) * Math.PI * 2;

    const { p, u } = this.cloudProg;
    gl.useProgram(p);
    gl.uniform2f(u.uStage, this.stage.w, this.stage.h);
    gl.uniform3f(u.uCloud, s.cloud.x, s.cloud.y, s.cloud.r);
    gl.uniform3f(u.uPlate, s.plate.x, s.plate.y, s.plate.scale);
    gl.uniform1f(u.uPh, ph);
    gl.uniform1f(u.uGather, s.gather);
    gl.uniform1f(u.uSizeScale, this.size);
    gl.uniform1f(u.uMorph, s.morph);
    gl.uniform1f(u.uHandoff, s.handoff);
    gl.uniform1f(u.uAlpha, s.alpha * this.gain);
    gl.uniform4f(u.uDimRect, ...s.dimRect);
    gl.uniform1f(u.uDim, s.dim);
    gl.bindVertexArray(this.cloudVao);
    // The soft glow is a dithered gradient in a GIF that changes every frame: lite mode skips it.
    if (this.gain === 1) {
      gl.uniform1f(u.uHalo, 1);
      gl.drawArrays(gl.POINTS, 0, this.count);
    }
    gl.uniform1f(u.uHalo, 0);
    gl.drawArrays(gl.POINTS, 0, this.count);

    if (s.words.some((w) => w.alpha > 0)) {
      const wp = this.wordProg;
      gl.useProgram(wp.p);
      gl.uniform2f(wp.u.uStage, this.stage.w, this.stage.h);
      gl.uniform1f(wp.u.uPh, ph);
      gl.uniform4fv(wp.u.uWords, s.words.flatMap((w) => [w.x, w.y, w.alpha, w.scale]));
      gl.bindVertexArray(this.wordVao);
      gl.drawArrays(gl.POINTS, 0, this.wordCount);
    }
    gl.bindVertexArray(null);
    gl.finish();
  }
}
