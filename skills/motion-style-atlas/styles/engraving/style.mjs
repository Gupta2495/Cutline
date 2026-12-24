// Copperplate engraving: swelling parallel lines that bend over the form.
export default { id: 'engraving', name: 'Copperplate engraving', family: 'Print', subject: 'elephant',
  look: 'Fine black lines that swell and thin to make tone, cross-hatched in the shadows, on cream plate paper like an old natural-history book.',
  motion: 'Let the lines grow from the darkest areas outward, then hold still. Movement comes from a slow push-in, never from wobble.',
  use: 'History, science, currency and heritage branding', refs: { cpp: [221, 242, 228], lemo: ['engraving'], cut: [122], vsr: ['Botanical ink engraving'] },
  pal: { sky: '#f4f4f4', main: '#a2a2a2', main2: '#6a6a6a', accent: '#dadada', accent2: '#5a5a5a', dark: '#141414', light: '#ffffff', sun: '#e6e6e6', far: '#cfcfcf', mid: '#a0a0a0', near: '#606060', skin: '#aaaaaa', water: '#8a8a8a', water2: '#e0e0e0' }, sdf: true, text: { title: 'Elephas maximus', sub: 'PLATE XII' },
  layers: [(c, t, E) => { const z = 1.05 + t * .02; c.save(); c.scale(z, z); E.paint(c, E.place(E.subjects[E.subject](0), 0, 26, .98), { ...E.pal }); c.restore(); if (!c._) { } }, (c, t, E) => { E.text(c, E.txt.title, 0, 37, 5.4, 'Playfair', '#1a1512', { weight: 'italic' }); E.text(c, E.txt.sub, E.hw - 8.5, -E.hh + 10, 2.6, 'Cinzel', '#1a1512', { track: .12, align: 'right' }); E.stroke(c, E.rect(-E.hw + 5, -E.hh + 5, E.hw * 2 - 10, E.hh * 2 - 10), '#1a1512', .25); E.stroke(c, E.rect(-E.hw + 6, -E.hh + 6, E.hw * 2 - 12, E.hh * 2 - 12), '#1a1512', .12); const g = []; for (let i = 0; i < 46; i++) g.push([[-52 + E.hash(i, 1) * 30, 26.4 + i * .16], [20 + E.hash(i, 2) * 36, 26.4 + i * .16]]); g.forEach(l => E.stroke(c, l, '#1a1512', .1)); }],
  glsl: `float ln(vec2 p,float a,float g,float w){float q=(rot(a)*p).y/g;return smoothstep(w+.12,w-.12,abs(fract(q)-.5)*2.);}
vec3 shade(vec2 uv,vec2 p){vec4 c=tx(p);float bg=c.a<.5?1.:0.;float v=lum(c.rgb);float e=edge(p);vec2 g=vec2(edge(p+vec2(.6,0))-edge(p-vec2(.6,0)),edge(p+vec2(0,.6))-edge(p-vec2(0,.6)));
 float h=sqrt(1.-pow(1.-clamp(e/7.,0.,1.),2.));float lit=.62+.5*dot(g,vec2(-.35,-.5))/1.2*(1.-h);float tone=clamp(v*(.55+.55*h)*lit*1.35,0.,1.);
 vec2 q=p+vec2(0,h*3.2);float d=1.-tone;float grow=smoothstep(0.,2.2,T);d*=grow;
 float k=ln(q,.12,.62,d*1.02);k=max(k,ln(q+.2,1.05,.7,(d-.42)*1.2));k=max(k,ln(q,-.7,.66,(d-.68)*1.4));k=max(k,smoothstep(.22,.1,e)*(1.-bg)*grow);if(bg>.5)k=0.;
 vec3 paper=vec3(.945,.91,.84)*(.97+.05*fbm(p*1.6))*(vig(uv)*.15+.86);vec4 tt=texture(U1,uv);vec3 ink=vec3(.1,.08,.07);k=max(k,tt.a);return mix(paper,ink,k*.93);}` };
