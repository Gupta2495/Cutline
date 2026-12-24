// Impasto oil: thick strokes that follow the form, lit from the upper left.
export default { id: 'impasto', name: 'Impasto oil', family: 'Paint', scene: 'village', step: 8,
  look: 'Thick oil strokes laid side by side, following the form, with bristle ridges catching light from the upper left.',
  motion: 'Repaint on threes (8 fps) so strokes shimmer in place. Let the sky swirl slowly while solid forms hold.',
  use: 'Emotional history, poetry, sunrise and storm scenes', refs: { cpp: [8, 116, 249, 263, 577], lemo: ['impasto'], cut: [133] },
  pal: { sky: '#e9b45a', sun: '#fff0a8', far: '#7b8fc2', mid: '#4f7f8e', near: '#7f8a3a', main: '#c8372f', main2: '#8f3a2a', accent: '#f1b62e', accent2: '#2a5a78', dark: '#2c2233', light: '#f7ecd2', skin: '#8f5531', water: '#3c7fa8', water2: '#a9d2dc' },
  draw(c, t, E) { E.paint(c, E.art(t), E.pal); const h = E.hw; for (let i = 0; i < 70; i++) { const x = -h + E.hash(i, 2) * h * 2, y = -E.hh + E.hash(i, 3) * E.hh * .95; } },
  glsl: `vec4 layer(vec2 p,float g,float s,float f){vec4 best=vec4(0,0,0,-1.);vec2 id=floor(p/g);for(int y=-1;y<=1;y++)for(int x=-2;x<=2;x++){vec2 i=id+vec2(x,y);vec2 r=h22(i+s);vec2 o=(i+.5+(r-.5)*.9)*g;float sky=step(lum(tx(o).rgb),2.);
   float a=(fbm(o*.045+vec2(T*.12,0.))-.5)*7.+.3;vec2 gr=vec2(lum(textureLod(U0,toUV(o+vec2(1.5,0)),2.5).rgb)-lum(textureLod(U0,toUV(o-vec2(1.5,0)),2.5).rgb),lum(textureLod(U0,toUV(o+vec2(0,1.5)),2.5).rgb)-lum(textureLod(U0,toUV(o-vec2(0,1.5)),2.5).rgb));
   if(length(gr)>.06)a=atan(gr.y,gr.x)+1.5708;a+=(r.x-.5)*.5+(h21(i+f)-.5)*.15;vec2 q=rot(-a)*(p-o);q/=g*vec2(1.5,.52);float d=max(abs(q.x)-.35*0.,abs(q.y));d=length(vec2(max(abs(q.x)-.55,0.)*1.9,q.y));
   if(d<1.){float pr=h21(i+s*3.+7.);if(pr>best.w){float br=.5+.5*sin(q.y*16.+vn(vec2(q.x*2.,q.y*9.)+i)*5.);float hgt=(1.-d*d)*.7+br*.3*(1.-d)+smoothstep(.6,1.,abs(q.y))*.25*(1.-d);best=vec4(o,hgt,pr);}}}return best;}
vec3 col(vec2 o,float r){vec3 c=tx(o).rgb;return clamp(c*(1.+(r-.5)*.34)+(vec3(h21(o),h21(o+3.),h21(o+7.))-.5)*.11,0.,1.);}
vec4 pt(vec2 p){float f=floor(T*8.);vec4 a=layer(p,3.6,1.,f);vec4 b=layer(p,1.9,50.,f);vec2 gd=vec2(lum(textureLod(U0,toUV(p+vec2(1.,0)),1.5).rgb)-lum(textureLod(U0,toUV(p-vec2(1.,0)),1.5).rgb),lum(textureLod(U0,toUV(p+vec2(0,1.)),1.5).rgb)-lum(textureLod(U0,toUV(p-vec2(0,1.)),1.5).rgb));
 vec3 c=a.w>=0.?col(a.xy,a.w):tx(p).rgb;float h=a.w>=0.?a.z:0.;if(b.w>=0.&&(length(gd)>.05||b.w>.62)){c=col(b.xy,b.w);h=b.z*.8+.25;}return vec4(c,h);}
vec3 shade(vec2 uv,vec2 p){vec4 c=pt(p);float e=.22;float hx=pt(p+vec2(e,0)).w-c.w,hy=pt(p+vec2(0,e)).w-c.w;vec3 n=normalize(vec3(-hx*1.6,-hy*1.6,1.));vec3 l=normalize(vec3(-.5,-.62,.62));float d=max(dot(n,l),0.);float s=pow(max(dot(reflect(-l,n),vec3(0,0,1)),0.),18.);return c.rgb*(.42+.92*d)+s*.24;}` };
