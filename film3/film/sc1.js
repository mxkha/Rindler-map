// ===== 1 space: the real Earth on the solstice, taken away piece by piece
const FLH=28.8368,FLP=llp(-.70,-80.52,1.0);
const utc=t=>kf(t,[[4.6,17.02],[cs(2)-.1,22.4]])+0*(t);
const UT=t=>t<cs(2)-.1?mix(17.02,22.6,cl((t-4.6)/(cs(2)-4.7))):t<cs(3)+.2?mix(22.6,27.7,ease(cs(2)-1.2,cs(3)+.9,t)*1):mix(27.7,28.6,cl((t-cs(3)-.2)/8));
const UTs=(()=>{let T=null;return t=>{if(!T){const raw=[];for(let i=0;i<=1400;i++)raw.push(UT(i/40));T=raw.map((_,i)=>{let s=0,n=0;for(let j=-26;j<=26;j++){const k=cl(i+j,0,1400);s+=raw[k];n++;}return s/n;});for(let i=1;i<T.length;i++)T[i]=Math.max(T[i],T[i-1]);}return T[Math.round(cl(t*40,0,1400))];};})();
PR.space=async t=>{if(!B.gm){const a=await f32('glm.bin');B.gm=mk(a,[0],4,0);B.gm.t=a;}if(t<32.5){const h=UTs(t);await earthTex(h,t>cs(2)-2);}};
SC.space=t=>{const T0=cs(5)-1.0;if(t<T0){const h=UTs(t),h1=UTs(t+1/24);const d=kf(t,[[3.5,1.62],[12,2.72],[23,2.80],[33,2.62]]),tz=kf(t,[[3.5,1.10],[11,.0]]),ty=kf(t,[[5.5,0],[10.2,-.62],[14.6,-.62],[19.5,0]]),az=kf(t,[[3.5,-.20],[17,.0],[33,.06]]),el=kf(t,[[3.5,.02],[17,.03],[33,-.05]]);
  setCam(cam([d*Math.cos(el)*Math.cos(az),d*Math.cos(el)*Math.sin(az),d*Math.sin(el)],[0,ty,tz],2.2,kf(t,[[3.5,.10],[11,0]])),t);
  const inn=sm(3.2,6.2,t),dk=sm(cs(2),cs(3)-.2,t),lim=t<cs(3)?7.4:mix(7.4,-2.2,Math.pow(cl((t-cs(3)-.1)/3.0),.85));const turn=star0(h1)-star0(h),g=mix(.30,1.15,dk)*sm(1.2,5,t);const k=sm(.012,.03,Math.abs(turn));
  if(k<1)stars({uOff:star0(h),uGn:g*(1-k),uLim:lim});if(k>0)trails({uOff:star0(h),uTurn:turn*1.1,uGn:g*k*1.5},1500);
  const lf=1-sm(cs(4)+1.0,cs(5)-1.5,t);earth(h,{uVis:inn,uIR:sm(cs(2)+.5,cs(3)+.4,t)*mix(1.5,.0,sm(cs(4)-.2,ce(4),t))});
  if(t>cs(2)-.5)glm(h,mix(6000,460,sm(cs(3)-.4,cs(3)+.4,t)),(.10+.90*sm(cs(3)-.2,cs(3)+.5,t))*lf*1.5*Math.pow(sm(cs(2)-.5,cs(2)+1.3,t),2));
  // the first drawn line: the equator
  const q=sm(9.3,12.4,t)*1,o=1-sm(15.0,16.2,t);if(q>0&&o>0){const vis=(a)=>V.dot(a,CAM.uCam)>1.0?1:0;L3(circ(1.002,0,-1.45,-1.45+2.9*q,160),GO,2.4,1.6*o,{f:(a,b)=>vis(a)});}
  ser('Every picture of the universe in this film is real.',960,205,62,bw(t,1.2,7.6,1.1),hex.wh);ser('Only the lines were drawn.',420,372,58,bw(t,8.3,14.2,1.1),'#ffd9a0');
  src(t,6.2,cs(1)-.2,'Weather satellite GOES-19, 36,000 km up','21 December 2026, the solstice  ·  '+String(Math.floor(h)%24).padStart(2,'0')+':'+String(Math.floor((h%1)*6)*10).padStart(2,'0')+' UTC');
  src(t,cs(3)-.1,ce(3)+2.0,'Hipparcos star catalogue');src(t,cs(4)-.2,cs(5)-1.9,'Every flicker is a real lightning flash','recorded from orbit that night by GOES-19');
  return{exp:1.05,vg:.35,fade:1-sm(cs(5)-1.9,cs(5)-1.0,t)};}
 // the empty stage: four directions and time
 const a=t-T0;setCam(orb(mix(3.5,3.0,ease(T0,48,t)),.55+a*.028,.30,[0,0,mix(.06,-.34,ease(cs(7)-1.2,cs(7)+.6,t))],2.1),t);const t6=cs(6),out=1-sm(cs(7)+3.0,cs(7)+4.4,t);const dirs=[0,1,2,3].map(i=>i*Math.PI/4+.12);
 dirs.forEach((f,i)=>{const s=t6+.35+i*.28,k=ease(s,s+1.1,t);if(k<=0)return;const v=[Math.cos(f),Math.sin(f),0];L3(seg(x=>V.mul(v,x),-1.9*k,1.9*k,60),GO,2,1.15*out,{f:(a,b)=>1-sm(1.1,1.9,V.len(a))});const p=V.mul(v,1.45);const q=prj(p);txt('X'+'¹²³⁴'[i],q[0],q[1]-26,30,.9*out*sm(s+.7,s+1.2,t),hex.go,500);});
 const s5=at(6,'one direction')-.1,k=ease(s5,s5+1.2,t);if(k>0){L3([[0,0,-.95*k],[0,0,1.12*k]],BL,2.4,1.5*out);const q=prj([0,0,1.12]);txt('time',q[0]+20,q[1]+6,30,.95*out*sm(s5+.8,s5+1.3,t),hex.bl,500,'left');}
 dot3([0,0,0],3.2,WH,1.6*out*sm(t6,t6+.4,t));
 EQT('metric5',960,690,100,t,cs(7)-.2,cs(7)+3.8,'i',{d:1.8,ty:78});
 // title, sliced by one drawn line
 const s=cs(7)+4.6,e=48.42-.7;if(t>s){const al=sm(s,s+1.1,t)*(1-sm(e-.7,e,t)),c=ease(s+.5,s+2.0,t),of=mix(0,1,ease(s+1.6,s+2.6,t))*7;ox.save();ox.font=`400 190px ${FS}`;ox.letterSpacing='26px';ox.textAlign='center';ox.textBaseline='middle';ox.fillStyle=hex.wh;ox.globalAlpha=al;for(const g of[1,-1]){ox.save();ox.beginPath();ox.rect(0,g>0?0:404,W,404);ox.clip();ox.fillText('The slice',960+13+g*of,398-0);ox.restore();}ox.restore();if(c>0){setCam(cam([0,-4,0],[0,0,0],2.2),t);const x=mix(-3.6,3.6,c);L3([[-3.6,0,.022],[x,0,.022]],GO,2.2,1.5*al*(1-.55*sm(s+2,s+3.4,t)));if(c<1)dot3([x,0,.022],5,GD,3*al);}}
 return{vg:.3,exp:1};};
// ===== 2 line: one flash of lightning becomes the tip of a cone
PR.line=async t=>{if(t<54)await earthTex(28.83,1);};
const flash=(x)=>x<0?0:(Math.exp(-x*7)+.55*(x>.13?Math.exp(-(x-.13)*9):0)+.42*(x>.31?Math.exp(-(x-.31)*6):0)+.18*(x>.62?Math.exp(-(x-.62)*4):0));
SC.line=t=>{const f0=at(8,'one flash')+.1,g1=cs(9)-.75;const r={vg:.35,exp:1};
 if(t<g1+.9){const c=V.mul(FLP,mix(1.40,1.30,ease(48.4,g1+1,t)));setCam(cam(c,[0,0,0],2.2,0,[0,0,1]),t);const x=t-f0;earth(FLH,{uVis:1-sm(g1-.5,g1+.8,t),uIR:sm(48.5,49.5,t)*(.55),uFl:flash(x)*1.6,uFp:FLP,uSun:[-1,0,0]});src(t,48.9,g1+.4,'One real lightning flash, off the coast of Ecuador','22 December 2026, 04:50:12 UTC  ·  0.70° S, 80.52° W  ·  GOES-19');}
 if(t<g1-.6){dot3(FLP,4,WH,5*flash(t-f0)+(t>f0?.8:0));return r;}
 // geometry: apex at origin, z = cT, seen first from straight above
 const zc=t<g1?0:kf(t,[[g1,0],[ce(9)+.2,1.75]]);const el=kf(t,[[g1+.5,1.552],[at(9,'climbs')+1.9,.24],[cs(12),.22],[cs(13),.26],[cs(15),.22],[90,.2]]),az=-1.35+(t-g1)*.018;const D=kf(t,[[g1,3.2],[ce(9)+.4,5.0],[cs(11)-.4,4.6],[cs(12),4.5],[cs(12)+3,5.2],[cs(13)+1,5.9],[cs(15)-.4,5.9],[89,5.2]]);setCam(orb(D,az,el,[0,0,kf(t,[[g1,0],[ce(9),.62],[cs(12),.5],[cs(12)+3,.0],[cs(13)+1,-.22],[90,.10]])],2.15),t);
 const t12=cs(12),t15=cs(15),dc=mix(1,.40,sm(cs(11),cs(11)+1,t))*(1-sm(87.6,89.0,t));const zz=Math.max(zc,.001);
 const full_=sm(t12-.3,t12+1.8,t);for(let i=0;i<40;i++){const f=i*Math.PI/20;const p=[Math.cos(f)*zz,Math.sin(f)*zz,zz];const v=V.norm(V.sub(CAM.uCam,V.mul(p,.5))),n=V.norm([Math.cos(f),Math.sin(f),-1]);const k=Math.pow(1-Math.abs(V.dot(n,v)),2);L3([[0,0,0],p],BL,1.3,dc*(.10+.55*k)*sm(0,.25,zz));if(full_>0)L3([[0,0,0],[p[0],p[1],-zz]].map(q=>q),BL,1.2,dc*full_*(.08+.4*k));}
 for(let k=1;k<=6;k++){const z=k*.29;if(z<zz)L3(circ(z,z,0,6.2832,96),BL,1.1,dc*.28);if(full_>0)L3(circ(z,-z,0,6.2832,96),BL,1.0,dc*.2*full_);}
 L3(circ(zz,zz,0,6.2832,140),WH,2.6,mix(1.5,.6,sm(cs(11)-.2,cs(11)+1.2,t))*sm(0,.05,zz)*(1-sm(87.6,89.0,t)));dot3([0,0,0],4.5,WH,3.2*(1-sm(87.6,89.0,t))*sm(g1-.6,g1,t)*(1-.4*sm(ce(9),cs(11),t)));
 const la=bw(t,cs(9)+1.0,cs(10)+.2);if(la>0){const q=prj([zz*Math.cos(az+1.5708)*.98,zz*Math.sin(az+1.5708)*.98,zz]);txt('the edge of the light',q[0]+28,q[1]-6,29,la,hex.bl,500,'left');}
 // us, outside
 const PHI=az+1.42,cph=Math.cos(PHI),sph=Math.sin(PHI),us=(e,R=1)=>[R*ch(e)*cph,R*ch(e)*sph,R*sh_(e)];
 const e=t<cs(11)?0:kf(t,[[at(11,'that everyone')-.2,0],[at(11,'everyone')+1.3,.82],[at(11,'Call it'),.0+.35],[t12-.2,-.95],[t12+1.6,1.05]]);const ua=sm(cs(10)-.1,cs(10)+.6,t)*(1-sm(cs(13)-.6,cs(13),t));
 if(ua>0){const p=us(e);dot3(p,5.5,GD,3*ua);if(t<cs(11)-.3){const q=prj(p);txt('us',q[0]+24,q[1]-20,34,ua*(1-sm(cs(11)-.8,cs(11)-.3,t)),hex.gd,500,'left');}
  const k=ease(cs(11)+.2,cs(11)+1.4,t),b=1-sm(t12+.2,t12+1.2,t);if(k>0&&b>0){L3([[0,0,0],V.mul(p,k)],BL,2.4,1.7*b);const m=prj(V.mul(p,.52));eq('lxi',m[0],m[1]-34,88,b*sm(at(11,'Call it')-.1,at(11,'Call it')+.4,t));
   L3([[p[0],p[1],0],p],WH,1.2,.55*b*sm(cs(11)+1.4,cs(11)+2,t),{dash:.05});L3([[0,0,0],[p[0],p[1],0]],WH,1.2,.55*b*sm(cs(11)+1.4,cs(11)+2,t),{dash:.05});
   const h=b*sm(cs(11)+1.4,cs(11)+2.2,t);const X=1330,Y=560;txt('distance out',X,Y,30,h*.8,'#cfc9ba',400,'right');txt(ch(e).toFixed(2),X+36,Y,34,h,'#cfc9ba',500,'left');txt('time up',X,Y+48,30,h*.8,'#cfc9ba',400,'right');txt((e<0?'−':'')+Math.abs(sh_(e)).toFixed(2),X+36,Y+48,34,h,'#cfc9ba',500,'left');txt('ξ',X,Y+104,40,h,hex.bl,500,'right');txt('1.00',X+36,Y+104,40,h,hex.bl,600,'left');}
  if(t>t12-.3)L3(seg(x=>us(x),-1.15,Math.max(-1.15,e),70),GD,2.6,1.6*ua);}
 const rv=ease(t12+1.5,t12+3.7,t);if(rv>0){const fam=sm(t15-.2,t15+1.4,t);quadr({R:1,zm:1.62,az:6.2832*rv,a0:PHI,al:mix(.95,.75,fam),nm:Math.max(3,Math.round(40*1))*1,c:GO,body:rv>.995?.5*sm(t12+3.5,t12+5.0,t):0});
  if(fam>0)[[.55,[1,.42,.22]],[1.5,[1,.74,.34]],[2.05,[1,.84,.55]]].forEach(([R_,c],i)=>quadr({R:R_,zm:1.62,al:.42*sm(t15+i*.3,t15+1.2+i*.3,t),c,nm:30,nr:11,body:.3}));}
 EQT('hyper',960,712,92,t,t12+2.2,cs(13)-.1,null,{d:1});
 EQT('map',960,84,72,t,cs(13)-.4,cs(14)-.2,'d',{d:1.3,ty:62});const p1=cs(13)+1.0;const pa=bw(t,p1,t15+.5,.5),pb=sm(t15,t15+.6,t);if(pa>0)eq('pre',960,700,82,pa,cl((t-p1)/1.6));tag('d',960,778,bw(t,p1+1,t15+.5));if(pb>0)eq('preh',960,700,82,pb*(1-sm(89.1-.5,89.1,t)));
 // clocks on each surface, each at its own rate
 const kq=sm(at(15,'How fast')-.2,at(15,'How fast')+.6,t);if(kq>0)[.55,1,1.5,2.05].forEach((R_,i)=>{const p=us(.0,R_),q=prj(p);clock(q[0],q[1],31,(t-t15)*1.55*R_,kq,['#ff9a62','#ffb454','#ffd080','#ffe2b0'][i]);});
 return{...r,sc0:[.5,.155,.52,.14],sa0:.8*bw(t,p1,89.4),sc1:[.5,.88,.45,.12],sa1:.7*bw(t,cs(13)-.4,cs(14)-.2)};};
// ===== 3 choice: one surface, and a universe falls out of it
PR.choice=async(t,J)=>{await J();};
const PK_=[0,2,4,5,8,9,10,11,14,16,17,20,22,24,26,28,31,33,35,38,40,43,47,52,55,58,61,64,68,71,74,77,80,83,86,89];
SC.choice=t=>{const s0=TL.scenes[2].t,t17=cs(17),t18=cs(18),t19=cs(19),t20=cs(20),t21=cs(21),t22=cs(22),r={vg:.35};
 const az=-1.35+(TL.scenes[1].t+TL.scenes[1].d-cs(9)+.75)*.018+(t-s0)*mix(.018,.03,sm(t18,t19,t));const sp=ease(t21-1.1,t21+1.4,t);
 const el=kf(t,[[s0,.2],[t18-.2,.2],[t19,.12],[t20,.22],[t21-1.2,.34],[t21+1,.42]]),D=kf(t,[[s0,5.2],[t17+3,4.5],[t18+1.4,3.4],[t19+2,4.1],[t20+2,4.6],[t21,4.8],[t22,4.4],[127.4,5.0]]);setCam(orb(D,az,el,[0,0,kf(t,[[s0,.1],[t18,.0],[t19,.25],[t20,.0]])],2.15),t);
 const fam=1-sm(t17+1.0,t17+3.4,t),gone=1-sp;[[.55,[1,.42,.22]],[1.5,[1,.74,.34]],[2.05,[1,.84,.55]]].forEach(([R_,c])=>quadr({R:R_,zm:1.62,al:.42*fam,c,nm:30,nr:11,body:.3}));
 const pop_=sm(t17+1.6,t17+3.2,t);quadr({R:1,zm:mix(1.62,2.3,ease(t18,t19+2,t)),al:mix(.75,1.15,pop_)*gone,c:GO,w:1.5,body:.6});
 const PHI=az+1.42-(t-s0)*.0,us=(e,R=1)=>[R*ch(e)*Math.cos(PHI),R*ch(e)*Math.sin(PHI),R*sh_(e)];
 // clocks: only one agrees with the label
 const ck=1-sm(t18-.3,t18+.5,t),T0=(t-cs(15));[.55,1,1.5,2.05].forEach((R_,i)=>{const q=prj(us(0,R_));clock(q[0],q[1],31,T0*1.55*R_,ck*(i===1?1:Math.min(1,fam*1.2)),['#ff9a62','#ffb454','#ffd080','#ffe2b0'][i]);});
 const mk_=bw(t,t17+.4,t18+.3,.6);if(mk_>0){clock(1560,300,58,T0*1.55,mk_,'#f4f1ea');txt('the label τ',1560,392,30,mk_,'#e8e2d4',500);const q=prj(us(0,1));if(pop_>0){ox.save();ox.globalAlpha=pop_*mk_*.6;ox.strokeStyle=hex.go;ox.setLineDash([7,8]);ox.lineWidth=2;ox.beginPath();ox.moveTo(q[0]+40,q[1]-8);ox.lineTo(1492,316);ox.stroke();ox.restore();}}
 EQT('choice',960,110,112,t,t17+2.1,t19-.2,'c',{d:1.2,ty:82});
 // real galaxies ride the surface up through time
 const e=kf(t,[[t18+.2,-.15],[t20+3.4,1.22],[t21,1.25]]),ga=sm(t18+.6,t19+.8,t);if(ga>0&&gone>0){const n=26;for(let i=0;i<n;i++){const f=i*6.2832/n+.1*hash3(i,1,2),p=[ch(e)*Math.cos(f),ch(e)*Math.sin(f),sh_(e)];const v=V.sub(CAM.uCam,p);const ft=V.dot(V.norm([p[0],p[1],-p[2]]),V.norm(v))>0?1:.35;gal(PK_[i],p,.34,1.5*ga*gone*ft);if(t<t21)L3(seg(x=>[ch(x)*Math.cos(f),ch(x)*Math.sin(f),sh_(x)],Math.max(-.15,e-.7),e,14),GD,1.3,.8*ga*gone*ft,{f:(a,b,j)=>j/14});}
  L3(circ(ch(e),sh_(e),0,6.2832,140),WH,2.0,1.0*ga*(1-sm(t21+.6,t21+1.6,t)));}
 const y=700;const x1=t19+.2;if(t>x1-.1&&t<t20-.1){const k=at(19,'and what')-.1;eq('prex',960,y,84,bw(t,x1,k+.5,.5),cl((t-x1)/1.4));EQT('flrw',960,y-8,100,t,k,t20+3.2,'d',{d:1.4,ty:72});}else if(t>=t20-.1)EQT('flrw',960,y-8,100,t,at(19,'and what')-.1,t20+3.2,'d',{d:1.4,ty:72});
 src(t,t20+.3,t21-1.6,'Galaxies: James Webb Space Telescope, JADES deep field');
 // the space of one moment: a closed sphere with galaxies on its skin
 if(sp>0){const e1=1.25,b=t<t22-1.4?ch(e1):kf(t,[[t22-1.4,ch(e1)],[at(22,'smallest')+.7,1],[at(22,'and it grows')-.1,1],[127.2,1.62]]);const Z=sh_(e1)*(1-sp);const c0=CAM;const lift=[0,0,Z];const old=CAM.uCam;
  gals();lines();dots();const S=b;CAM={...CAM,uCam:V.sub(old,lift)};U={...U,uCam:CAM.uCam};quadr({R:S,s:-1,zm:S,al:.85*sp,c:GO,w:1.35,body:.55,nr:13});const n=360,rot=(t-t21)*.05;for(let i=0;i<n;i++){const z=1-2*(i+.5)/n,h=Math.sqrt(1-z*z),f=i*2.39996+rot;const u=[h*Math.cos(f),h*Math.sin(f),z],p=V.mul(u,S);const d=V.dot(u,V.norm(V.sub(CAM.uCam,p)));const k=sm(0,1,cl(sp*2-1-Math.abs(z)*.8+.5));gal(12+i,p,S*.105,1.35*k*(d>0?.35+.65*d:.16));}
  const la=sm(t22,t22+.8,t);if(la>0){const a=az+1.25,p=V.mul([Math.cos(a),Math.sin(a),0],S);L3([[0,0,0],p],BL,2.6,1.7*la);dot3([0,0,0],4,WH,2*la);const q=prj(V.mul(p,.5));eq('lL',q[0],q[1]-34,84,la*(1-sm(at(22,'and it')-.2,at(22,'and it')+.3,t)));}
  gals();lines();dots();CAM=c0;U={...U,uCam:c0.uCam};}
 EQT('b',330,392,74,t,at(22,'with radius'),127.4-.2,'d',{d:1.4,ty:72});
 return{...r,sc0:[.5,.14,.42,.14],sa0:.75*bw(t,x1,t20+3.2),sc1:[.5,.865,.3,.13],sa1:.7*bw(t,t17+2.1,t19-.2)};};
