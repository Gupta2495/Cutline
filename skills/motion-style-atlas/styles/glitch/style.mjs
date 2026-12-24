// Digital glitch: channel split, slice displacement, block corruption.
export default { id: 'glitch', name: 'Digital glitch', family: 'Screen', hero: 1.55, subject: 'peacock', text: { title: 'SIGNAL LOST' },
  look: 'A clean picture torn by horizontal slices, split into red and cyan, with chunks of the wrong image and hard digital noise.',
  motion: 'Mostly still. Break it in bursts of three to six frames, then snap back clean. Never glitch for more than half a second.',
  use: 'Tension, tech failure, reveals, transitions', refs: { cpp: [553], cut: [5] },
  pal: { sky: '#101018', main: '#ff3d68', main2: '#3a2a8a', accent: '#ffd93d', accent2: '#1fe0d0', dark: '#101018', light: '#ffffff' },
  layers: [(c, t, E) => { E.bg(c, '#14121f'); E.paint(c, E.place(E.subjects[E.subject](1 + t * .3), 0, E.tall ? 14 : 30, E.tall ? .92 : 1), E.pal); }, (c, t, E) => { E.bg(c, '#e9e6ff'); E.text(c, E.txt.title, 0, 0, E.tall ? 22 : 34, 'Archivo Black', '#14121f', { fit: E.hw * 1.8 }); }],
  glsl: `float burst(){float a=0.;a=max(a,step(.3,T)*step(T,.62));a=max(a,step(1.5,T)*step(T,1.72));a=max(a,step(2.6,T)*step(T,3.15));return a;}
vec3 S(vec2 u,float k){return k>.5?texture(U1,u).rgb:texture(U0,u).rgb;}
vec3 shade(vec2 uv,vec2 p){float f=floor(T*24.);float b=burst();float big=step(2.6,T)*step(T,3.15);float base=step(2.85,T)*step(T,3.7);vec2 u=uv;float row=floor(uv.y*(10.+30.*h11(f)));float s=(h21(vec2(row,f))-.5);s*=step(.55,h21(vec2(row,f+9.)));u.x+=s*.34*b;vec2 bl=floor(uv*vec2(16.,9.));float bk=step(.86-.12*big,h21(bl+f*1.7))*b;u+=(h22(bl+f)-.5)*.5*bk;float roll=b*step(.7,h11(f+4.))*h11(f)*.3;u.y=fract(u.y+roll);u=clamp(u,0.,1.);
 float sp=(.004+.03*b*h11(f+2.));float k=mod(base+step(.93,h21(bl*1.3+f))*b,2.);vec3 c=vec3(S(u+vec2(sp,0),k).r,S(u,k).g,S(u-vec2(sp,0),k).b);c=mix(c,vec3(h21(floor(uv*RES/3.)+f)),step(.93,h21(vec2(floor(uv.y*60.),f)))*b*.8);if(bk>.5&&h21(bl+f*3.)>.6)c=c.gbr*1.3;float q=floor(4.+h11(f)*4.);c=mix(c,floor(c*q)/q,b*.8);c*=.93+.07*sin(uv.y*RES.y*1.6);return c;}` };
