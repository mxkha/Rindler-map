// shaders for film 2: everything is seen through the cabin window
const LIB=COMMON+`
uniform highp sampler3D uN3;
vec3 h3(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.xxy+p.yxx)*p.zyx);}
float dth(){return fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))+uT*7.31);}
vec3 bbc(float t){ // colour of a glowing body, t=1 about 6500 K
 t=max(t,.02);vec3 c=vec3(1.,.60*pow(t,.55)*1.52,.95*pow(max(t-.22,0.),.9)*1.18);if(t>1.)c*=vec3(pow(t,-.55),pow(t,-.28),1.);return min(c,vec3(1.35));}
vec3 stl(vec3 d,float N,float th,float sz){vec3 a=abs(d);vec3 q;float f;if(a.x>a.y&&a.x>a.z){q=d.yzx;f=1.;}else if(a.y>a.z){q=d.zxy;f=3.;}else{q=d;f=5.;}f+=step(0.,q.z);
 vec2 u=q.xy/abs(q.z)*N;vec2 i=floor(u);vec3 h=h3(vec3(i+200.,f*17.));if(h.z>th)return vec3(0.);vec3 g=h3(vec3(i.yx+91.,f*31.));vec2 c=i+.15+.7*h.xy;float r=length(u-c)/N;float m=pow(g.x+.004,-.9)*.02+.02;m=min(m,2.6);
 float s=sz*(1.+.5*sqrt(m));return bbc(.5+1.3*g.y*g.y)*m*(exp(-r*r/(s*s))+.025*exp(-r/(s*2.6)));}
vec3 band(vec3 d){vec3 q=vec3(d.x,d.y*.82+d.z*.57,-d.y*.57+d.z*.82);float b=exp(-pow(abs(q.z+.1*sin(q.x*3.))*3.2,1.6));vec2 a=vec2(atan(q.y,q.x)/6.2831853,q.z*.35);
 float n=textureLod(uN,a*2.+.1,0.).r,m=textureLod(uN,a*5.+.4,0.).g,k=textureLod(uN,a*vec2(3.,4.)+.7,0.).b;float g=b*(.35+.9*n*n)*(.6+.6*m);float du=smoothstep(.25,.85,k*.8+m*.5)*b;
 vec3 c=mix(vec3(.10,.13,.22),vec3(.42,.30,.22),n*b)*g*.20;c*=1.-.78*du;c+=vec3(.05,.02,.05)*pow(m,4.)*b*.15;return c+vec3(.0012,.0017,.0034);}
vec3 skyc(vec3 d){float s=.95/(uRes.y*uF*.5)*1.0;return band(d)*.8+stl(d,38.,.55,s*1.15)*1.5+stl(d.zxy*vec3(1,-1,1),95.,.6,s)*.55;}
float maskd(vec2 v);
`;
const S2={};
S2.sky=HEAD+LIB+`in vec2 vUv;out vec4 o;uniform float uSky,uKill;uniform vec3 uTint;void main(){vec3 d=ray(vUv);float k=uKill>0.?step(uKill,h3(floor(d*3.5+9.)+3.).x):1.;o=vec4(skyc(d)*uSky*uTint*k,1.);}`;
// ---- black hole: exact Schwarzschild light paths, valid outside and inside the horizon (falling-frame coordinates, r_s=1)
S2.bh=HEAD+LIB+`in vec2 vUv;out vec4 o;uniform float uBr,uBv,uDisc,uSky,uSpin,uGlow;uniform vec3 uE;uniform vec2 uRd;uniform float uDl,uFq;
void main(){vec3 d=ray(vUv);float r=uBr,be=sqrt(1./r);float cs=clamp(dot(d,uE),-.99999,.99999);vec3 e2=normalize(d-uE*cs+1e-7);
 float v=min(uBv,.985);float c=(cs-v)/(1.-v*cs);float s=sqrt(max(1.-c*c,1e-9));float gam=1./sqrt(1.-v*v);
 float E=1.+be*c;if(E<=0.){o=vec4(0.,0.,0.,1.);return;}float gz=gam*(1.+v*c)/max(E,1e-4);float b=r*s/max(E,1e-4);
 float u=1./r,w=-(be+c)/(r*s);float ph=0.;vec3 S=vec3(0.);float Tr=1.;float z0=uE.z;bool cap=false,esc=false;float pz=z0,pu=u;
 for(int i=0;i<150;i++){float h=clamp(.09/(1.+u*1.1),.018,.09);h=min(h,.35*max(u,.02)/max(abs(w),1e-3)+.004);
  float a0=-u+1.5*u*u;float wm=w+a0*h*.5;float un=u+wm*h;float a1=-un+1.5*un*un;float wn=wm+a1*h*.5;ph+=h;
  if(un<=.0015){float k=clamp(u/(u-un+1e-9),0.,1.);float ah=a0*h*h;k-=(u+w*h*k+.5*ah*k*k)/(w*h+ah*k-1e-9);k=clamp(k,0.,1.);ph-=h*(1.-k);u=0.;w=wn;esc=true;break;}
  float z=z0*cos(ph)+e2.z*sin(ph);
  if(z*pz<0.&&uDisc>0.){float pc=atan(-z0,e2.z);float p0=ph-h;float k=clamp((pc-p0-floor((pc-p0)/PI)*PI)/h,0.,1.);float k2=k*k,k3=k2*k;float uu=u*(2.*k3-3.*k2+1.)+w*h*(k3-2.*k2+k)+un*(3.*k2-2.*k3)+wn*h*(k3-k2);float R=1./uu;
   if(R>uRd.x&&R<uRd.y){float p1=ph-h*(1.-k);vec3 P=uE*cos(p1)+e2*sin(p1);float Om=sqrt(.5/(R*R*R));float az=atan(P.y,P.x)-Om*uSpin;
    float lr=log(R);float tx=az/6.2831853;float n1=textureLod(uN,vec2(tx*2.+lr*.35,lr*.9*mix(1.,uFq,.6)),1.+uDl).r,n2=textureLod(uN,vec2(tx*4.+lr*1.2,lr*3.4*uFq),uDl).g,n3=textureLod(uN,vec2(tx*9.+lr*3.,lr*7.*uFq),uDl+.5).b,n4=textureLod(uN,vec2(tx*3.,lr*15.*uFq),uDl).r;
    if(uFq<1.){float A=az;float q1=lr+.05*sin(A*2.+lr*3.)+.02*sin(A*5.-lr*9.);
     n1=.5+.22*sin(q1*9.+A)+.16*sin(q1*17.-A*2.+1.);n2=.42+.2*sin(q1*31.+A+.7)+.16*sin(q1*47.-A*3.+2.);
     n4=.45+.2*sin(q1*73.+A*2.)+.16*sin(q1*101.-A+1.3)+.10*sin(q1*139.+A*3.);n3=.45+.25*sin(A*3.+lr*14.)*sin(A*7.-lr*5.);}
    float ed=smoothstep(uRd.x,uRd.x*1.12,R)*smoothstep(uRd.y,uRd.y*.45,R);float den=ed*clamp(.25+1.5*pow(n1*.45+n2*.35+n4*.3,2.6)*1.6+.5*n3*n2,0.,2.2);
    float Lz=-b*cross(uE,e2).z;float g=sqrt(max(1.-1.5/R,.02))/max(1.-Om*Lz,.08)*gz;g=min(g,3.2);
    float T=1.02*pow(uRd.x/R,.80)*g;float I=pow(uRd.x/R,1.75)*pow(g,2.9)*1.55;vec3 em=bbc(T)*I*den;
    float op=clamp(den*1.15,0.,.93);S+=Tr*em*uDisc;Tr*=1.-op;}}
  pz=z;u=un;w=wn;if(u>40.){cap=true;break;}}
 if(esc){vec3 er=uE*cos(ph)+e2*sin(ph);float G=min(gz,2.4);vec3 st=skyc(er)*uSky;float l=dot(st,vec3(.33));st*=mix(vec3(1.4,.8,.45),vec3(.75,.95,1.35),smoothstep(.55,1.6,G))*pow(G,1.7);S+=Tr*st;}
 o=vec4(S,1.);}`;
// ---- hot plasma, from the first second to the clearing of the fog
S2.bang=HEAD+LIB+`in vec2 vUv;out vec4 o;uniform float uZ_,uTmp,uFog,uCl,uGn,uBoil;
float dn(vec3 p,out float r2){vec3 w=texture(uN3,p*.045+vec3(0.,0.,uBoil*.012)).rgr-.5;vec3 q=p*.105+w*.34;vec2 a=texture(uN3,q).rg;vec2 b=texture(uN3,q*2.7+w*.25-uBoil*.03).rg;r2=b.g*.6+a.g*.4;return a.r*.62+b.r*.28+a.g*b.g*.35;}
void main(){vec3 rd=ray(vUv),ro=uCam;vec3 S=vec3(0.);float Tr=1.;float j=dth();const int N=60;float s=.25+.07*j;
 for(int i=0;i<N;i++){vec3 p=ro+rd*s;float q;float d=dn(p,q);float x=smoothstep(.44,.98,d);float ds=.062+s*.040;float T=uTmp*(.42+1.05*x*x+.35*q*x);
  vec3 bc=bbc(T);vec3 em=bc*bc*pow(T/uTmp,3.0)*(.05+1.5*x*x*(.25+q))*.42;float al=1.-exp(-(uFog*(.12+3.4*x))*ds);S+=Tr*em*al;Tr*=1.-al;s+=ds;if(Tr<.01)break;}
 vec3 q=rd*2.2;float an=texture(uN3,q*.9+.3).r*.5+texture(uN3,q*2.1).r*.35+texture(uN3,q*4.3).r*.2;vec3 cm=bbc(uCl)*bbc(uCl)*(.10+1.5*pow(an,3.2));S+=Tr*cm*uGn;
 o=vec4(S*1.,1.);}`;
// ---- star-forming cloud lit from inside
S2.neb=HEAD+LIB+`in vec2 vUv;out vec4 o;uniform float uS1[4];uniform vec3 uSp0,uSp1,uSp2,uSp3;uniform float uDen,uAmb;
float den(vec3 p){vec3 w=texture(uN3,p*.13).rgr-.5;vec2 a=texture(uN3,p*.17+w*.35).rg;float f=a.r*.7+a.g*.34;f-=.60+.075*length(p*vec3(.5,.9,1.1));if(f<-.1)return 0.;vec2 b=texture(uN3,p*.62+w*.5).rg,c=texture(uN3,p*1.9).rg;return clamp((f+(b.g-.4)*.34+(c.r-.5)*.17)*2.9,0.,1.5);}
void main(){vec3 rd=ray(vUv),ro=uCam;vec3 S=vec3(0.);vec3 Tr=vec3(1.);float s=.5+.16*dth();vec3 sp[4];sp[0]=uSp0;sp[1]=uSp1;sp[2]=uSp2;sp[3]=uSp3;
 for(int i=0;i<52;i++){vec3 p=ro+rd*s;float ds=.11+s*.012;float d=den(p)*uDen;if(d>.004){vec3 L=vec3(0.);for(int k=0;k<4;k++){if(uS1[k]<=.001)continue;vec3 l=sp[k]-p;float r2=dot(l,l);float r=sqrt(r2);float sh=0.;sh+=den(p+l/r*min(r*.5,.18))+den(p+l/r*min(r*.7,.5));float t=exp(-sh*1.25);
   vec3 hc=mix(vec3(.60,.80,1.25),vec3(1.05,.40,.34),smoothstep(.35,1.9,r)*.80);L+=hc*uS1[k]*t/(r2+.10);}
   vec3 e=exp(-d*ds*vec3(2.5,3.1,3.7));S+=Tr*(1.-e)*(L*.20+uAmb*vec3(.10,.13,.22));Tr*=e;if(Tr.r<.02)break;}s+=ds;if(s>8.5)break;}
 S+=Tr*skyc(rd)*uAmb*.6;
 for(int k=0;k<4;k++){vec3 d=sp[k]-ro;float z=dot(d,rd);if(z<=0.||uS1[k]<=.001)continue;float q=length(d-rd*z)/z;float vis=1.;float tt=0.;for(int i=1;i<9;i++)tt+=den(ro+d*(float(i)/9.))*uDen;vis=exp(-tt*.55);
  vec2 c=vec2(dot(d,uX),dot(d,uY))/dot(d,uZ)-vec2(dot(rd,uX),dot(rd,uY))/dot(rd,uZ);float sp4=exp(-abs(c.x)*650.)*exp(-abs(c.y)*22.)+exp(-abs(c.y)*650.)*exp(-abs(c.x)*22.);
  S+=vec3(.72,.86,1.25)*uS1[k]*vis*(20.*exp(-q*q*90000.)+.35*exp(-q*60.)+.7*sp4);}
 o=vec4(S,1.);}`;
// ---- a bridge between two skies (light paths in an Ellis throat of radius uA_)
S2.worm=HEAD+LIB+`in vec2 vUv;out vec4 o;uniform float uL0,uA_,uFl;uniform vec3 uE;
void main(){vec3 d=ray(vUv);float a=max(uA_,.001);float cs=clamp(dot(d,uE),-.99999,.99999);vec3 e2=normalize(d-uE*cs+1e-7);float r=sqrt(uL0*uL0+a*a);float b=r*sqrt(max(1.-cs*cs,1e-9));float l=uL0,p=cs,ph=0.;float mr=r;
 for(int i=0;i<90;i++){float rr=l*l+a*a;float h=.05*(a*.6+abs(l)*.9+.01);float pm=p+h*.5*b*b*l/(rr*rr);float lm=l+h*.5*p;float r2=lm*lm+a*a;ph+=h*b/r2;l+=h*pm;rr=l*l+a*a;p=pm+h*.5*b*b*l/(rr*rr);mr=min(mr,sqrt(rr));if(abs(l)>40.)break;}
 float R=sqrt(l*l+a*a);vec3 er=uE*cos(ph)+e2*sin(ph),ef=-uE*sin(ph)+e2*cos(ph);vec3 D=normalize(er*(l>0.?p:-p)+ef*b/R);vec3 c;
 if(l>0.)c=skyc(D);else{vec3 q=vec3(-D.y,D.z,D.x);float n1=texture(uN3,q*.16+.2).r,n2=texture(uN3,q*.42+.6).g;vec3 neb=mix(vec3(.10,.22,.42),vec3(1.05,.52,.22),smoothstep(.35,.75,n1))*pow(n1*.7+n2*.55,3.6)*.62;c=neb+skyc(q)*2.4;
  float su=max(dot(D,normalize(vec3(-.95,.10,.18))),0.);c+=vec3(1.,.88,.68)*(6.*smoothstep(.99955,.9998,su)+.55*exp((su-1.)*70.)+.25*exp((su-1.)*9.));}
 float ed=exp(-abs(b/a-1.)*26.);c+=vec3(.7,.85,1.25)*ed*uFl*step(.004,a);o=vec4(c,1.);}`;
// ---- glowing block of space: brightness = density x path length
S2.box=HEAD+LIB+`in vec2 vUv;out vec4 o;uniform vec3 uBc;uniform float uBs,uBd;uniform vec3 uBcol;void main(){vec3 rd=ray(vUv),ro=uCam-uBc;vec3 m=1./rd,n=m*ro,k=abs(m)*uBs;vec3 a=-n-k,b=-n+k;float t0=max(max(a.x,a.y),a.z),t1=min(min(b.x,b.y),b.z);if(t1<max(t0,0.)){o=vec4(0.);return;}t0=max(t0,0.);
 float s=0.;for(int i=0;i<10;i++){vec3 p=ro+rd*mix(t0,t1,(float(i)+dth())/10.);s+=.75+.5*texture(uN3,(p+uBc)*.22+uT*.01).r;}s*=(t1-t0)/10.;o=vec4(uBcol*s*uBd,0.);}`;
// ---- points: comoving galaxies (0), forming web (1), sparks (2)
S2.pV=HEAD+`in vec4 aA,aB;uniform int uMode;uniform float uSize,uGain,uA0,uA1,uA2;uniform vec3 uP0;out vec4 vC;out vec4 vS;out float vP;
vec3 bb(float t){return mix(mix(vec3(1.,.55,.3),vec3(1.,.9,.78),clamp(t*2.,0.,1.)),vec3(.62,.76,1.),clamp(t*2.-1.,0.,1.));}
void main(){vec3 P;float sz,b;vC=vec4(bb(aB.x),1.);vS=vec4(0.,aB.yzw);
 if(uMode==0){P=aA.xyz*uA0+uP0;vec3 d=P-uCam;float D=length(d);b=smoothstep(uA1,uA1*.55,D)*uA2;sz=uSize*aA.w;vS.x=1.;float z=clamp(D/uA1,0.,1.);vC.rgb*=mix(vec3(1.),vec3(1.1,.62,.34),z*.8);}
 else if(uMode==1){vec3 q=aA.xyz+aB.xyz*uA0;P=fract((q-uCam)*.5+.5)*2.-1.+uCam;float D=length(P-uCam);b=smoothstep(.95,.35,D)*smoothstep(.03,.20,D)*uA2;sz=uSize*(.6+aA.w);float dd=clamp(.5+.32*aB.w,0.,1.);vC.rgb=mix(vec3(.20,.36,.95),vec3(1.,.70,.40),dd*dd)*(.10+1.9*dd*dd*dd);}
 else{P=aA.xyz;P=fract((P-uCam)*.5+.5)*2.-1.+uCam;float D=length(P-uCam);float ph=fract(aB.y+uT*(.5+aB.z)*uA1);b=smoothstep(1.,.3,D)*exp(-ph*7.)*uA2*step(aB.w,uA0);sz=uSize;vC.rgb=mix(vec3(.6,.8,1.4),vec3(1.4,1.1,.7),aB.x);}
 vec3 d=P-uCam;float z=dot(d,uZ);if(z<=.004||b<=.0005){gl_Position=vec4(2,2,2,1);gl_PointSize=0.;return;}
 gl_Position=vec4(vec2(dot(d,uX)*uRes.y/uRes.x,dot(d,uY))*uF/z,0,1);float px=sz*uF*uRes.y*.5/z;float mn=1.5;if(px<mn){b*=px*px/(mn*mn);px=mn;}if(vS.x>.5&&px<5.)vS.x=0.;px=min(px,vS.x>.5?760.:9.);vP=px;gl_PointSize=px*(vS.x>.5?1.:2.4);vC.a=b*uGain;}`;
S2.pF=`#version 300 es
precision highp float;in vec4 vC,vS;in float vP;out vec4 o;uniform sampler2D uN;void main(){vec2 p=gl_PointCoord*2.-1.;float r=length(p);if(r>1.)discard;vec3 c=vC.rgb;
if(vS.x<.5){o=vec4(c*exp(-r*r*7.)*vC.a,0.);return;}
float a=vS.y*6.283;p=mat2(cos(a),-sin(a),sin(a),cos(a))*p;float inc=mix(.16,1.,vS.z);p.y/=inc;float q=length(p);if(q>1.2){discard;}float th=atan(p.y,p.x);float sp=step(.28,vS.w);float lod=clamp(log2(300./vP),0.,5.);
vec2 nu=p*.23+vS.yz*3.;float n1=textureLod(uN,nu,lod).r,n2=textureLod(uN,nu*3.1,lod).g,n3=textureLod(uN,nu*2.,lod).b;
float wd=mix(3.4,6.,vS.y);float ph=2.*th-wd*log(q+.05)+vS.y*9.+(n1-.5)*1.6;float arm=pow(.5+.5*cos(ph),1.8),du=pow(.5+.5*cos(ph-.9),4.);
float disc=exp(-q*4.4)*smoothstep(1.15,.5,q+.3*(n1-.5));float bul=exp(-q*q*90.)*2.2+exp(-q*13.)*1.1;
vec3 yo=vec3(.50,.68,1.),old=vec3(1.,.80,.56);vec3 I=old*disc*(.35+.3*n1)+yo*disc*arm*(.2+2.4*n2*n2)*sp*smoothstep(.04,.2,q)+vec3(1.,.3,.4)*disc*arm*pow(n2*n3,2.)*1.6*sp;I*=1.-.75*du*sp*smoothstep(.04,.14,q)*smoothstep(.2,.7,n3)*mix(1.,.5,inc);I+=old*bul;if(sp<.5)I=old*(exp(-q*6.)*.9+bul);
o=vec4(I*mix(vec3(1.),c,.55)*vC.a*smoothstep(1.,.7,r),0.);}`;
// ---- cabin: light layers over the view, live screens, floating things, dirty glass
S2.cab=HEAD+LIB+`in vec2 vUv;out vec4 o;uniform sampler2D uTx,uB3,uKC,uKL,uKR,uKT,uKI,uKA,uScT,uMg,uPn;uniform vec3 uWC,uWL,uWR,uWT,uWI;uniform float uCz,uRo,uAsp;uniform vec2 uCo;uniform mat3 uH0,uH1,uH2;uniform vec4 uM,uP;uniform vec3 uMf,uPf;uniform vec3 uObj;uniform float uScA;
vec3 dc(vec3 x){return x*x*x*8.;}
vec4 spr(sampler2D t,float f,vec2 q){float a=floor(f);vec2 c=vec2(mod(a,10.),floor(a/10.));if(q.x<0.||q.y<0.||q.x>1.||q.y>1.)return vec4(0.);return textureLod(t,(c+clamp(q,.004,.996))/vec2(10.,8.),0.);}
vec4 sp2(sampler2D t,vec4 m,vec3 f){if(m.w<=0.)return vec4(0.);vec2 q=(vUv-m.xy)*vec2(1.7778,1.);float c=cos(m.z),s=sin(m.z);q=mat2(c,-s,s,c)*q/m.w;q=vec2(q.x,-q.y)+.5;float k=fract(f.x);return mix(spr(t,min(f.x,79.),q),spr(t,min(f.x+1.,79.),q),k);}
vec3 scr(mat3 H,vec2 u,float i){vec3 h=H*vec3(u,1.);vec2 q=h.xy/h.z;if(q.x<0.||q.x>1.||q.y<0.||q.y>1.)return vec3(0.);vec3 c=textureLod(uScT,vec2((q.x+i)/3.,q.y),0.).rgb;c=c*c;return c*(.85+.15*sin(q.y*560.))+vec3(.004,.007,.009);}
void main(){vec2 c=(vUv-.5)*vec2(1.7778,1.);float cr=cos(uRo),sr=sin(uRo);c=mat2(cr,-sr,sr,cr)*c/vec2(1.7778,1.)/uCz*.90909+uCo;vec2 k=vec2(c.x+.5,.5-c.y);
 vec3 v=texture(uTx,vUv).rgb;float A=0.;vec3 C=vec3(0.);bool in_=k.x>0.&&k.x<1.&&k.y>0.&&k.y<1.;vec2 kk=clamp(k,.001,.999);
 A=textureLod(uKA,kk,0.).r;C=dc(textureLod(uKC,kk,0.).rgb)*uWC+dc(textureLod(uKL,kk,0.).rgb)*uWL+dc(textureLod(uKR,kk,0.).rgb)*uWR+dc(textureLod(uKT,kk,0.).rgb)*uWT+dc(textureLod(uKI,kk,0.).rgb)*uWI;
 if(k.y>.70){C+=(scr(uH0,k,0.)+scr(uH1,k,1.)+scr(uH2,k,2.))*uScA;}
 float gl=1.-A;vec3 am=texture(uB3,vUv).rgb;vec2 g=k*vec2(1.7778,1.);float sm_=textureLod(uN,g*.55+.2,1.).r,s2=textureLod(uN,g*2.7,0.).g,s3=textureLod(uN,g*vec2(.35,6.)+.4,0.).b;float dirt=pow(sm_,3.)*.10+pow(s2,14.)*.35+pow(s3,18.)*.12;
 vec2 rf=vec2(1.-kk.x,1.02-(kk.y-.02)*.62);vec3 rfl=(rf.y<1.&&rf.y>.72)?dc(textureLod(uKI,rf,0.).rgb)*uWI*.012:vec3(0.);
 float on=smoothstep(1.9,1.2,uCz);v=v*(1.-.05*on)+(am*dirt*1.1+rfl)*on;
 v=v*gl+C;
 vec4 m=sp2(uPn,uP,uPf);v=v*(1.-m.a)+m.rgb*m.rgb*uObj*1.2;m=sp2(uMg,uM,uMf);v=v*(1.-m.a)+m.rgb*m.rgb*uObj*1.2;o=vec4(v,1.);}`;
S2.post=HEAD+LIB+`in vec2 vUv;out vec4 o;uniform sampler2D uTx,uB1,uB2,uB3,uB4,uSt,uOv;uniform float uFade,uExp,uSeed,uZb,uFlash;uniform vec4 uSc0,uSc1;uniform vec2 uScA;
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){vec2 u=vUv,q=u-.5;float r2=dot(q*vec2(1.,.6),q*vec2(1.,.6));vec2 ca=q*r2*.007;vec3 c=vec3(texture(uTx,u+ca).r,texture(uTx,u).g,texture(uTx,u-ca).b);
 if(uZb>.001){float j=dth();for(int i=1;i<9;i++){c+=texture(uTx,.5+q*(1.-uZb*(float(i)-j)/8.)).rgb;}c/=9.;}
 vec3 bl=texture(uB1,u).rgb*.09+texture(uB2,u).rgb*.11+texture(uB3,u).rgb*.12+texture(uB4,u).rgb*.12;c=c*.93+bl;c+=texture(uSt,u).rgb*vec3(.45,.65,1.)*.07;
 vec2 d0=(u-uSc0.xy)/uSc0.zw,d1=(u-uSc1.xy)/uSc1.zw;c*=1.-uScA.x*exp(-pow(dot(d0,d0),2.)*.7);c*=1.-uScA.y*exp(-pow(dot(d1,d1),2.)*.7);
 c*=uExp*(1.+7.*uFlash);c*=1.-1.15*r2;c+=uFlash*uFlash*.8;c=pow(aces(c),vec3(1./2.2));vec4 t=texture(uOv,vec2(u.x,1.-u.y));c=c*(1.-t.a)+t.rgb;c*=uFade;
 vec2 px=u*vec2(1920.,1080.);float l=dot(c,vec3(.3,.6,.1));vec2 gp=px/1024.*1.15+vec2(h1(uSeed),h1(uSeed+3.));float g=texture(uN,gp*3.1).r+texture(uN,gp.yx*4.7+.3).g-1.;float w=h1(dot(floor(px),vec2(1.271,3.117))+uSeed*1.7)-.5;c+=(g*.014+w*.03)*(.35+.65*sqrt(clamp(l*(1.-l)*4.,0.,1.)))*uFade;o=vec4(c,1.);}`;
