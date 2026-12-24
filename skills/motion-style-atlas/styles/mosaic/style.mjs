// Stone mosaic: tesserae laid in rows that follow the outline.
export default { id: 'mosaic', name: 'Stone mosaic', family: 'Craft', subject: 'fish', sdf: true,
  look: 'Small stone and glass tiles set in pale grout. Rows run parallel to each outline, and no two tiles share quite the same colour or tilt.',
  motion: 'Lay the tiles outward from the outline in quick clicks. Afterwards let a low light rake across so tiles glint in turn.',
  use: 'Ancient history, religion, water themes', refs: { cpp: [15, 26, 390], cut: [138] },
  pal: { sky: '#d9c9a4', main: '#c65a2e', main2: '#8f2f24', accent: '#e0a030', accent2: '#2f7f86', dark: '#2a2622', light: '#f3ead6', sun: '#e0a030', far: '#a9b9a0', mid: '#7f9a86', near: '#6a5a48', skin: '#b07850', water: '#2f7f96', water2: '#8fc0c4' },
  draw(c, t, E) { E.bg(c, '#2c6f86'); for (let i = 0; i < 9; i++) { const p = []; for (let x = -E.hw - 2; x <= E.hw + 2; x += 2) p.push([x, -E.hh + 6 + i * E.hh * .24 + Math.sin(x * .09 + i * 1.3) * 3]); E.stroke(c, p, i % 2 ? '#4f9cae' : '#1f5670', 3.2); } const b = E.rect(-E.hw, -E.hh, E.hw * 2, E.hh * 2); E.stroke(c, b, '#e6d9b8', 11); E.stroke(c, b, '#a8452a', 5); E.paint(c, E.place(E.subjects[E.subject](1), 0, 26, 1.25), E.pal); },
  glsl: `vec3 tile(vec2 p,out float gap,out vec2 id){float g=1.28;float e=edge(p);vec2 q=p;vec2 gr=vec2(edge(p+vec2(.5,0))-edge(p-vec2(.5,0)),edge(p+vec2(0,.5))-edge(p-vec2(0,.5)));
 float best=9.,sec=9.;vec2 bc=vec2(0);vec2 b=floor(p/g);for(int y=-2;y<=2;y++)for(int x=-2;x<=2;x++){vec2 i=b+vec2(x,y);vec2 o=(i+.5+(h22(i)-.5)*.34)*g;float eo=edge(o);vec2 go=vec2(edge(o+vec2(.4,0))-edge(o-vec2(.4,0)),edge(o+vec2(0,.4))-edge(o-vec2(0,.4)));if(length(go)>.1)o-=normalize(go)*(fract(eo/g)-.5)*g*.75;float a=length(go)>.1?atan(go.y,go.x):0.;vec2 r=abs(rot(-a)*(p-o));float d=mix(max(r.x,r.y),length(r),.28);if(d<best){sec=best;best=d;bc=o;}else if(d<sec)sec=d;}
 gap=sec-best;id=bc;return tx(bc).rgb;}
vec3 shade(vec2 uv,vec2 p){float gap;vec2 id;vec3 c=tile(p,gap,id);float r=h21(floor(id*7.));float r2=h21(floor(id*7.)+5.);c=clamp(c*(.78+.42*r)+(r2-.5)*.07,0.,1.);
 float on=step(r*.5+length(id)*.018,T*.95);vec2 tl=(h22(floor(id*5.))-.5)*.5;vec3 n=normalize(vec3(tl,1.));vec3 l=normalize(vec3(cos(T*1.1-2.4),-.55,.75));float sp=pow(max(dot(reflect(-l,n),vec3(0,0,1)),0.),22.);
 vec3 gt=vec3(.79,.75,.67)*(.8+.3*vn(p*6.));float m=smoothstep(.1,.24,gap)*on;vec3 o=c*(.72+.36*dot(n,l))*(.92+.14*fbm(p*3.+r*9.))+sp*.35;float sh=smoothstep(.1,.45,gap);return mix(gt*(.72+.28*on),o*(.75+.25*sh),m)*vig(uv);}` };
