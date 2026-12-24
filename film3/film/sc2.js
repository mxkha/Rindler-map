const E0=i=>TL.scenes[i].t,E1=i=>TL.scenes[i].t+TL.scenes[i].d;
function graph(o){const{x,y,w,h,x0,x1,y0,y1,al}=o;const X=v=>x+(v-x0)/(x1-x0)*w,Y=v=>y+h-(v-y0)/(y1-y0)*h;if(al>.003){ox.save();ox.globalAlpha=al*.55;ox.strokeStyle='#8f8a7e';ox.lineWidth=1.5;ox.beginPath();ox.moveTo(x,y);ox.lineTo(x,y+h);ox.lineTo(x+w,y+h);ox.stroke();ox.restore();}return{X,Y};}
const plot=(G,f,a,b,col,w,al,dash,n=160)=>pl(seg(v=>[G.X(v),G.Y(f(v))],a,b,n),col,w,al,dash);
// ===== 4 hubble: two real galaxies and a tape measure
PR.hubble=async(t,J)=>{await J();};
const r_hero=()=>{};
SC.hubble=t=>{const s0=E0(3),e0=E1(3),t24=cs(24),t25=cs(25),t26=cs(26),t27=cs(27);const tau=kf(t,[[s0-1.2,-1.75],[t24-.2,0],[ce(24)+.35,0],[t25+6,2.15],[e0+1,2.95]]),b=ch(tau);const D=6.2*Math.pow(b,.62);
 setCam(cam([.4*Math.sin((t-s0)*.05),-D,D*.10],[0,0,0],2.1,.03*Math.sin(t*.1)),t);const inn=sm(s0,s0+1.2,t),dim=1-.65*sm(t27-.4,t27+.8,t);
 // the deep-field photograph itself, every galaxy moving apart but none of them growing
 field({uCam:[0,0,0],uX:[-1,0,0],uY:[0,1,0],uZ:[0,0,1],uF:23*Math.pow(b,-.55),uKs:[b,b,1],uSz:1.9,uGn:.85*inn*dim,uNear:.2,uMn:1.8});
 const S=.98*b,A=[-S,0,0],Bp=[S,0,0],sz=1.35*Math.pow(b,.40);const c0=prj(A),c1=prj(Bp);
 r_hero(c0,.10*Math.pow(b,-.12));r_hero(c1,.10*Math.pow(b,-.12));gal(2,A,sz*1.25,1.0*inn*dim);gal(4,Bp,sz*1.35,1.05*inn*dim);
 const y=-.86*Math.pow(b,.55),k=ease(s0+.7,s0+2.0,t);L3([[-S*k,0,y],[S*k,0,y]],GO,2.4,1.6*dim);for(const q of[-1,1])L3([[q*S*k,0,y-.07*D/6],[q*S*k,0,y+.07*D/6]],GO,2.4,1.6*dim);const N=Math.floor(S/.2);for(let i=-N;i<=N;i++){const x=i*.2;if(Math.abs(x)<S*k)L3([[x,0,y],[x,0,y+(i%5?.028:.055)*D/6.2]],GO,1.2,.8*dim*Math.min(1,3/b));}
 const q=prj([0,0,y]);txt('distance  × '+b.toFixed(2),q[0],q[1]+42,34,sm(s0+1.2,s0+2,t)*dim,hex.go,500);
 const ga=sm(t24-.5,t24+.4,t)*(1-sm(t27+.1,t27+.8,t));if(ga>0){const G=graph({x:1290,y:96,w:510,h:190,x0:-1.8,x1:3.2,y0:-1.08,y1:1.08,al:ga});pl([[G.X(-1.8),G.Y(0)],[G.X(3.2),G.Y(0)]],'#8f8a7e',1.2,ga*.5);pl([[G.X(-1.8),G.Y(1)],[G.X(3.2),G.Y(1)]],hex.bl,1.6,ga*.8*sm(at(25,'until it'),at(25,'until it')+1,t));plot(G,Math.tanh,-1.8,tau,hex.go,3.5,ga);ox.save();ox.globalAlpha=ga;ox.fillStyle='#fff';ox.shadowColor=hex.go;ox.shadowBlur=18;ox.beginPath();ox.arc(G.X(tau),G.Y(Math.tanh(tau)),7,0,7);ox.fill();ox.restore();txt('rate of expansion  H',1300,66,28,ga,'#d9d2c0',500,'left');txt('time',1800,G.Y(0)+24,25,ga*.8,'#b3ad9e',400,'right');txt(tau===0?'0':(Math.tanh(tau)*100).toFixed(0)+' %',G.X(tau)-18,G.Y(Math.tanh(tau))-28,29,ga,'#fff',600,'right');eq('lac',1846,G.Y(1),58,ga*sm(t26,t26+.7,t),1,'c');}
 EQT('H',470,110,86,t,t25-.1,t26+.6,'d',{d:1.6,ty:76});EQT('Hinf',470,110,100,t,at(26,'alpha')-.3,t27+.4,'d',{d:1,ty:80});EQT('same',960,330,190,t,t27+.6,e0-.5,'d',{d:2,ty:120});
 const n=bw(t,t27+2.6,e0-.5);txt('acceleration',846,480,1,0);ser('the acceleration of the slice',640,560,40,n*0,hex.go);
 src(t,s0+.8,t24+1.6,'Two galaxies from the JADES deep field','James Webb Space Telescope');
 return{vg:.45,fade:sm(s0,s0+.5,t)*(1-sm(e0-.45,e0,t)),sc0:[.245,.86,.23,.17],sa0:.92*bw(t,t25,t27+.4),sc1:[.80,.80,.24,.24],sa1:.93*ga};};
// ===== 5 friedmann: inside the real map of galaxies
PR.friedmann=async t=>{B.ds=await want('ds',async()=>mk(await f32('desi.bin'),[0],4,0));};
const DZ=[.62,-.22,.55];
SC.friedmann=t=>{const s0=E0(4),e0=E1(4),t29=cs(29),t30=cs(30),t31=cs(31),t32=cs(32),t33=cs(33),t34=cs(34),t35=cs(35);const u=t-s0;const gr=kf(t,[[t33-.1,1],[e0+1,2.6]]);
 const r=kf(t,[[s0,7.5],[t29+2,2.6],[t32,1.35],[t33+1,1.5],[e0+2,2.2]]),az=2.0+u*.022,el=kf(t,[[s0,.75],[t31,.28],[e0,.12]]);setCam(orb(r,az,el,[-.25,.0,.32],1.9,.05*Math.sin(u*.08)),t);const dm=mix(1,.42,sm(t30-.3,t30+.8,t))*mix(1,.8,sm(t31,t31+1,t));
 desi({uKs:gr,uSz:.0042,uGn:.27*dm*sm(s0,s0+1.5,t)});
 src(t,s0+1.0,t30-.6,'Every point is a galaxy, placed at its measured distance','Dark Energy Spectroscopic Instrument, first data release  ·  1.85 million shown');
 EQT('f1',500,140,92,t,t29-.1,t30+.2,'i',{d:1.1,ty:78});EQT('f2',1400,140,92,t,t29+.4,t30+.2,'i',{d:1.1,ty:78});
 const p2=t32+3.6;EQT('rho',960,120,104,t,at(30,'into a')-.2,p2+.2,'d',{d:1.5,ty:74});EQT('P',960,290,92,t,at(30,'pressure')-.6,p2+.2,'d',{d:1.5,ty:70});
 // the wave
 const K=kf(t,[[t32+.3,0],[at(32,'so k is one')-.1,0],[at(32,'cancels')+.6,1]]),ga=bw(t,t31-.1,t33+.6,.7);if(ga>0){const G=graph({x:560,y:420,w:800,h:280,x0:-3.2,x1:3.2,y0:-.12,y1:1.3,al:ga});const rv=ease(t31,t31+2.2,t),f=x=>1+(K-1)/Math.pow(ch(x),2);const cc=K>.98?hex.go:'#ffb98a';plot(G,f,-3.2,-3.2+6.4*rv,cc,4.5,ga);ox.save();ox.globalAlpha=ga*.13;ox.fillStyle=cc;ox.beginPath();ox.moveTo(G.X(-3.2),G.Y(1));for(let i=0;i<=80;i++){const x=-3.2+6.4*rv*i/80;ox.lineTo(G.X(x),G.Y(f(x)));}ox.lineTo(G.X(-3.2+6.4*rv),G.Y(1));ox.fill();ox.restore();txt('density',545,430,27,ga,'#d9d2c0',500,'right');txt('time',1360,728,25,ga*.8,'#b3ad9e',400,'right');const nm=K<.02?'k = 0':K>.98?'k = 1':'k = '+K.toFixed(2);txt(nm,G.X(0),G.Y(f(0))+(K>.6?44:-34)+(K<=.6?0:0),36,ga*sm(t31+1.2,t31+1.9,t),hex.pk,600);txt(K<.5?'flat space':'closed space',G.X(0),G.Y(f(0))+(K>.6?84:-34-38),27,ga*sm(t31+1.4,t31+2.1,t)*sm(.5,.9,Math.abs(K*2-1)),'#f3cfdf',400);}
 EQT('rho1',560,150,112,t,t33-.2,t35-.2,'d',{d:1.2,ty:104});EQT('P1',1380,150,112,t,at(33,'and a pressure')-.2,t35-.2,'d',{d:1,ty:104});
 const hd=bw(t,t33+.8,t35-.2);if(hd>0){const v=1/Math.pow(gr,3);const X=700,Yy=668;const bar=(y,l,v,c)=>{ox.save();ox.globalAlpha=hd*.22;ox.fillStyle=c;ox.fillRect(X,y-7,620,14);ox.globalAlpha=hd;ox.fillRect(X,y-7,620*v,14);ox.restore();txt(l,X-24,y,29,hd,'#e8e2d4',500,'right');txt('× '+v.toFixed(2),X+644,y,29,hd,c,600,'left');};bar(Yy,'galaxies',v,'#a9c8ff');bar(Yy+48,'the slice',1,hex.go);}
 const de=bw(t,t34-.1,t35+.1);ser('dark energy',960,420,150,de,'#ffe6c2');
 EQT('Lam',960,360,150,t,t35-.05,e0-.4,'d',{d:1.6,ty:136});
 return{vg:.5,fade:sm(s0,s0+.6,t)*(1-sm(e0-.5,e0,t)),sc0:[.5,.80,.62,.30],sa0:.88*bw(t,t29-.1,t35),sc1:[.5,.31,.36,.30],sa1:.75*ga+.6*hd+.7*bw(t,t35,e0-.3)};};
// ===== 6 mass: the waist narrows, pinches, and there is a first moment
function profile(m){const mc=2/(3*Math.sqrt(3));const bang=m>mc;let a;if(!bang){a=1;for(let i=0;i<60;i++){const f=a*a*a-a+m,g=3*a*a-1;if(Math.abs(g)<1e-6)break;a-=f/g;}}else a=.0005;let T=0;const h=[[a,0]];const du=.02;if(bang)for(let k=1;k<=12;k++){a=Math.cbrt(2.25*m)*Math.pow(du*k*.25,2/3);T+=Math.sqrt(a*a+m/a)*du*.25;h.push([a,T]);}let v=bang?Math.sqrt(Math.max(0,a*a+m/a-1)):0;const acc=x=>x-m/(2*x*x);for(let k=0;k<520&&a<3.6;k++){const am=a+v*du/2,vm=v+acc(a)*du/2;a+=vm*du;v+=acc(am)*du;T+=Math.sqrt(Math.max(1,a*a+m/a))*du;h.push([a,T]);}return{bang,h};}
const PM={},prof=m=>{const k=m.toFixed(4);return PM[k]||(PM[k]=profile(m));};
const prR=(h,z)=>{let i=h.findIndex(q=>q[1]>=z);if(i<0)return h[h.length-1][0];if(i===0)return h[0][0];const k=(z-h[i-1][1])/(h[i][1]-h[i-1][1]||1);return mix(h[i-1][0],h[i][0],k);};
PR.mass=async(t,J)=>{TX.cmb=await want('cmb',()=>pic('cmb.jpg',true,true));if(t>216)B.ds=await want('ds',async()=>mk(await f32('desi.bin'),[0],4,0));if(t>222)await J();};
SC.mass=t=>{const s0=E0(5),e0=E1(5),t37=cs(37),t38=cs(38),t39=cs(39),t40=cs(40),t41=cs(41),t42=cs(42),t43=cs(43),t44=cs(44),t45=cs(45),t46=cs(46),mc=2/(3*Math.sqrt(3));
 if(t<t42+.1){const mf=t=>kf(t,[[t37,0],[t38+.8,.13],[t39,.14],[ce(39)+.4,.30],[t40,.33],[at(40,'it closes'),.3845],[at(40,'completely')+.3,.395],[t41,.41],[t42,.6]]),m=mf(t);const p=prof(m),H=p.h,zz=1.75,n=42;let tB=at(40,'it closes')-3;{let a=tB,b=t42;for(let i=0;i<30;i++){const q=(a+b)/2;if(mf(q)>mc)b=q;else a=q;}tB=b;}const bk=p.bang?ease(tB,tB+.75,t):0,H0=prof(.3848).h;const dn=p.bang?.55*sm(mc,.40,m)*0:0;const lift=p.bang?-1.0*sm(.386,.44,m):0;const fly=ease(t41+.3,t42+.15,t);
  const ap=[0,0,lift];const az=.4+(t-s0)*.05;const D=mix(kf(t,[[s0,4.3],[t39,3.9],[t41,3.4]]),.05,fly*fly);setCam(orb(D,az,mix(.17,.95,fly),[0,0,mix(p.bang?lift*.35:0,lift+.02,fly)],2.15),t);
  const hot=sm(.1,.385,m),c=V.mix(GO,[1,.36,.22],hot*.8);const up=[];for(let i=0;i<=n;i++){const z=Math.pow(i/n,1.25)*zz;up.push([p.bang?mix(prR(H0,z),prR(H,z),bk):prR(H,z),z+lift]);}const fz=z=>1-sm(zz*.72,zz,Math.abs(z-lift));
  lathe(p.bang?up:[...up.slice(1).map(q=>[q[0],-q[1]]).reverse(),...up],{c,al:1.15,w:1.45,nm:44,step:4,fade:fz});if(p.bang&&m<.45){const k=1-sm(.39,.45,m);lathe(up.map(q=>[q[0],2*lift-q[1]]),{c,al:1.1*k,w:1.4,nm:44,step:4,fade:z=>1-sm(zz*.72,zz,Math.abs(z-lift))});}
  const w0=p.bang?0:H[0][0];if(!p.bang)L3(circ(w0,0,0,6.2832,120),WH,2.6,1.5);else{if(bk<1)L3(circ(mix(H0[0][0],.02,bk),0,0,6.2832,120),WH,2.6,1.5*(1-bk));dot3([0,0,lift],mix(4,60,fly*fly),[1,.86,.66],3.2*sm(.386,.40,m)*(1+6*fly*fly));}
  const l0=bw(t,at(36,'no beginning')-.2,t37+.8);txt('it shrinks',1420,600,32,l0,'#cfc9ba',500);txt('the bounce',1420,408,32,bw(t,at(36,'It bounces')-.6,t37+.8),hex.wh,600);txt('it grows',1420,215,32,l0,'#cfc9ba',500);
  EQT('mass',330,130,80,t,t37+.1,t40+.4,'d',{d:1.2,ty:76});EQT('mc',330,130,86,t,t40+.6,t41+.6,'d',{d:1,ty:76});
  const ga=bw(t,t37,t41+.5);if(ga>0){const X=1700,Y0=650,Y1=170,Y=v=>mix(Y0,Y1,v/.46);ox.save();ox.globalAlpha=ga*.25;ox.fillStyle=hex.pk;ox.fillRect(X-9,Y1,18,Y0-Y1);ox.globalAlpha=ga;ox.fillRect(X-9,Y(Math.min(m,.46)),18,Y0-Y(Math.min(m,.46)));ox.fillStyle='#fff';ox.fillRect(X-26,Y(mc)-1.5,52,3);ox.restore();txt('matter  m',X,Y1-34,29,ga,hex.pk,600);txt('0.385',X+38,Y(mc),29,ga,'#fff',600,'left');}
  const fl=sm(t42-.45,t42+.1,t);return{vg:.4*(1-fl),bl:1+fl*3,exp:1+fl*fl*22,fade:sm(s0,s0+.6,t)};}
 if(t<t43-.3){const x=t-t42,k=sm(t43-1.4,t43-.3,t);setCam(cam([0,0,0],[Math.cos(.3+x*.045),Math.sin(.3+x*.045),.95-.03*x],mix(1.15,1.75,ease(t42,t43,t)),.10-.02*x),t);full(P.cmb,{...U,uA:(bindT(3,TX.cmb),3),uR:1,uPc:[0,0,0],uGn:mix(1.5,.85,ease(t42,t42+2.6,t)),uHot:1.15*Math.exp(-x*2.0),uRo:0});
  src(t,t42+3.0,t43-.5,'The oldest light there is','Nine years of data from the WMAP spacecraft  ·  released 380,000 years after the beginning');return{vg:.3,bl:1+1.5*Math.exp(-x*2),exp:1+5*Math.exp(-x*5),fade:1-k};}
 if(t<t44-.35){const u=t-t43,g=kf(t,[[t43-.3,.55],[t44,2.1]]);setCam(orb(1.7,2.7+u*.03,.24,[-.2,.0,.25],1.9),t);desi({uKs:g,uSz:.0045,uGn:.34});const hd=sm(t43,t43+.7,t);const v=Math.pow(.55/g,3),X=700,bar=(y,l,v,c)=>{ox.save();ox.globalAlpha=hd*.22;ox.fillStyle=c;ox.fillRect(X,y-7,620,14);ox.globalAlpha=hd;ox.fillRect(X,y-7,620*v,14);ox.restore();txt(l,X-24,y,29,hd,'#e8e2d4',500,'right');txt('× '+v.toFixed(2),X+644,y,29,hd,c,600,'left');};bar(668,'matter',v,'#a9c8ff');bar(716,'the slice',1,hex.go);return{vg:.45,fade:sm(t43-.3,t43+.4,t)*(1-sm(t44-.9,t44-.35,t)),sc0:[.5,.15,.40,.12],sa0:.75};}
 // every such universe settles onto the slice
 const H=prof(1.5).h,last=H[H.length-1],sh=last[0]-last[1]-.14,u=t-t44;const zt=kf(t,[[t44-.3,.02],[ce(44)+.4,3.3]]);setCam(orb(kf(t,[[t44,6.6],[t45,5.2],[e0,4.7]]),.9+u*.03,.14,[0,0,kf(t,[[t44,.75],[t45,.55],[e0,.62]])],2.15),t);
 quadr({R:1,zm:2.5,al:.55,c:GO,w:1.3,nm:36,nr:17,body:.4});const up=[];for(let i=0;i<=46;i++){const z=Math.max(.002,zt*Math.pow(i/46,1.2));up.push([prR(H,z),z+sh]);}lathe(up,{c:[1,.45,.34],al:1.15,w:1.5,nm:34,step:4,fade:z=>1-sm(1.9,2.5,z)});const tip=[prR(H,zt),zt+sh];if(tip[1]<2.4)L3(circ(tip[0],tip[1],0,6.2832,120),WH,2.2,1.3*(1-sm(t45-.6,t45,t)));
 full(P.cmb,{...U,uA:(bindT(3,TX.cmb),3),uR:.155,uPc:[0,0,sh+.03],uGn:1.5,uHot:.1,uRo:t*.05});
 {const az=CAM.uCam;for(let i=0;i<70;i++){const z=.45+2.0*hash3(i,3,1),r=prR(H,z),f=i*2.39996;if(z<zt&&z+sh<2.1){const p=[r*Math.cos(f),r*Math.sin(f),z+sh],d=V.dot(V.norm([p[0],p[1],0]),V.norm(V.sub(CAM.uCam,p)));gal(20+i,p,.20*(.7+.6*hash3(i,5,2)),1.3*(d>0?1:.3)*(1-sm(1.6,2.1,z+sh)));}}}
 const zi=H.findIndex(h=>h[0]>=1.02),f=.9+u*.03+1.0,pt=[1.02*Math.cos(f),1.02*Math.sin(f),H[zi][1]+sh],a=sm(t45-.3,t45+.5,t);if(a>0){L3(circ(1.02,pt[2],0,6.2832,120),WH,1.8,.9*a);dot3(pt,6,WH,4*a);const q=prj(pt);pl([[q[0]+14,q[1]],[q[0]+190,q[1]-0]],'#ffffff',1.5,a*.7);txt('today',q[0]+204,q[1],38,a,'#fff',600,'left');}
 const l1=bw(t,t44+1.2,t45-.2);txt('the slice',430,330,34,l1,hex.go,600);txt('a universe with matter',430,374,30,l1,'#ff9c86',500);
 const h=bw(t,t46-.1,e0-.2);if(h>0){const X=110,Y=300;txt('rate of expansion',X,Y,30,h,'#cfc9ba',500,'left');txt('today',X,Y+62,34,h,'#fff',500,'left');txt('67',X+190,Y+58,60,h,'#fff',600,'left');txt('at the end',X,Y+128,34,h,hex.go,500,'left');txt('56',X+190,Y+124,60,h,hex.go,600,'left');txt('km/s per megaparsec',X,Y+182,25,h*.85,'#a9a497',400,'left');}
 return{vg:.4,fade:sm(t44-.35,t44+.4,t)*(1-sm(e0-.5,e0,t)),sc0:[.18,.52,.2,.3],sa0:.6*h};};
// ===== 7 a5: straight along the equator
PR.a5=async t=>{if(t<254){TX.ea=await want('e0',()=>pic('earth/'+ename(0)+'.jpg'));TX.eb=TX.ea;TX.ia=TX.ib=null;TX.sp=await want('sp',()=>pic('strip.jpg'));}};
SC.a5=t=>{const s0=E0(6),e0=E1(6),t48=cs(48),t49=cs(49),t50=cs(50),t51=cs(51),t52=cs(52),t53=cs(53),t54=cs(54),t55=cs(55),t56=cs(56);const r={vg:.4,fade:sm(s0,s0+.7,t)*(1-sm(e0-.5,e0,t))};
 const T1=t51-.2;
 if(t<T1+1.2){const lo=mix(-.30,.20,(t-s0)/(t50+2.5-s0)),rad=a=>[Math.cos(a),Math.sin(a),0],pb=ease(t50-.3,T1+.4,t),h=kf(t,[[s0,.052],[t49,.040],[t50,.040]]);
  const p0=[...rad(lo)].map((x,i)=>x*(1+h)+[0,0,-.004][i]),tg0=V.mul(rad(lo+.30),1-.012);const up0=rad(lo);
  const p1=(()=>{const D=3.55,a=.16,e=.42;return[D*Math.cos(e)*Math.cos(a),D*Math.cos(e)*Math.sin(a),D*Math.sin(e)];})();const pos=pb<=0?p0:V.mul(V.norm(V.mix(V.norm(p0),V.norm(p1),pb)),Math.exp(mix(Math.log(1+h),Math.log(3.55),pb))),tg=V.mix(tg0,[0,0,0],Math.pow(pb,.7)),up=V.norm(V.mix(up0,[0,0,1],pb));
  setCam(cam(pos,tg,mix(1.55,2.15,pb),0,up),t);const ev=1-sm(T1-.5,T1+.9,t);stars({uOff:star0(17),uGn:.8*ev,uLim:6.5});earth(17,{uStK:1,uVis:ev,uSun:hsun(17.05)});
  const a0=lo-.02,ln_=ease(t48+.1,t48+2.4,t);const vis=(a,b)=>pb<.02?1:(V.dot(b,CAM.uCam)>1?1:.30+.7*(1-ev));L3(circ(1.0032,0,lo-.28,lo-.28+mix(0,.85,ln_)+pb*7.2,400),GO,mix(3.4,2.6,pb),2.0,{f:vis});
  const sl=lo+.105,sp=V.mul(rad(sl),1+h*.62);const sa=sm(t48-.2,t48+.8,t);shipL(sp,V.norm([-Math.sin(sl)+.18*Math.cos(sl),Math.cos(sl)+.18*Math.sin(sl),.22]),rad(sl),mix(.021,.05,pb),sa*mix(.62,1.1,pb)*(1-sm(T1-.2,T1+.7,t)),{w:1.25,c:WH});
  src(t,s0+.7,t50+1.4,'The equator from Ecuador to the Amazon, 17:00 UTC','GOES-19  ·  21 December 2026  ·  half a kilometre per pixel');
  if(t<T1)return r;}
 // the same circle is the waist of the slice
 const g=ease(T1-.1,T1+2.6,t);const az=.16-.02+(t-T1)*.022,el=mix(.42,.20,ease(T1,T1+3,t));const cl_=ease(t53-.6,t55+.3,t);
 const PHI=az+mix(1.05,.80,ease(t52,t53,t)),e=kf(t,[[T1,0],[t52+1,.10],[t53,.42],[e0+1,.62]]),dph=.30*Math.pow(sm(t53,e0+2,t),1.6),F=PHI+dph;const P0=[ch(e)*Math.cos(F),ch(e)*Math.sin(F),sh_(e)];
 const tn=V.norm([sh_(e)*Math.cos(F),sh_(e)*Math.sin(F),ch(e)]),nrm=V.norm([ch(e)*Math.cos(F),ch(e)*Math.sin(F),-sh_(e)]),phd=[-Math.sin(F),Math.cos(F),0];
 const cA=[3.55*Math.cos(el)*Math.cos(az),3.55*Math.cos(el)*Math.sin(az),3.55*Math.sin(el)],cT_=V.add(P0,V.add(V.mul(nrm,.20),V.mul(phd,-.05))),cB=V.add(cT_,V.add(V.mul(tn,1.75),V.add(V.mul(nrm,.75),V.mul(phd,.10))));setCam(cam(V.mix(cA,cB,cl_),V.mix([0,0,0],cT_,ease(0,.8,cl_)),2.15,0,V.norm(V.mix([0,0,1],nrm,cl_))),t);
 quadr({R:1,zm:Math.max(.02,1.5*g),al:.95*sm(T1+.1,T1+1.6,t)*mix(1,.62,cl_),body:.5*g,w:1.4});L3(circ(1,0,0,6.2832,200),GO,2.6,1.8*(1-.6*sm(T1+1,T1+3,t)),{f:(a,b)=>V.dot(b,CAM.uCam)>1?1:.45});
 const sa=sm(T1+.3,T1+1.3,t);const eng=sm(t53+.1,t53+.9,t);
 // its path through time, and the hidden pull
 L3(seg(x=>[ch(x)*Math.cos(PHI),ch(x)*Math.sin(PHI),sh_(x)],-1.0,Math.min(e,kf(t,[[t51,-1],[t51+2.4,2]])),60),WH,2.2,1.3*sa,{f:(a,b,i)=>.25+.75*i/60});
 const fwd=V.norm(V.add(V.mul(tn,1-.75*eng),V.mul(phd,.95*eng)));shipL(P0,fwd,nrm,mix(.235,.16,cl_),sa*.62,{eng:eng,w:1.25});
 const al5=ease(at(52,'always at alpha')-.4,at(52,'always at alpha')+.8,t),La=.46,Lg=.44*ease(t54-.1,t54+1.1,t);const O=P0;arr3(O,V.mul(nrm,La*al5),GD,3.4,2.0*sm(0,.1,al5),.06);if(al5>.5){const q=prj(V.add(O,V.mul(nrm,La)));eq('la',q[0]+34,q[1]-8,86,sm(.5,1,al5));}
 for(let i=0;i<5;i++){const x=-.9+i*.24;if(x<e-.1&&al5>0&&cl_<.6){const b=[ch(x)*Math.cos(PHI),ch(x)*Math.sin(PHI),sh_(x)],n=V.norm([b[0],b[1],-b[2]]);arr3(b,V.mul(n,.26*al5),GD,1.8,.7*al5*(1-cl_/.6),.045);}}
 if(Lg>.01){arr3(O,V.mul(phd,Lg),GN,3.4,1.9,.06);const q=prj(V.add(O,V.mul(phd,Lg)));eq('la4',q[0]+30,q[1]+34,66,sm(.2,.44,Lg));const k=sm(t55,t55+.7,t),s=.07;L3([V.add(O,V.mul(phd,s)),V.add(O,V.add(V.mul(phd,s),V.mul(nrm,s))),V.add(O,V.mul(nrm,s))],WH,2,1.4*k);}
 const hy=ease(t56-.1,t56+1.2,t);if(hy>0){const d=V.add(V.mul(nrm,La),V.mul(phd,Lg));arr3(O,V.mul(d,hy),WH,3.6,2.1,.07);L3([V.add(O,V.mul(phd,Lg)),V.add(O,d)],GD,1.8,.9*hy);const q=prj(V.add(O,V.mul(d,.72)));eq('la5',q[0]+44,q[1]-30,70,sm(.6,1,hy));}
 EQT('a4',330,150,100,t,at(51,'No engine')-.2,t52+1.6,'d',{d:.9,ty:84});EQT('a5',330,150,96,t,at(52,'always at alpha')-.2,t53-.2,'d',{d:1.2,ty:84});EQT('pyth',430,150,110,t,t56+.6,e0-.4,'d',{d:1.6,ty:90});
 txt('straight out of the surface',330,282,29,bw(t,at(52,'always straight'),t53-.2),'#e6dfcf',400);
 if(t<T1+1.2)r.vg=.4;return r;};
