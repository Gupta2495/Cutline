// Watercolour: wet edges, blooms, granulation, white paper left between washes.
export default { id: 'watercolor', name: 'Watercolour wash', family: 'Paint', scene: 'ghat', sdf: true,
  look: 'Transparent washes on cold-press paper. Pigment pools at the edges, blooms where it was wet, and leaves slivers of white paper between shapes.',
  motion: 'Washes spread outward from the middle of each shape and dry lighter. Work back to front, sky first; keep the camera still.',
  use: 'Storybooks, travel, monsoon, gentle narration', refs: { cpp: [115, 165, 438, 515], lemo: ['watercolor', 'urban-sketch'], cut: [39, 136] },
  pal: { sky: '#f3dcb8', sun: '#e8683e', far: '#a9b9cc', mid: '#7f9fae', near: '#93765c', water: '#6fa8b4', water2: '#a7cdd2', main: '#d98a4e', main2: '#b9633c', accent: '#e9b23c', accent2: '#3f7480', dark: '#4a3a44', light: '#fbf3e2', skin: '#a5673f' },
  draw(c, t, E) { E.paint(c, E.art(t * .5), E.pal); },
  glsl: `vec3 shade(vec2 uv,vec2 p){vec2 w=vec2(fbm(p*.22),fbm(p*.22+31.))-.5;vec2 q=p+w*2.6+(vec2(vn(p*1.7),vn(p*1.7+5.))-.5)*.5;
 vec3 c=mix(tx(q).rgb,textureLod(U0,toUV(q),3.4).rgb,.35);float e=edge(q);
 float order=clamp(.15+uv.y*.75+.35*(fbm(p*.08+4.)-.5),0.,1.);float on=smoothstep(order*2.2,order*2.2+.9,T+e*.09);
 float den=.72+.55*(fbm(p*.13+2.)-.35);den+=.62*exp(-e*2.2)*smoothstep(.02,.35,e);float bl=fbm(p*.09+vec2(8.,2.));den-=.4*smoothstep(.52,.6,bl)*(1.-smoothstep(.6,.72,bl));den+=.35*smoothstep(.035,.0,abs(bl-.52));
 float gr=vn(p*4.)*.5+vn(p*8.)*.5;den*=.84+.3*gr;
 vec3 paper=vec3(.975,.965,.94);float tooth=fbm(p*5.);paper*=.955+.08*tooth;
 vec3 pig=pow(max(c,vec3(.02)),vec3(clamp(den*1.25,.1,2.2)));vec3 o=paper*mix(vec3(1),pig,on*smoothstep(.02,.22,e+.06));
 vec2 b=RES/UNIT*.5-abs(p);float m=smoothstep(2.4,3.6,min(b.x,b.y)+(fbm(p*.5)-.5)*3.);return mix(paper,o,m);}` };
