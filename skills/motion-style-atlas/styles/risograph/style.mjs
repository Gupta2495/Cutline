// Risograph print: three fluorescent inks, each printed slightly off register, with speckled tone.
export default { id: 'risograph', name: 'Risograph', family: 'Print', scene: 'sky', step: 12,
  look: 'Fluorescent pink, blue and yellow inks overprint on warm uncoated paper. Each ink sits a hair off register and breaks into speckle instead of smooth tone.',
  motion: 'Animate on twos (12 fps). Bring the inks in one drum pass at a time, then let the grain boil and the register drift by a fraction of a millimetre.',
  use: 'Event posters, indie music, zines, playful explainers', refs: { cpp: [470, 123, 235], lemo: ['risograph'], cut: [50] },
  pal: { sky: '#fbe7a1', sun: '#ff5f6d', far: '#ffd0c2', mid: '#6fb1e8', near: '#2f6fc4', main: '#ff5a76', main2: '#ef4a70', accent: '#ffd23a', accent2: '#2d5fc0', dark: '#23357d', light: '#fff8e8', skin: '#e59a72', water: '#58b0e0', water2: '#cfeaf5' },
  draw(c, t, E) { E.paint(c, E.cam(E.art(t), 2 - t), E.pal); },
  glsl: `const vec3 PINK=vec3(1.,.28,.55),BLUE=vec3(.0,.42,.78),YEL=vec3(1.,.88,.12),PAPER=vec3(.965,.945,.9);
float ink(float d,vec2 p,float s){float n=h21(floor(p*9.)+s+floor(T*12.)*3.7)*.75+.25*vn(p*3.+s);return smoothstep(n-.18,n+.18,d*1.08)*(.9+.1*vn(p*1.3+s));}
vec3 shade(vec2 uv,vec2 p){float f=floor(T*12.);vec2 j=(h22(vec2(f,3.))-.5)*.12;
 float on1=smoothstep(.0,.5,T),on2=smoothstep(.5,1.,T),on3=smoothstep(1.,1.5,T);
 float wy=1.-tx(p+vec2(.35,-.2)+j).b,wp=1.-tx(p+vec2(-.45,.3)-j).g,wb=1.-tx(p+vec2(.1,.45)).r;
 vec3 c=PAPER*(.985+.03*(fbm(p*2.)-.5));
 c*=mix(vec3(1),YEL,ink(wy,p,1.)*step(uv.x,on1*1.2));c*=mix(vec3(1),PINK,ink(wp,p,40.)*step(uv.x,on2*1.2));c*=mix(vec3(1),BLUE,ink(wb,p,90.)*step(uv.x,on3*1.2));
 return c;}` };
