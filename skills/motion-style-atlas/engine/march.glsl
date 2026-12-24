// raymarch kit. A style defines: float map(vec3 p) and sets global mat id M inside mapM(p)
float sdBox(vec3 p,vec3 b){vec3 q=abs(p)-b;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.);}
float sdRB(vec3 p,vec3 b,float r){return sdBox(p,b-r)-r;}
float sdCyl(vec3 p,float r,float h){vec2 d=abs(vec2(length(p.xz),p.y))-vec2(r,h);return min(max(d.x,d.y),0.)+length(max(d,0.));}
float sdCap(vec3 p,vec3 a,vec3 b,float r){vec3 pa=p-a,ba=b-a;float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.);return length(pa-ba*h)-r;}
float sdTorus(vec3 p,vec2 t){return length(vec2(length(p.xz)-t.x,p.y))-t.y;}
float sdEll(vec3 p,vec3 r){float k=length(p/r),k1=length(p/(r*r));return k*(k-1.)/k1;}
float sdCone(vec3 p,float h,float r1,float r2){vec2 q=vec2(length(p.xz),p.y);vec2 k1=vec2(r2,h),k2=vec2(r2-r1,2.*h);vec2 ca=vec2(q.x-min(q.x,(q.y<0.)?r1:r2),abs(q.y)-h);vec2 cb=q-k1+k2*clamp(dot(k1-q,k2)/dot(k2,k2),0.,1.);float s=(cb.x<0.&&ca.y<0.)?-1.:1.;return s*sqrt(min(dot(ca,ca),dot(cb,cb)));}
float sdTri(vec3 p,vec2 h){vec3 q=abs(p);return max(q.z-h.y,max(q.x*.866025+p.y*.5,-p.y)-h.x*.5);}
float smin(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float smax(float a,float b,float k){return -smin(-a,-b,k);}
vec2 uni(vec2 a,vec2 b){return a.x<b.x?a:b;}
vec2 mapM(vec3 p);
float mapd(vec3 p){return mapM(p).x;}
vec3 nrm(vec3 p,float e){vec2 k=vec2(1,-1);return normalize(k.xyy*mapd(p+k.xyy*e)+k.yyx*mapd(p+k.yyx*e)+k.yxy*mapd(p+k.yxy*e)+k.xxx*mapd(p+k.xxx*e));}
float march(vec3 ro,vec3 rd,float mx,out float id){float t=.01;id=-1.;for(int i=0;i<STEPS;i++){vec2 h=mapM(ro+rd*t);if(h.x<.0006*t+.0004){id=h.y;return t;}t+=h.x*STEPK;if(t>mx)break;}return mx+1.;}
float shadow(vec3 ro,vec3 rd,float k,float mx){float r=1.,t=.03;for(int i=0;i<28;i++){float h=mapd(ro+rd*t);r=min(r,k*h/t);t+=clamp(h,.02,.35);if(r<.004||t>mx)break;}return clamp(r,0.,1.);}
float ao(vec3 p,vec3 n){float o=0.,s=1.;for(int i=0;i<5;i++){float h=.02+.11*float(i);o+=(h-mapd(p+n*h))*s;s*=.8;}return clamp(1.-1.5*o,0.,1.);}
void camera(vec2 p,vec3 ro,vec3 ta,float fl,out vec3 rd){vec3 w=normalize(ta-ro),u=normalize(cross(w,vec3(0,1,0))),v=cross(u,w);rd=normalize(p.x*u-p.y*v+fl*w);}
float ggx(vec3 n,vec3 v,vec3 l,float r){vec3 h=normalize(v+l);float a=r*r,d=max(dot(n,h),0.);float q=d*d*(a*a-1.)+1.;return a*a/(PI*q*q)*.25/max(.1,pow(max(dot(l,h),0.),2.))*max(dot(n,l),0.);}
// shared studio light: warm key with soft shadow, sky fill, ground bounce, ambient occlusion
vec3 KEY=vec3(.45,.75,-.5),KEYC=vec3(1.,.95,.86)*2.6,SKYC=vec3(.62,.72,.9)*.75,GNDC=vec3(.5,.4,.32)*.35;
vec3 studio(vec3 P,vec3 n,vec3 rd,vec3 base,float rough,float spec){vec3 l=normalize(KEY);float s=dot(n,l)>0.?shadow(P+n*.01,l,9.,6.):0.,a=ao(P,n);vec3 c=base*(KEYC*max(dot(n,l),0.)*s+SKYC*(.5+.5*n.y)*a+GNDC*(.5-.5*n.y)*a);float f=.04+.96*pow(1.-max(dot(n,-rd),0.),5.);c+=KEYC*ggx(n,-rd,l,rough)*s*spec;c+=SKYC*f*spec*a*(1.-rough);return c;}
