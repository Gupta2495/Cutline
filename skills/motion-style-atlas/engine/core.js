// Motion Style Atlas core helpers. Pure functions: every frame depends only on t and the seed.
export const TAU = Math.PI * 2;
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a, b, k) => a + (b - a) * k;
export const mix = lerp;
export const seg = (t, a, b) => clamp((t - a) / (b - a));
export const smooth = x => { x = clamp(x); return x * x * (3 - 2 * x); };
export const ease = {
  in: x => x * x * x, out: x => 1 - Math.pow(1 - x, 3), io: x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2,
  expo: x => x >= 1 ? 1 : 1 - Math.pow(2, -10 * x), back: x => 1 + 2.7 * Math.pow(x - 1, 3) + 1.7 * Math.pow(x - 1, 2),
  bounce: x => { const n = 7.5625, d = 2.75; if (x < 1 / d) return n * x * x; if (x < 2 / d) return n * (x -= 1.5 / d) * x + .75; if (x < 2.5 / d) return n * (x -= 2.25 / d) * x + .9375; return n * (x -= 2.625 / d) * x + .984375; },
  elastic: x => x <= 0 ? 0 : x >= 1 ? 1 : Math.pow(2, -10 * x) * Math.sin((x * 10 - .75) * TAU / 3) + 1,
};
// spring: 0 -> 1 with overshoot; s seconds since trigger
export const spring = (s, f = 2.2, z = .38) => s <= 0 ? 0 : 1 - Math.exp(-z * TAU * f * s) * Math.cos(TAU * f * Math.sqrt(1 - z * z) * s);
export const hash = (n, s = 0) => { let h = Math.imul(n | 0, 374761393) ^ Math.imul((s | 0) + 1013, 668265263); h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; };
export const rng = seed => { let i = 0; return () => hash(++i, seed); };
export const noise = (x, y = 0, s = 0) => { const i = Math.floor(x), j = Math.floor(y), u = smooth(x - i), v = smooth(y - j), h = (a, b) => hash(a + b * 5701, s); return lerp(lerp(h(i, j), h(i + 1, j), u), lerp(h(i, j + 1), h(i + 1, j + 1), u), v) * 2 - 1; };
export const fbm = (x, y = 0, o = 4, s = 0) => { let a = .5, r = 0; for (let k = 0; k < o; k++) { r += a * noise(x, y, s + k); x *= 2.03; y *= 2.03; a *= .5; } return r; };
export const hex = h => { h = h.replace('#', ''); if (h.length == 3) h = [...h].map(c => c + c).join(''); return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16)); };
export const rgba = (h, a = 1) => { const c = hex(h); return `rgba(${c[0]},${c[1]},${c[2]},${a})`; };
export const mixc = (a, b, k) => { a = hex(a); b = hex(b); return '#' + a.map((v, i) => Math.round(lerp(v, b[i], clamp(k))).toString(16).padStart(2, '0')).join(''); };

// ---- polyline geometry -------------------------------------------------
// P('M x y L.. C.. Q.. Z') -> array of polylines (absolute commands only)
export function P(d, n = 14) {
  const tk = d.match(/[MLCQSTZHVmlcqstzhv]|-?\d*\.?\d+/g), out = []; let i = 0, cur = null, x = 0, y = 0, cmd = '', rel = false, cx = 0, cy = 0, was = '';
  if (/[aA]/.test(d) && !d.includes('NaN')) throw new Error('E.P has no arc command. Use E.ell for circles and arcs: ' + d.slice(0, 60));
  const f = () => parseFloat(tk[i++]), fx = () => f() + (rel ? x : 0), fy = () => f() + (rel ? y : 0);
  while (i < tk.length) {
    if (/[A-Za-z]/.test(tk[i])) { rel = tk[i] > 'Z'; cmd = tk[i++].toUpperCase(); }
    const smooth = cmd == 'S' ? 'CS'.includes(was || '-') : cmd == 'T' ? 'QT'.includes(was || '-') : false, rx = smooth ? 2 * x - cx : x, ry = smooth ? 2 * y - cy : y, done = cmd;
    if (cmd == 'M') { [x, y] = [fx(), fy()]; cur = [[x, y]]; out.push(cur); cmd = 'L'; }
    else if (cmd == 'L') { [x, y] = [fx(), fy()]; cur.push([x, y]); }
    else if (cmd == 'H') { x = fx(); cur.push([x, y]); }
    else if (cmd == 'V') { y = fy(); cur.push([x, y]); }
    else if (cmd == 'Q' || cmd == 'T') { const a = cmd == 'T' ? rx : fx(), b = cmd == 'T' ? ry : fy(), c = fx(), e = fy(); for (let k = 1; k <= n; k++) { const u = k / n, v = 1 - u; cur.push([v * v * x + 2 * v * u * a + u * u * c, v * v * y + 2 * v * u * b + u * u * e]); } x = c; y = e; cx = a; cy = b; }
    else if (cmd == 'C' || cmd == 'S') { const a = cmd == 'S' ? rx : fx(), b = cmd == 'S' ? ry : fy(), c = fx(), e = fy(), g = fx(), h = fy(); for (let k = 1; k <= n; k++) { const u = k / n, v = 1 - u; cur.push([v * v * v * x + 3 * v * v * u * a + 3 * v * u * u * c + u * u * u * g, v * v * v * y + 3 * v * v * u * b + 3 * v * u * u * e + u * u * u * h]); } x = g; y = h; cx = c; cy = e; }
    else if (cmd == 'Z') { cur.push([cur[0][0], cur[0][1]]); cur.closed = true; [x, y] = cur[0]; cmd = ''; }
    else i++;
    was = done;
  }
  return out;
}
export const ell = (x, y, rx, ry = rx, a0 = 0, a1 = TAU, n = 40) => { const p = []; for (let i = 0; i <= n; i++) { const a = lerp(a0, a1, i / n); p.push([x + Math.cos(a) * rx, y + Math.sin(a) * ry]); } if (Math.abs(a1 - a0 - TAU) < 1e-6) p.closed = true; return p; };
export const rect = (x, y, w, h) => { const p = [[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]]; p.closed = true; return p; };
export const rrect = (x, y, w, h, r) => { const p = []; for (const [cx, cy, a] of [[x + w - r, y + r, -.25], [x + w - r, y + h - r, 0], [x + r, y + h - r, .25], [x + r, y + r, .5]]) for (let i = 0; i <= 6; i++) { const b = (a + i / 24) * TAU; p.push([cx + Math.cos(b) * r, cy + Math.sin(b) * r]); } p.push([...p[0]]); p.closed = true; return p; };
export const poly = (n, r, x = 0, y = 0, rot = 0, r2 = r) => { const p = []; for (let i = 0; i <= n; i++) { const a = rot + i / n * TAU, q = i % 2 ? r2 : r; p.push([x + Math.cos(a) * q, y + Math.sin(a) * q]); } p.closed = true; return p; };
const keep = (a, b) => { if (a.closed) b.closed = true; return b; };
export const xf = (p, x = 0, y = 0, s = 1, r = 0, sy = s) => { const c = Math.cos(r), n = Math.sin(r); return keep(p, p.map(([a, b]) => { a *= s; b *= sy; return [x + a * c - b * n, y + a * n + b * c]; })); };
export const warp = (p, f) => keep(p, p.map(([x, y]) => f(x, y)));
export const plen = p => { let l = 0; for (let i = 1; i < p.length; i++) l += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); return l; };
export function resample(p, step) { if (!p || !p.length) return []; const L = plen(p), n = Math.max(2, Math.round(L / step)), o = [[...p[0]]]; let acc = 0, k = 1; const d = L / n; for (let i = 1; i < p.length; i++) { const a = p[i - 1], b = p[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]); while (k <= n && acc + l >= k * d - 1e-9) { const u = l ? (k * d - acc) / l : 0; o.push([lerp(a[0], b[0], u), lerp(a[1], b[1], u)]); k++; } acc += l; } return keep(p, o); }
export function partial(p, k) { if (k >= 1) return p; if (k <= 0) return []; const L = plen(p) * k, o = [p[0]]; let a = 0; for (let i = 1; i < p.length; i++) { const l = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); if (a + l >= L) { const u = (L - a) / l; o.push([lerp(p[i - 1][0], p[i][0], u), lerp(p[i - 1][1], p[i][1], u)]); break; } o.push(p[i]); a += l; } return o; }
export const at = (p, k) => { const q = partial(p, clamp(k, .0005, .9999)); const b = q[q.length - 1], a = q[q.length - 2] || b; return [b[0], b[1], Math.atan2(b[1] - a[1], b[0] - a[0])]; };
export const bbox = ps => { let a = 1e9, b = 1e9, c = -1e9, d = -1e9; for (const p of ps) for (const [x, y] of p) { a = Math.min(a, x); b = Math.min(b, y); c = Math.max(c, x); d = Math.max(d, y); } return [a, b, c - a, d - b]; };
export const inside = (p, x, y) => { let r = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const [a, b] = p[i], [c, d] = p[j]; if ((b > y) != (d > y) && x < (c - a) * (y - b) / (d - b) + a) r = !r; } return r; };
export const wob = (p, amp, seed = 0, f = .12, step = 1.2) => { const q = resample(p, step), n = q.length; return keep(p, q.map(([x, y], i) => { const w = p.closed && i == n - 1 ? 0 : i; const [X, Y] = p.closed && i == n - 1 ? q[0] : [x, y]; return [X + amp * noise(w * f * step + seed * 7.1, 3.3, seed), Y + amp * noise(w * f * step + 91 + seed * 3.7, 8.1, seed)]; })); };
export function trace(c, ps) { c.beginPath(); for (const p of Array.isArray(ps[0]?.[0]) ? ps : [ps]) { if (!p.length) continue; c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < p.length; i++) c.lineTo(p[i][0], p[i][1]); if (p.closed) c.closePath(); } }
export const fill = (c, ps, col) => { trace(c, ps); c.fillStyle = col; c.fill(); };
export const stroke = (c, ps, col, w = .5, cap = 'round') => { trace(c, ps); c.strokeStyle = col; c.lineWidth = w; c.lineCap = cap; c.lineJoin = 'round'; c.stroke(); };
// variable-width brush line
export function brush(c, p, w, col, seed = 0, taper = .15, rough = .15) { const q = resample(p, Math.max(.35, w * .25)), n = q.length - 1; if (n < 2) return; const L = [], R = []; for (let i = 0; i <= n; i++) { const a = q[Math.max(0, i - 1)], b = q[Math.min(n, i + 1)], k = i / n, an = Math.atan2(b[1] - a[1], b[0] - a[0]) + Math.PI / 2; const tw = taper ? Math.min(1, Math.min(k, 1 - k) / taper) : 1; const r = w / 2 * Math.pow(Math.max(.02, tw), .6) * (1 + rough * noise(i * .35, seed, 5)); L.push([q[i][0] + Math.cos(an) * r, q[i][1] + Math.sin(an) * r]); R.push([q[i][0] - Math.cos(an) * r, q[i][1] - Math.sin(an) * r]); } fill(c, [...L, ...R.reverse()], col); }
// parallel hatch lines clipped to a shape
export function hatch(c, ps, ang, gap, col, w, o = {}) { c.save(); trace(c, ps); c.clip(); const b = bbox(Array.isArray(ps[0][0]) ? ps : [ps]), cx = b[0] + b[2] / 2, cy = b[1] + b[3] / 2, r = Math.hypot(b[2], b[3]) / 2 + 1, n = Math.ceil(r * 2 / gap), k = o.k ?? 1, sd = o.seed || 0; c.translate(cx, cy); c.rotate(ang); c.strokeStyle = col; c.lineCap = 'round'; for (let i = 0; i < n * k; i++) { const y = -r + i * gap; c.beginPath(); c.lineWidth = w * (o.vary ? .6 + .8 * hash(i, sd) : 1); const j = o.j || 0; c.moveTo(-r, y + j * noise(i, 0, sd)); if (j) for (let q = 1; q <= 8; q++) c.lineTo(-r + q * r / 4, y + j * noise(i * 3 + q * .7, 1, sd)); else c.lineTo(r, y); c.stroke(); } c.restore(); }
export const seeded = (n, s, f) => Array.from({ length: n }, (_, i) => f(i, k => hash(i * 31 + k, s)));
// fonts bundled in several weights are registered as 'Name W'
const MW = { Inter: [400, 600, 900], 'Space Grotesk': [500, 700], Hind: [500, 700], 'Hind Deva': [500, 700], Caveat: [500, 700], 'JetBrains Mono': [400, 700], Cinzel: [500, 700], Poppins: [500, 700], Playfair: ['italic', 900], Tiro: [400, 'italic'] };
export const face = (f, w) => { const m = MW[f]; if (!m) return f; if (typeof w == 'string' && m.includes('italic')) return f + ' italic'; const n = m.filter(v => typeof v == 'number'); w = +w || n[0]; return f + ' ' + n.reduce((a, b) => Math.abs(b - w) < Math.abs(a - w) ? b : a); };
// text helpers: units are the E units (short side = 100)
export function text(c, s, x, y, size, font, col, o = {}) { c.save(); c.translate(x, y); if (o.rot) c.rotate(o.rot); c.font = `100px "${face(font, o.weight)}"`; c.scale(size / 100 * (o.sx || 1), size / 100); c.textAlign = o.align || 'center'; c.textBaseline = o.base || 'middle'; if (o.track) c.letterSpacing = o.track * 100 + 'px'; if (o.fit) { const w = c.measureText(s).width * size / 100; if (w > o.fit) c.scale(o.fit / w, o.fit / w); } if (o.stroke) { c.strokeStyle = o.stroke; c.lineWidth = (o.sw || .06) * 100; c.lineJoin = 'round'; c.strokeText(s, 0, 0); } if (col) { c.fillStyle = col; c.fillText(s, 0, 0); } c.restore(); }
export function measure(c, s, size, font, weight = '', track = 0) { c.save(); c.font = `100px "${face(font, weight)}"`; if (track) c.letterSpacing = track * 100 + 'px'; const w = c.measureText(s).width * size / 100; c.restore(); return w; }
export function wrap(c, s, size, font, max, weight = '') { const o = []; let l = ''; for (const w of s.split(' ')) { const q = l ? l + ' ' + w : w; if (measure(c, q, size, font, weight) > max && l) { o.push(l); l = w; } else l = q; } if (l) o.push(l); return o; }
export function radial(c, x, y, r, stops) { const g = c.createRadialGradient(x, y, 0, x, y, r); stops.forEach(([k, v]) => g.addColorStop(k, v)); return g; }
export function linear(c, x0, y0, x1, y1, stops) { const g = c.createLinearGradient(x0, y0, x1, y1); stops.forEach(([k, v]) => g.addColorStop(k, v)); return g; }
