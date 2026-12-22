const COMMON=`
uniform sampler2D uN;
vec3 ray(vec2 uv){vec2 p=(uv*2.-1.)*vec2(uRes.x/uRes.y,1.);return normalize(uX*p.x+uY*p.y+uZ*uF);}
vec4 nz(vec2 p){return texture(uN,p);}
float h1(float n){return fract(sin(n*127.1)*43758.5453);}
const float PI=3.14159265;
`;
const SH={};
// ---------------- deep sky: a faint galactic band with dust, no hard structure
SH.sky=HEAD+COMMON+`in vec2 vUv;out vec4 o;uniform float uSky;uniform vec3 uTint;
void main(){vec3 d=ray(vUv);vec3 q=vec3(d.x,d.y*.82+d.z*.57,-d.y*.57+d.z*.82);
float band=exp(-pow(abs(q.z+.1*sin(q.x*3.))*3.2,1.6));vec2 a=vec2(atan(q.y,q.x)/6.2832,q.z*.35);
float n=textureLod(uN,a*vec2(2.,2.)+.1,0.).r,m=textureLod(uN,a*vec2(5.,5.)+.4,0.).g,k=textureLod(uN,a*vec2(3.,4.)+.7,0.).b;
float g=band*(.35+.9*n*n)*(.6+.6*m);float dust=smoothstep(.25,.85,k*.8+m*.5)*band;
vec3 c=mix(vec3(.10,.13,.22),vec3(.42,.30,.22),n*band)*g*.16;c*=1.-.75*dust;c+=vec3(.05,.02,.05)*pow(m,4.)*band*.15;
c+=vec3(.0016,.0022,.0045);o=vec4(c*uSky*uTint,1);}`;
// ---------------- point sprites, many modes
SH.ptV=HEAD+`in vec4 aA,aB;uniform int uMode;uniform float uSize,uGain,uA0,uA1,uA2,uA3;uniform vec3 uP0;uniform mat3 uR;out vec4 vC;out vec4 vS;
const float PI=3.14159265;
vec3 bb(float t){return mix(mix(vec3(1.,.55,.3),vec3(1.,.9,.78),clamp(t*2.,0.,1.)),vec3(.62,.76,1.),clamp(t*2.-1.,0.,1.));}
void main(){vec3 P;float sz=uSize*aA.w,b=1.;vC=vec4(bb(aB.x),1.);vS=vec4(0.,aB.yzw);bool inf=false;
if(uMode==0){P=aA.xyz;inf=true;b=aA.w;sz=uSize*(.7+.55*sqrt(aA.w));float out1=smoothstep(aB.y*.8,aB.y*.8+.2,uA0);b*=1.-out1;}
else if(uMode==1){float ph=aA.x,e=uA0+aA.y;P=vec3(cosh(e)*cos(ph),cosh(e)*sin(ph),sinh(e));sz=uSize*aA.z;vS.x=1.;b=1.;vC.rgb=mix(vec3(1.,.78,.55),vec3(.65,.8,1.),aB.x);}
else if(uMode==2){P=aA.xyz*uA0;vS.x=1.;vec3 v=normalize(uCam-P);float f=dot(v,aA.xyz);b=mix(.10,1.,smoothstep(-.15,.35,f))*uA1;vC.rgb=mix(vec3(1.,.74,.5),vec3(.6,.77,1.),aB.x);}
else if(uMode==3){float s=sin(aA.w),t=uA0;float r=s*cosh(t)/sqrt(1.+s*s*sinh(t)*sinh(t));if(aA.w>1.5708)r=1.;P=aA.xyz*r;float f=sqrt(max(1.-r*r,0.));float z=clamp(f*1.25,0.,1.);vS.x=1.;sz=uSize*(.5+aB.w);
 vC.rgb=mix(vec3(1.,.09,.02),mix(vec3(1.,.8,.6),vec3(.65,.8,1.),aB.x),smoothstep(.12,.8,z));b=smoothstep(.015,.5,z)*uA1;}
else if(uMode==4){float k=smoothstep(0.,1.,clamp(uA0*1.6-aB.y*.6,0.,1.));vec3 g=uR*aB.xzw*0.;vec3 src=vec3(aB.z,aB.w,0.);P=mix(uP0+uR*src,vec3(aA.x,aA.y,0.),k);P.z+=sin(k*PI)*aB.x*.8;vC.rgb=mix(bb(aB.x),vec3(.86,.92,1.),k);sz=uSize*(.8+.5*aB.x);b=uA1;}
else if(uMode==5){vec3 q=mod(aA.xyz*uA1+vec3(uT*.02,uT*.01,0.)-uCam,uA1)-uA1*.5;P=uCam+q;float d=length(q)/(uA1*.5);b=smoothstep(1.,.5,d)*smoothstep(0.02,.15,d)*(.4+.6*sin(uT*.7+aB.x*40.)*.5+.3);vC.rgb=vec3(.8,.87,1.);}
else {float r=aA.x;float w=uA0/(r+.3);float a=aA.y+w;P=uP0+uR*vec3(r*cos(a),r*sin(a),aA.z);b=uA1;vC.rgb=bb(aB.x);}
vec3 d=inf?P:P-uCam;float z=dot(d,uZ);if(z<=.002){gl_Position=vec4(2,2,2,1);gl_PointSize=0.;return;}
vec2 s=vec2(dot(d,uX)*uRes.y/uRes.x,dot(d,uY))*uF/z;gl_Position=vec4(s,0,1);
float px=inf?sz:sz*uF*uRes.y*.5/z;float mn=vS.x>.5?1.6:1.3;if(px<mn){b*=px*px/(mn*mn);px=mn;}if(!inf&&px>uRes.y*.25)b=0.;
if(vS.x>.5&&px<5.)vS.x=0.;gl_PointSize=min(px,420.)*(vS.x>.5?1.:2.6);vC.a=b*uGain;}`;
SH.ptF=`#version 300 es
precision highp float;in vec4 vC,vS;out vec4 o;void main(){vec2 p=gl_PointCoord*2.-1.;float r=length(p);if(r>1.)discard;vec3 c=vC.rgb;float I;
if(vS.x<.5){I=exp(-r*r*9.)+.05*exp(-r*3.)*(1.-r);}
else{float a=vS.y*6.283;p=mat2(cos(a),-sin(a),sin(a),cos(a))*p;p.y/=mix(.22,1.,vS.z);float q=length(p);float th=atan(p.y,p.x);float sp=step(.35,vS.w);
float arm=.5+.5*cos(2.*th-5.5*log(q+.04)+vS.y*9.);float disc=exp(-q*4.6)*smoothstep(1.,.6,q);float core=exp(-q*q*70.);I=disc*mix(1.,.25+1.5*arm*arm,sp*smoothstep(.06,.2,q))*1.1+core*1.6;
c=mix(c,vec3(1.,.85,.66),clamp(core*1.5+.3*(1.-sp),0.,1.));I*=smoothstep(1.,.75,r);}
o=vec4(c*I*vC.a,0.);}`;
// ---------------- quadric surfaces x^2+y^2 - s z^2 = R^2
SH.surf=HEAD+COMMON+`in vec2 vUv;out vec4 o;uniform int uNs;uniform float uS;uniform float uR0[5],uAl[5],uZ0[5],uZ1[5],uGrid[5];uniform vec3 uC0;uniform vec3 uCol0,uCol1,uCol2,uCol3,uCol4;
uniform float uNow,uNowA,uThr,uPhase,uFlash,uBend,uPlasma;
float as(float x){return log(x+sqrt(x*x+1.));}
float ln(float x,float w){float f=abs(fract(x-.5)-.5);float a=max(fwidth(x),1e-5);return clamp((w*.5+a-f)/a,0.,1.)*clamp(.35/a,0.,1.)*min(1.,w/a*1.2+.25);}
vec3 one(vec3 ro,vec3 rd,float t,float R,float z0,float z1,float gr,vec3 col){vec3 p=ro+rd*t;
 float R1=max(R,.02);vec3 n=normalize(vec3(p.xy,-uS*p.z)+1e-6);float nd=abs(dot(n,rd));float sq=sqrt(abs(uS)+1e-5);
 float zz=p.z/R1;float u=uS>0.?as(sq*zz)/sq:asin(clamp(sq*zz,-1.,1.))/sq;float ph=atan(p.y,p.x);
 float m=smoothstep(z0-.35,z0+.35,p.z)*smoothstep(z1+.35,z1-.35,p.z);
 float gu=ln(u/.3,.018),gp=ln(ph*36./6.2831853,.018);
 float rim=pow(1.-nd,3.4);vec2 tc=vec2(ph/6.2831853*3.,u*.32);
 float n1=textureLod(uN,tc+vec2(0.,uT*.003),3.5).r,n2=textureLod(uN,tc*vec2(2.,1.)+vec2(uT*.002,uT*.004),2.6).r,n3=textureLod(uN,tc*vec2(4.,3.)+vec2(0.,uT*.006),1.6).g;
 float pl=pow(n1*.45+n2*.35+n3*.25,2.6)*2.1;
 vec3 film=.5+.5*cos(6.2832*(vec3(0.,.33,.62)+n1*.6+nd*1.1));
 vec3 c=col*(.03+.80*rim)+col*mix(vec3(1.),film,.16)*pl*uPlasma*(.16+.5*rim);
 c+=col*(gu+gp)*.5*gr*(.35+.65*rim+.25);
 if(uThr>0.){float x=ph*170./6.2831853;float id=floor(x);float j=(h1(id)-.5)*.7;float f=abs(fract(x)-.5-j);float a=max(fwidth(x),1e-4);a=min(a,.6);float l=clamp((.012+a-f)/a,0.,1.)*min(1.,.1/a+.12);float br=pow(h1(id+7.),3.);
  float beh=u<uNow?exp(-(uNow-u)*1.3):.05*exp(-(u-uNow)*1.5);c+=mix(vec3(1.,.72,.45),vec3(.6,.8,1.),h1(id+3.))*l*(.15+1.6*br)*beh*uThr*1.5;}
 if(uNowA>0.){float d=(u-uNow);c+=mix(col,vec3(1.,.95,.85),.6)*(exp(-d*d*2600.)*1.3+exp(-abs(d)*16.)*.16)*uNowA;}
 if(uFlash>-50.){float d=(p.z-uFlash);c+=vec3(.75,.88,1.)*exp(-d*d*220.)*2.5+vec3(.5,.7,1.)*exp(-abs(d)*7.)*.35;}
 if(uBend>0.){float k=.5+.5*sin(u*9.-uT*1.6);c+=vec3(1.,.62,.25)*pow(k,8.)*uBend*(.1+.5*rim);}
 return c*m;}
void main(){vec3 rd=ray(vUv),ro=uCam;vec3 S=vec3(0.);float al=0.;
 for(int i=0;i<5;i++){if(i>=uNs)break;float R=uR0[i];float a=rd.x*rd.x+rd.y*rd.y-uS*rd.z*rd.z,b=ro.x*rd.x+ro.y*rd.y-uS*ro.z*rd.z,c=ro.x*ro.x+ro.y*ro.y-uS*ro.z*ro.z-R*R;float D=b*b-a*c;
  vec3 col=i==0?uCol0:i==1?uCol1:i==2?uCol2:i==3?uCol3:uCol4;
  float hit=step(0.,D);float q=sqrt(max(D,0.));if(abs(a)<1e-5)a=1e-5;float t0=(-b-q)/a,t1=(-b+q)/a;
  vec3 c0=one(ro,rd,t0,R,uZ0[i],uZ1[i],uGrid[i],col),c1=one(ro,rd,t1,R,uZ0[i],uZ1[i],uGrid[i],col);
  S+=(c0*step(.01,t0)*smoothstep(.01,.12,t0)+c1*step(.01,t1)*smoothstep(.01,.12,t1))*hit*uAl[i];}
 o=vec4(S,0.);}`;
// ---------------- planet
SH.bake=HEAD+`in vec2 vUv;out vec4 o;const float PI=3.14159265;
float h(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p,int k){float a=.5,s=0.;for(int i=0;i<k;i++){s+=a*n(p);p=p*2.03+vec3(7.1,3.3,1.7);a*=.52;}return s;}
void main(){float lo=vUv.x*2.*PI,la=(vUv.y-.5)*PI;vec3 d=vec3(cos(la)*cos(lo),cos(la)*sin(lo),sin(la));
 vec3 w=vec3(fb(d*2.+3.,4),fb(d*2.+9.,4),fb(d*2.+15.,4))-.5;float ht=fb(d*2.1+w*1.3+20.,9);
 vec3 v=vec3(fb(d*3.+30.,5),fb(d*3.+40.,5),fb(d*3.+50.,5))-.5;float cl=fb(d*vec3(3.4,3.4,5.)+v*2.6+60.,9);float cl2=fb(d*14.+v*5.+80.,6);
 o=vec4(ht,smoothstep(.54,.84,cl+.18*(cl2-.5)),fb(d*9.+70.,7),n(d*160.)*n(d*60.));}`;
SH.planet=HEAD+COMMON+`in vec2 vUv;out vec4 o;uniform sampler2D uP;uniform vec3 uSun;uniform float uRot,uVis;uniform vec3 uPc;
vec2 sph(vec3 ro,vec3 rd,float R){float b=dot(ro,rd),c=dot(ro,ro)-R*R,D=b*b-c;if(D<0.)return vec2(1e9,-1e9);D=sqrt(D);return vec2(-b-D,-b+D);}
vec4 pt(vec3 n){float x=atan(n.y,n.x)/6.2831853+uRot;vec2 uv=vec2(x,asin(clamp(n.z,-1.,1.))/PI+.5);return textureLod(uP,fract(uv),0.);}
const float RA=1.028;
void main(){vec3 rd=ray(vUv),ro=uCam-uPc;vec2 g=sph(ro,rd,1.),a=sph(ro,rd,RA);if(a.y<0.||a.x>1e8){o=vec4(0);return;}
 vec3 col=vec3(0.);float op=0.;float t0=max(a.x,0.),t1=a.y;bool hit=g.x>0.&&g.x<1e8;
 if(hit){t1=g.x;vec3 n=normalize(ro+rd*g.x);vec4 T=pt(n);float mu=dot(n,uSun);
  vec2 q=vec2(atan(n.y,n.x),n.z)*9.;vec4 D=textureLod(uN,q,0.),D2=textureLod(uN,q*4.3,0.);
  float cl=clamp(T.g+(D.g-.5)*.45*smoothstep(.02,.4,T.g)+(D2.r-.5)*.22*smoothstep(.02,.5,T.g),0.,1.);
  vec3 e=normalize(vec3(-n.y,n.x,0.)),nn=cross(n,e);float cs=pt(normalize(n+uSun*.012)).g;
  float land=smoothstep(.50,.53,T.r+(D.r-.5)*.02);vec3 L=mix(vec3(.055,.085,.03),vec3(.23,.17,.10),smoothstep(.35,.62,T.b));L=mix(L,vec3(.42,.36,.28),smoothstep(.6,.72,T.r));L=mix(L,vec3(.75),smoothstep(.78,.92,abs(n.z)+T.b*.12-.05));L*=.7+.6*D.r;
  vec3 oc=vec3(.006,.022,.05);vec3 hh=normalize(uSun-rd);float rough=mix(260.,60.,T.b);float sp=pow(max(dot(n,normalize(hh+.02*vec3(D.r-.5,D.g-.5,D2.r-.5))),0.),rough)*4.;float fr=.02+.6*pow(1.-max(dot(n,-rd),0.),5.);
  vec3 s=mix(oc+vec3(1.,.82,.6)*sp*(1.-cl)*(.4+fr*2.),L,land);float day=smoothstep(-.06,.35,mu);vec3 sun=mix(vec3(1.5,.45,.12),vec3(1.5,1.42,1.3),smoothstep(-.02,.35,mu))*day*1.25;
  s*=1.-.6*cs*(1.-cl);s=mix(s,vec3(.82)*(.72+.45*(cl-cs)+.25*cl),smoothstep(.05,.75,cl));col=s*sun*max(mu*.9+.12,.0);
  float nt=smoothstep(.03,-.14,mu);col+=vec3(1.,.62,.28)*nt*land*smoothstep(.36,.6,T.a)*(1.-cl)*smoothstep(.62,1.05,textureLod(uN,q*7.3,0.).g*.65+D2.g*.5)*(.3+1.4*step(.55,textureLod(uN,q*19.,0.).r))*1.5;col+=vec3(.002,.004,.009)*(.4+cl);op=1.;}
 const int N=14;float dt=(t1-t0)/float(N);float mu0=hit?dot(normalize(ro+rd*g.x),uSun):0.;float od=0.;vec3 I=vec3(0.),Ro=vec3(0.);float c=dot(rd,uSun);float j=h1(dot(gl_FragCoord.xy,vec2(.7,1.9)));
 float phR=.75*(1.+c*c),phM=.12*(1.-.6)/pow(1.+.58-1.5*c,1.5);const vec3 bR=vec3(5.8,13.5,33.1)*1.25;const float bM=9.;
 for(int i=0;i<N;i++){vec3 p=ro+rd*(t0+(float(i)+j)*dt);float r=length(p),hgt=(r-1.)/.0065;float d=exp(-max(hgt,0.));od+=d*dt;float ms=dot(p/r,uSun);
  float sh=smoothstep(-.10,.02,ms+sqrt(max(0.,1.-1./(r*r)))*.95);float so=d*.0065/(max(ms,0.)+.11*exp(-abs(ms)*6.)+.012)*1.;
  vec3 tr=exp(-(bR+bM)*(so*1.+od)*1.);I+=d*dt*tr*sh;}
 vec3 sky=I*(bR*phR+vec3(bM)*phM)*2.3;vec3 ex=exp(-(bR+bM)*od*.9);col=col*mix(vec3(1.),ex,.7)+sky*(hit?mix(mix(.20,.38,smoothstep(.5,.0,mu0)),1.,pow(1.-max(dot(normalize(ro+rd*g.x),-rd),0.),7.)):1.);float ao=1.-exp(-od*22.);op=max(op,clamp(ao,0.,1.));
 o=vec4(col*uVis,op*uVis);}`;
// ---------------- spiral galaxy: slab march with dust
SH.gal=HEAD+COMMON+`in vec2 vUv;out vec4 o;uniform mat3 uR;uniform vec3 uP0;uniform float uGr,uGA;
void main(){vec3 rd=transpose(uR)*ray(vUv),ro=transpose(uR)*(uCam-uP0);const float HH=.055;float ta=(HH-ro.z)/rd.z,tb=(-HH-ro.z)/rd.z;float t0=max(min(ta,tb),0.),t1=max(ta,tb);if(t1<=0.){o=vec4(0);return;}
 t1=min(t1,t0+3.);float j=h1(dot(gl_FragCoord.xy,vec2(.71,1.93))+uT);const int N=16;float dt=(t1-t0)/float(N);vec3 S=vec3(0.),Tr=vec3(1.);
 for(int i=0;i<N;i++){vec3 p=ro+rd*(t0+(float(i)+j)*dt);float r=length(p.xy);if(r>1.35)continue;float th=atan(p.y,p.x)-uGr/(r+.3)*.6;
  float sp=th*2.-6.4*log(r+.06);float arm=pow(.5+.5*cos(sp),2.2);float arm2=pow(.5+.5*cos(sp-.75),7.);
  vec2 c=vec2(cos(th),sin(th))*r;float n1=textureLod(uN,c*.42+.3,0.).r,n2=textureLod(uN,c*1.35+.1,0.).g,n3=textureLod(uN,c*1.1+.6,0.).b,n4=textureLod(uN,c*4.,0.).r;
  float ez=exp(-abs(p.z)*(95.-62.*exp(-r*5.))),ed=exp(-abs(p.z)*190.);float disc=exp(-r*3.3)*smoothstep(1.3,.75,r+.25*(n1-.5));
  float bul=exp(-length(p*vec3(1.,1.,1.7))*15.)*3.4;float cl=arm*(.35+1.5*n2*n2)*(.5+n4);
  vec3 em=vec3(1.,.80,.56)*disc*(.35+.35*n1)*ez*3.6+vec3(.46,.66,1.)*disc*cl*ez*11.*smoothstep(.05,.25,r)+vec3(1.,.28,.36)*disc*pow(n4*n2,3.)*arm*ez*46.*smoothstep(.1,.3,r)+vec3(1.,.76,.48)*bul;
  float du=disc*ed*smoothstep(.05,.16,r)*(arm2*2.6+.3)*(n3*1.4+n2*.6)*smoothstep(.2,.7,n3+n4*.4)*110.;
  vec3 ab=exp(-du*dt*vec3(.75,1.05,1.5)*2.);S+=Tr*em*dt*5.;Tr*=ab;}
 o=vec4(S*uGA,(1.-dot(Tr,vec3(.333)))*uGA);}`;
// ---------------- ship (signed-distance geometry, metal shading)
SH.ship=HEAD+COMMON+`in vec2 vUv;out vec4 o;uniform mat3 uSR;uniform vec3 uSP;uniform float uSc,uEng,uSV;uniform vec3 uKey,uKeyC,uFil,uFilC;
float bx(vec3 p,vec3 b,float r){vec3 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r;}
float cy(vec3 p,float r,float h,float e){vec2 d=vec2(length(p.yz)-r+e,abs(p.x)-h+e);return min(max(d.x,d.y),0.)+length(max(d,0.))-e;}
float cn(vec3 p,float r1,float r2,float h){vec2 q=vec2(length(p.yz),p.x);vec2 k1=vec2(r2,h),k2=vec2(r2-r1,2.*h);vec2 ca=vec2(q.x-min(q.x,(q.y<0.)?r1:r2),abs(q.y)-h);vec2 cb=q-k1+k2*clamp(dot(k1-q,k2)/dot(k2,k2),0.,1.);float s=(cb.x<0.&&ca.y<0.)?-1.:1.;return s*sqrt(min(dot(ca,ca),dot(cb,cb)));}
vec2 mn(vec2 a,vec2 b){return a.x<b.x?a:b;}
vec2 map(vec3 p){vec3 y=vec3(p.x,abs(p.y),p.z),q=vec3(p.x,abs(p.y),abs(p.z));
 float an=atan(p.z,p.y);float rib=.004*smoothstep(.8,1.,cos(p.x*62.))+.004*smoothstep(.9,1.,cos(an*8.));
 vec2 d=vec2(cy(p-vec3(-.05,0,0),.17,.42,.02)-rib,1.);
 d=mn(d,vec2(cn(p-vec3(.49,0,0),.17,.115,.12),1.));
 d=mn(d,vec2(length((p-vec3(.61,0,0))*vec3(.8,1.,1.))-.118,2.));
 d=mn(d,vec2(cy(p-vec3(.40,0,0),.183,.014,.004),3.));d=mn(d,vec2(cy(p-vec3(-.36,0,0),.186,.02,.004),3.));d=mn(d,vec2(cy(p-vec3(.02,0,0),.181,.01,.003),3.));
 d=mn(d,vec2(bx(p-vec3(-.02,0,.185),vec3(.22,.045,.03),.01)-.002*step(.7,sin(p.x*110.)),3.));
 vec3 t=q-vec3(-.17,.165,.165);d=mn(d,vec2(length(vec3(max(abs(t.x)-.17,0.),t.yz))-.06,4.));
 d=mn(d,vec2(bx(p-vec3(-.57,0,0),vec3(.09,.125,.125),.02)-.003*step(.6,sin(p.x*140.)),3.));
 vec3 e=vec3(p.x+.73,q.y-.075,q.z-.075);float nz=max(cn(e,.085,.036,.085),-cn(e+vec3(.02,0,0),.078,.03,.085));d=mn(d,vec2(nz,5.));
 float arm=bx(y-vec3(-.12,.3,0),vec3(.012,.17,.012),.003);d=mn(d,vec2(arm,3.));
 vec3 w=y-vec3(-.12,.78,0);float pn=bx(w,vec3(.20,.36,.006),.003);d=mn(d,vec2(pn,6.));d=mn(d,vec2(bx(w,vec3(.012,.37,.013),.003),3.));
 vec3 a=p-vec3(.2,0,.27);float dish=max(abs(length(a-vec3(0,0,.09))-.1)-.003,a.z-.035);d=mn(d,vec2(dish,1.));d=mn(d,vec2(cy(a.zyx+vec3(.05,0,0),.006,.055,.002),3.));
 return d;}
vec3 nrm(vec3 p){vec2 e=vec2(.0012,-.0012);return normalize(e.xyy*map(p+e.xyy).x+e.yyx*map(p+e.yyx).x+e.yxy*map(p+e.yxy).x+e.xxx*map(p+e.xxx).x);}
void main(){vec3 wd=ray(vUv);vec3 rd=transpose(uSR)*wd,ro=transpose(uSR)*(uCam-uSP)/uSc;float b=dot(ro,rd),c=dot(ro,ro)-1.44,D=b*b-c;if(D<0.){o=vec4(0);return;}
 float t=max(-b-sqrt(D),0.),te=-b+sqrt(D);if(te<0.){o=vec4(0);return;}float pxl=1.2/(uF*uRes.y*.5);vec2 h;bool hit=false;float md=1e9;
 for(int i=0;i<90;i++){h=map(ro+rd*t);md=min(md,h.x/(t*pxl));if(h.x<max(t*pxl*.35,.0004)){hit=true;break;}t+=h.x*.85;if(t>te)break;}
 vec3 col=vec3(0.);float al=0.;vec3 K=transpose(uSR)*uKey,FL=transpose(uSR)*uFil;
 if(hit){vec3 p=ro+rd*t,n=nrm(p);float id=h.y;vec3 al0=vec3(.52,.53,.55);float me=.55,ro1=.42;float an=atan(p.z,p.y);
  vec2 uv=id==6.?p.xy:vec2(p.x,an*.17);vec4 T=textureLod(uN,uv*1.7,0.),T2=textureLod(uN,uv*6.,0.);
  vec2 pc=floor(uv*vec2(14.,26.));float pr=h1(pc.x*3.1+pc.y*17.7);
  if(id==1.){al0=vec3(.66,.67,.69)*(.72+.3*pr);ro1=.38+.25*T.r;}if(id==2.){al0=vec3(.025);me=.1;ro1=.08;}if(id==3.){al0=vec3(.17,.175,.19)*(.7+.6*pr);ro1=.5;me=.8;}
  if(id==4.){al0=vec3(.80,.62,.33)*(.8+.3*T.r);me=1.;ro1=.24+.2*T2.r;n=normalize(n+(vec3(T2.r,T2.g,T.g)-.5)*.35);}if(id==5.){al0=vec3(.30,.26,.24)*(.6+.8*T.r);me=.95;ro1=.35;}
  if(id==6.){vec2 g=abs(fract(uv*vec2(15.,15.))-.5);float l=smoothstep(.47,.5,max(g.x,g.y));al0=mix(vec3(.012,.018,.05),vec3(.35,.33,.3),l);me=.6;ro1=.16+.1*T.r;}
  al0*=.82+.28*T.g*T2.g*1.6;
  float ao=1.;for(int i=1;i<=3;i++){float e=.035*float(i);ao-=(e-map(p+n*e).x)*5./float(i);}ao=clamp(ao,.08,1.);
  float s=1.,q=.012;for(int i=0;i<18;i++){float m=map(p+K*q).x;s=min(s,10.*m/q);q+=clamp(m,.02,.12);if(s<.01||q>1.5)break;}s=clamp(s,0.,1.);
  vec3 v=-rd,H=normalize(K+v);float nl=max(dot(n,K),0.),nv=max(dot(n,v),.02),nh=max(dot(n,H),0.),a2=pow(ro1,4.);float dn=nh*nh*(a2-1.)+1.;float G=1./(mix(nl,1.,ro1*.5)*mix(nv,1.,ro1*.5)*4.+.05);
  vec3 F0=mix(vec3(.04),al0,me);vec3 F=F0+(1.-F0)*pow(1.-max(dot(H,v),0.),5.);vec3 dif=al0*(1.-me)*.95+al0*.12;
  col+=(dif/PI*3.+a2/(PI*dn*dn)*G*F)*nl*s*uKeyC;
  vec3 r=reflect(rd,n);float f1=.5+.5*dot(n,FL),f2=pow(.5+.5*dot(r,FL),mix(16.,2.,ro1));col+=uFilC*(dif*f1*f1+F*f2*1.1)*ao;col+=vec3(.006,.008,.013)*(dif+F*.6)*ao*2.;
  if(id==2.){float w=smoothstep(.75,.85,cos(an*6.))*smoothstep(.585,.6,p.x)*smoothstep(.70,.68,p.x);col+=vec3(1.,.72,.38)*w*2.2;}
  if(id==1.){float w=step(.93,h1(pc.x*7.3+pc.y*3.7))*step(abs(p.x),.36);vec2 f=abs(fract(uv*vec2(14.,26.))-.5);col+=vec3(1.,.75,.42)*w*step(max(f.x*1.3,f.y),.22)*1.5;}
  if(id==5.){vec2 qa=vec2(p.y-.075*sign(p.y),p.z-.075*sign(p.z));float w=step(dot(qa,n.yz),-.0005);col+=vec3(.35,.6,1.)*uEng*2.6*w*smoothstep(-.84,-.66,p.x);}
  al=1.;}
 // engine plume and beacon
 if(uEng>.001){vec3 E=vec3(0.);for(int i=0;i<14;i++){float s1=mix(max(-b-sqrt(D),0.),hit?t:te,(float(i)+h1(gl_FragCoord.x*.37+gl_FragCoord.y*.91+uT))/14.);vec3 p=ro+rd*s1;float x=-(p.x+.80);if(x>0.){float r2=dot(vec2(abs(p.y)-.075,abs(p.z)-.075),vec2(abs(p.y)-.075,abs(p.z)-.075));float w=.03+.10*x;E+=vec3(.35,.6,1.)*exp(-r2/(w*w))*exp(-x*9.)*smoothstep(.38,.18,x)*2.4;}}col+=E*uEng*.55;}
 float bl=pow(max(0.,sin(uT*2.4)),40.);vec3 bp=vec3(-.12,1.15,.0);for(int k=0;k<2;k++){vec3 d=(k==0?bp:bp*vec3(1,-1,1))-ro;float dd=length(d-rd*dot(d,rd));col+=(k==0?vec3(1.,.12,.06):vec3(.2,1.,.4))*exp(-dd*dd*2600.)*bl*5.;}
 if(!hit){al=clamp(1.-md,0.,1.)*.6;}
 o=vec4(col*uSV,al*uSV);}`;
// ---------------- post
SH.down=HEAD+`in vec2 vUv;out vec4 o;uniform sampler2D uTx;uniform vec2 uPx;uniform float uK;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 d=vec2(i%2==0?-1.:1.,i<2?-1.:1.)*uPx;vec3 s=texture(uTx,vUv+d).rgb;if(uK>0.){float l=max(s.r,max(s.g,s.b));s*=smoothstep(.0,1.4,l)*1.;s=min(s,vec3(14.));}c+=s;}o=vec4(c*.25,1);}`;
SH.blur=HEAD+`in vec2 vUv;out vec4 o;uniform sampler2D uTx;uniform vec2 uPx;void main(){vec3 c=texture(uTx,vUv).rgb*.2;float w=.2;for(int i=1;i<7;i++){float g=.2*exp(-float(i*i)/11.);c+=(texture(uTx,vUv+uPx*float(i)).rgb+texture(uTx,vUv-uPx*float(i)).rgb)*g;w+=2.*g;}o=vec4(c/w,1);}`;
SH.add=HEAD+`in vec2 vUv;out vec4 o;uniform sampler2D uTx;uniform float uK;void main(){vec4 t=texture(uTx,vec2(vUv.x,1.-vUv.y));o=vec4(t.rgb*t.rgb*uK+t.rgb*uK*.25,t.a*.0);}`;
SH.post=HEAD+COMMON+`in vec2 vUv;out vec4 o;uniform sampler2D uTx,uB1,uB2,uB3,uB4,uSt,uOv,uCp;uniform float uFade,uExp,uSeed,uBar,uCpA;uniform vec4 uSc0,uSc1;uniform vec2 uScA;
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){vec2 px=vUv*vec2(1920.,1080.);float y=(px.y-uBar)/816.;vec3 c=vec3(0.);
 if(y>=0.&&y<=1.){vec2 u=vec2(vUv.x,y);vec2 q=u-.5;float r2=dot(q*vec2(1.,.55),q*vec2(1.,.55));vec2 ca=q*r2*.006;
  c=vec3(texture(uTx,u+ca).r,texture(uTx,u).g,texture(uTx,u-ca).b);
  vec3 bl=texture(uB1,u).rgb*.10+texture(uB2,u).rgb*.12+texture(uB3,u).rgb*.13+texture(uB4,u).rgb*.12;c=c*.92+bl;c+=texture(uSt,u).rgb*vec3(.45,.65,1.)*.10;
  vec2 d0=(u-uSc0.xy)/uSc0.zw,d1=(u-uSc1.xy)/uSc1.zw;c*=1.-uScA.x*exp(-pow(dot(d0,d0),2.)*.7);c*=1.-uScA.y*exp(-pow(dot(d1,d1),2.)*.7);
  c*=uExp;c*=1.-.75*r2*1.7;c=pow(aces(c),vec3(1./2.2));
  vec4 t=texture(uOv,vec2(u.x,1.-u.y));c=c*(1.-t.a)+t.rgb;
  c*=uFade;float l=dot(c,vec3(.3,.6,.1));vec2 gp=px/1024.*1.15+vec2(h1(uSeed),h1(uSeed+3.));float g=texture(uN,gp*3.1).r+texture(uN,gp.yx*4.7+.3).g-1.;float w=h1(dot(floor(px),vec2(1.271,3.117))+uSeed*1.7)-.5;c+=(g*.012+w*.028)*(.35+.65*sqrt(clamp(l*(1.-l)*4.,0.,1.)))*uFade;}
 vec4 k=texture(uCp,vec2(vUv.x,1.-vUv.y))*uCpA;c=c*(1.-k.a)+k.rgb;o=vec4(c,1.);}`;
