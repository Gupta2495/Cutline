// Linocut / woodcut: carved gouge marks, one spot colour, chatter around the edges.
export default { id: 'linocut', name: 'Linocut woodblock', family: 'Print', scene: 'jungle', step: 8, sdf: true,
  look: 'Bold black block print with carved gouge lines that follow each form, chattered edges, and one spot colour pressed behind.',
  motion: 'Hold drawings for two or three frames (8 fps). Press the spot block first, then the key block, with a small jolt as each lands.',
  use: 'Folk tales, history, protest and harvest themes, book covers', refs: { cpp: [326, 576, 281], lemo: ['woodcut'], cut: [142] },
  pal: { sky: '#e9e9e9', sun: '#ff0000', far: '#b0b0b0', mid: '#808080', near: '#303030', main: '#606060', main2: '#2a2a2a', accent: '#d8d8d8', accent2: '#ff0000', dark: '#080808', light: '#ffffff', skin: '#777777', water: '#404040', water2: '#cccccc' },
  draw(c, t, E) { E.paint(c, E.art(t), E.pal); },
  glsl: `const vec3 PAPER=vec3(.945,.91,.835),INK=vec3(.085,.075,.08),SPOT=vec3(.82,.23,.13);
vec3 shade(vec2 uv,vec2 p){float f=floor(T*8.);vec2 w=vec2(vn(p*1.4+f*.0),vn(p*1.4+9.))-.5;vec2 q=p+w*.5;
 vec4 c=tx(q);float red=step(.45,c.r-c.g);float v=lum(c.rgb);if(red>.5)v=.95;
 float e=edge(q);vec2 g=vec2(edge(q+vec2(.8,0))-edge(q-vec2(.8,0)),edge(q+vec2(0,.8))-edge(q-vec2(0,.8)));float an=length(g)>.05?atan(g.y,g.x):.6;
 float bands=e*1.25+vn(p*.35)*2.;float ln=abs(fract(bands*.72)-.5)*2.;ln+=(vn(vec2(p.x*2.,p.y*2.)+an)-.5)*.35;
 float cut=smoothstep(v*1.02-.04,v*1.02+.06,1.-ln);if(v>.9)cut=0.;if(v<.06)cut=1.;
 cut=max(cut,smoothstep(.42,.2,e)*step(v,.93));cut*=1.-.9*step(.965,h21(floor(q*2.6)))*step(.4,e);
 float k1=smoothstep(.25,.35,T),k2=smoothstep(.9,1.,T);
 vec3 o=PAPER*(.97+.06*fbm(p*2.5));float tex=.86+.14*smoothstep(.3,.6,vn(p*5.));
 vec2 rq=p+vec2(.5,.35);vec4 rc=tx(rq);o=mix(o,SPOT,step(.45,rc.r-rc.g)*tex*k1);o=mix(o,INK,cut*tex*k2);return o;}` };
