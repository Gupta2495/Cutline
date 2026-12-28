import fs from 'node:fs'; const f = new URL('../sources/index.json', import.meta.url); const X = fs.existsSync(f) ? JSON.parse(fs.readFileSync(f)) : { cpp: {}, lemo: {}, cut: {} };
export function sourcesOf(st) { const r = st.refs || {}, o = []; if (r.cpp?.length) o.push('cpp-3d-styles (MIT): ' + [...new Set(r.cpp)].map(n => `#${n} ${X.cpp[n] || ''}`.trim()).join(', ')); if (r.lemo?.length) o.push('Lemo-Opuscar (code MIT, guides CC BY-NC 4.0): ' + r.lemo.map(n => X.lemo[n] || n).join(', ')); if (r.cin?.length) o.push('Cinetic (MIT): ' + r.cin.join(', ')); if (r.cut?.length) o.push('Cutline style library: ' + r.cut.map(n => `#${n} ${X.cut[n] || ''}`.trim()).join(', ')); if (r.vsr?.length) o.push('Visual style experiments (Industrial Rubber, Where the Rain Goes, Pandora Paradox): ' + r.vsr.join(', ')); if (r.own?.length) o.push('Own channel work: ' + r.own.join(', ')); if (r.lib?.length) o.push('Library: ' + r.lib.join(', ')); if (r.extra?.length) o.push(...r.extra); return o.length ? o : ['Drawn for this atlas, from the living tradition itself.']; }
export const REPO = 'https://github.com/Gupta2495/Cutline';
export const promptFor = (id, st) => `Use the Motion Style Atlas skill (${REPO}, folder skills/motion-style-atlas), style "${id}".
Make a 20-second 9:16 video about [YOUR TOPIC].

Look: ${st.look}
Motion: ${st.motion}

Open with a hook in the first 2 seconds, tell it in 3 or 4 scenes, and end on [CALL TO ACTION].
Adapt the style's own code, show me one still per scene first, then render the final MP4.`;
