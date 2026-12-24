// real Earth from geostationary images: exact GOES fixed-grid projection on the GRS80 ellipsoid
SH.earth=HEAD+COMMON+`in vec2 vUv;out vec4 o;uniform sampler2D uA,uB,uIA,uIB,uSt;uniform float uMx,uIR,uVis,uStK,uFl;uniform vec3 uSun,uFp;
vec2 fg(vec3 p){vec3 s=vec3(6.61073-p.x,p.y,p.z);return vec2(asin(s.y/length(s)),atan(s.z,s.x));}
void main(){vec3 rd=ray(vUv),ro=uCam;const vec3 S=vec3(1.,1.,1.00336409);vec3 a=ro*S,d=rd*S;float A=dot(d,d),B=dot(a,d),C=dot(a,a)-1.,D=B*B-A*C;vec3 c=vec3(0.);float al=0.;
 vec3 q=ro+rd*max(0.,-dot(ro,rd));float r=length(q);float lim=smoothstep(-.12,.35,dot(q/r,uSun));
 if(D>0.&&-B-sqrt(D)>0.){float t=(-B-sqrt(D))/A;vec3 p=ro+rd*t;vec2 g=fg(p);vec2 u=vec2(g.x+.151872,.151872-g.y)/.303744;bool vis=p.x*6.61073>1.0;al=1.;
  if(vis){c=mix(texture(uA,u).rgb,texture(uB,u).rgb,uMx);if(uStK>0.){vec2 s=vec2(g.x/.114688+.5,.5-g.y/.021504);float k=smoothstep(0.,.02,s.x)*smoothstep(1.,.98,s.x)*smoothstep(0.,.08,s.y)*smoothstep(1.,.92,s.y)*uStK;if(k>0.)c=mix(c,texture(uSt,s).rgb,k);}
   c=pow(c,vec3(2.2))*1.25;float ir=uIR>0.||uFl>0.?mix(texture(uIA,u).r,texture(uIB,u).r,uMx):0.;float nt=smoothstep(.10,-.12,dot(normalize(p),uSun));c+=vec3(.32,.46,.72)*ir*ir*.10*uIR*nt;
   float dd=distance(p,uFp);c+=vec3(.72,.82,1.)*uFl*(exp(-dd*dd*900.)*2.+exp(-dd*30.)*.5)*(.10+1.3*ir*ir);}
  vec3 n=normalize(p);float mu=max(dot(n,-rd),0.);float day=smoothstep(-.05,.4,dot(n,uSun));c+=vec3(.16,.34,.75)*pow(1.-mu,4.)*day*.55;}
 else{float h=(r-1.)/.0042;float up=smoothstep(0.,.13,-dot(ro,rd)/length(ro));if(h>0.&&up>0.)c+=up*(vec3(.22,.48,1.)*exp(-h*.75)*lim*.95+vec3(.10,.2,.5)*exp(-h*.22)*lim*.12);}
 o=vec4(c*uVis,al);}`;
// flat picture (Hubble mosaic): centre, scale and rotation
SH.img=HEAD+`in vec2 vUv;out vec4 o;uniform sampler2D uA;uniform vec2 uC,uCs;uniform float uSc,uRo,uGn,uDim;void main(){vec2 p=(vec2(vUv.x,1.-vUv.y)*uRes-uCs)/uSc;float c=cos(uRo),s=sin(uRo);p=vec2(c*p.x-s*p.y,s*p.x+c*p.y);vec2 u=(p+uC)/vec2(textureSize(uA,0));vec3 t=vec3(0.);if(u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.)t=textureGrad(uA,u,dFdx(p)/5200.*.8,dFdy(p)/5200.*.8).rgb;o=vec4(pow(t,vec3(2.2))*uGn,1.);}`;
// the oldest light on a sphere, seen from inside or outside
SH.cmb=HEAD+COMMON+`in vec2 vUv;out vec4 o;uniform sampler2D uA;uniform float uR,uGn,uHot,uRo;uniform vec3 uPc;void main(){vec3 rd=ray(vUv),ro=uCam-uPc;float b=dot(ro,rd),c=dot(ro,ro)-uR*uR,D=b*b-c;vec3 q=vec3(0.);if(D>0.){float s=sqrt(D);float t=-b-s;bool in_=c<0.;if(in_)t=-b+s;if(t>0.){vec3 n=(ro+rd*t)/uR;float ph=atan(n.y,n.x)+uRo;vec2 u=vec2(ph/6.2831853,.5-asin(clamp(n.z,-1.,1.))/PI);vec2 px=vec2(1./4096.,1./2048.);vec3 T=pow(textureLod(uA,fract(u),0.).rgb,vec3(2.2));float mu=in_?1.:max(dot(n,-rd),0.);q=T*uGn*(in_?1.:(.25+.75*mu));q+=vec3(1.,.72,.42)*uHot;if(!in_)q+=vec3(1.,.6,.3)*pow(1.-mu,3.)*.25*uGn;}}o=vec4(q,D>0.?1.:0.);}`;
// lines with width in pixels, instanced
SH.lnV=HEAD+`layout(location=0) in vec4 aA;layout(location=1) in vec4 aB;layout(location=2) in vec4 aC;layout(location=3) in vec4 aD;out vec4 vC;out vec3 vP;out vec2 vL;
void main(){vec3 a=aA.xyz-uCam,b=aB.xyz-uCam;float za=dot(a,uZ),zb=dot(b,uZ);const float zn=.02;gl_Position=vec4(2,2,2,1);if(za<zn&&zb<zn)return;float la=aD.x,lb=aD.y;if(za<zn){float k=(zn-za)/(zb-za);a=mix(a,b,k);la=mix(la,lb,k);za=zn;}if(zb<zn){float k=(zn-zb)/(za-zb);b=mix(b,a,k);lb=mix(lb,la,k);zb=zn;}
vec2 h=uRes*.5;vec2 pa=vec2(dot(a,uX),dot(a,uY))*uF/za*h.y,pb=vec2(dot(b,uX),dot(b,uY))*uF/zb*h.y;pa=clamp(pa,vec2(-9000.),vec2(9000.));pb=clamp(pb,vec2(-9000.),vec2(9000.));vec2 d=pb-pa;float L=length(d);d=L>.0001?d/L:vec2(1,0);vec2 n=vec2(-d.y,d.x);float w=aA.w*.5+1.;float e=float(gl_VertexID&1),s=float(gl_VertexID>>1)*2.-1.;vec2 p=mix(pa,pb,e)+d*(e*2.-1.)*.5+n*s*w;gl_Position=vec4(p/h,0,1);vC=aC;vP=vec3(s*w,aA.w*.5,aD.z);vL=vec2(mix(la,lb,e),aD.w);}`;
SH.lnF=`#version 300 es
precision highp float;in vec4 vC;in vec3 vP;in vec2 vL;out vec4 o;void main(){float a=clamp(vP.y+.5-abs(vP.x),0.,1.);if(vP.z>0.)a*=step(fract(vL.x/vP.z),.55);o=vec4(vC.rgb*vC.a*a,0.);}`;
// picture cut-outs of real galaxies, instanced
SH.spV=HEAD+`layout(location=0) in vec4 aA;layout(location=1) in vec4 aB;layout(location=2) in vec4 aC;uniform vec3 uOf,uKs;uniform float uSz,uGn,uEh,uEk,uMn,uNear;uniform vec2 uAt;out vec2 vU;out vec3 vC;
void main(){vec3 P=uOf+aA.xyz*uKs;vec3 d=P-uCam;float z=dot(d,uZ);gl_Position=vec4(2,2,2,1);if(z<=.002)return;vec2 q=vec2(float(gl_VertexID&1),float(gl_VertexID>>1));float s=aA.w*uSz;vec2 hw=vec2(1.,aB.w/aB.z)*s*.5;if(aB.w>aB.z)hw=vec2(aB.z/aB.w,1.)*s*.5;
float px=s*uF*uRes.y*.5/z;float g=uGn*aC.w;if(px<uMn){g*=px/uMn;hw*=uMn/px;}g*=smoothstep(uNear*.35,uNear,z);
vec2 c=vec2(dot(d,uX)*uRes.y/uRes.x,dot(d,uY))*uF/z;vec2 o_=(q*2.-1.)*hw*uF/z;o_.x*=uRes.y/uRes.x;gl_Position=vec4(c+o_,0,1);vU=(aB.xy+vec2(q.x,q.y)*aB.zw)/uAt;vC=aC.rgb*g;
if(uEh>0.){float b=aA.z-uEh;float k=smoothstep(-1.2,.6,b)*uEk;vC=mix(vC,g*vec3(1.,.13,.03)*.9,clamp(k*1.6,0.,1.))*(1.-smoothstep(.45,1.,k));}}`;
SH.spF=`#version 300 es
precision highp float;in vec2 vU;in vec3 vC;out vec4 o;uniform sampler2D uA;void main(){vec3 t=texture(uA,vU).rgb;float l=max(t.r,max(t.g,t.b));o=vec4(pow(t,vec3(1.9))*vC,0.);if(l<.02)discard;}`;
// the DESI map: one point per galaxy
SH.dsV=HEAD+`in vec4 aA;uniform float uGn,uSz,uKs,uCol;out vec3 vC;void main(){vec3 d=aA.xyz*uKs-uCam;float z=dot(d,uZ);if(z<=.0005){gl_Position=vec4(2,2,2,1);gl_PointSize=0.;return;}vec2 s=vec2(dot(d,uX)*uRes.y/uRes.x,dot(d,uY))*uF/z;gl_Position=vec4(s,0,1);float px=uSz*uF*uRes.y*.5/z;float g=1.;if(px<1.5){g=px*px/2.25;px=1.5;}float zz=clamp(aA.w/.8,0.,1.);vec3 c=mix(vec3(.62,.80,1.),vec3(1.,.86,.62),smoothstep(0.,.35,zz));c=mix(c,vec3(1.,.42,.22),smoothstep(.35,1.,zz));gl_PointSize=min(px,13.);vC=c*g*uGn*smoothstep(.0,.004,z)*smoothstep(60.,16.,px);}`;
SH.dsF=`#version 300 es
precision highp float;in vec3 vC;out vec4 o;void main(){vec2 p=gl_PointCoord*2.-1.;float r=dot(p,p);if(r>1.)discard;o=vec4(vC*(1.-r)*(1.-r)*1.8,0.);}`;
// lightning recorded by the satellite
SH.glV=HEAD+`in vec4 aA;uniform float uNow,uRt,uGn;uniform vec3 uSun;out vec3 vC;void main(){float la=radians(aA.y),lo=radians(aA.z+75.);vec3 P=vec3(cos(la)*cos(lo),cos(la)*sin(lo),sin(la)/1.0034)*1.0015;vec3 d=P-uCam;float z=dot(d,uZ);float dt=(uNow-aA.x)/uRt;gl_Position=vec4(2,2,2,1);gl_PointSize=0.;if(dt<0.||dt>.5||z<0.||dot(P,uCam)<1.0)return;vec2 s=vec2(dot(d,uX)*uRes.y/uRes.x,dot(d,uY))*uF/z;gl_Position=vec4(s,0,1);float nt=smoothstep(.12,-.1,dot(P,uSun));float b=exp(-dt*9.)*aA.w*nt;gl_PointSize=(5.+16.*aA.w)*(.5+.5*uF/2.2*2./length(uCam));vC=vec3(.70,.80,1.)*b*uGn;}`;
SH.glF=`#version 300 es
precision highp float;in vec3 vC;out vec4 o;void main(){vec2 p=gl_PointCoord*2.-1.;float r=length(p);if(r>1.)discard;o=vec4(vC*(exp(-r*r*22.)*2.4+exp(-r*5.)*.35*(1.-r)),0.);}`;
// real stars wheeling about the celestial pole
SH.trV=HEAD+`layout(location=0) in vec4 aA;layout(location=1) in vec4 aB;uniform float uTurn,uOff,uGn;out vec4 vC;out float vS;
vec3 rz(vec3 p,float a){float c=cos(a),s=sin(a);return vec3(c*p.x-s*p.y,s*p.x+c*p.y,p.z);}
void main(){float N=96.;float i=float(gl_InstanceID%96);float e=float(gl_VertexID&1),s=float(gl_VertexID>>1)*2.-1.;float a0=uOff+uTurn*i/N,a1=uOff+uTurn*(i+1.)/N;vec3 A=rz(aA.xyz,a0),B=rz(aA.xyz,a1);float za=dot(A,uZ),zb=dot(B,uZ);gl_Position=vec4(2,2,2,1);if(za<.05||zb<.05)return;vec2 h=uRes*.5;vec2 pa=vec2(dot(A,uX),dot(A,uY))*uF/za*h.y,pb=vec2(dot(B,uX),dot(B,uY))*uF/zb*h.y;vec2 d=pb-pa;float L=length(d);d=L>.001?d/L:vec2(1,0);float w=aB.y*.5+1.;vec2 p=mix(pa,pb,e)+vec2(-d.y,d.x)*s*w+d*(e*2.-1.)*.4;gl_Position=vec4(p/h,0,1);float hd=(i+e)/N;vC=vec4(aB.x<.5?mix(vec3(1.,.62,.38),vec3(1.,.95,.88),aB.x*2.):mix(vec3(1.,.95,.88),vec3(.6,.76,1.),aB.x*2.-1.),aA.w*uGn*(.35+.65*hd*hd));vS=s*w;}`;
SH.trF=`#version 300 es
precision highp float;in vec4 vC;in float vS;out vec4 o;void main(){float a=clamp(1.15-abs(vS),0.,1.);o=vec4(vC.rgb*vC.a*a,0.);}`;

// real stars, catalogue positions; faint limit slides
SH.stV=HEAD+`layout(location=0) in vec4 aA;layout(location=1) in vec4 aB;uniform float uOff,uGn,uLim,uSz;out vec3 vC;void main(){float c=cos(uOff),s=sin(uOff);vec3 p=vec3(c*aA.x-s*aA.y,s*aA.x+c*aA.y,aA.z);float z=dot(p,uZ);gl_Position=vec4(2,2,2,1);gl_PointSize=0.;float v=smoothstep(uLim+.25,uLim-.25,aA.w);if(z<.05||v<=0.)return;vec2 q=vec2(dot(p,uX)*uRes.y/uRes.x,dot(p,uY))*uF/z;gl_Position=vec4(q,0,1);float f=pow(10.,-.4*(aA.w-3.2));float px=clamp(uSz*pow(f,.22),2.2,16.);gl_PointSize=px;float bv=clamp(aB.x,0.,1.);vec3 col=bv<.5?mix(vec3(1.,.60,.34),vec3(1.,.95,.88),bv*2.):mix(vec3(1.,.95,.88),vec3(.55,.74,1.),bv*2.-1.);vC=col*uGn*v*min(f*22./(px*px)*1.6+.02,9.);}`;
SH.stF=`#version 300 es
precision highp float;in vec3 vC;out vec4 o;void main(){vec2 p=gl_PointCoord*2.-1.;float r=dot(p,p);if(r>1.)discard;o=vec4(vC*(exp(-r*5.)*(1.-r)*1.6),0.);}`;
// HDR dots given in picture pixels
SH.dtV=HEAD+`layout(location=0) in vec4 aA;layout(location=1) in vec4 aB;out vec3 vC;void main(){gl_Position=vec4(aA.x/uRes.x*2.-1.,1.-aA.y/uRes.y*2.,0,1);gl_PointSize=aA.z*2.6;vC=aB.rgb*aA.w;}`;
SH.dtF=`#version 300 es
precision highp float;in vec3 vC;out vec4 o;void main(){vec2 p=gl_PointCoord*2.-1.;float r=dot(p,p);if(r>1.)discard;o=vec4(vC*(smoothstep(.22,.10,r)+.18*exp(-r*4.)*(1.-r)),0.);}`;
// faint glass body of a drawn quadric x2+y2-s z2=R2
SH.body=HEAD+COMMON+`in vec2 vUv;out vec4 o;uniform float uS,uR,uZ0,uZ1,uGn;uniform vec3 uCl;vec3 one(vec3 p,vec3 rd){vec3 n=normalize(vec3(p.xy,-uS*p.z)+1e-6);float m=smoothstep(uZ0-.02,uZ0+.3,p.z)*smoothstep(uZ1+.02,uZ1-.3,p.z);float k=1.-abs(dot(n,rd));return uCl*(.02+.45*k*k*k)*m;}
void main(){vec3 rd=ray(vUv),ro=uCam;float a=rd.x*rd.x+rd.y*rd.y-uS*rd.z*rd.z,b=ro.x*rd.x+ro.y*rd.y-uS*ro.z*rd.z,c=ro.x*ro.x+ro.y*ro.y-uS*ro.z*ro.z-uR*uR,D=b*b-a*c;vec3 S=vec3(0.);if(D>0.){float q=sqrt(D);if(abs(a)<1e-5)a=1e-5;float t0=(-b-q)/a,t1=(-b+q)/a;if(t0>.01)S+=one(ro+rd*t0,rd);if(t1>.01)S+=one(ro+rd*t1,rd);}o=vec4(S*uGn,0.);}`;
// a picture lying on a plane in space (the Hubble galaxy laid flat)
SH.pln=HEAD+COMMON+`in vec2 vUv;out vec4 o;uniform sampler2D uA;uniform vec3 uP0,uE1,uE2;uniform vec2 uC;uniform float uRo,uSq,uSc,uGn,uRm;void main(){vec3 rd=ray(vUv);vec3 n=normalize(cross(uE1,uE2));float t=dot(uP0-uCam,n)/dot(rd,n);o=vec4(0.);if(t<0.)return;vec3 q=uCam+rd*t-uP0;vec2 p=vec2(dot(q,uE1),dot(q,uE2));float r=length(p);p.y*=uSq;p*=uSc;float c=cos(uRo),s=sin(uRo);p=vec2(c*p.x-s*p.y,s*p.x+c*p.y);vec2 u=(p*vec2(1.,-1.)+uC)/vec2(textureSize(uA,0));if(u.x<0.||u.x>1.||u.y<0.||u.y>1.)return;vec3 k=pow(texture(uA,u).rgb,vec3(2.2));o=vec4(k*uGn*smoothstep(uRm,uRm*.72,r),1.);}`;
// flat tiles in space showing frames of the film itself
SH.tlV=HEAD+`layout(location=0) in vec4 aA;layout(location=1) in vec4 aB;layout(location=2) in vec4 aC;layout(location=3) in vec4 aD;out vec2 vU;out vec4 vC;out vec2 vQ;void main(){vec2 q=vec2(float(gl_VertexID&1),float(gl_VertexID>>1));vec3 P=aA.xyz+vec3(aB.x,aB.y,0.)*(q.x-.5)*aA.w+vec3(0.,0.,1.)*(q.y-.5)*aB.z;vec3 d=P-uCam;float z=dot(d,uZ);vec2 s=vec2(dot(d,uX)*uRes.y/uRes.x,dot(d,uY))*uF;gl_Position=vec4(s,z*.0,z);vU=vec2(mix(aC.x,aC.z,q.x),mix(aC.w,aC.y,q.y));vC=aD;vQ=q;}`;
SH.tlF=`#version 300 es
precision highp float;in vec2 vU,vQ;in vec4 vC;out vec4 o;uniform sampler2D uA;void main(){vec3 y=min(pow(texture(uA,vU).rgb,vec3(2.2)),vec3(.955)),qa=2.43*y-2.51,qb=.59*y-.03;vec3 t=max((-qb-sqrt(max(qb*qb-4.*qa*.14*y,0.)))/(2.*qa),0.);vec2 e=min(vQ,1.-vQ);float ed=smoothstep(0.,.012,min(e.x,e.y*.5));o=vec4(t*vC.rgb*vC.a*ed*(gl_FrontFacing?1.:.8),1.);}`;
SH.post3=HEAD+COMMON+`in vec2 vUv;out vec4 o;uniform sampler2D uTx,uB1,uB2,uB3,uB4,uOv,uCp;uniform float uFade,uExp,uSeed,uBar,uCpA,uVg,uBl;uniform vec4 uSc0,uSc1;uniform vec2 uScA;
vec3 tm(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){vec2 px=vUv*vec2(1920.,1080.);float y=(px.y-uBar)/816.;vec3 c=vec3(0.);
 if(y>=0.&&y<=1.){vec2 u=vec2(vUv.x,y);vec2 q=u-.5;float r2=dot(q*vec2(1.,.55),q*vec2(1.,.55));c=texture(uTx,u).rgb;vec3 bl=texture(uB1,u).rgb*.12+texture(uB2,u).rgb*.12+texture(uB3,u).rgb*.10+texture(uB4,u).rgb*.08;c+=bl*uBl;
  vec2 d0=(u-uSc0.xy)/uSc0.zw,d1=(u-uSc1.xy)/uSc1.zw;c*=1.-uScA.x*exp(-pow(dot(d0,d0),2.)*.7);c*=1.-uScA.y*exp(-pow(dot(d1,d1),2.)*.7);c*=uExp*(1.-uVg*r2*1.7);c=pow(tm(c),vec3(1./2.2));vec4 t=texture(uOv,vec2(u.x,1.-u.y));c=c*(1.-t.a)+t.rgb;c*=uFade;
  float l=dot(c,vec3(.3,.6,.1));vec2 gp=px/1024.*1.15+vec2(h1(uSeed),h1(uSeed+3.));float g=texture(uN,gp*3.1).r+texture(uN,gp.yx*4.7+.3).g-1.;float w=h1(dot(floor(px),vec2(1.271,3.117))+uSeed*1.7)-.5;c+=(g*.012+w*.022)*(.20+.8*sqrt(clamp(l*(1.-l)*4.,0.,1.)))*uFade;}
 vec4 k=texture(uCp,vec2(vUv.x,1.-vUv.y))*uCpA;c=c*(1.-k.a)+k.rgb;o=vec4(c,1.);}`;
