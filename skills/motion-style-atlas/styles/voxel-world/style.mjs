// Voxel world: everything is a cube.
export default { id: 'voxel-world', name: 'Voxel world', family: '3D', dur: 5, step: 20, crf: 27, march: true,
  look: 'A tiny world of equal cubes with flat colour per block, crisp top light, soft corner shade and a floating slab edge.',
  motion: 'Orbit steadily while blocks pop in by height. Water shifts one block at a time; nothing moves by half a cube.',
  use: 'Games, maps, kids, city data', refs: { cpp: [281], lemo: ['voxel-world'], vsr: ['Voxel world'] },
  glsl: `float hgt(vec2 c){float r=length(c);float h=floor(1.+4.6*fbm(c*.16+3.)-max(r-8.,0.)*.9+3.2*exp(-dot(c-vec2(-5.,4.),c-vec2(-5.,4.))*.06));return h;}
float vox(vec3 v){if(max(abs(v.x),abs(v.z))>11.||v.y<-3.||v.y>12.)return 0.;float r=length(v.xz);if(r>11.6)return 0.;float pop=T*9.-r*.7-v.y*.5;if(pop<0.)return 0.;float h=hgt(v.xz);if(v.y<=h){if(v.y<h-2.)return 4.;if(v.y<h)return 3.;return h<2.?5.:h>5.?6.:1.;}if(v.y<=1.)return 2.;
vec2 t=v.xz;for(int i=0;i<7;i++){vec2 o=floor((h22(vec2(float(i),4.))-.5)*17.);float g=hgt(o);if(g<2.||g>5.||length(o)>9.||length(o-vec2(3.,-3.))<4.)continue;vec2 d=abs(t-o);float y=v.y-g;if(d.x+d.y<.5&&y<3.)return 7.;if(y>=2.&&y<=5.){float w=y<4.?1.5:.5;if(max(d.x,d.y)<w+.1&&!(y>4.&&d.x+d.y>.5))return 8.;}}
vec3 q=v-vec3(3.,hgt(vec2(3.,-3.)),-3.);if(abs(q.x)<2.5&&abs(q.z)<2.5&&q.y>0.&&q.y<4.){if(q.z<-1.5&&abs(q.x)<.5&&q.y<3.)return 11.;if(q.z<-1.5&&abs(abs(q.x)-1.)<.1&&q.y==2.)return 12.;if(max(abs(q.x),abs(q.z))>1.5)return 9.;}if(q.y>=4.&&q.y<7.&&abs(q.x)<=6.4-q.y&&abs(q.z)<=2.9)return 10.;return 0.;}
vec2 mapM(vec3 p){return vec2(1.);}
vec3 shade(vec2 uv,vec2 p){float a=.7+T*.32;vec3 ro=vec3(sin(a)*33.,24.,cos(a)*33.),rd;camera(p/50.*(RES.y>RES.x?.62:1.),ro,vec3(0.,1.2,0.),3.1,rd);vec3 bg=1.5*mix(vec3(1.,.80,.62),vec3(.42,.76,.98),smoothstep(-.5,.5,-p.y/50.));vec3 c=bg;
vec3 q=ro+rd*17.;vec3 v=floor(q+.5),s=sign(rd),dt=abs(1./rd),tm=((v+.5*s)-q)/rd;vec3 m=vec3(0);float id=0.;for(int i=0;i<110;i++){id=vox(v);if(id>0.)break;m=step(tm.xyz,tm.yzx)*step(tm.xyz,tm.zxy);tm+=m*dt;v+=m*s;}
if(id>0.){vec3 n=-m*s;float t=dot((v-.5*s-q)/rd,m);vec3 P=q+rd*t;vec3 b=id<1.5?vec3(.42,.72,.28):id<2.5?vec3(.25,.6,.88):id<3.5?vec3(.6,.42,.27):id<4.5?vec3(.48,.45,.47):id<5.5?vec3(.93,.82,.55):id<6.5?vec3(.95,.96,.98):id<7.5?vec3(.46,.31,.2):id<8.5?vec3(.2,.52,.27):id<9.5?vec3(.96,.92,.84):id<10.5?vec3(.86,.3,.22):id<11.5?vec3(.35,.2,.14):vec3(1.,.82,.35);b*=.92+.16*h21(v.xz+v.y*7.);if(id>1.5&&id<2.5)b+=.08*step(.8,h21(v.xz+floor(T*4.)));
vec3 l=normalize(vec3(.55,.85,.3));float sh=1.;vec3 w=P+n*.02,vv=floor(w+.5),ss=sign(l),d2=abs(1./l),t2=((vv+.5*ss)-w)/l;for(int i=0;i<26;i++){vec3 mm=step(t2.xyz,t2.yzx)*step(t2.xyz,t2.zxy);t2+=mm*d2;vv+=mm*ss;if(vox(vv)>0.){sh=0.;break;}}
vec3 u=abs(n.y)>.5?vec3(1,0,0):vec3(0,1,0),r=cross(n,u);vec3 f=P-v;vec2 k=vec2(dot(f,u),dot(f,r));vec3 o=v+n;float ao=0.;ao+=step(.5,vox(o+u))*smoothstep(-.2,.5,k.x);ao+=step(.5,vox(o-u))*smoothstep(-.2,.5,-k.x);ao+=step(.5,vox(o+r))*smoothstep(-.2,.5,k.y);ao+=step(.5,vox(o-r))*smoothstep(-.2,.5,-k.y);
float A=1.-.38*min(ao,1.6);c=b*(vec3(1.,.93,.8)*1.05*max(dot(n,l),0.)*sh+vec3(.5,.6,.78)*(.62+.38*n.y)*A);if(id>11.5)c+=b*.5;vec2 e=abs(k);c*=1.-.10*smoothstep(.46,.5,max(e.x,e.y));}
return pow(aces(c*1.02),vec3(.95))*(.86+.16*vig(uv));}` };
