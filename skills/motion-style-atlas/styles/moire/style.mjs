// Moiré: two line fields sliding over each other.
export default { id: 'moire', name: 'Moiré interference', family: 'Light', dur: 5, text: { t: 'WAVE' },
  look: 'Two sets of fine regular lines in one or two inks; the picture is the interference between them, not the lines.',
  motion: 'Move one layer a hair and the pattern sweeps. Keep the shift tiny and constant; the illusion does the travelling.',
  use: 'Music, science, tension, abstract loops, posters', refs: { cpp: [402, 351], cin: ['Optical and op-art'] },
  layers: [(c, t, E) => { E.text(c, E.txt.t, 0, 1, E.tall ? 34 : 58, 'Anton', '#fff', { fit: E.hw * 1.8 }); }],
  glsl: `float ln(float x,float w){float f=abs(fract(x)-.5);float a=fwidth(x)*.8;return smoothstep(w+a,w-a,f);}
vec3 shade(vec2 uv,vec2 p){float m=textureLod(U0,uv,3.).a;vec2 a=vec2(-6.+3.*sin(T*1.2566),3.*cos(T*1.2566)),b=vec2(6.-3.*sin(T*1.2566),-3.*cos(T*1.2566));float ph=smoothstep(.2,.8,textureLod(U0,uv,1.5).a)*.5;float r1=length(p-a)*.62+ph-T*.2,r2=length(p-b)*.62-T*.2;float l1=ln(r1,.25),l2=ln(r2,.25);vec3 pa=vec3(.96,.94,.89);vec3 c=pa;c*=mix(vec3(1),vec3(.93,.17,.2),l1);c*=mix(vec3(1),vec3(.08,.22,.62),l2);c=mix(c,c*.97,vn(p*3.));return c*(.93+.07*vig(uv))+grain(uv*RES)*.02;}` };
