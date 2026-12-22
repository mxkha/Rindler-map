const SC={};
// 1. A real place, then everything is taken away
SC.planet=(t)=>{const T=TL.scenes[0].d,k=t/T;const g=at(1,'The planet'),st=at(1,'The stars'),all=at(1,'All matter');
 const a=mix(-.22,.10,k);const alt=mix(1.070,1.10,sm(0,T,t));const pos=V.mul(V.norm([Math.cos(a),Math.sin(a),.16]),alt);const rad=V.norm(pos);const tan=V.norm(V.cross([.0,-.12,1],rad));
 setCam(cam(pos,V.add(pos,V.add(tan,V.mul(rad,-.285+.05*k))),1.7,mix(-.20,-.09,k),rad),t);
 const v=1-sm(g,g+1.7,t);const th=mix(-.42,-.13,ease(0,.8,k))+a;const sun=V.norm([Math.sin(th)*1.,Math.cos(th),.20]);const sd=V.norm(V.add(V.mul(rad,mix(-.30,-.17,k)),V.add(V.mul(tan,1),V.mul(V.cross(tan,rad),.30))));
 sky(.9*(1-sm(st,all+.8,t)),sm(st,all+1.6,t));
 if(v>.002){gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);bindT(2,tP);full(P.planet,{...U,uP:2,uSun:sd,uRot:.61+t*.0006,uVis:v,uPc:[0,0,0]});}
 const d=mix(.050,.060,k),c=CAM;const sp=V.add(c.uCam,V.add(V.mul(c.uZ,d),V.add(V.mul(c.uX,mix(-.016,.004,sm(0,T,t))),V.mul(c.uY,mix(-.002,.0005,k)))));
 const yw=mix(.75,.30,k),f=V.norm(V.add(V.mul(c.uX,Math.cos(yw)),V.add(V.mul(c.uZ,Math.sin(yw)),V.mul(c.uY,.07))));
 ship(sp,f,V.add(V.mul(c.uY,.82),V.add(V.mul(c.uZ,-.55),V.mul(c.uX,.1))),.0125,{key:V.add(sd,V.add(V.mul(c.uX,.65),V.mul(c.uY,.35))),kc:V.mix([4.2,3.1,2.1],[2.2,2.3,2.7],1-v),fil:V.mix(V.mul(rad,-1),V.mul(c.uX,-1),1-v),fc:V.mix([.05,.07,.1],[.16,.25,.42],v),eng:.25*(1-sm(all,all+2,t))});
 const tt=ce(1)+.35;txt('THE SLICE',960,300,104,sm(tt,tt+1.1,t)*(1-sm(T-.75,T-.15,t)),'#f6f1e6',300,'center',38);txt('a thought experiment',960,392,36,sm(tt+.7,tt+1.6,t)*(1-sm(T-.75,T-.15,t)),'#cfc7b6',400,'center',5);
 return{exp:1.05,sc0:[.5,.58,.36,.3],sa0:.35*sm(tt,tt+1,t)};};
// 2. Flat five-dimensional space
SC.void=(t)=>{const s=TL.scenes[1],k=(t-s.t)/s.d;setCam(orb(mix(3.1,4.6,ease(0,1,k)),mix(-1.25,-.85,k),mix(.05,.16,k),[0,0,.15],2.3),t);
 sky(0,1);dust(1.2,5);
 const p=[.05,0,.12+.03*Math.sin(t*.4)];ship(p,[Math.cos(.3+k*.35),Math.sin(.3+k*.35),.06],[0,-.62,.8],.82,{key:[.7,-.65,.5],kc:[2.5,2.6,2.9],fil:[-.6,.5,-.3],fc:[.03,.05,.10]});
 const ax=sm(at(3,'up is time'),at(3,'up is time')+1.2,t)*(1-sm(s.t+s.d-.8,s.t+s.d-.1,t));
 if(ax>0){const b=[-1.35,-.2,-.75];const O=prj(b),Zt=prj(V.add(b,[0,0,1.35*ax])),X1=prj(V.add(b,[.75*ax,0,0])),Y1=prj(V.add(b,[0,.95*ax,0]));arrow(O,Zt,'#ffe08a',3,ax);arrow(O,X1,'#8fd0ff',3,ax);arrow(O,Y1,'#8fd0ff',3,ax);txt('time',Zt[0],Zt[1]-30,34,ax,'#ffe08a');txt('space',X1[0]+14,X1[1]+30,34,ax,'#8fd0ff');}
 EQT('metric5',960,118,92,t,at(2,'Five dimensions')-.4,s.t+s.d-.5,'c',{ty:92});
 return{exp:1.1};};
// 3. One flash of light: the cone
SC.cone=(t)=>{const s=TL.scenes[2],k=(t-s.t)/s.d;setCam(orb(mix(6.4,5.2,ease(0,1,k)),mix(-1.0,-.62,k),mix(.20,.12,k),[0,0,.35],2.2),t);
 sky(.25,.75);dust(.6,6);const f0=at(4,'one flash');const z=cl((t-f0)*.42,0,2.6);
 const lo=sm(at(4,'its path'),at(4,'its path')+2,t);
 surf({L:[{R:.004,a:.62,z0:-.08,z1:z,g:.35,c:ICE},{R:.004,a:.26*lo,z0:-2.3*lo,z1:-.05,g:.3,c:ICE}],uFlash:t>f0?(t-f0)*.42:-99,uPlasma:.8});
 if(t>f0-.05){const o=prj([0,0,0]);const b=Math.exp(-(t-f0)*1.6)+.12;const g=ox.createRadialGradient(o[0],o[1],0,o[0],o[1],260*b+20);g.addColorStop(0,`rgba(255,255,255,${cl(b*1.4)})`);g.addColorStop(.15,`rgba(200,225,255,${cl(b*.6)})`);g.addColorStop(1,'rgba(120,170,255,0)');ox.fillStyle=g;ox.fillRect(0,0,W,H);}
 const sh=.42;const sp=hyp(.10,sh,1.75);ship(sp,[Math.cos(sh-.9),Math.sin(sh-.9),.05],[.5,-.35,.75],.46,{key:[-.4,-.3,.5],kc:[2.0,2.3,2.8],fil:[-1,0,0],fc:[.10,.16,.28]});
 const m=sm(at(5,'every point'),at(5,'distance')+.8,t)*(1-sm(s.t+s.d-.8,s.t+s.d-.1,t));if(m>0){const a=prj([0,0,0]),b=prj(V.mul(sp,.80));pl([a,[mix(a[0],b[0],m),mix(a[1],b[1],m)]],'#ffe9c4',3,m,[14,12]);eq('lxi',(a[0]+b[0])/2+20,(a[1]+b[1])/2-50,110,sm(at(5,'Call it'),at(5,'Call it')+.6,t)*m);}
 EQT('hyper',960,112,96,t,at(5,'distance'),s.t+s.d-.3,'d',{ty:92});
 return{exp:1.1,sc0:[.5,.88,.36,.2],sa0:.8*sm(at(5,'distance')-.4,at(5,'distance')+.5,t)};};
// 4. All the surfaces at once
const XI=[.55,1,1.5,2.05];
SC.family=(t)=>{const s=TL.scenes[3],k=(t-s.t)/s.d;setCam(orb(mix(6.6,7.6,ease(0,1,k)),mix(-.62,-.05,k),mix(.13,.24,k),[0,0,.1],2.2),t);
 sky(.25,.75);dust(.5,7);const t0=cs(6);
 const L=XI.map((R,i)=>{const g=sm(t0+.2+i*1.25,t0+1.9+i*1.25,t);return{R,a:g*(.62-.08*i),z0:-2*g,z1:2*g,g:.8,c:V.mix([.95,.72,.45],[.28,.50,1.],i/3)};});
 L.push({R:.004,a:.22,z0:-2,z1:2,g:.2,c:ICE});surf({L,uPlasma:.75});
 const cA=sm(at(8,'How fast'),at(8,'How fast')+1,t)*(1-sm(s.t+s.d-.7,s.t+s.d-.1,t));
 const az=mix(-.62,-.05,k);XI.forEach((R,i)=>{const p=prj([-CAM.uX[0]*R*.99,-CAM.uX[1]*R*.99,0]);const x=300,y=640-i*122;pl([[x+58,y],[mix(x,p[0],.45),y],p],i===1?'#ffb454':'#8fb4e8',2,cA*.8);clock(x,y,50,Math.max(0,t-at(8,'How fast'))*R*1.5,cA,i===1?'#ffb454':'#bcd8ff');});
 EQT('pre',960,118,96,t,at(7,'you get this'),s.t+s.d-.4,'d',{d:2.2,ty:112});
 const hl=sm(at(8,'middle'),at(8,'middle')+.5,t)*(1-sm(s.t+s.d-.7,s.t+s.d-.2,t));if(hl>0){const im=EQ.pre,w=im.width*96/112;const x0=960-w/2+w*.245,x1=960-w/2+w*.505;pl([[x0,196],[x1,196]],'#ffb454',4,hl);}
 return{exp:1.05,sc0:[.5,.86,.6,.24],sa0:.85*sm(at(7,'you get'),at(7,'you get')+1,t)};};
// 5. Rindler's choice
SC.choice=(t)=>{const s=TL.scenes[4];const pk=at(9,'Pick the'),dr=at(10,"Don't step"),un=at(11,'That is');
 const r=kf(t,[[s.t,7.6],[pk,7.3],[dr+1,4.6],[un+1,3.5],[s.t+s.d,3.3]]),az=mix(-.05,.95,(t-s.t)/s.d),el=kf(t,[[s.t,.24],[pk,.22],[dr+2,.10],[s.t+s.d,.17]]);
 setCam(orb(r,az,el,[0,0,mix(.1,.05,sm(pk,pk+2,t))],2.2),t);sky(.25,.75);dust(.5,6);const go=1-sm(pk,pk+2.6,t),on=sm(pk+.3,pk+2.6,t);
 const L=XI.map((R,i)=>({R,a:i===1?mix(.54,1.0,on):go*(.62-.08*i),z0:-2,z1:2,g:i===1?1:.8,c:i===1?V.mix([.73,.65,.63],AMB,on):V.mix([.95,.72,.45],[.28,.50,1.],i/3)}));L.push({R:.004,a:.22*go,z0:-2,z1:2,g:.2,c:ICE});
 surf({L,uPlasma:mix(.75,1.5,on)});
 const ph=az-.42,sp=hyp(.02,ph,1.03);const sh=sm(dr-1.6,dr+.6,t);if(sh>0)ship(V.add(sp,V.mul([Math.cos(ph),Math.sin(ph),0],(1-sh)*1.6)),[-Math.sin(ph),Math.cos(ph),0],V.norm([Math.cos(ph),Math.sin(ph),.55]),.20,{v:sh,key:[Math.cos(ph+.9),Math.sin(ph+.9),.6],kc:[2.2,2.3,2.6],fil:[-Math.cos(ph),-Math.sin(ph),0],fc:[.55,.32,.13]});
 EQT('choice',960,112,108,t,pk+1.0,cs(10)+2.4,'c',{ty:100});
 EQT('flrw',960,112,108,t,at(10,'what remains'),s.t+s.d-.2,'d',{d:2,ty:100});
 return{exp:1.05,sc0:[.5,.86,.5,.25],sa0:.86*sm(pk+.6,pk+1.4,t)};};
// 6a. Galaxies as threads
SC.threads=(t)=>{const s=TL.scenes[5],k=(t-s.t)/s.d;const e=mix(-1.05,1.42,ease(-.12,1.02,k));setCam(orb(mix(3.6,6.2,ease(0,1,k)),.95+k*.5,mix(.30,.34,k),[0,0,mix(-.25,.75,ease(0,1,k))],2.2),t);
 sky(.3,.7);dust(.4,6);surf({L:[{R:1,a:.8,z0:-2.4,z1:2.6,g:.35,c:AMB}],uNow:e,uNowA:1,uThr:1.5,uPlasma:.7});
 P_(B.ring,1,{uSize:.10,uGain:1.5,uA0:e});
 const p=prj(hyp(e,1.95+k*.5));txt('now',p[0]+70,p[1]-4,38,sm(s.t+1,s.t+2,t)*(1-sm(s.t+s.d-.8,s.t+s.d-.2,t)),'#fff0d8');
 return{exp:1.1};};
// 6b. One moment at a time: a closed space that grows
SC.balloon=(t)=>{const s=TL.scenes[6],k=(t-s.t)/s.d;const b0=at(13,'It was smallest'),g0=at(13,'it grows');const e=kf(t,[[s.t,.42],[b0+1,0],[g0,.06],[s.t+s.d,2.25]]);const R=ch(e);
 const br=kf(t,[[s.t,4.6],[g0,3.9],[s.t+s.d,11]]),ba=1.45+k*.55,bo=-.17*br*sm(g0-1.5,g0+2,t);setCam(orb(br,ba,.22-.1*k,[-Math.sin(ba)*bo,Math.cos(ba)*bo,0],2.2),t);sky(.55,.45);
 surf({L:[{R:R*.995,a:.55,z0:-99,z1:99,g:.0,c:[.42,.55,1.]}],uS:-1,uPlasma:.45});
 P_(B.web,2,{uSize:.060*Math.pow(R,.35),uGain:1.15,uA0:R,uA1:1});
 const m=sm(at(13,'with radius'),at(13,'with radius')+.9,t)*(1-sm(g0+2.6,g0+3.4,t));if(m>0){const a=prj([0,0,0]),c=CAM;const q=prj(V.mul(V.norm(V.add(c.uX,V.mul(c.uY,.25))),R));pl([a,[mix(a[0],q[0],m),mix(a[1],q[1],m)]],'#7fc4ff',4,m);eq('lL',(a[0]+q[0])/2,(a[1]+q[1])/2-44,92,m);}
 EQT('b',430,110,96,t,g0-.2,at(14,'And late')+.4,'d',{ty:96});EQT('Hinf',430,120,104,t,at(14,'steady'),s.t+s.d-.2,'d',{ty:100});
 return{exp:1.1,sc0:[.22,.86,.25,.22],sa0:.5*sm(g0,g0+1,t)};};
// 7a. The equator
SC.equator=(t)=>{const s=TL.scenes[7],k=(t-s.t)/s.d;const a0=kf(t,[[s.t,2.05],[s.t+s.d,3.75]]);const az=mix(2.35,3.3,ease(0,1,k));setCam(orb(mix(3.3,4.5,ease(0,1,k)),az,mix(.24,.34,k),[0,0,0],2.5),t);sky(.8,0);
 const sun=V.norm([Math.cos(az-1.12),Math.sin(az-1.12),.38]);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);bindT(2,tP);full(P.planet,{...U,uP:2,uSun:sun,uRot:.30,uVis:1,uPc:[0,0,0]});
 const r=1.05,f=a=>prj([r*Math.cos(a),r*Math.sin(a),0]);const vis=a=>{const p=[r*Math.cos(a),r*Math.sin(a),0];const d=V.sub(p,CAM.uCam),l=V.len(d),u=V.norm(d),b=V.dot(CAM.uCam,u),c=V.dot(CAM.uCam,CAM.uCam)-1,D=b*b-c;return D<0||-b-Math.sqrt(D)>l;};
 let run=[];for(let i=0;i<=160;i++){const a=a0-Math.min(5.8,(t-s.t)*.75+.2)*(1-i/160);if(vis(a))run.push(f(a));else{pl(run,'#ffcf8a',4,.95);run=[];}}pl(run,'#ffcf8a',4,.95);
 const p=[r*Math.cos(a0),r*Math.sin(a0),0],tn=[-Math.sin(a0),Math.cos(a0),0];ship(p,tn,p,.075,{key:sun,kc:[3.4,3.2,3],fil:V.mul(p,-1),fc:[.16,.22,.32]});
 const m=sm(at(15,'Yet from'),at(15,'Yet from')+.9,t);if(m>0){const q=prj(V.add(p,V.mul(tn,1.0*m)));pl([prj(V.add(p,V.mul(tn,.12))),q],'#cfe4ff',3,m*.8,[12,12]);const y=prj(V.mul(p,1-.62*m*1.0));arrow(prj(V.mul(p,.93)),y,'#ffb454',6,sm(at(15,'always bending')-.6,at(15,'always bending')+.3,t));txt('straight on',q[0],q[1]-30,30,m,'#cfe4ff');}
 return{exp:1.0};};
// 7b. Riding the surface; the acceleration nobody inside feels
const ridePos=(t)=>{const a=TL.scenes[8].t,b=TL.scenes[9].t+TL.scenes[9].d;const e=mix(-.30,.10,ease(a-2,TL.scenes[9].t,t));return{e,ph:.35};};
function rideBase(t,c){setCam(c,t);sky(.35,.65);dust(.5,3);const{e,ph}=ridePos(t);surf({L:[{R:1,a:.95,z0:-2,z1:2,g:1,c:AMB}],uPlasma:1.25,uNow:e,uNowA:.55});const n=[ch(e)*Math.cos(ph),ch(e)*Math.sin(ph),sh_(e)],p=hyp(e,ph,1.09);return{e,ph,n,p,tn:[-Math.sin(ph),Math.cos(ph),0],up:V.norm([sh_(e)*Math.cos(ph),sh_(e)*Math.sin(ph),ch(e)])};}
SC.ride=(t)=>{const s=TL.scenes[8],k=(t-s.t)/s.d;const{e,ph}=ridePos(t);const p0=hyp(e,ph,1.12);const c=orb(mix(1.55,2.25,ease(0,1,k)),mix(-.55,-.42,k),mix(.36,.30,k),V.add(p0,[0,0,.05]),2.2);const q=rideBase(t,c);
 let L=[];for(let i=0;i<=70;i++)L.push(prj(hyp(mix(-1.3,q.e,i/70),ph,1.012)));pl(L,'#ffe3b0',4,.8);
 ship(q.p,q.tn,V.norm(V.add(q.n,[0,0,.5])),.17,{key:[.35,-.75,.55],kc:[3.4,3.5,3.9],fil:V.mul(q.n,-1),fc:[.62,.36,.15]});
 const a5=at(17,'it accelerates');const m=sm(a5,a5+1.1,t);const A=prj(V.add(q.p,V.mul(q.n,.07))),Bq=prj(V.add(q.p,V.mul(q.n,.07+.62*m)));arrow(A,Bq,'#ffb454',7,m);eq('la',Bq[0]+40,Bq[1]-8,96,sm(a5+.7,a5+1.3,t));
 EQT('a4',420,150,108,t,at(16,'Its four'),a5-.2,'d',{ty:92});EQT('a5',420,150,112,t,at(17,'at alpha')-.3,s.t+s.d-.2,'d',{ty:104});
 return{exp:1.05,sc0:[.22,.82,.26,.26],sa0:.85*sm(at(16,'Its four')-.5,at(16,'Its four')+.5,t)};};
// 8. The right triangle
SC.triangle=(t)=>{const s=TL.scenes[9],k=(t-s.t)/s.d;const{e,ph}=ridePos(t);const p0=hyp(e,ph,1.12);const c=orb(mix(2.25,2.5,ease(0,.5,k)),mix(-.42,-.62,ease(0,1,k)),mix(.30,.62,ease(0,.6,k)),V.add(p0,[.12*k,.18*k,.05]),2.2);const q=rideBase(t,c);{const L=[];for(let i=0;i<=70;i++)L.push(prj(hyp(mix(-1.3,q.e,i/70),ph,1.012)));pl(L,'#ffe3b0',4,.8*(1-sm(s.t+.3,s.t+2.2,t)));}const fi=at(18,'fire the');const en=sm(fi,fi+1,t);
 ship(q.p,q.tn,V.norm(V.add(q.n,[0,0,.4])),.17,{key:[.35,-.75,.55],kc:[2.4,2.5,2.8],fil:V.mul(q.n,-1),fc:[.62,.36,.15],eng:en*1.6});
 const m4=sm(at(18,'You add'),at(18,'You add')+1.4,t),ma=1,m5=sm(at(18,'So the two'),at(18,'So the two')+1.4,t);const o=V.add(q.p,V.mul(q.n,.07));const E4=V.add(o,V.mul(q.tn,.52)),EA=V.add(o,V.mul(q.n,.62)),E5=V.add(EA,V.mul(q.tn,.52));
 const Oo=prj(o);arrow(Oo,prj(EA),'#ffb454',7,1);const lb=ease(s.t,s.t+1.6,t);eq('la',prj(EA)[0]+mix(40,10,lb),prj(EA)[1]+mix(-8,52,lb),mix(96,88,lb),1);if(m4>0){const x=prj(V.mix(o,E4,m4));arrow(Oo,x,'#9fd6ff',7,m4);eq('la4',prj(E4)[0]-8,prj(E4)[1]-48,88,m4);}
 if(m5>0){const x=prj(V.mix(o,E5,m5));pl([prj(E4),prj(E5)],'#ffb454',2.5,m5*.7,[10,10]);pl([prj(EA),prj(E5)],'#9fd6ff',2.5,m5*.7,[10,10]);arrow(Oo,x,'#fff6e2',7,m5);eq('la5',prj(E5)[0]+50,prj(E5)[1]-14,88,m5);}
 EQT('pyth',420,150,124,t,at(18,'So the two')+1,s.t+s.d-.3,'d',{ty:98});
 return{exp:1.05,sc0:[.22,.82,.26,.26],sa0:.85*sm(at(18,'So the two')+.5,at(18,'So the two')+1.5,t)};};
// 9. The same number is the bending
SC.bend=(t)=>{const s=TL.scenes[10],k=(t-s.t)/s.d;setCam(orb(mix(3.2,4.5,ease(0,1,k)),mix(.1,1.0,k),mix(.62,.34,k),[0,0,0],2.2),t);sky(.35,.65);dust(.4,5);surf({L:[{R:1,a:.85,z0:-1.7,z1:1.7,g:.9,c:AMB}],uPlasma:1.1,uBend:sm(s.t+.5,s.t+2,t)*1.5});
 const ci=seg(a=>prj([Math.cos(a),Math.sin(a),0]),0,6.2832*sm(s.t+.6,s.t+3.4,t),140);pl(ci,'#ffd9a0',4,.9);const m=sm(s.t+2,s.t+3,t);const a=CAM.uCam,ph=Math.atan2(a[1],a[0])+.9;const r=[Math.cos(ph)*m,Math.sin(ph)*m,0];pl([prj([0,0,0]),prj(r)],'#7fc4ff',4,m);eq('lL',(prj([0,0,0])[0]+prj(r)[0])/2,(prj([0,0,0])[1]+prj(r)[1])/2-42,88,m);
 EQT('K',470,130,102,t,at(19,'the bending'),s.t+s.d-.3,'d',{ty:104});EQT('Lam',1470,130,102,t,at(19,'as a cosmological'),s.t+s.d-.3,'d',{ty:104});
 return{exp:1.05,sc0:[.24,.83,.3,.26],sa0:.86*sm(at(19,'the bending'),at(19,'the bending')+1,t),sc1:[.765,.83,.28,.26],sa1:.86*sm(at(19,'as a'),at(19,'as a')+1,t)};};
// 10. The horizon and its warmth
SC.horizon=(t)=>{const s=TL.scenes[11],k=(t-s.t)/s.d;setCam(orb(mix(.95,2.9,ease(.05,.75,k)),mix(-.6,.35,k),mix(.05,.2,k),[0,0,0],2.0),t);sky(.10,.9);const warm=sm(at(23,'And horizons'),at(23,'And horizons')+2,t);
 const tt=mix(.05,4.2,sm(-.1,.95,k)*.5+cl(k)*.5);
 surf({L:[{R:1,a:.20*sm(at(21,'a certain'),at(21,'a certain')+2.5,t)+.55*sm(cs(22),cs(22)+1,t)*.4+.62*warm,z0:-99,z1:99,g:.0,c:V.mix([.85,.12,.04],[1.,.36,.10],warm)}],uS:-1,uPlasma:mix(.35,1.1,warm)});
 P_(B.hor,3,{uSize:mix(.026,.040,k),uGain:1.35,uA0:tt,uA1:1});
 ship([0,0,0],[Math.cos(.9),Math.sin(.9),.08],[.45,-.35,.8],mix(.12,.26,k),{key:[.5,-.75,.6],kc:V.mix([3.4,3.5,3.8],[2.6,2.2,1.9],k),fil:[0,.3,-1],fc:V.mix([.05,.05,.08],[.42,.13,.05],warm)});
 EQT('kappa',400,130,112,t,at(22,"it's alpha")-.6,cs(23)+.2,'d',{ty:104});EQT('temp',960,112,112,t,at(23,"Hawking's"),s.t+s.d-.2,'i',{ty:104,d:2});
 txt('glow exaggerated: the real temperature is about 2 × 10⁻³⁰ kelvin',960,772,27,warm*.8*(1-sm(s.t+s.d-.8,s.t+s.d-.2,t)),'#d9b9a4');
 return{exp:1.1,sc0:[.5,.86,.42,.22],sa0:.85*warm,sc1:[.2,.82,.24,.26],sa1:.5*sm(at(22,"it's alpha")-.6,at(22,"it's alpha"),t)*(1-warm)};};
// 11. Turning time imaginary: the surface closes
SC.wick=(t)=>{const s=TL.scenes[12],k=(t-s.t)/s.d;const m0=at(25,'turn it'),m1=ce(25)+.4;const q=ease(m0,m1,t);const S=mix(1,-1,q);setCam(orb(mix(4.6,4.9,k),mix(.4,1.25,k),mix(.16,.22,k),[0,0,-.0],2.2),t);sky(.35,.65);dust(.4,5);
 const zl=mix(1.75,1.25,q);surf({L:[{R:1,a:.9,z0:-zl,z1:zl,g:1,c:V.mix(AMB,[1.,.78,.34],q)}],uS:Math.abs(S)<.002?.002:S,uPlasma:1.1});
 EQT('temp2',960,122,120,t,s.t+.5,cs(25)-.1,'i',{ty:108,d:.9});EQT('w1',960,118,104,t,cs(25)+.2,at(25,'a minus')+.6,'d',{ty:92,d:.9});EQT('w2',960,118,104,t,at(25,'becomes'),s.t+s.d-.1,'d',{ty:92,d:1});
 return{exp:1.05,sc0:[.5,.86,.4,.26],sa0:.86};};
// 12. The full turn; radius and circle
SC.loop=(t)=>{const s=TL.scenes[13],k=(t-s.t)/s.d;setCam(orb(mix(4.9,4.4,ease(0,1,k)),mix(1.25,1.75,k),mix(.22,.16,k),[0,0,-.12*sm(cs(27),cs(27)+2,t)],2.2),t);sky(.35,.65);dust(.4,5);const lw_=sm(s.t,s.t+1.5,t);surf({L:[{R:1,a:mix(.9,.62,lw_),z0:-1.25,z1:1.25,g:mix(1,.8,lw_),c:[1.,.78,.34]}],uS:-1,uPlasma:mix(1.1,.8,lw_)});
 const az=1.95,d=[Math.cos(az+1.35),Math.sin(az+1.35),0];const f=a=>prj([d[0]*Math.cos(a),d[1]*Math.cos(a),Math.sin(a)]);
 const g0=at(26,'go all'),g1=at(26,'two pi')+.3;const u=ease(g0,g1,t)*6.2832;pl(seg(f,0,u,160),'#ffe08a',6,sm(g0,g0+.3,t));
 const hp=t<g1?u:u+(t-g1)*.9;if(t>g0){const p=f(hp);const g=ox.createRadialGradient(p[0],p[1],0,p[0],p[1],46);g.addColorStop(0,'rgba(255,255,240,1)');g.addColorStop(.25,'rgba(255,224,138,.7)');g.addColorStop(1,'rgba(255,200,90,0)');ox.fillStyle=g;ox.fillRect(p[0]-50,p[1]-50,100,100);}
 const r0=at(27,'by its radius')-.5,r1=at(27,'by the full')-.3;const m=sm(r0,r0+.9,t);if(m>0){const a=prj([0,0,0]),b=f(.55);pl([a,[mix(a[0],b[0],m),mix(a[1],b[1],m)]],'#7fc4ff',6,m);eq('lL',(a[0]+b[0])/2+8,(a[1]+b[1])/2-46,96,m);}
 EQT('beta',960,116,112,t,at(26,'the length'),cs(27)-.05,'i',{ty:104});
 EQT('r1',482,124,75,t,at(27,'you get alpha')-.3,s.t+s.d-.15,'d',{ty:88});EQT('r2',1430,124,75,t,at(27,'Divide by the full')+1.2,s.t+s.d-.15,'d',{ty:88});
 return{exp:1.05,sc0:[.5,.86,.4,.26],sa0:.86*(1-sm(cs(27)-.5,cs(27)+.4,t)),sc1:[.5,.86,.75,.22],sa1:.7*sm(cs(27),cs(27)+1,t)};};
// 13. A galaxy, and Vera Rubin's result
const galR=()=>[1,0,0,0,1,0,0,0,1];
function gal(t,az,el,r,tg,o={}){setCam(orb(r,az,el,tg,2.2,o.roll||0),t);sky(.6*(o.a??1),1-(o.a??1));gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);full(P.gal,{...U,uR:galR(),uP0:[0,0,0],uGr:(t-280)*.022,uGA:o.a??1});P_(B.gst,6,{uSize:.0042,uGain:.55*(o.a??1),uA0:(t-280)*.022*.6,uA1:1,uP0:[0,0,0],uR:galR()});}
let GMX;function gx(){if(GMX)return GMX;const D=DISK.mw;const k=3.0857e19,a=1.2e-10;const N=[],M=[];D.R.forEach((r,i)=>{const g=D.gN[i];N.push([r,Math.sqrt(g*r*k)/1e3]);M.push([r,Math.sqrt(g/(1-Math.exp(-Math.sqrt(g/a)))*r*k)/1e3]);});return GMX={N,M};}
SC.galaxy=(t)=>{const s=TL.scenes[14],k=(t-s.t)/s.d;const q=ease(cs(29)-2,cs(29)+2,t);gal(t,mix(-1.2,-.55,k),mix(.30,.78,ease(0,.6,k)),kf(t,[[s.t,1.5],[cs(29)+1,3.0],[s.t+s.d,3.3]]),[.0,0,0]);
 // shift picture left by moving target for the chart
 const c=gx(),al=sm(at(29,'should orbit'),at(29,'should orbit')+1,t)*(1-sm(s.t+s.d-.7,s.t+s.d-.1,t));if(al>0){const x0=1240,x1=1800,y0=690,y1=330;ox.save();ox.globalAlpha=al*.62;const g=ox.createLinearGradient(1080,0,1300,0);g.addColorStop(0,'rgba(2,4,9,0)');g.addColorStop(1,'rgba(2,4,9,.92)');ox.fillStyle=g;ox.fillRect(1080,250,840,566);ox.restore();
  const X=r=>x0+(x1-x0)*r/50,Y=v=>y0-(y0-y1)*v/260;pl([[x0,y1-20],[x0,y0],[x1+20,y0]],'#8b93a5',2,al*.9);txt('orbital speed',x0-6,y1-46,29,al,'#d8d3c6',400,'left');txt('distance from the centre',(x0+x1)/2,y0+36,29,al,'#d8d3c6');
  const u=cl((t-at(29,'should orbit')-.4)/2.2),w=cl((t-at(29,'measured them'))/2.2);const pt=(A,f)=>A.slice(0,Math.max(2,Math.round(A.length*f))).map(p=>[X(p[0]),Y(p[1])]);if(u>0)pl(pt(c.N,u),'#9fb2cc',4,al,[14,11]);if(w>0)pl(pt(c.M,w),'#ffcf8a',6,al);
  txt('from visible matter',X(49),Y(58),29,al*sm(.6,1,u),'#b9c7db',400,'right');txt('what is measured',X(49),Y(212),31,al*sm(.6,1,w),'#ffcf8a',500,'right');txt('typical shape, schematic',(x0+x1)/2,y0+72,24,al*.75,'#9b9890');}
 EQT('a0',420,112,74,t,at(30,'one tiny'),s.t+s.d-.2,'m',{ty:70});EQT('ap',420,270,74,t,at(30,'And that is'),s.t+s.d-.2,'d',{ty:98});
 return{exp:1.15,sc0:[.2,.76,.26,.34],sa0:.6*sm(at(30,'one tiny'),at(30,'one tiny')+1,t)};};
// 14. Milgrom's guess, drawn with the triangle
SC.milgrom=(t)=>{const s=TL.scenes[15],k=(t-s.t)/s.d;gal(t,mix(-.55,-.2,k),mix(.78,1.02,k),mix(3.3,3.5,k),[0,0,0],{a:mix(1,.55,sm(s.t,s.t+1.5,t))});ox.fillStyle=`rgba(3,5,11,${.62*sm(s.t,s.t+1.5,t)})`;ox.fillRect(0,0,W,H);
 const fo=1-sm(s.t+s.d-.8,s.t+s.d-.15,t);const O=[330,640],al=250,a4=330;const m0=sm(s.t+.6,s.t+1.8,t)*fo;const Al=[O[0],O[1]-al],Ae=[O[0]+a4,O[1]];const h=Math.hypot(al,a4);
 pl([O,Al],'#ffb454',8,m0);const m1=sm(at(31,'the extra'),at(31,'the extra')+1.3,t)*fo;pl([O,[mix(O[0],Ae[0],m1),O[1]]],'#9fd6ff',8,m1);const m2=sm(at(31,'when you'),at(31,'when you')+1,t)*fo*(1-.85*sm(at(32,'the triangle'),at(32,'the triangle')+.8,t));pl([Al,[mix(Al[0],Ae[0],cl(m2*9)),mix(Al[1],Ae[1],cl(m2*9))]],'#fff6e2',6,m2);
 eq('la',O[0]-48,O[1]-al/2,92,m0);txt('at rest',O[0]-84,O[1]-al/2+58,28,m0,'#ffcf8a',400,'right');eq('la_',O[0]+a4/2,O[1]+44,88,m1);
 // swing the hypotenuse up onto the alpha side: what is left over is the inertia
 const w=ease(at(32,'the triangle'),at(32,'both')+.6,t);const th0=Math.atan2(al,a4),th=mix(th0,Math.PI/2,w);if(w>0){const base=[O[0]+170*w*0+0,O[1]];const px=mix(Ae[0],O[0]+190,w),py=O[1];const e=[px-Math.cos(th)*h,py-Math.sin(th)*h];pl([[px,py],e],'#fff6e2',8,fo*w);
  const z=sm(at(32,'both'),at(32,'both')+.8,t)*fo;pl([[O[0],Al[1]],[O[0]+215,Al[1]]],'#ffb454',2.5,z*.8,[9,9]);pl([[px,Al[1]-3],[px,O[1]-h]],'#ff7a5c',11,z);eq('lFm',px+92,(Al[1]+O[1]-h)/2,92,z);eq('lsq',px+130,O[1]-al/2,80,z*.95);}
 if(w<=0)eq('lsq',O[0]+a4/2+130,O[1]-al/2-24,80,m2);
 EQT('inert',1390,230,108,t,at(32,'gives both'),s.t+s.d-.2,'h',{ty:104});EQT('law',1390,500,122,t,at(32,'And out')+.4,s.t+s.d-.2,'d',{ty:104});
 txt('from the hypothesis above',1390,630,27,sm(at(32,'a law')+1,at(32,'a law')+1.8,t)*fo,'#cfc7b6');
 return{exp:1.0};};
// 15. The test: 2693 measurements
const AL=5.435e-10,AI=.865e-10;const chx=x=>(x+10.5)*1.0,chy=y=>(y+10.5)*.62;const lw=a=>x=>{const g=10**x;return Math.log10(Math.sqrt(g*(g+2*a)));};
SC.data=(t)=>{const s=TL.scenes[16],k=(t-s.t)/s.d;const mo=sm(s.t+1.2,s.t+6.4,t);const az=-1.5708+mix(-.42,0,ease(0,.22,k))+.05*Math.sin((t-s.t)*.12),el=mix(.55,.02,ease(0,.2,k));
 // chart plane is z=0, viewed from +z: use an explicit camera
 const D=mix(3.3,3.55,k);const tl=mix(.55,.0,ease(0,.25,k));const pos=[.25+.16*Math.sin((t-s.t)*.13),-D*Math.sin(tl)+.02,D*Math.cos(tl)];const z=V.norm(V.sub([.25,.02,0],pos));const x=[1,0,0],X=V.norm(V.sub(x,V.mul(z,V.dot(x,z)))),Y=V.cross(X,z);setCam({uCam:pos,uX:X,uY:Y,uZ:z,uF:2.3},t);
 sky(.18,.9);const gA=1-sm(s.t+.6,s.t+3.2,t);if(gA>0){gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);full(P.gal,{...U,uR:galR(),uP0:[0,0,0],uGr:(t-280)*.022,uGA:gA*.45});}
 P_(B.dat,4,{uSize:.0105,uGain:.95,uA0:cl((t-s.t-1.0)/5.2),uA1:sm(s.t,s.t+1.2,t),uP0:[0,0,0],uR:I3});
 const al=sm(s.t+3.8,s.t+5.6,t)*(1-sm(s.t+s.d-.8,s.t+s.d-.15,t));const Q=(a,b)=>prj([chx(a),chy(b),0]);const x0=-12.35,x1=-8.6,y0=-12.15,y1=-8.75;
 pl([Q(x0,y1),Q(x0,y0),Q(x1,y0)],'#8b93a5',2,al*.8);txt('gravity from visible matter  →',Q(-10.4,y0)[0],Q(-10.4,y0)[1]+34,29,al,'#d8d3c6');txt('gravity measured  ↑',Q(x0,y1)[0]-10,Q(x0,y1)[1]-26,29,al,'#d8d3c6',400,'left');
 const cv_=(f,a,b,n=90)=>seg(u=>Q(u,f(u)),a,b,n).filter(p=>p[1]>10);pl(cv_(u=>u,-12.15,-8.75),'#93a3bb',3,al*.75,[12,11]);txt('Newton',Q(-11.3,-11.3)[0]+64,Q(-11.3,-11.3)[1]+18,29,al*.9,'#b5c2d6');
 const c1=at(34,'Put alpha'),c2=at(35,'Put in');const f1=cl((t-c1)/1.8),f2=cl((t-c2)/2.1);const d1=mix(1,.45,sm(c2,c2+1,t));if(f1>0){pl(cv_(lw(AL),-12.3,mix(-12.29,-8.9,f1)),'#ff8a5c',6,al*d1);eq('la',Q(-11.95,lw(AL)(-11.95))[0],Q(-11.95,lw(AL)(-11.95))[1]-50,92,al*sm(.25,.6,f1)*d1);}
 if(f2>0){pl(cv_(lw(AI),-12.3,mix(-12.29,-8.7,f2)),'#ffe08a',7,al);eq('lap',Q(-11.95,lw(AI)(-11.95))[0]+20,Q(-11.95,lw(AI)(-11.95))[1]+62,84,al*sm(.25,.6,f2));}
 const n1=sm(at(34,'More than'),at(34,'More than')+.6,t)*(1-sm(c2-.5,c2,t))*al;txt('2.3× too much',1500,600,44,n1,'#ff9a72',500);const n2=sm(c2+1.6,c2+2.3,t)*(1-sm(cs(36)-.2,cs(36)+.4,t))*al;txt('within 5% on average',1500,600,44,n2,'#ffe08a',500);
 EQT('cancel',1430,500,92,t,at(36,'The law takes')-.2,s.t+s.d-.2,null,{d:2.2});EQT('cancel2',1430,660,84,t,at(36,'Both')+.7,s.t+s.d-.2,null,{d:1});txt('SPARC data: Lelli, McGaugh & Schombert',Q(x1,y0)[0],Q(x1,y0)[1]+76,24,al*.7*(1-sm(cs(36),cs(36)+1,t)),'#9b9890',400,'right');
 return{exp:1.1,sc0:[.75,.28,.30,.30],sa0:.95*sm(cs(36)+.5,cs(36)+2,t)*(1-sm(s.t+s.d-.8,s.t+s.d,t))};};
// 16. What is still open
SC.gap=(t)=>{const s=TL.scenes[17],k=(t-s.t)/s.d;const gr=mix(4.5,5.0,k),ga=mix(1.75,2.15,k),go=-.235*gr;setCam(orb(gr,ga,.16,[-Math.sin(ga)*go,Math.cos(ga)*go,-.02],2.2),t);sky(.2,.8);dust(.4,5);const c1=at(37,'use the circle')-.8,c2=at(37,'the radius')-.7;const dm=mix(1,.42,sm(cs(38)-.4,cs(38)+1,t));surf({L:[{R:1,a:.30*dm,z0:-1.25,z1:1.25,g:.5,c:[1.,.78,.34]}],uS:-1,uPlasma:.6});
 const az=1.95+(k*.1),d=[Math.cos(az+1.35),Math.sin(az+1.35),0],f=a=>prj([d[0]*Math.cos(a),d[1]*Math.cos(a),Math.sin(a)]);pl(seg(f,0,6.2832,150),'#ffe08a',7,sm(c1,c1+.7,t)*dm);eq('l2pi',f(2.35)[0]-95,f(2.35)[1]-20,96,sm(c1,c1+.7,t)*dm);const m=sm(c2,c2+.7,t);if(m>0){const a=prj([0,0,0]),b=f(.55);pl([a,[mix(a[0],b[0],m),mix(a[1],b[1],m)]],'#ffb454',7,m*dm);eq('lL',(a[0]+b[0])/2+8,(a[1]+b[1])/2-46,96,m*dm);}
 const fo=1-sm(s.t+s.d-.8,s.t+s.d-.15,t);[['1',"Where the 2π comes from",c1+.3],['2','Free fall: a star in orbit feels no push',at(38,'A star')],['3','The Solar System: an extra pull nobody has found',at(38,'And the planets')]].forEach(([n,x,u],i)=>{const a=sm(u,u+.8,t)*fo;txt(n,150,470+i*96,54,a,'#ffb454',300,'left');txt(x,206,470+i*96,40,a,'#f4f1ea',400,'left');});
 txt('STILL OPEN',150,384,28,sm(c1,c1+.8,t)*fo,'#cfc7b6',500,'left',7);
 return{exp:1.05,sc0:[.25,.28,.36,.38],sa0:.72*sm(c1,c1+1,t)};};
// 17. Where the ship is pointed
SC.outro=(t)=>{const s=TL.scenes[18],k=(t-s.t)/s.d;const ph=mix(.2,.62,k),e=mix(.05,.42,ease(0,1,k));const p=hyp(e,ph,mix(1.06,1.42,ease(.45,1,k)));const tn=[-Math.sin(ph),Math.cos(ph),.35];const back=V.add(p,V.add(V.mul(V.norm(tn),-mix(.95,.62,ease(0,1,k))),[.34*Math.cos(ph),.34*Math.sin(ph),.26]));setCam(cam(back,V.add(p,V.add(V.mul(V.norm(tn),mix(.2,.55,k)),[0,0,mix(0,.10,k)])),1.9,mix(.12,-.02,k)),t);
 const dk=sm(at(40,'still dark')-.6,at(40,'still dark')+2,t);sky(mix(.5,.35,dk),.3);surf({L:[{R:1,a:mix(1,.55,dk),z0:-2.2,z1:2.2,g:.8,c:AMB}],uPlasma:1.2,uThr:.6,uNow:e});dust(.5,3);
 ship(p,V.norm(V.add(tn,V.mul([Math.cos(ph),Math.sin(ph),.5],.5*sm(.4,.8,k)))),[Math.cos(ph),Math.sin(ph),.3],.12,{key:[.8,-.2,.6],kc:[2.4,2.5,2.9],fil:[-Math.cos(ph),-Math.sin(ph),0],fc:[.5,.29,.12],eng:.5+.9*sm(ce(40)-1.5,ce(40)+1,t)});
 EQT('chain',960,120,104,t,at(39,'a single'),at(40,'still dark')+.6,'d',{ty:96,d:2.6});
 const e0=ce(40)+1.0;const a=sm(e0,e0+1.3,t);txt('THE SLICE',960,300,92,a,'#f6f1e6',300,'center',34);['Geometry: Rindler-map derivation, §§1–18, machine-checked','Inertia law: M. Milgrom, 1999   ·   Flat rotation curves: V. Rubin and colleagues','Galaxy data: SPARC (Lelli, McGaugh & Schombert)','Synthetic narration. Two space dimensions hidden; sizes, clocks and glow are not to scale.'].forEach((x,i)=>txt(x,960,424+i*46,29,sm(e0+.7+i*.25,e0+1.6+i*.25,t),i===3?'#a9a498':'#d8d3c6'));
 return{exp:1.05,fade:1-sm(TL.total-1.3,TL.total-.1,t),sc0:[.5,.86,.55,.24],sa0:.85*sm(at(39,'a single'),at(39,'a single')+1,t)*(1-dk),sc1:[.5,.45,.6,.5],sa1:.93*a};};
const CUT={family:1,threads:1,data:1,planet:1,void:1,cone:1,equator:1,ride:1,bend:1,horizon:1,wick:1,galaxy:1,gap:1,outro:1,balloon:1};
function caption(t){let c=TL.cues.findIndex(q=>t>=q.t-.12&&t<q.t+q.d+.35);let key='';if(c>=0){const q=C(c);// split long lines into parts of at most ~88 characters at sentence or comma breaks
  if(!q.parts){const LIM=92;q.parts=[];const sent=q.text.match(/[^.?!:]+[.?!:]+\s*|[^.?!:]+$/g).map(x=>x.trim());const bits=[];for(const S of sent){if(S.length<=LIM){bits.push(S);continue;}const cs_=S.split(/(?<=,) /);const pcs=[];let cur='';for(const c of cs_){if(cur&&(cur+' '+c).length>LIM){pcs.push(cur);cur=c;}else cur+=(cur?' ':'')+c;}pcs.push(cur);for(const p of pcs){if(p.length<=LIM){bits.push(p);continue;}const w=p.split(' ');let a='';while((a+' '+w[0]).length<=p.length/2+4)a+=(a?' ':'')+w.shift();bits.push(a,w.join(' '));}}
  for(const b of bits){const l=q.parts.length-1;if(l>=0&&(q.parts[l]+' '+b).length<=LIM&&/[.?!:]$/.test(q.parts[l]))q.parts[l]+=' '+b;else q.parts.push(b);}}
  const u=cl((t-q.t)/q.d);let acc=0,i=0;const L=q.parts.reduce((s,p)=>s+p.length,0);for(;i<q.parts.length-1;i++){acc+=q.parts[i].length/L;if(u<acc)break;}key=q.parts[i];}
 if(key!==lastCap){lastCap=key;cx.clearRect(0,0,1920,1080);if(key){cx.font=`400 39px ${F_}`;cx.textAlign='center';cx.textBaseline='middle';cx.fillStyle='#ece7da';let ls=[key];if(cx.measureText(key).width>1560){const w=key.split(' ');let a='';while(w.length&&cx.measureText(a+' '+w[0]).width<cx.measureText(key).width*.52)a+=(a?' ':'')+w.shift();ls=[a,w.join(' ')];}ls.forEach((l,i)=>cx.fillText(l,960,1012+(i-(ls.length-1)/2)*47));}
  bindT(6,tCp);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,gl.RGBA,gl.UNSIGNED_BYTE,cp);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);}
 return key?1:0;}
function render(t){let i=TL.scenes.findIndex(s=>t<s.t+s.d);if(i<0)i=TL.scenes.length-1;const s=TL.scenes[i];ox.clearRect(0,0,W,H);bindT(1,tN);into(R.s);gl.disable(gl.BLEND);const r=SC[s.name](t);gl.disable(gl.BLEND);
 let fade=r.fade??1;if(i===0)fade*=sm(0,2.2,t);else if(CUT[s.name])fade*=sm(s.t,s.t+.6,t);const nx=TL.scenes[i+1];if(nx&&CUT[nx.name])fade*=1-sm(s.t+s.d-.5,s.t+s.d,t);
 if(nx&&!CUT[nx.name]&&s.name!=='wick'){const q=1-sm(s.t+s.d-.6,s.t+s.d-.05,t);r.sa0=(r.sa0||0)*q;r.sa1=(r.sa1||0)*q;}
 bindT(5,tOv);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,gl.RGBA,gl.UNSIGNED_BYTE,ov);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);
 let src=R.s,first=true;for(const k of['a','b','c','d','e']){into(R[k]);bindT(3,src.t);full(P.down,{uTx:3,uPx:[.5/src.w,.5/src.h].map(x=>x*2),uK:first?1:0});first=false;if(k!=='a'){into(R[k+'2']);bindT(3,R[k].t);full(P.blur,{uTx:3,uPx:[1/R[k].w,0]});into(R[k]);bindT(3,R[k+'2'].t);full(P.blur,{uTx:3,uPx:[0,1/R[k].h]});}src=R[k];}
 into(R.st);bindT(3,R.b.t);full(P.blur,{uTx:3,uPx:[6/480,0]});into(R.st2);bindT(3,R.st.t);full(P.blur,{uTx:3,uPx:[17/480,0]});
 const ca=caption(t);into(null);['s','b','c','d','e','st2'].forEach((k,j)=>bindT(8+j,R[k].t));full(P.post,{uN:1,uTx:8,uB1:9,uB2:10,uB3:11,uB4:12,uSt:13,uOv:5,uCp:6,uFade:fade,uExp:r.exp||1,uSeed:(t*24)%97,uBar:170,uCpA:ca,uSc0:r.sc0||[.5,.5,1,1],uSc1:r.sc1||[.5,.5,1,1],uScA:[r.sa0||0,r.sa1||0]});}
window.film={init,frame:async t=>{render(t);const b=await new Promise(r=>cv.toBlob(r,'image/jpeg',.93));const u=new Uint8Array(await b.arrayBuffer());let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode.apply(null,u.subarray(i,i+32768));return btoa(s);}};
