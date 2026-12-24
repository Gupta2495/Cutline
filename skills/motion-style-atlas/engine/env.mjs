// E: the environment every style's draw(c, t, E) receives. Works in Node and in the browser.
import * as K from './core.js'; import { subjects, scenes, solo, place, paint, cam } from './subjects.js';
export function makeEnv({ W, H, st, createCanvas, opts = {} }) {
  const u = Math.min(W, H) / 100, seed = opts.seed ?? st.seed ?? 7, cache = new Map();
  const E = { ...K, W, H, u, hw: W / 2 / u, hh: H / 2 / u, tall: H > W, seed, subjects, place, paint, cam, dur: opts.dur || st.dur || 4,
    pal: { ...(st.pal || {}), ...(opts.pal || {}) }, txt: { ...(st.text || {}), ...(opts.text || {}) }, subject: opts.subject || st.subject, sceneName: opts.scene || st.scene,
    solo: (t, s, n) => solo(E, n || E.subject, t, s), scene: (t, n) => scenes[n || E.sceneName](E, t),
    // whichever the style is set to: a full scene, or one subject on a plain ground
    art: (t = 0, s = 1) => (opts.subject || (!E.sceneName && E.subject)) ? solo(E, E.subject, t, s) : scenes[E.sceneName](E, t),
    once: (k, f) => { if (!cache.has(k)) cache.set(k, f()); return cache.get(k); },
    // offscreen canvas in unit space, drawn once: E.sheet('key', c => {...}) ; draw with E.put(c, sheet)
    sheet: (k, f, scale = 1) => E.once(k, () => { const cv = createCanvas(Math.ceil(W * scale), Math.ceil(H * scale)), c = cv.getContext('2d'); c.scale(scale, scale); c.translate(W / 2, H / 2); c.scale(u, u); f(c); return cv; }),
    temp: (f) => { const cv = createCanvas(W, H), c = cv.getContext('2d'); c.translate(W / 2, H / 2); c.scale(u, u); f(c); return cv; },
    canvas: createCanvas, put: (c, cv, x = 0, y = 0, k = 1) => c.drawImage(cv, x - W / 2 / u * k, y - H / 2 / u * k, W / u * k, H / u * k),
    bg: (c, col) => { c.fillStyle = col; c.fillRect(-E.hw - 1, -E.hh - 1, E.hw * 2 + 2, E.hh * 2 + 2); },
    grain: (c, a = .08, f = 0) => { const g = E.once('grain' + (f % 6), () => { const n = 256, cv = createCanvas(n, n), x = cv.getContext('2d'), im = x.createImageData(n, n), r = K.rng(99 + f % 6); for (let i = 0; i < im.data.length; i += 4) { const v = r() * 255; im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = 255; } x.putImageData(im, 0, 0); return cv; }); c.save(); c.globalAlpha = a; c.globalCompositeOperation = 'overlay'; const s = 256 / u; for (let x = -E.hw; x < E.hw; x += s) for (let y = -E.hh; y < E.hh; y += s) c.drawImage(g, x, y, s, s); c.restore(); },
    vignette: (c, a = .4, col = '#000') => { const r = Math.hypot(E.hw, E.hh); c.fillStyle = K.radial(c, 0, 0, r, [[.45, K.rgba(col, 0)], [1, K.rgba(col, a)]]); c.fillRect(-E.hw, -E.hh, E.hw * 2, E.hh * 2); },
  };
  return E;
}
// distance to the nearest colour edge, half resolution, 0..255 = 0..12 units
export function edgeMap(d, W, H, w, h, uu) {
  const INF = 1e9, g = new Float32Array(w * h), q = (x, y) => { const i = (Math.min(H - 1, y * 2) * W + Math.min(W - 1, x * 2)) * 4; return i; };
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = q(x, y), r = q(Math.min(w - 1, x + 1), y), b = q(x, Math.min(h - 1, y + 1)); const e = Math.abs(d[i] - d[r]) + Math.abs(d[i + 1] - d[r + 1]) + Math.abs(d[i + 2] - d[r + 2]) + Math.abs(d[i] - d[b]) + Math.abs(d[i + 1] - d[b + 1]) + Math.abs(d[i + 2] - d[b + 2]); g[y * w + x] = e > 26 ? 0 : INF; }
  const n = Math.max(w, h), f = new Float32Array(n), v = new Int32Array(n), z = new Float32Array(n + 1);
  const pass = (len, get, set) => { for (let i = 0; i < len; i++) f[i] = get(i); let k = 0; v[0] = 0; z[0] = -INF; z[1] = INF; for (let i = 1; i < len; i++) { let s; do { s = ((f[i] + i * i) - (f[v[k]] + v[k] * v[k])) / (2 * i - 2 * v[k]); } while (s <= z[k] && --k > -1); k++; v[k] = i; z[k] = s; z[k + 1] = INF; } k = 0; for (let i = 0; i < len; i++) { while (z[k + 1] < i) k++; set(i, (i - v[k]) * (i - v[k]) + f[v[k]]); } };
  for (let x = 0; x < w; x++) pass(h, i => g[i * w + x], (i, a) => { g[i * w + x] = a; }); for (let y = 0; y < h; y++) pass(w, i => g[y * w + i], (i, a) => { g[y * w + i] = a; });
  const o = new Uint8Array(w * h), k = 255 / 12 / uu; for (let i = 0; i < o.length; i++) o[i] = Math.min(255, Math.sqrt(g[i]) * k); return o;
}
