// uniforms: T seconds, RES px, U0..U2 canvas layers (mipmapped, uv y-down), SD edge-distance map
uniform float T; uniform vec2 RES; uniform sampler2D U0,U1,U2,SD; uniform float SEED;
#define PI 3.14159265
#define UNIT (min(RES.x,RES.y)/100.)
float h11(float n){return fract(sin(n*127.1+SEED)*43758.5453);}
float h21(vec2 p){p=fract(p*vec2(123.34,456.21)+SEED*.013);p+=dot(p,p+45.32);return fract(p.x*p.y);}
vec2 h22(vec2 p){float n=h21(p);return vec2(n,h21(p+n+17.3));}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+1.),f.x),f.y);}
float fbm(vec2 p){float a=.5,r=0.;for(int i=0;i<5;i++){r+=a*vn(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.1;a*=.5;}return r;}
float h31(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float vn3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+1.),f.x),f.y),f.z);}
float fbm3(vec3 p){float a=.5,r=0.;for(int i=0;i<4;i++){r+=a*vn3(p);p=p*2.03+3.1;a*=.5;}return r;}
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float lum(vec3 c){return dot(c,vec3(.299,.587,.114));}
vec3 hsv(vec3 c){vec3 p=abs(fract(c.xxx+vec3(0,2./3.,1./3.))*6.-3.);return c.z*mix(vec3(1),clamp(p-1.,0.,1.),c.y);}
vec3 pal(float t,vec3 a,vec3 b,vec3 c,vec3 d){return a+b*cos(6.28318*(c*t+d));}
vec2 toUV(vec2 p){return (p*UNIT+.5*RES)/RES;}         // unit coords -> uv
vec4 tx(vec2 p){return texture(U0,toUV(p));}            // sample layer 0 at unit coords
float edge(vec2 p){return texture(SD,toUV(p)).r*12.;}    // distance (units) to the nearest colour edge, max 12
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
float grain(vec2 fc){return h21(floor(fc)+floor(T*24.)*vec2(17.,31.))-.5;}
float vig(vec2 uv){vec2 q=uv-.5;return 1.-dot(q,q)*1.1;}
float line(float d,float w){return 1.-smoothstep(w,w+1.5/UNIT,abs(d));}
