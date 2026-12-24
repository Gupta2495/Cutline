// Cloudflare Pages worker for the gallery. Serves files of this public repository at the commit named in KV key SHA, cached at the edge.
const REPO = 'https://raw.githubusercontent.com/Gupta2495/Cutline/';
const TYPE = { html: 'text/html; charset=utf-8', css: 'text/css; charset=utf-8', js: 'text/javascript; charset=utf-8', json: 'application/json', jpg: 'image/jpeg', mp4: 'video/mp4', mp3: 'audio/mpeg', woff2: 'font/woff2' };
let manifest, sha, at = 0;
async function pull(p) { for (let i = 0; i < 4; i++) { const r = await fetch(`${REPO}${sha}/skills/motion-style-atlas/${p}`, { cf: { cacheEverything: true, cacheTtl: 31536000 } }); if (r.ok) return r.arrayBuffer(); if (r.status == 404) return null; await new Promise(f => setTimeout(f, 250 << i)); } throw new Error('origin'); }
async function get(p, hash, keep, env, ctx) {
  const key = 'https://edge.atlas/' + hash, hit = await caches.default.match(key); if (hit) return hit.arrayBuffer();
  let b = keep && env.FILES ? await env.FILES.get(hash, 'arrayBuffer') : null;
  if (!b) { b = await pull(p); if (b && keep && env.FILES) ctx.waitUntil(env.FILES.put(hash, b).catch(() => {})); }
  if (b) ctx.waitUntil(caches.default.put(key, new Response(b.slice(0), { headers: { 'cache-control': 'public, max-age=31536000' } })));
  return b;
}
export default {
  async fetch(req, env, ctx) {
    if (req.method != 'GET' && req.method != 'HEAD') return new Response('Read only', { status: 405 });
    try {
      if (Date.now() - at > 60000) { const s = await env.FILES.get('SHA', { cacheTtl: 60 }); if (s && s != sha) { sha = s; manifest = null; } at = Date.now(); }
      manifest ??= JSON.parse(new TextDecoder().decode(await get('site/manifest.json', 'manifest-' + sha, true, env, ctx)));
      const url = new URL(req.url); let u = decodeURIComponent(url.pathname), code = 200; if (!u.endsWith('/') && manifest[u + '/index.html']) return Response.redirect(url.origin + u + '/', 301); if (u.endsWith('/')) u += 'index.html';
      let m = manifest[u]; if (!m) { m = manifest['/404.html']; u = '/404.html'; code = 404; }
      const [p, hash] = m, media = u.startsWith('/media/') || u.startsWith('/fonts/'), h = new Headers({ 'content-type': TYPE[u.split('.').pop()] || 'application/octet-stream', etag: `"${hash}"`, 'cache-control': media ? 'public, max-age=86400' : 'public, max-age=300', 'x-content-type-options': 'nosniff', 'accept-ranges': 'bytes' });
      if (u.endsWith('.json')) h.set('access-control-allow-origin', '*');
      if (code == 200 && req.headers.get('if-none-match')?.includes(hash)) return new Response(null, { status: 304, headers: h });
      const b = await get(p, hash, media, env, ctx); if (!b) return new Response('Not found', { status: 404 });
      const r = req.headers.get('range')?.match(/^bytes=(\d*)-(\d*)$/);
      if (r && (r[1] || r[2])) { const n = b.byteLength, a = r[1] ? +r[1] : Math.max(0, n - +r[2]), z = r[1] && r[2] ? Math.min(+r[2], n - 1) : n - 1; if (a > z) return new Response(null, { status: 416, headers: { 'content-range': `bytes */${n}` } }); h.set('content-range', `bytes ${a}-${z}/${n}`); return new Response(req.method == 'HEAD' ? null : b.slice(a, z + 1), { status: 206, headers: h }); }
      h.set('content-length', b.byteLength); return new Response(req.method == 'HEAD' ? null : b, { status: code, headers: h });
    } catch (e) { return new Response('The gallery is briefly unavailable. Please try again in a minute.', { status: 503, headers: { 'retry-after': '30' } }); }
  }
};
