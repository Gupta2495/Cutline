// Scratchboard: white lines cut out of black.
export default { id: 'scratchboard', name: 'Scratchboard', family: 'Print', subject: 'peacock', step: 12, sdf: true,
  look: 'Fine white scratches cut into black ink. Light is something you carve out, so form appears only where the blade has been.',
  motion: 'Reveal with a moving light: scratches appear where it passes. Long takes, no cuts.',
  use: 'Night stories, mystery, wildlife, suspense', refs: { cpp: [36, 88], lemo: ['printed-long-take', 'scratch-film'] },
  pal: { sky: '#000000', main: '#c8c8c8', main2: '#5a5a5a', accent: '#ffffff', accent2: '#e0e0e0', dark: '#000000', light: '#ffffff', sun: '#fff', far: '#333', mid: '#555', near: '#777', skin: '#ccc', water: '#333', water2: '#aaa' },
  draw(c, t, E) { E.bg(c, '#000'); E.paint(c, E.place(E.subjects[E.subject](1 + t * .3), 0, 35, 1.16), E.pal); },
  glsl: `vec3 shade(vec2 uv,vec2 p){float v=tx(p).r;float e=edge(p);vec2 g=vec2(edge(p+vec2(.5,0))-edge(p-vec2(.5,0)),edge(p+vec2(0,.5))-edge(p-vec2(0,.5)));vec2 l=vec2(-70.+T*36.,-20.+8.*sin(T*1.7));float li=exp(-dot(p-l,p-l)/1100.)+.32*smoothstep(1.,3.6,T);
 float a=length(g)>.05?atan(g.y,g.x):atan(p.y-20.,p.x);vec2 q=rot(a)*p;float id=floor(q.y*2.8);float ln=abs(fract(q.y*2.8)-.5)*2.;float br=vn(vec2(q.x*.7+id*7.,id));float tone=v*(.25+.95*li)*(.6+.55*(1.-exp(-e*.8)));float w=tone*(.55+.7*br)-.12;float k=smoothstep(w,w-.25,ln)*step(.02,v);
 float rim=smoothstep(.32,.12,abs(e-.2))*step(.02,v)*(.2+li)*vn(p*2.+3.);k=max(k,rim);vec2 r=p-l;float ra=atan(r.y,r.x);float ray=step(.8,h11(floor(ra*46.)))*smoothstep(26.,5.,length(r))*smoothstep(2.,6.,length(r))*(1.-step(.02,v))*step(.35,vn(vec2(length(r)*.7,ra*9.)));k=max(k,ray*.85);
 return mix(vec3(.028,.028,.034)*(.8+.5*fbm(p*4.)),vec3(.95,.93,.88),clamp(k,0.,1.));}` };
