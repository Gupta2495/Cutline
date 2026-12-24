// Charcoal: smudged tone, eraser highlights, grain of the paper.
export default { id: 'charcoal', name: 'Charcoal smudge', family: 'Paint', subject: 'temple', step: 8, sdf: true,
  look: 'Soft black charcoal dragged over toothy paper, thumb-smudged shadows and highlights lifted out with an eraser.',
  motion: 'Redraw on threes and leave ghosts of the last frame behind the new one, so movement carries its own smear.',
  use: 'Memory, grief, struggle, documentary portraits', refs: { cpp: [109, 193, 200, 214], vsr: ['Charcoal smudge'] },
  pal: { sky: '#cfcfcf', main: '#7a7a7a', main2: '#404040', accent: '#d8d8d8', accent2: '#555555', dark: '#0c0c0c', light: '#f2f2f2', sun: '#eee', far: '#aaa', mid: '#777', near: '#444', skin: '#888', water: '#666', water2: '#bbb' },
  draw(c, t, E) { E.bg(c, '#cfcfcf'); c.fillStyle = E.linear(c, 0, -E.hh, 0, E.hh, [[0, '#8c8c8c'], [.55, '#e2e2e2'], [.8, '#9a9a9a'], [1, '#3c3c3c']]); c.fillRect(-E.hw, -E.hh, E.hw * 2, E.hh * 2); E.paint(c, E.place(E.subjects[E.subject](t), 0, 31, 1.05), E.pal); E.fill(c, [[0, 31], [60, 31], [90, 50], [20, 50]], 'rgba(20,20,20,.45)'); },
  glsl: `vec3 shade(vec2 uv,vec2 p){float f=floor(T*8.);vec2 j=(vec2(vn(p*.7+f*3.),vn(p*.7+f*3.+8.))-.5)*1.1;float s=0.;for(int i=0;i<4;i++){float k=float(i);s+=textureLod(U0,toUV(p+j+vec2(k*1.1,k*.35)),2.+k*.7).r;}s*=.25;float v=mix(tx(p+j*.6).r,s,.6);
 float e=edge(p+j*.7);float ln=smoothstep(.55,.0,e)*(.45+.75*vn(p*.5+f));float st=vn((rot(.7)*p)*vec2(.5,4.)+f*2.);float d=(1.-v)*(.62+.6*st)+ln*.75;d+=(fbm(p*.12+f*.1)-.5)*.35;
 float tooth=fbm(p*4.6)*.6+vn(p*7.)*.4;float k=smoothstep(tooth-.22,tooth+.3,d*1.02);float er=smoothstep(.62,.7,vn((rot(-.5)*p)*vec2(.05,.6)+3.))*step(uv.y,.45);k*=1.-.45*er;
 float grow=smoothstep(0.,1.6,T-uv.x*.8);k*=grow;vec3 paper=vec3(.9,.87,.81)*(.95+.08*tooth);return mix(paper,vec3(.09,.085,.085),k*.94)*(.85+.2*vig(uv));}` };
