// Cutline skills over MCP. Read-only: it can list, open and read files of a public repository, nothing else.
// No sign-in, no keys, no writes, no code execution. Stateless JSON-RPC over HTTP (MCP "streamable HTTP", JSON replies).
const REPO = 'Gupta2495/Cutline', SITE = 'https://cutline-motion-styles.pages.dev', VERSION = '1.0.0', MAX = 60000;
const TEXT = /\.(md|mjs|js|py|json|glsl|css|html|pipe|txt)$/i, PROTOCOLS = ['2025-06-18', '2025-03-26', '2024-11-05'];
const SKILLS = { 'motion-style-atlas': 'Make a short video in a named visual style, drawn in code. Styles, engine, sheets, prompts.', 'forma-3d': 'Model solid 3D objects from a short script, then animate them with three.js.', 'cutline-voices': 'Choose and run a narration voice, get word times, and find sound effects. Hindi covered.' };
const str = (d, o = {}) => ({ type: 'string', description: d, ...o });
const RO = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false };
const TOOLS = [
  { name: 'list_styles', title: 'List motion styles', description: 'Find motion styles by word, family or engine. Returns id, name, family and a one-line look for each.', inputSchema: { type: 'object', properties: { query: str('Words to look for, for example "folk", "3D product", "calm paper"'), family: str('Print, Paint, Sketch, Culture, Craft, Textile, Paper, Graphic, Data, Screen, Retro, Cartoon, Light, 3D, Science or Editorial'), limit: { type: 'integer', minimum: 1, maximum: 200, description: 'How many to return, 40 if left out' } } }, annotations: RO },
  { name: 'get_style', title: 'Open one style', description: 'Everything about one style: look, motion rule, palette, how to render it, its prompt, and links to the clip, sheet and code.', inputSchema: { type: 'object', properties: { id: str('Style id from list_styles, for example "stained-glass"') }, required: ['id'] }, annotations: RO },
  { name: 'get_prompt', title: 'Get a ready prompt', description: 'The copyable prompt for a style, with your topic and ending filled in.', inputSchema: { type: 'object', properties: { id: str('Style id'), topic: str('What the video is about'), ending: str('What the viewer should do or feel at the end'), seconds: { type: 'integer', minimum: 4, maximum: 180 }, format: str('9:16, 16:9 or 1:1') }, required: ['id'] }, annotations: RO },
  { name: 'open_skill', title: 'Open a skill', description: 'Read the instructions of a skill. Read them fully before you use the skill. ' + Object.entries(SKILLS).map(([k, v]) => `${k}: ${v}`).join(' '), inputSchema: { type: 'object', properties: { skill: str('Skill name', { enum: Object.keys(SKILLS) }) }, required: ['skill'] }, annotations: RO },
  { name: 'list_files', title: 'List skill files', description: 'Paths of the text files in a skill, optionally under one folder.', inputSchema: { type: 'object', properties: { skill: str('Skill name', { enum: Object.keys(SKILLS) }), folder: str('For example "styles/linocut" or "references"') }, required: ['skill'] }, annotations: RO },
  { name: 'read_file', title: 'Read a skill file', description: 'Read one text file of a skill, such as a style\'s render code. Long files come in parts.', inputSchema: { type: 'object', properties: { skill: str('Skill name', { enum: Object.keys(SKILLS) }), path: str('Path inside the skill, for example "styles/linocut/style.mjs"'), offset: { type: 'integer', minimum: 0, description: 'Character to start from, for long files' } }, required: ['skill', 'path'] }, annotations: RO },
];
class Bad extends Error { }
let memo = { at: 0 };
async function sha(env) { if (Date.now() - memo.at < 60000 && memo.sha) return memo.sha; const s = await env.FILES.get('SHA'); if (!/^[0-9a-f]{40}$/.test(s || '')) throw new Error('not ready'); if (s != memo.sha) memo = { sha: s }; memo.at = Date.now(); return s; }
async function file(env, path) { const r = await fetch(`https://raw.githubusercontent.com/${REPO}/${await sha(env)}/skills/${path.split('/').map(encodeURIComponent).join('/')}`, { cf: { cacheEverything: true, cacheTtl: 86400 } }); if (r.status == 404) throw new Bad('No such file. Use list_files to see the paths.'); if (!r.ok) throw new Error('source ' + r.status); return r.text(); }
async function index(env) { const s = await sha(env); if (memo.index) return memo.index; const j = JSON.parse(await file(env, 'mcp-index.json')); if (memo.sha == s) memo.index = j; return j; }
const clean = p => { p = String(p || '').replace(/^\.?\/+/, ''); if (!p || p.length > 200 || /(^|\/)\.\.?(\/|$)|[\\\0?#]/.test(p) || !TEXT.test(p)) throw new Bad('Give a text file path inside the skill, for example "SKILL.md".'); return p; };
const skill = n => { if (!Object.hasOwn(SKILLS, n)) throw new Bad('Unknown skill. Use one of: ' + Object.keys(SKILLS).join(', ')); return n; };
const find = async (env, id) => { const x = await index(env), s = x.styles.find(s => s.id == id); if (!s) { const near = x.styles.filter(s => s.id.includes(String(id).slice(0, 5)) || s.name.toLowerCase().includes(String(id).toLowerCase())).slice(0, 6).map(s => s.id); throw new Bad(`No style called "${String(id).slice(0, 60)}".` + (near.length ? ' Close ones: ' + near.join(', ') : ' Use list_styles.')); } return s; };
const links = id => `Page ${SITE}/${id}/\nClip ${SITE}/styles/${id}/clip.mp4\nSheet ${SITE}/styles/${id}/sheet.jpg\nCode https://github.com/${REPO}/tree/main/skills/motion-style-atlas/styles/${id}`;
const RUN = {
  async list_styles(env, a) { const x = await index(env), q = String(a.query || '').toLowerCase().split(/\s+/).filter(Boolean).slice(0, 12), fam = String(a.family || '').toLowerCase(); let r = x.styles.filter(s => !fam || s.family.toLowerCase() == fam).map(s => { const t = `${s.id} ${s.name} ${s.family} ${s.engine} ${s.look} ${s.use}`.toLowerCase(); return [q.reduce((n, w) => n + (t.includes(w) ? (`${s.id} ${s.name}`.toLowerCase().includes(w) ? 3 : 1) : 0), 0), s]; }).filter(([n]) => !q.length || n).sort((a, b) => b[0] - a[0]).map(r => r[1]); const n = Math.min(200, Math.max(1, a.limit | 0 || 40)); return `${r.length} of ${x.styles.length} styles${r.length > n ? `, first ${n}` : ''}\n` + r.slice(0, n).map(s => `- ${s.id} | ${s.name} | ${s.family} | ${s.look}`).join('\n') + (r.length ? '' : '\nNothing matched. Try fewer words, or no query to see all.'); },
  async get_style(env, a) { const s = await find(env, a.id); return `${await file(env, `motion-style-atlas/styles/${s.id}/STYLE.md`)}\n## Links\n\n${links(s.id)}`; },
  async get_prompt(env, a) { const s = await find(env, a.id), t = v => String(v).slice(0, 400); let p = s.prompt; if (a.topic) p = p.replace('[YOUR TOPIC]', () => t(a.topic)); if (a.ending) p = p.replace('[CALL TO ACTION]', () => t(a.ending)); if (a.seconds) p = p.replace('20-second', `${a.seconds | 0}-second`); if (/^\d+:\d+$/.test(a.format || '')) p = p.replace('9:16', a.format); return p; },
  async open_skill(env, a) { return file(env, `${skill(a.skill)}/SKILL.md`); },
  async list_files(env, a) { const x = await index(env), f = String(a.folder || '').replace(/^\/+|\/+$/g, ''); const r = (x.files[skill(a.skill)] || []).filter(p => !f || p.startsWith(f + '/')); return r.length > 600 ? `${r.length} files. Pass a folder to narrow it down. Top level:\n` + [...new Set(r.map(p => p.split('/')[0]))].join('\n') : r.join('\n') || 'Nothing there.'; },
  async read_file(env, a) { const s = skill(a.skill), p = clean(a.path), x = await index(env); if (!(x.files[s] || []).includes(p)) throw new Bad('No such file. Use list_files to see the paths.'); const t = await file(env, `${s}/${p}`), o = Math.max(0, a.offset | 0), part = t.slice(o, o + MAX); return part + (o + MAX < t.length ? `\n\n[${t.length - o - MAX} more characters. Call again with offset ${o + MAX}.]` : ''); },
};
const H = { 'access-control-allow-origin': '*', 'access-control-allow-methods': 'POST, GET, OPTIONS', 'access-control-allow-headers': 'content-type, accept, authorization, mcp-protocol-version, mcp-session-id, last-event-id', 'access-control-expose-headers': 'mcp-protocol-version', 'x-content-type-options': 'nosniff' };
const json = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { ...H, 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });
async function handle(env, m) {
  if (!m || typeof m != 'object' || m.jsonrpc != '2.0' || typeof m.method != 'string') return { jsonrpc: '2.0', id: m?.id ?? null, error: { code: -32600, message: 'Invalid request' } };
  if (m.id === undefined || m.id === null) return null; // a notification: nothing to answer
  const ok = result => ({ jsonrpc: '2.0', id: m.id, result }), err = (code, message) => ({ jsonrpc: '2.0', id: m.id, error: { code, message } });
  switch (m.method) {
    case 'initialize': return ok({ protocolVersion: PROTOCOLS.includes(m.params?.protocolVersion) ? m.params.protocolVersion : PROTOCOLS[0], capabilities: { tools: {} }, serverInfo: { name: 'cutline-skills', title: 'Cutline skills', version: VERSION }, instructions: 'Read-only library for making videos in code. For a video in a certain look: list_styles, then get_style, then read_file for its style.mjs. For narration or 3D objects: open_skill. The code runs on your own machine, not here.' });
    case 'ping': return ok({});
    case 'tools/list': return ok({ tools: TOOLS });
    case 'tools/call': { const n = m.params?.name; if (!Object.hasOwn(RUN, n)) return err(-32602, 'Unknown tool'); const say = (text, isError = false) => ok({ content: [{ type: 'text', text }], isError }); try { return say(await RUN[n](env, m.params.arguments || {})); } catch (e) { return say(e instanceof Bad ? e.message : 'The library could not be read just now. Try again in a minute.', true); } }
    default: return err(-32601, 'Method not found');
  }
}
export default {
  async fetch(req, env) {
    const u = new URL(req.url); if (req.method == 'OPTIONS') return new Response(null, { status: 204, headers: H });
    if (u.pathname == '/' && req.method == 'GET') return new Response(`Cutline skills, an open read-only MCP server.\n\nAddress: ${u.origin}/mcp\nTools: ${TOOLS.map(t => t.name).join(', ')}\nGallery: ${SITE}\nSource: https://github.com/${REPO}\n\nClaude Code: claude mcp add --transport http cutline ${u.origin}/mcp\n`, { headers: { ...H, 'content-type': 'text/plain; charset=utf-8' } });
    if (u.pathname.replace(/\/$/, '') != '/mcp') return json({ error: 'Not found. The MCP address is /mcp' }, 404);
    if (req.method != 'POST') return new Response('This server answers POST only and keeps no session.', { status: 405, headers: { ...H, allow: 'POST, OPTIONS' } });
    if (+(req.headers.get('content-length') || 0) > 65536) return json({ jsonrpc: '2.0', id: null, error: { code: -32600, message: 'Request too large' } }, 413);
    let b; try { const t = await req.text(); if (t.length > 65536) throw 0; b = JSON.parse(t); } catch { return json({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } }, 400); }
    if (Array.isArray(b)) { if (!b.length || b.length > 10) return json({ jsonrpc: '2.0', id: null, error: { code: -32600, message: 'Send 1 to 10 messages' } }, 400); const r = (await Promise.all(b.map(m => handle(env, m)))).filter(Boolean); return r.length ? json(r) : new Response(null, { status: 202, headers: H }); }
    const r = await handle(env, b); return r ? json(r) : new Response(null, { status: 202, headers: H });
  }
};
