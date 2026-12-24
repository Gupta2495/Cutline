// Satin-stitch embroidery: silk threads laid along each shape with sheen.
export default { id: 'embroidery', name: 'Silk embroidery', family: 'Textile', subject: 'peacock', sdf: true,
  look: 'Silk satin stitch on dark cloth. Threads run across each shape in one direction and flash light as the angle changes; gold cord outlines the edges.',
  motion: 'Sew shapes in one at a time along the thread direction, then roll a highlight across the silk.',
  use: 'Weddings, textile heritage, fashion, invitations', refs: { cpp: [22, 27, 118, 437], lemo: ['gilded-illumination'] },
  pal: { sky: '#3d0f1e', main: '#1f8f9a', main2: '#2a7a4a', accent: '#e8b84a', accent2: '#3a55b8', dark: '#1a1440', light: '#f6ead0', sun: '#e8743a', far: '#6a3a5a', mid: '#4a5a8a', near: '#5a3a2a', skin: '#c08050', water: '#2a6a9a', water2: '#9ad0e0' },
  draw(c, t, E) { E.bg(c, '#3d0f1e'); const v = (s) => { const p = E.P(`M${s * 58} 40 C${s * 80} 20 ${s * 50} 0 ${s * 66} -22 C${s * 72} -32 ${s * 64} -38 ${s * 58} -32`)[0]; if (E.tall) return; E.stroke(c, p, '#4f8a3a', 1.1); for (let i = 1; i < 9; i++) { const q = E.at(p, i / 9); E.fill(c, E.xf(E.P('M0 0 Q-3 -4 0 -9 Q3 -4 0 0 Z')[0], q[0], q[1], .9, q[2] + (i % 2 ? .4 : 2.7)), i % 3 ? '#5fa04a' : '#e07a8a'); } }; v(-1); v(1); E.paint(c, E.place(E.subjects[E.subject](2), 0, 36, 1.12), E.pal); },
  glsl: `vec3 shade(vec2 uv,vec2 p){vec3 base=vec3(.239,.059,.118);vec3 c=tx(p).rgb;float is=step(.06,distance(c,base));float e=edge(p);float k=floor(lum(c)*23.+c.r*17.+c.b*31.);float a=h11(k)*3.1;a+=(fbm(p*.05)-.5)*1.2;
 vec2 q=rot(a)*p;float th=q.y*3.4;float fy=fract(th)-.5;float id=floor(th);float on=step((q.x+60.)/120.*1.6+h11(k+3.)*1.2,T*1.15+.05*h11(id));float bump=sqrt(max(0.,1.-4.*fy*fy));float ang=a+T*.5;float sheen=pow(abs(sin(ang+e*.12+fy*.5)),6.);
 vec3 s=c*(.42+.5*bump)*(.85+.3*h11(id+k))+c*sheen*.75*bump+sheen*bump*.12;
 vec2 w=p*2.6;float cl=.5+.5*sin(w.x*PI*2.)*sin(w.y*PI*2.);vec3 cloth=base*(.6+.55*cl)*(.85+.3*fbm(p*.6));cloth*=1.-.45*smoothstep(1.2,0.,e)*(1.-is);vec3 o=mix(cloth,s,is*on);
 float ed=smoothstep(.34,.2,abs(e-.1))*step(.2,on*is+(1.-is)*step(2.2,T));float cord=.5+.5*sin((p.x+p.y)*7.+e*6.);o=mix(o,vec3(.93,.7,.3)*(.45+.75*cord),ed*smoothstep(1.8,2.6,T)*.9);return aces(o*1.3)*vig(uv);}` };
