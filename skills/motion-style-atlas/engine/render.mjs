#!/usr/bin/env node
// Motion Style Atlas renderer. usage: node engine/render.mjs <style-id> [--out f.mp4] [--w 1280 --h 720] [--dur 4] [--fps 24]
//   [--still 0.5,2 --out dir/name] [--subject elephant] [--scene ghat] [--text.title "..."] [--pal.main "#c33"]
import { createCanvas, GlobalFonts, Path2D, loadImage } from '@napi-rs/canvas';
import { spawn } from 'node:child_process';
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath, pathToFileURL } from 'node:url';
import { makeEnv, edgeMap } from './env.mjs';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export function loadFonts() { const m = JSON.parse(fs.readFileSync(root + '/engine/fonts.json')); const c = {}; for (const [n] of Object.values(m)) c[n] = (c[n] || 0) + 1; for (const [f, [n, w, st]] of Object.entries(m)) GlobalFonts.registerFromPath(`${root}/engine/fonts/${f}.woff2`, c[n] > 1 ? `${n} ${st || w}` : n); }
const rd = f => fs.readFileSync(root + '/engine/' + f, 'utf8');
export const fragFor = (st) => `#define STEPS ${st.steps || 90}\n#define STEPK ${(st.stepk || .9).toFixed(3)}\nout vec4 O;\n` + rd('prelude.glsl') + (st.march ? rd('march.glsl') : '') + st.glsl + `\nvoid main(){vec2 fc=vec2(gl_FragCoord.x,gl_FragCoord.y);vec2 uv=fc/RES;vec2 p=(fc-.5*RES)/UNIT;${st.aa ? `vec3 s=vec3(0);for(int i=0;i<4;i++){vec2 o=vec2(i&1,i>>1)*.5-.25;s+=shade((fc+o)/RES,(fc+o-.5*RES)/UNIT);}O=vec4(s*.25,1);` : 'O=vec4(shade(uv,p),1);'}}`;
export async function openStyle(id, o = {}) {
  const st = typeof id == 'string' ? (await import(pathToFileURL(`${root}/styles/${id}/style.mjs`))).default : id;
  const W = o.w || 1280, H = o.h || 720, E = makeEnv({ W, H, st, createCanvas, opts: o });
  if (o.image) E.image = await loadImage(o.image);
  const layers = (st.layers || (st.draw ? [st.draw] : [])), cvs = layers.map(() => createCanvas(W, H));
  let gl = null, buf = [], need = W * H * 4, wait = null, have = 0, dead = null;
  const sdw = W >> 1, sdh = H >> 1;
  const three = st.stage ? await (await import('./three.mjs')).openThree(st, E, W, H, pathToFileURL(`${root}/styles/${st.id}/`)) : null;
  if (st.glsl) {
    const tex = layers.map((_, i) => ['U' + i, W, H, 4, 1]); if (st.sdf) tex.push(['SD', sdw, sdh, 1, 0]);
    gl = spawn(process.env.PYTHON || 'python3', [root + '/engine/gl.py'], { stdio: ['pipe', 'pipe', 'inherit'] });
    const cfg = Buffer.from(JSON.stringify({ w: W, h: H, frag: fragFor(st), tex, seed: E.seed })), n = Buffer.alloc(4); n.writeUInt32LE(cfg.length); gl.stdin.write(n); gl.stdin.write(cfg);
    gl.stdout.on('data', d => { buf.push(d); have += d.length; if (wait && have >= need) { const b = Buffer.concat(buf); buf = [b.subarray(need)]; have = b.length - need; const w = wait; wait = null; w(b.subarray(0, need)); } });
    gl.on('exit', c => { dead = c; if (wait) { console.error('shader failed in', st.id); process.exit(3); } });
  }
  const frame = async t => {
    if (st.step) t = Math.floor(t * st.step + 1e-6) / st.step;
    if (three) { const raw = three(t); if (!layers.length || E.pass) return { raw }; const cv = cvs[0], c = cv.getContext('2d'), im = c.createImageData(W, H); im.data.set(raw); c.setTransform(1, 0, 0, 1, 0, 0); c.putImageData(im, 0, 0); for (const f of layers) { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.translate(W / 2, H / 2); c.scale(E.u, E.u); f(c, t, E); c.restore(); } return { canvas: cv }; }
    const data = [];
    layers.forEach((f, i) => { const c = cvs[i].getContext('2d'); c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; c.filter = 'none'; c.clearRect(0, 0, W, H); c.save(); if (!st.px) { c.translate(W / 2, H / 2); c.scale(E.u, E.u); } f(c, t, E); c.restore(); });
    if (!gl) return { canvas: cvs[0] };
    if (E.pass == 'flat') { const c = createCanvas(W, H), x = c.getContext('2d'); x.fillStyle = '#efe9de'; x.fillRect(0, 0, W, H); for (const q of cvs) x.drawImage(q, 0, 0); return { canvas: c }; }
    for (const c of cvs) data.push(c.getContext('2d').getImageData(0, 0, W, H).data);
    const T = Buffer.alloc(4); T.writeFloatLE(t); gl.stdin.write(T); for (const d of data) gl.stdin.write(Buffer.from(d.buffer, d.byteOffset, d.byteLength));
    if (st.sdf) gl.stdin.write(Buffer.from(edgeMap(data[st.sdfLayer || 0], W, H, sdw, sdh, E.u / 2)));
    return { raw: await new Promise(r => { if (dead != null) { console.error('shader failed in', st.id); process.exit(3); } wait = r; if (have >= need) { const b = Buffer.concat(buf); buf = [b.subarray(need)]; have = b.length - need; wait = null; r(b.subarray(0, need)); } }) };
  };
  const toCanvas = f => { if (f.canvas) return f.canvas; const c = createCanvas(W, H), x = c.getContext('2d'), im = x.createImageData(W, H); im.data.set(f.raw); x.putImageData(im, 0, 0); return c; };
  const raw = f => f.raw || Buffer.from(f.canvas.getContext('2d').getImageData(0, 0, W, H).data.buffer);
  return { st, E, W, H, frame, toCanvas, raw, close: () => gl && gl.stdin.end() };
}
export async function renderVideo(id, out, o = {}) {
  const s = await openStyle(id, o), fps = o.fps || 24, dur = o.dur || s.st.dur || 4, n = Math.round(dur * fps); fs.mkdirSync(path.dirname(path.resolve(out)), { recursive: true });
  const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${s.W}x${s.H}`, '-r', fps, '-i', '-', ...(o.audio ? ['-i', o.audio, '-shortest', '-c:a', 'aac'] : []), '-c:v', 'libx264', '-preset', 'slow', '-crf', o.crf || 20, ...(o.maxrate ? ['-maxrate', o.maxrate, '-bufsize', o.maxrate] : []), '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-threads', '2', out], { stdio: ['pipe', 'inherit', 'inherit'] });
  let bad = 0; const end = new Promise(r => { ff.on('close', c => { bad = c; r(); }); ff.on('error', () => { bad = -1; r(); }); }); ff.stdin.on('error', () => { });
  for (let i = 0; i < n; i++) { const b = s.raw(await s.frame(i / fps)); if (bad) break; if (!ff.stdin.write(b)) await Promise.race([new Promise(r => ff.stdin.once('drain', r)), end]); if (o.progress && i % fps == 0) process.stderr.write(`\r${s.st.id} ${i}/${n}`); }
  ff.stdin.end(); await end; s.close(); if (bad) throw new Error('ffmpeg stopped before the film was finished. Its message is above.'); return n;
}
if (process.argv[1] && fs.realpathSync(process.argv[1]) == fileURLToPath(import.meta.url)) {
  loadFonts(); const a = process.argv.slice(2), id = a.shift(), o = { text: {}, pal: {} };
  for (let i = 0; i < a.length; i += 2) { const k = a[i].slice(2), v = a[i + 1], m = k.match(/^(text|pal)\.(.+)/); if (m) o[m[1]][m[2]] = v; else o[k] = isNaN(v) ? v : +v; }
  if (!id) { console.log('styles:', fs.readdirSync(root + '/styles').join(' ')); process.exit(); }
  if (o.still != null) { const s = await openStyle(id, o), b = (o.out || id).replace(/\.(png|jpg)$/, ''); fs.mkdirSync(path.dirname(path.resolve(b)), { recursive: true }); const ts = String(o.still).split(',').map(Number); for (const t of ts) { const f = `${b}${ts.length > 1 ? '_' + t : ''}.jpg`; fs.writeFileSync(f, s.toCanvas(await s.frame(t)).toBuffer('image/jpeg', 92)); console.log(f); } s.close(); }
  else { const out = o.out || id + '.mp4'; const n = await renderVideo(id, out, { ...o, progress: true }); console.error(`\n${out} (${n} frames)`); }
}
