// Wax crayon picture book.
export default { id: 'crayon', name: 'Wax crayon', family: 'Paint', scene: 'village', step: 8, sdf: true,
  look: 'Thick waxy scribbles that miss the edges, bright childlike colours, and paper showing between strokes.',
  motion: 'Boil every line at 8 fps. Colour scribbles in after the outline, slightly outside the lines.',
  use: 'Children’s stories, preschool rhymes, first-person kid narration', refs: { lemo: ['crayon-book', 'crayon-world'], cut: [74, 80] },
  pal: { sky: '#8fd0f0', sun: '#ffcf2a', far: '#b9a0e0', mid: '#8fd07a', near: '#5fb04a', main: '#f0503a', main2: '#d0357a', accent: '#ffd23a', accent2: '#3a70d0', dark: '#5a3a2a', light: '#ffffff', skin: '#b0703f', water: '#4aa0e0', water2: '#bfe6fa' },
  draw(c, t, E) { E.paint(c, E.art(t), E.pal); },
  glsl: `vec3 shade(vec2 uv,vec2 p){float f=floor(T*8.);vec2 j=(vec2(vn(p*.35+f*2.),vn(p*.35+f*2.+8.))-.5)*1.7+(vec2(vn(p*1.6+f),vn(p*1.6+f+4.))-.5)*.5;vec2 q=p+j;vec3 c=tx(q).rgb;float e=edge(q);float id=floor(lum(c)*19.+c.r*7.);float a=.5+h11(id)*.9;
 vec2 r=rot(a)*p;float sc=sin(r.y*2.6+sin(r.x*.22+id)*1.6+vn(p*.5)*2.);float wax=vn(p*5.+f*.0)*.5+vn(p*9.)*.5;float cov=smoothstep(.12,.55,.5+.5*sc+.18-wax*.42);cov=max(cov,smoothstep(.75,.35,e)*smoothstep(.2,.6,1.-wax*.8));
 float on=smoothstep(.0,.5,T*.9-h11(id)*.9-.1);vec3 pa=vec3(.985,.97,.93)*(.96+.05*wax);vec3 o=mix(pa,c*(.86+.24*wax),cov*on*.95);float ln=smoothstep(.62,.2,e)*smoothstep(.75,.35,wax);o=mix(o,c*.42,ln*.85*on);return o;}` };
