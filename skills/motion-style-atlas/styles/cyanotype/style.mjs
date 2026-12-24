// Cyanotype sun print: white silhouettes in Prussian blue, brushed emulsion edge.
export default { id: 'cyanotype', name: 'Cyanotype sun print', family: 'Print', subject: 'lotus',
  look: 'White and pale-blue silhouettes in deep Prussian blue, with a brushed emulsion edge and faint fibres where the sun leaked under the leaf.',
  motion: 'Expose the print: the sheet begins pale green, washes to blue, and the subject lifts away leaving its white shadow.',
  use: 'Botanical, memory and slow craft pieces', refs: { cpp: [541, 131], cut: [139] },
  pal: { sky: '#000000', main: '#dddddd', main2: '#b4b4b4', accent: '#ffffff', accent2: '#cfcfcf', dark: '#707070', light: '#ffffff', sun: '#ddd', far: '#333', mid: '#555', near: '#777', skin: '#bbb', water: '#444', water2: '#aaa' }, sdf: true,
  draw(c, t, E) { E.bg(c, '#000'); const fern = (x, y, r, s, n) => { const b = i => .04 * Math.sin(i * .3); for (let i = 0; i < n; i++) { const k = i / n, l = 9 * Math.sin(k * 3.1 + .15) * s, cx = Math.sin(k * 1.2) * 8 * s, cy = -k * 46 * s; for (const d of [-1, 1]) { const q = E.xf(E.P('M0 0 Q-1.1 -4 0 -9 Q1.1 -4 0 0 Z')[0], cx, cy, l / 9, d * 1.05 + b(i)); E.fill(c, E.xf(q, x, y, 1, r), '#d4d4d4'); } } E.stroke(c, E.xf(Array.from({ length: n }, (_, i) => [Math.sin(i / n * 1.2) * 8 * s, -i / n * 46 * s]), x, y, 1, r), '#eee', .4 * s); }; const w = E.tall ? .8 : 1; fern(-46 * w, 44, .12, 1.45, 30); fern(48 * w, 46, -.35, 1.35, 30); fern(-68 * w, 40, -.1, .9, 22); fern(70 * w, 44, .1, .95, 22); E.paint(c, E.place(E.subjects[E.subject](2), 0, 26, .86), E.pal); },
  glsl: `vec3 shade(vec2 uv,vec2 p){float ex=smoothstep(.2,2.4,T);float lift=smoothstep(1.6,3.2,T);float v=mix(tx(p).r,textureLod(U0,toUV(p+lift*.6),1.2+lift).r,.6);
 float e=edge(p);v*=.72+.28*clamp(e/1.6,0.,1.);v*=.9+.2*fbm(p*4.);
 vec2 b=abs(p)-vec2(RES.x,RES.y)/UNIT*.5+7.;float ed=max(b.x,b.y)+(fbm(p*vec2(.25,.9))-.5)*7.+(vn(p*3.)-.5)*1.2;float em=smoothstep(.6,-.8,ed);
 vec3 blue=mix(vec3(.012,.1,.26),vec3(.03,.24,.46),fbm(p*.5+3.)*.9),raw=vec3(.63,.7,.45),paper=vec3(.93,.94,.91)*(.96+.06*fbm(p*3.));
 vec3 bg=mix(raw,blue,ex);vec3 c=mix(bg,mix(raw*1.12,paper,ex),clamp(v*mix(.35,1.,ex),0.,1.));
 float br=.92+.16*vn(vec2(p.x*.3,p.y*7.));return mix(paper,c*br,em);}` };
