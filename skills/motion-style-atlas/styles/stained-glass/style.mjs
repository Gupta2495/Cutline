// Stained glass: lead cames, uneven hand-blown glass, light moving behind.
export default { id: 'stained-glass', name: 'Stained glass', family: 'Craft', subject: 'peacock', sdf: true,
  look: 'Jewel-coloured panes of uneven glass held in dark lead, with daylight glowing through and spilling a little over the metal.',
  motion: 'Keep the picture still and move the light: sun crosses behind the window, panes flare one after another.',
  use: 'Devotional, festive and legend sequences', refs: { cpp: [9, 63, 337, 46], lemo: ['stained-glass'], cut: [137] },
  pal: { sky: '#2a5fb0', main: '#1f8f86', main2: '#2f9d4a', accent: '#f4b41e', accent2: '#8a2fa0', dark: '#10204a', light: '#f7ecc0', sun: '#f59a1e', far: '#5a74c8', mid: '#3a8a6a', near: '#7a4a20', skin: '#d08a50', water: '#1a6ab0', water2: '#7ac0e8' },
  draw(c, t, E) { E.bg(c, '#2a5fb0'); const cols = ['#2a5fb0', '#3a74c8', '#1f4a94', '#4a86d0', '#e7a52a', '#c8482f']; const n = 24; for (let r = 5; r >= 0; r--) for (let i = 0; i < n; i++) { const a = i / n * E.TAU - .13, R = 24 + r * 19, b = a + E.TAU / n; E.fill(c, [[0, 30], [Math.cos(a) * R, 30 + Math.sin(a) * R], [Math.cos(b) * R, 30 + Math.sin(b) * R]], cols[r == 4 ? 4 + (i % 2) : (i * 3 + r * 2) % 4]); } E.paint(c, E.place(E.subjects[E.subject](2), 0, 36, 1.18), E.pal); },
  glsl: `vec3 shade(vec2 uv,vec2 p){float e=edge(p);float am=.55+.05*vn(p);vec2 g=vec2(edge(p+vec2(.3,0))-edge(p-vec2(.3,0)),edge(p+vec2(0,.3))-edge(p-vec2(0,.3)));
 vec2 w=(vec2(fbm(p*.6),fbm(p*.6+7.))-.5)*1.6;vec3 c=textureLod(U0,toUV(p+w*.5),1.).rgb;c=pow(c,vec3(1.35))*1.25;float cell=h21(floor(c.rg*40.));
 vec2 s=vec2(-90.+T*46.,-24.);float sun=exp(-dot(p-s,p-s)/1500.);float sw=.55+.5*fbm(p*.35+w)+.18*vn(p*vec2(1.,5.));vec3 gl=c*(.5+1.15*sun+.28*sw)*sw*1.55;gl+=c*pow(sun,3.)*.8;
 float seed=smoothstep(.93,1.,vn(p*2.7));gl*=1.+.5*seed;
 float lead=smoothstep(am+.1,am-.08,e);vec3 n=normalize(vec3(-g*1.4,.8));float l=max(dot(n,normalize(vec3(-.4,-.7,.6))),0.);vec3 ld=vec3(.075,.08,.095)*(.6+1.3*l)+.18*pow(l,14.);vec3 halo=textureLod(U0,uv,5.).rgb*(.1+.5*sun);
 return aces(mix(gl,ld+halo*.35,lead)*vig(uv)*1.12);}` };
