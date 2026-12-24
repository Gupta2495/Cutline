// 1-bit dither: black, one light colour and nothing else.
export default { id: 'onebit-dither', name: '1-bit dither', family: 'Screen', step: 12, scene: 'ghat', dur: 5, aa: false,
  look: 'Two colours only. Light and shade come from ordered dots at a visible, chunky resolution.',
  motion: 'Animate the light, not the lines: let the dither pattern crawl as a value changes. Twelve frames a second is plenty.',
  use: 'Old computers, mystery, indie games, posters', refs: { lemo: ['one-bit-dither'], cpp: [351] },
  pal: { sky: '#b8b8b8', sun: '#ffffff', far: '#8f8f8f', mid: '#6a6a6a', near: '#454545', water: '#4c4c4c', water2: '#b5b5b5', main: '#c4c4c4', main2: '#6f6f6f', accent: '#ffffff', accent2: '#303030', dark: '#0a0a0a', light: '#f4f4f4', skin: '#777' },
  layers: [(c, t, E) => { E.paint(c, E.cam(E.art(t), -t * 2.5), E.pal); }],
  glsl: `float bay(vec2 a){a=floor(a);return fract(a.x*.5+a.y*a.y*.75);}
float B8(vec2 a){return bay(a*.25)*.0625+bay(a*.5)*.25+bay(a);}
vec3 shade(vec2 uv,vec2 p){float s=.42;vec2 g=floor(p/s);vec2 q=(g+.5)*s;vec3 c=textureLod(U0,toUV(q),1.).rgb;float l=lum(c);vec2 sp=vec2(mix(-60.,50.,clamp(T/4.6,0.,1.)),-34.+10.*sin(T*.6));float d=length(q-sp);l=l*(.32+.95*exp(-d*.022))+.35*exp(-d*.09);float sk=smoothstep(.66,.76,lum(textureLod(U0,toUV(q),0.).rgb));float e=lum(textureLod(U0,toUV(q+vec2(s,0)),0.).rgb)-lum(textureLod(U0,toUV(q),0.).rgb)+lum(textureLod(U0,toUV(q+vec2(0,s)),0.).rgb)-lum(textureLod(U0,toUV(q),0.).rgb);l-=abs(e)*1.1;float k=step(B8(g+64.)*.92+.04,l);return mix(vec3(.106,.09,.16),vec3(.965,.93,.82),k);}` };
