// Op art: black and white stripes that seem to bulge.
export default { id: 'op-art', name: 'Op art', family: 'Graphic', aa: true,
  look: 'Only black and white lines. Spacing changes make spheres and folds swell out of a flat surface.',
  motion: 'Slide the phase and let the eye do the rest. Two slow currents in opposite directions are enough.',
  use: 'Trance, hypnosis, perception, music, transitions', refs: { cpp: [463, 260, 260], vsr: ['Op-art motion'] },
  glsl: `vec3 shade(vec2 uv,vec2 p){float b=0.;vec2 q=p;vec2 cs[3];cs[0]=vec2(-42.+8.*sin(T*.8),-6.+6.*cos(T*.9));cs[1]=vec2(26.+7.*cos(T*.7),12.+7.*sin(T*1.1));cs[2]=vec2(60.,-26.+5.*sin(T*1.3));float rs[3];rs[0]=30.;rs[1]=24.;rs[2]=15.;if(RES.y>RES.x){cs[0]=vec2(-8.+6.*sin(T*.8),-40.);cs[1]=vec2(12.,24.+6.*sin(T));cs[2]=vec2(-22.,64.);}float inv=0.;float sh=1.;for(int i=0;i<3;i++){vec2 d=p-cs[i];float r=length(d)/rs[i];if(r<1.){float z=sqrt(1.-r*r);float a=asin(r)/1.5708;q=cs[i]+normalize(d+1e-4)*a*rs[i]*mix(.62,1.,r);inv+=1.;sh=.0;}}
 float w=q.x+7.*sin(q.y*.07+T*.9)+3.*sin(q.y*.15-T*.6);float s=inv>.5?sin((q.y*1.+3.*sin(q.x*.1+T))*1.35-T*3.*(inv)):sin(w*1.0+T*2.4);float aw=fwidth(s)*.8;return vec3(smoothstep(-aw,aw,s))*vec3(.97,.965,.95)+.025;}` };
