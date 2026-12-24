// Pointillism: pure colour dots that mix in the eye.
export default { id: 'pointillism', name: 'Pointillism', family: 'Paint', scene: 'ghat', step: 12,
  look: 'Small round dabs of nearly pure colour. Neighbouring dots disagree on purpose, so the mix happens in the eye.',
  motion: 'Dots settle from scattered to placed, then breathe slightly. Light changes by swapping dot colours, not by fading.',
  use: 'Sunlight on water, gardens, slow mornings', refs: { cpp: [256], lemo: ['firefly-pointillism'] },
  pal: { sky: '#f4d08a', sun: '#ff9d5c', far: '#9fa9da', mid: '#7fb08a', near: '#c79a5a', water: '#4a8fc0', water2: '#f0d9a0', main: '#dd8a4a', main2: '#b0588a', accent: '#f2c33a', accent2: '#3a6fa8', dark: '#3a3466', light: '#fdf3d6', skin: '#b06a4a' },
  draw(c, t, E) { E.paint(c, E.art(t), E.pal); },
  glsl: `vec3 shade(vec2 uv,vec2 p){vec3 o=vec3(.95,.92,.85);for(int k=0;k<4;k++){float g=1.55-.2*float(k);vec2 q=rot(float(k)*.7)*p/g+float(k)*13.7;vec2 id=floor(q);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 i=id+vec2(x,y);vec2 r=h22(i+float(k)*9.);float s=smoothstep(r.x*1.4,r.x*1.4+.6,T);vec2 ce=(i+.5+(r-.5)*(.7+2.*(1.-s))+.08*vec2(sin(T*3.+r.x*20.),cos(T*3.+r.y*20.)));
   vec2 w=transpose(rot(float(k)*.7))*((ce-float(k)*13.7)*g);vec3 c=tx(w).rgb;float hs=r.y;vec3 tw=hs<.33?vec3(1.22,.92,.8):hs<.66?vec3(.82,1.02,1.28):vec3(1.1,1.16,.72);c=clamp(mix(c,c*tw,.8)+(r.x-.5)*.16,0.,1.);
   float d=length(q-ce);float m=smoothstep(.56,.44,d)*s;o=mix(o,c*(1.06-.22*d),m);}}return o*(.98+.05*fbm(p*3.));}` };
