// Dokra: Bastar's lost-wax brass. Wax threads are wound on a clay core, molten metal takes their place, and every coil survives in brass.
export default { id: 'dokra', name: 'Dokra lost-wax brass', family: 'Culture', place: 'Bastar, Chhattisgarh and Bankura, West Bengal', march: true, dur: 6, hero: 5.2, crf: 26,
  look: 'A chunky cast-brass elephant whose whole surface is wound thread: rings on the legs, coils on the flanks, beads and braids, with dark patina in the grooves and worn gold on the ridges.',
  motion: 'Wax thread winds on from tail to trunk. Heat climbs from the feet as metal replaces the wax, the glow fades, and the finished brass turns slowly in the light.',
  use: 'Bastar and Bengal craft stories, tribal legends, making-of films, logos in metal, heritage shops', refs: {}, orig: true,
  glsl: `vec3 R(vec3 p){float a=.42*sin(T*.55-1.1);p.xz=rot(a)*p.xz;return p;}
float ang(vec3 q){return atan(q.z,q.y);}
vec2 mapM(vec3 w){vec3 p=R(w);vec3 a=vec3(p.xy,abs(p.z));vec2 r=vec2(w.y+1.32,20.);
 float b=sdEll(p-vec3(-.1,.12,0),vec3(.98,.62,.52));r=uni(r,vec2(b,1.));
 vec3 h=a-vec3(.95,.46,0);float hd=smin(length(h)-.40,sdEll(h-vec3(-.02,.26,.15),vec3(.24,.2,.19)),.12);r=uni(r,vec2(hd,2.));
 float tr=sdCap(p,vec3(1.22,.40,0),vec3(1.50,.02,0),.185);tr=smin(tr,sdCap(p,vec3(1.50,.02,0),vec3(1.58,-.42,0),.145),.08);tr=smin(tr,sdCap(p,vec3(1.58,-.42,0),vec3(1.82,-.62,0),.115),.08);tr=smin(tr,sdCap(p,vec3(1.82,-.62,0),vec3(2.02,-.42,0),.095),.07);r=uni(r,vec2(tr,4.));
 vec3 l=a;l.x=abs(l.x+.08)-.52;l-=vec3(0,-.72,.28);float lg=sdCyl(l,.185,.57)-.02;r=uni(r,vec2(lg,3.));r=uni(r,vec2(sdTorus(l-vec3(0,-.50,0),vec2(.20,.05)),9.));r=uni(r,vec2(sdTorus(l-vec3(0,.02,0),vec2(.20,.035)),9.));
 vec3 e=a-vec3(.74,.44,.44);e.yz=rot(-.25)*e.yz;e.xz=rot(-.35)*e.xz;r=uni(r,vec2(sdEll(e,vec3(.34,.42,.065)),5.));
 r=uni(r,vec2(min(sdCap(a,vec3(1.18,.16,.2),vec3(1.48,-.06,.32),.055),sdCap(a,vec3(1.48,-.06,.32),vec3(1.74,.04,.32),.04)),7.));
 r=uni(r,vec2(length(a-vec3(1.20,.58,.27))-.062,8.));
 r=uni(r,vec2(min(sdCap(p,vec3(-1.05,.25,0),vec3(-1.22,-.35,0),.035),length(p-vec3(-1.23,-.42,0))-.07),9.));
 // beaded girth and saddle edge
 vec3 g=p-vec3(-.1,.12,0);float an=atan(g.z/.52,g.y/.62);for(int i=0;i<2;i++){float X=i==0?-.40:.40;float rr=sqrt(1.-X*X/.96);float k=floor(an/.2244+.5)*.2244;vec3 c=vec3(X,cos(k)*.635*rr,sin(k)*.535*rr);r=uni(r,vec2(length(g-c)-.055,9.));}
 // howdah
 vec3 s=p-vec3(-.1,.80,0);r=uni(r,vec2(sdRB(s,vec3(.42,.075,.33),.03),6.));vec3 q=vec3(abs(s.x),s.y,abs(s.z));r=uni(r,vec2(sdCap(q,vec3(.34,.05,.25),vec3(.34,.62,.25),.035),9.));float dm=max(sdEll(s-vec3(0,.64,0),vec3(.46,.34,.37)),-(s.y-.62));r=uni(r,vec2(dm-.012,10.));r=uni(r,vec2(length(s-vec3(0,1.02,0))-.055,9.));r=uni(r,vec2(sdCap(s,vec3(0,1.02,0),vec3(0,1.16,0),.02),9.));
 // small seated figure
 float f=smin(sdCap(s,vec3(0,.1,0),vec3(0,.32,0),.10),length(s-vec3(0,.44,0))-.085,.03);r=uni(r,vec2(f,11.));return r;}
float co(float v){return 1.-pow(abs(sin(v)),.0+1.4)*1.;}
float thr(vec3 w,float id){vec3 p=R(w);float v;if(id<1.5){vec2 q=p.xy-vec2(-.1,.12);float d=length(q);v=d<.33?d*44.:p.x*44.;if(d>.33&&d<.40)v=atan(q.y,q.x)*14.;}else if(id<2.5)v=length(p.yz-vec2(.5,0.))*44.;else if(id<3.5)v=p.y*42.;else if(id<4.5)v=(p.y*.8-p.x*.6)*46.;else if(id<5.5){v=length((p.xy-vec2(.80,.44))*vec2(1.2,1.))*44.;}else if(id<6.5)v=(p.x+p.y)*40.;else if(id>9.5&&id<10.5)v=p.y*46.;else if(id>10.5)v=p.y*60.;else return .5;return abs(sin(v));}
vec3 env(vec3 r){float k=smoothstep(.35,.95,dot(r,normalize(vec3(-.45,.75,-.5))));float s=smoothstep(.75,.95,dot(r,normalize(vec3(.9,.15,-.35))));return vec3(.10,.075,.06)+vec3(2.6,2.2,1.7)*k*k+vec3(1.3,.75,.35)*s+vec3(.25,.20,.16)*smoothstep(-.2,.8,r.y);}
vec3 shade(vec2 uv,vec2 p){bool tl=RES.y>RES.x;vec3 ro=vec3(.6,1.25,-7.2),rd;camera(p/50.,ro,vec3(.22,tl?.12:.16,0),tl?4.3:3.55,rd);KEY=vec3(-.45,.75,-.5);float id;float t=march(ro,rd,18.,id);vec3 bg=mix(vec3(.17,.075,.045),vec3(.42,.20,.10),exp(-dot(p-vec2(0.,-4.),p-vec2(0.,-4.))*.0006));vec3 c=bg;float heat=smoothstep(2.,3.1,T);float cool=smoothstep(3.1,4.5,T);float fr=mix(-1.4,2.1,heat);float glowAll=smoothstep(1.9,2.6,T)*(1.-cool);
 if(id>0.){vec3 P=ro+rd*t;if(id>19.){vec3 n=vec3(0,1,0);float k=fbm(P.xz*3.);vec3 m=mix(vec3(.30,.15,.09),vec3(.42,.23,.14),k);KEYC=vec3(1.,.9,.74)*1.9;c=studio(P,n,rd,m,.8,.15);c+=vec3(1.,.32,.06)*glowAll*.55*exp(-dot(P.xz,P.xz)*.5);c=mix(c,bg,smoothstep(8.5,13.,t));}
 else{vec3 lp=R(P);float wind=smoothstep(0.,.12,mix(-1.5,2.4,smoothstep(.2,1.95,T))-lp.x);if(id>5.5&&id<6.5||id>8.5)wind=smoothstep(0.,.1,mix(-.9,3.,smoothstep(.5,1.95,T))-lp.y);float amp=.020*wind;float e=.0022;vec3 n;{vec2 k=vec2(1,-1);
 #define HH(o) (mapd(P+o)-amp*thr(P+o,id))
 n=normalize(k.xyy*HH(k.xyy*e)+k.yyx*HH(k.yyx*e)+k.yxy*HH(k.yxy*e)+k.xxx*HH(k.xxx*e));}
 float h=thr(P,id);vec3 clay=mix(vec3(.30,.24,.20),vec3(.38,.31,.26),vn3(P*14.));vec3 wax=mix(vec3(.16,.085,.03),vec3(.42,.24,.08),h);if(id==8.)wax=vec3(.1);KEYC=vec3(1.,.93,.82)*2.1;vec3 raw=studio(P,n,rd,mix(clay,wax,wind),.42,mix(.15,.8,wind));
 float A=ao(P,n);vec3 l=normalize(KEY);float sh=.35+.65*shadow(P+n*.012,l,9.,5.);vec3 rf=reflect(rd,n);float rub=smoothstep(.25,.9,h)*(.75+.25*vn3(P*9.));if(id>6.5&&id<9.5)rub=.9;vec3 br=mix(vec3(.13,.075,.03),vec3(.95,.62,.22),rub);vec3 brass=br*(env(rf)*A*sh+.16*A)+br*max(dot(n,l),0.)*sh*.45;brass=mix(brass,brass*vec3(.72,.86,.74),.35*smoothstep(.55,.8,vn3(P*5.))*(1.-rub));if(id==8.)brass*=.45;
 float up=smoothstep(.0,.35,fr-P.y);float ht=up*(1.-cool*(.8+.4*vn3(P*4.)));vec3 em=vec3(1.35,.30,.035)*(.25+.75*pow(max(dot(n,-rd),0.),1.2))*(.55+.75*h)*(.7+.5*vn3(P*6.+vec3(0,-T*2.,0)));em+=vec3(1.6,1.2,.5)*exp(-abs(fr-P.y)*7.)*(1.-cool);c=mix(raw,brass,up);c=mix(c,em,clamp(ht,0.,1.)*(1.-cool));}}
 c+=vec3(1.,.35,.08)*glowAll*.16*exp(-dot(p,p)*.0007);float sp=0.;for(int i=0;i<16;i++){float f=float(i);float a=fract(T*.35+h11(f*3.1));vec2 q=vec2((h11(f)-.5)*90.+sin(a*6.+f)*4.,38.-a*90.);sp+=exp(-dot(p-q,p-q)*4.)*(1.-a);}c+=vec3(2.,.8,.2)*sp*glowAll;return aces(c*1.02)*mix(1.,vig(uv),.8);}` };
