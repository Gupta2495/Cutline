const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const still=matchMedia('(prefers-reduced-motion: reduce)').matches,touch=matchMedia('(hover: none)').matches;
async function copy(btn,text){let ok=true;try{await navigator.clipboard.writeText(text)}catch{const a=document.createElement('textarea');a.value=text;a.style.position='fixed';a.style.opacity=0;document.body.append(a);a.select();ok=document.execCommand('copy');a.remove()}const o=btn.dataset.l||(btn.dataset.l=btn.textContent);btn.textContent=ok?'Copied':'Select and copy it by hand';clearTimeout(btn._t);btn._t=setTimeout(()=>btn.textContent=o,1600)}
$$('[data-copy]').forEach(b=>b.addEventListener('click',()=>copy(b,$(b.dataset.copy).textContent)));
$$('.sw button').forEach(b=>b.addEventListener('click',async()=>{const l=$('#swl');try{await navigator.clipboard.writeText(b.dataset.c);l.textContent=b.dataset.c+' copied'}catch{l.textContent=b.dataset.c}}));
// clips on cards: play on hover, or while in view on touch screens
const play=v=>{let e=v.querySelector('video');if(!e){e=document.createElement('video');e.muted=true;e.loop=true;e.playsInline=true;e.preload='auto';e.src=v.dataset.clip;e.style.opacity=0;e.addEventListener('playing',()=>e.style.opacity=1);v.append(e)}e.play().catch(()=>{})},stop=v=>{const e=v.querySelector('video');if(e)e.pause()};
if(!still){if(touch){const io=new IntersectionObserver(es=>es.forEach(x=>x.isIntersecting?play(x.target):stop(x.target)),{threshold:.7});$$('.card .v').forEach(v=>io.observe(v))}else $$('.card').forEach(c=>{const v=$('.v',c);c.addEventListener('pointerenter',()=>play(v));c.addEventListener('pointerleave',()=>stop(v));c.addEventListener('focus',()=>play(v));c.addEventListener('blur',()=>stop(v))})}
// home: search and family filter
const q=$('#q');if(q){let fam='';const cards=$$('.fam .card'),run=()=>{const w=q.value.toLowerCase().trim().split(/\s+/).filter(Boolean);let n=0;cards.forEach(c=>{const on=(!fam||c.dataset.f==fam)&&w.every(x=>c.dataset.s.includes(x));c.hidden=!on;n+=on});$$('section.fam').forEach(s=>s.hidden=!$$('.card',s).some(c=>!c.hidden));$('.none').hidden=n>0};q.addEventListener('input',run);$$('.chips button').forEach(b=>b.addEventListener('click',()=>{fam=b.dataset.f;$$('.chips button').forEach(x=>x.setAttribute('aria-pressed',x==b));run();const f=$('.find');if(f.getBoundingClientRect().top<=0||fam)f.scrollIntoView({block:'start'})}));
addEventListener('keydown',e=>{if(e.key=='/'&&document.activeElement!=q){e.preventDefault();q.focus()}});
const r=$('.reel'),L=JSON.parse($('#feat').textContent);let i=0;const v=$('video',r),b=$('b',r);const next=()=>{i=(i+1)%L.length;const x=L[i];v.src='/media/'+x.id+'.mp4';v.poster='/media/'+x.id+'.jpg';r.href='/styles/'+x.id+'/';b.textContent=x.name;v.play().catch(()=>{})};v.addEventListener('ended',next);if(!still)v.play().catch(()=>{})}
// style page: prompt builder
const out=$('#prompt');if(out){const base=out.textContent,go=()=>{const t=$('#topic').value.trim(),l=$('#len').value,s=$('#size').value;out.textContent=base.replace('[YOUR TOPIC]',t||'[YOUR TOPIC]').replace('20-second 9:16',l+'-second '+s)};$$('.opts input,.opts select').forEach(e=>e.addEventListener('input',go))}

// The live search on the front page is a real MCP call to the public server.
const tf = document.querySelector('#try');
if (tf) tf.addEventListener('submit', async e => {
  e.preventDefault(); const out = document.querySelector('#tout'), call = (method, params, id) => fetch(tf.dataset.u, { method: 'POST', headers: { 'content-type': 'application/json', accept: 'application/json, text/event-stream' }, body: JSON.stringify({ jsonrpc: '2.0', id, method, params }) }).then(r => r.status == 202 ? null : r.json());
  out.hidden = false; out.textContent = 'Asking…';
  try { const i = await call('initialize', { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 'gallery', version: '1' } }, 1); await call('notifications/initialized'); const r = await call('tools/call', { name: 'list_styles', arguments: { query: document.querySelector('#tq').value, limit: 6 } }, 2); out.textContent = `${i.result.serverInfo.title} answered:\n\n${r.result.content[0].text}`; }
  catch { out.textContent = 'The server did not answer. Try again in a minute.'; }
});
