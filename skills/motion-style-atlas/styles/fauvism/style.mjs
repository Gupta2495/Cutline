// Fauvism: colour set free. Broad flat strokes, bare canvas between them, blue and green outlines.
export default { id: 'fauvism', name: 'Fauvism', family: 'Paint', scene: 'ghat', step: 6, sdf: true, dur: 5,
  look: 'Raw colour straight from the tube: pink water, orange trees, green shadows. Wide flat dabs with bare canvas showing between them and loose blue contours.',
  motion: 'Repaint at 6 fps. Let one colour change its mind every second while the drawing stays put.',
  use: 'Travel, joy, summer, food, music, artist stories', refs: { cpp: [270] },
  pal: { sky: '#f28fb1', sun: '#ffe23a', far: '#3f7fd6', mid: '#22a06b', near: '#ff7a1f', main: '#e8352b', main2: '#ff9a2e', accent: '#ffd400', accent2: '#1f49b8', dark: '#1d2f8a', light: '#fff3d0', skin: '#2fa57a', water: '#1aa6b8', water2: '#ff7fa6' },
  draw(c, t, E) { E.paint(c, E.art(t), E.pal); },
  glsl: `vec3 hue(vec3 c,float a){const mat3 A=mat3(.299,.299,.299,.587,.587,.587,.114,.114,.114);vec3 k=vec3(.57735);return c*cos(a)+cross(k,c)*sin(a)+k*dot(k,c)*(1.-cos(a));}
vec4 lay(vec2 p,float g,float s,float f,float as){vec4 b=vec4(0,0,0,-1.);vec2 id=floor(p/g);for(int y=-2;y<=2;y++)for(int x=-2;x<=2;x++){vec2 i=id+vec2(x,y);vec2 r=h22(i+s);vec2 o=(i+.5+(r-.5)*.8)*g;vec3 k=tx(o).rgb;float a=lum(k)>.62?.15+(r.x-.5)*.6:1.2+(r.x-.5)*1.1;a+=fbm(o*.03)*2.-1.;vec2 q=rot(-a)*(p-o)/g;q.y*=as;float d=max(abs(q.x)-.12*vn(vec2(q.y*8.,i.x)),abs(q.y));if(d<.95){float pr=h21(i+s*3.);if(pr>b.w)b=vec4(o,d+.18*vn(vec2(q.x*2.,q.y*18.)+i*3.),pr);}}return b;}
vec3 shade(vec2 uv,vec2 p){float f=floor(T*6.);vec2 q=p+(vec2(vn(p*.35+f*.37),vn(p*.35+f*.37+8.))-.5)*1.1;vec3 cv=vec3(.93,.87,.74)*(.9+.12*sin(p.x*9.)*sin(p.y*9.));vec4 a=lay(q,6.4,2.,f,2.3);vec3 o=cv;if(a.w>=0.){vec3 k=tx(a.xy).rgb;float pick=h21(floor(a.xy*3.)+floor(T*1.));k=hue(k,(a.w-.5)*.55+step(.95,pick)*1.2);k=mix(vec3(lum(k)),k,1.25);o=mix(cv,clamp(k,0.,1.),smoothstep(1.06,.86,a.z));o*=.93+.13*vn(q*vec2(3.,.6)+a.w*30.);}
 vec4 b=lay(q+3.,3.6,60.,f,2.6);float e0=edge(q);if(b.w>.5&&e0<3.4){vec3 k=hue(tx(b.xy).rgb,(b.w-.75)*1.);o=mix(o,clamp(k*1.05,0.,1.),smoothstep(1.02,.8,b.z));}
 float e=e0+(vn(q*.5)-.5)*.9;float ln=smoothstep(.62,.3,e)*step(.42,vn(q*.22+4.));o=mix(o,mix(vec3(.08,.17,.55),vec3(.05,.38,.25),step(.55,vn(q*.06))),ln*.92);return o*mix(1.,vig(uv),.5);}` };
