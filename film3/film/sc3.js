// ===== 8 heat: the photograph opens into depth, and has an edge
PR.heat=async(t,J)=>{await J();};
const fmt=n=>String(n).replace(/\B(?=(\d{3})+$)/g,',');
SC.heat=t=>{const s0=E0(7),e0=E1(7),t57=cs(57),t58=cs(58),t59=cs(59),t60=cs(60),t61=cs(61),t62=cs(62),t63=cs(63),t64=cs(64),t65=cs(65);const EH=JD.eh,r={vg:.45};
 const T2_=t62+1.0;const z=kf(t,[[t57-.6,0],[t58+.4,2.6],[t59,8.4],[t60,11.6],[t62,12.8],[e0,13.6]]);const dv=sm(t57-.6,t57+1.5,t);
 const k=8;const horizon=(U_,g,ek)=>{field({...U_,uKs:[k,k,1],uSz:k*1.0,uGn:g,uEh:EH,uEk:ek,uNear:.35,uMn:1.7});};const ek=mix(0,.86,ease(t59+.2,t60-1.2,t));
 const net=(al)=>{const R_=9.6;for(let i=0;i<=8;i++){const x=(i-4)*2.2;L3(seg(y=>[x,y,EH],-R_*.5,R_*.5,30),GO,1.7,al,{f:(a,b)=>1-sm(3,10.5,Math.hypot(b[0],b[1]*2))});}for(let i=0;i<=4;i++){const y=(i-2)*2.2;L3(seg(x=>[x,y,EH],-R_,R_,50),GO,1.7,al,{f:(a,b)=>1-sm(3,10.5,Math.hypot(b[0],b[1]*2))});}};
 const spl=sm(T2_,T2_+1.4,t),mg=ease(at(65,'and the answers')-.2,at(65,'and the answers')+1.6,t);
 const CJ=(ox_)=>({uCam:[.25*Math.sin((t-s0)*.13)*dv,.12*Math.sin((t-s0)*.17)*dv,z],uF:23/k*mix(1,.92,dv),uX:[-1,0,0],uY:[0,1,0],uZ:[0,0,1]});
 if(spl<1){setCam(CJ(),t);horizon(U,1.05*(1-spl)*sm(s0,s0+1.4,t),ek);net(1.0*sm(t58+.8,t58+2.6,t)*(1-spl)*(1+1.2*sm(t62-.2,t62+.8,t)));gals();lines();}
 src(t,s0+1.0,t58-.1,'James Webb Space Telescope: the JADES deep field',fmt(JD.g.length)+' galaxies, each with its own measured distance');src(t,t58+.2,t59+.2,'Now fly in: each galaxy sits at its measured distance','depth is real  ·  widths are stretched so we can pass between them');
 const hd=bw(t,t58+.4,t60-.1);if(hd>0){txt(z.toFixed(1),1540,90,64,hd,'#fff',600,'right');txt('billion light-years out',1560,96,29,hd,'#d9d2c0',500,'left');}
 const l=bw(t,t58+2.3,t60+.2);if(l>0){const q=prj([0,2.2,EH]);txt('the edge: 16.6 billion light-years',960,q[1]-40,32,l,hex.go,600);}
 const beyond=JD.g.filter(g=>g[9]>EH).length;src(t,t59+.6,t60+.3,fmt(beyond)+' of these '+fmt(JD.g.length)+' galaxies are already past it','light leaving them now will never reach us');
 EQT('kap',960,400,150,t,at(61,"it's alpha")-.5,t62+.9,'d',{d:1,ty:108});
 // two questions, two places
 if(spl>0){const w0=1-sm(0,.5,mg),mid=960;const drawL=()=>{gl.scissor(0,0,mid,H);const a=t*.03;const PHI=.9,e=.32+.05*Math.sin(t*.4),P0=[ch(e)*Math.cos(PHI),ch(e)*Math.sin(PHI),sh_(e)],nrm=V.norm([ch(e)*Math.cos(PHI),ch(e)*Math.sin(PHI),-sh_(e)]),tn=V.norm([sh_(e)*Math.cos(PHI),sh_(e)*Math.sin(PHI),ch(e)]);const az=-.02+a*.0,side=[-Math.sin(az),Math.cos(az),0];setCam(cam(V.add([3.1*Math.cos(az),3.1*Math.sin(az),.75],V.mul(side,1.45)),V.add([0,0,.12],V.mul(side,1.45)),2.15),t);quadr({R:1,zm:1.5,al:.75*spl*w0,body:.45});shipL(P0,tn,nrm,.26,.7*spl*w0,{w:1.25});arr3(P0,V.mul(nrm,.5),GD,3.6,2.1*spl*w0,.07);const q=prj(V.add(P0,V.mul(nrm,.5)));if(q[0]<930)eq('la',q[0]+30,q[1]-10,82,spl*w0);lines();};
  const drawR=()=>{gl.scissor(mid,0,W-mid,H);const c=CJ();setCam({...c,uF:c.uF},t);const sh=1.1;horizon({...U,uCam:[c.uCam[0]+1.05,c.uCam[1],z]},.85*spl*w0,.80);const o=CAM;CAM={...CAM,uCam:[1.05,0,z]};U={...U,uCam:[1.05,0,z]};net(1.5*spl*w0);lines();};
  gl.enable(gl.SCISSOR_TEST);drawL();drawR();gl.disable(gl.SCISSOR_TEST);setCam(cam([0,-4,0],[0,0,0],2.2),t);L3([[0,0,-1.9*spl],[0,0,1.9*spl]],WH,1.6,.6*w0);
  const L_=sm(t64-.1,t64+.6,t)*w0,R_=sm(t63-.1,t63+.6,t)*w0;const xl=mix(470,960,mg),xr=mix(1450,960,mg);ser('Unruh',xl,92,64,L_);txt('the warmth of the hidden acceleration',xl,146,28,L_,'#d9d2c0',400);ser('Gibbons and Hawking',xr,92,64,R_);txt('the warmth of the edge',xr,146,28,R_,'#d9d2c0',400);
  eq('TU',xl,628,104,L_,cl((t-t64)/1.4));eq('TG',xr,628,104,R_,cl((t-t63)/1.4));tag('i',xl,712,L_*sm(t64+1,t64+1.6,t));tag('i',xr,712,R_*sm(t63+1,t63+1.6,t));
  // digits rolling until they lock on the same number
  const D=[2,2,0],lk=at(65,'and the answers');const num=(x,t0,sd)=>{const a=sm(t0,t0+.5,t)*w0;if(a<=0)return;ox.save();ox.font=`600 66px ${F_}`;const s=D.map((d,i)=>{const e_=t0+1.4+i*.75;return t>e_?d:Math.floor(hash3(Math.floor(t*14),i,sd)*10);});sci(s[0]+'.'+s[1]+s[2],'−30','K',x,524,60,a,t>t0+3?'#ffe08a':'#fff');ox.restore();};num(xr,t63+.7,3);num(xl,t64+.7,8);
  const a=sm(lk+1.0,lk+2.0,t);eq('TT',960,392,170,a);}
 r.fade=sm(s0,s0+.8,t);r.sc0=[.5,.23,.62,.16];r.sa0=.72*spl*(1-mg);r.sc1=[.5,.9,.62,.13];r.sa1=.6*spl*(1-mg);if(spl<=0){r.sc0=[.5,.5,.3,.2];r.sa0=.75*bw(t,at(61,"it's alpha")-.5,t62+.9);r.sa1=.5*Math.max(hd,0)*0;}return r;};
// ===== 9 beta: where a circle comes from
SC.beta=t=>{const s0=E0(8),e0=E1(8),t67=cs(67),t68=cs(68),t69=cs(69),t70=cs(70),t71=cs(71),t72=cs(72),t73=cs(73),t74=cs(74),t75=cs(75);const r={vg:.45,fade:1-sm(e0-.5,e0,t)};
 const tr=ease(t67-1.6,t69+1.0,t),sg=sm(s0+.4,t67,t)*(1-.0)*mix(1,0,sm(t68-.4,t69-.2,t));if(sg>0){setCam(cam([0,0,0],[0,0,1],mix(1.25,1.75,ease(s0,t69,t)),.2),t);const turn=.004+tr*6.2832;trails({uTurn:turn,uOff:-(t-s0)*.01,uGn:sg*mix(1.6,1.0,tr)},Math.round(mix(2200,1300,sm(.2,.9,tr))));src(t,t67-.4,t68+.4,'Real stars, turned once around the pole','Hipparcos star catalogue');}
 const h=1-sm(t67-.2,t67+.8,t);const hi=sm(at(66,'Two pi')-.3,at(66,'Two pi')+.3,t);eq('TT',960,392,170,h*(1-hi));eq('TTh',960,392,170,h*hi);
 // the surface closes
 const az=.6+(t-t68)*.022,s=kf(t,[[at(69,'a minus'),1],[at(69,'and our')-.1,.12],[at(69,'closes')+.5,-1]]),sa=sm(t68-.3,t68+1.4,t);setCam(orb(mix(kf(t,[[t68,4.3],[t70,3.5],[e0,3.4]]),1.74,ease(t75-.2,t75+1.7,t)),az,kf(t,[[t68,.24],[t70,.16],[e0,.14]]),[0,0,0],2.15),t);const two=sm(t72-.3,t72+.8,t),end=sm(t75-.1,t75+1.0,t);
 if(sa>0)quadr({R:1,s:Math.abs(s)<.002?.002:s,zm:s>0?1.55:Math.max(1,1.55),al:sa*mix(1,.42,sm(t70-.4,t70+.6,t))*(1-.75*end),body:.5});
 EQT('w1',960,mix(716,716,0),88,t,t68+.3,at(69,'becomes a plus')-.05,null,{d:1});const w=bw(t,at(69,'becomes a plus')-.05,t70+.2,.35);eq('w2',960,716,88,w);tag('i',960,784,w*0);
 // once around: the loop in the plane facing us
 const sd=[-Math.sin(az),Math.cos(az),0],P=a=>[sd[0]*Math.cos(a),sd[1]*Math.cos(a),Math.sin(a)];const lp=t70+.5,le=at(71,'and the length');const th=6.28319*ease(lp,le,t),la=sm(lp-.3,lp+.2,t);
 if(la>0){L3(seg(P,0,th,Math.max(2,Math.round(th*30))),GD,3.4,1.9*la*(1-.0*two));if(t<le+1.4)dot3(P(th),8,WH,5*la*(1-sm(le+.6,le+1.4,t)));const ra=la*(1-sm(le+.6,le+1.2,t));L3([[0,0,0],P(0)],WH,1.4,.5*ra);L3([[0,0,0],P(th)],WH,1.8,.9*ra);L3(seg(a=>V.mul(P(a),.22),0,th,Math.max(2,Math.round(th*14))),GD,2,1.2*ra);const q=prj([0,0,0]);txt(th>6.28?'2π':(th/Math.PI).toFixed(2)+' π',q[0]-0,q[1]+74,44,ra,hex.gd,600);}
 EQT('beta',1560,400,130,t,at(71,'length of that loop')-.2,t72+.4,'i',{d:1.3,ty:100});const lt=bw(t,at(71,'length of that loop')+.2,t72+.4);txt('the length of the loop, in time',1560,540,28,lt,'#d9d2c0',400);
 const k1=ease(t73-.1,t73+1.2,t);if(k1>0){const p=P(.32);L3([[0,0,0],V.mul(p,k1)],BL,3.2,2.0*(1-end*.8));dot3([0,0,0],5,WH,2*(1-end));const q=prj(V.mul(p,.52));eq('lL',q[0]-6,q[1]-34,82,sm(.6,1,k1)*(1-end));}
 const kk=t<t74?0:ease(t74,t74+2.0,t);if(kk>0)L3(seg(P,0,6.28319*kk,200),GD,mix(5.0,3.6,end),1.6*(1-.45*end));
 const g1=sm(t73+.5,t73+1.2,t)*(1-end);eq('r1',330,380,112,g1,cl((t-t73-.5)/1.2));tag('d',330,466,g1*sm(t73+1.6,t73+2.2,t));sci('5.4','−10','m/s²',330,526,34,g1*sm(t73+1.8,t73+2.4,t),hex.go,500);
 const g2=sm(t74+.6,t74+1.3,t),X=mix(1570,960,ease(t75-.2,t75+1.6,t));eq('r2',X,380,mix(98,158,end),g2,cl((t-t74-.6)/1.3));tag('d',X,mix(462,520,end),g2*sm(t74+1.8,t74+2.4,t));sci('0.87','−10','m/s²',X,mix(524,590,end),mix(34,42,end),g2*sm(t74+2,t74+2.6,t),hex.gd,500);
 r.sc0=[.5,.13,.36,.11];r.sa0=.7*Math.max(w,bw(t,t68+.3,t70));r.sc1=[.5,.5,.33,.22];r.sa1=.8*h+.75*end;return r;};
// ===== 10 bridge
PR.bridge=async(t,J)=>{await J();};
SC.bridge=t=>{const s0=E0(9),e0=E1(9),t76=cs(76),t77=cs(77),t78=cs(78),t79=cs(79),t80=cs(80),t81=cs(81),t82=cs(82),t83=cs(83),t84=cs(84),t85=cs(85);const r={vg:.42,fade:sm(s0,s0+.6,t)};
 const u=t-s0,az=.35+u*.012;const top=ease(t83+1.6,t84+.8,t),tl=ease(e0-2.6,e0-.4,t);const el=kf(t,[[s0,.20],[t79,.17],[t81,.30],[t83+1.4,.34]]);const E=mix(mix(el,1.5,top),.4556,tl);const D=mix(mix(kf(t,[[s0,4.5],[t78,3.9],[t81-.3,4.1],[t82+1,6.2],[t83+1.4,5.9]]),3.6,top),3.15,tl);setCam(orb(D,az,E,[0,0,kf(t,[[t81,0],[t82,.0]])],2.15),t);
 const sf=(1-top)*mix(1,.62,sm(t78,t78+1,t));quadr({R:1,zm:kf(t,[[t81-.5,1.5],[t82+1,2.4]]),al:1.0*sf,body:.5});
 const A0=az-1.5708,B0=az+1.5708,pA=[Math.cos(A0),Math.sin(A0),0],pB=[Math.cos(B0),Math.sin(B0),0];const ga=sm(s0+.5,t76+.6,t)*(1-tl);const gb=sm(at(76,'opposite')-.3,at(76,'opposite')+.5,t)*(1-tl);gal(4,V.mul(pA,1.04),.62,1.05*ga);gal(2,V.mul(pB,1.04),.56,1.0*gb);
 // round the outside
 const k=ease(t77-.1,t77+2.8,t),wf=(1-.55*sm(t78,t78+.8,t))*(1-top)*(1-sm(t82-.6,t82+.3,t));if(k>0&&wf>0){L3(circ(1,0,A0,A0+Math.PI*k,120),BL,4,2.0*wf);if(k<1)dot3([Math.cos(A0+Math.PI*k),Math.sin(A0+Math.PI*k),0],6,WH,4);const q=prj([Math.cos(az),Math.sin(az),0]);eq('d4',q[0],q[1]+54,86,sm(t77+1.8,t77+2.5,t)*(1-sm(t81-.2,t81+.5,t)));}
 // straight through the fifth dimension
 const k2=ease(at(78,"there's a straight")-.2,at(78,"there's a straight")+1.5,t),pf=mix(1,.22,sm(t80-.1,t80+1.4,t))*(1-sm(t81,t81+1,t));if(k2>0&&pf>0){L3([pA,V.mix(pA,pB,k2)],PK,4,2.2*pf);const q=prj([0,0,0]);eq('d5',q[0],q[1]-52,90,sm(t78+2.2,t78+2.9,t)*pf);txt('straight through the fifth dimension',q[0],q[1]-104,27,bw(t,t78+2.6,t79+.4),'#ffc1da',500);}
 const cn=sm(at(79,'through the cone')-.3,at(79,'through the cone')+1.2,t)*(1-sm(t81-.2,t81+1,t));if(cn>0){for(let i=0;i<36;i++){const f=i*Math.PI/18;const n=V.norm([Math.cos(f),Math.sin(f),-1]);for(const s of[1,-1]){const p=[Math.cos(f)*1.45,Math.sin(f)*1.45,1.45*s],v=V.norm(V.sub(CAM.uCam,V.mul(p,.5)));const kk=Math.pow(1-Math.abs(V.dot([n[0],n[1],n[2]*s],v)),2);L3([[0,0,0],p],BL,1.3,cn*(.08+.55*kk));}}for(const s of[1,-1])L3(circ(1.45,1.45*s,0,6.2832,120),BL,1.8,.8*cn);dot3([0,0,0],5,WH,4*cn);}
 EQT('cone',960,82,76,t,t79+2.4,t81-.2,'d',{d:1.2,ty:62});txt('inside the cone, time and distance trade places',960,722,30,bw(t,t79+2.7,t81-.2),'#d5e6ff',500);txt('the same four regions as the map of a black hole  ·  a likeness, not a black hole',960,762,25,bw(t,t79+3.4,t81-.2),'#a9b6c9',400);
 // a ray of light, given all of time
 const lr=sm(t82-.3,t82+.4,t)*(1-top),ph=Math.PI/180*(t<at(82,'exactly')?mix(12,150,ease(t82-.5,at(82,'exactly')+1.3,t)*1.0):180-(180-mix(12,150,ease(t82-.5,at(82,'exactly')+1.3,at(82,'exactly'))))*Math.exp(-(t-at(82,'exactly'))*1.45)),x=Math.asinh(-Math.cos(ph)/Math.sin(ph));if(lr>0){const Ro=A0,c=Math.cos(Ro),s=Math.sin(Ro);const M=v=>{const q=[-sh_(v),1,sh_(v)];const X_=-q[0],Y_=q[1];return[c*(-X_)-s*Y_,s*(-X_)+c*Y_,q[2]];};
  const N=(v)=>{const p=M(v);return p;};L3(seg(N,-2.9,Math.max(-2.88,Math.min(2.9,x)),140),GD,4.2,2.3*lr,{f:(a,b)=>1-sm(1.9,2.5,Math.abs(b[2]))});if(Math.abs(sh_(x))<2.4)dot3(N(x),9,WH,6*lr);
  // the same journey seen from above
  const X=1640,Y=300,Rr=118;ox.save();ox.globalAlpha=lr*.5;ox.strokeStyle='#8f8a7e';ox.lineWidth=2;ox.beginPath();ox.arc(X,Y,Rr,0,7);ox.stroke();ox.restore();pl(seg(a=>[X-Rr*Math.cos(a),Y+Rr*Math.sin(a)],0,ph,60),hex.gd,5,lr);ox.save();ox.globalAlpha=lr;ox.fillStyle='#fff';ox.shadowColor=hex.gd;ox.shadowBlur=20;ox.beginPath();ox.arc(X-Rr*Math.cos(ph),Y+Rr*Math.sin(ph),8,0,7);ox.fill();ox.restore();txt((ph*180/Math.PI).toFixed(ph>3.05?1:0)+'°',X,Y-8,54,lr,'#fff',600);txt('of 360°',X,Y+36,27,lr,'#cfc9ba',400);txt('seen from above',X,Y-Rr-34,26,lr,'#b3ad9e',400);}
 EQT('light',520,120,92,t,t82+1.4,t83+1.8,'d',{d:1.6,ty:78});
 // seen from above: half, and the half that is never finished
 if(top>0){const a=top,b0=sm(t84-.4,t84+.3,t);L3(circ(1,0,0,6.2832,200),GY,1.6,.55*a*(1-tl));const h1_=ease(t83+2.6,t84+1.0,t),h2=ease(at(84,'There and back'),at(84,'two pi')+.4,t),un=sm(at(85,'no light')-.2,at(85,'finishes it')+.6,t);L3(circ(1,0,A0,A0+Math.PI*h1_,120),GD,4.6,2.0*a);if(h2>0){L3(circ(1,0,A0+Math.PI,A0+Math.PI+Math.PI*h2,120),GD,4.6,1.6*a*(1-un*(1-tl)));}
  const q=prj([Math.cos(az)*.72,Math.sin(az)*.72,0]);txt('π',q[0],q[1],72,sm(t84,t84+.6,t)*(1-tl),hex.gd,600);const q2=prj([0,0,0]);txt('2π',q2[0],q2[1]-60,92,sm(at(84,'two pi')-.1,at(84,'two pi')+.5,t)*(1-un),'#fff',600);}
 r.sc0=[.5,.9,.42,.12];r.sa0=.7*bw(t,t79+2.4,t81-.2);r.sc1=[.27,.85,.28,.15];r.sa1=.7*bw(t,t82+1.4,t83+1.8);return r;};
// ===== 11 rubin: UGC 2885
const UG=[[1.7,305,231.8,241],[3.41,257,225.4,243.3],[6.82,256,214.4,248],[13.67,271,201.8,260.9],[19.49,282,191,267.5],[23.36,287,188.8,274.9],[27.24,283,184.8,279.8],[31.22,280,178.2,281.7],[35.1,280,172.5,283.6],[38.97,281,169.6,287.2],[42.85,282,166.4,290.3],[46.73,287,158.9,288.6],[50.71,292,157.9,293],[54.58,298,158.9,299],[58.46,298,157.3,302.1],[62.34,298,153,302.2],[66.21,298,149.4,302.7],[70.19,298,148.2,305.6],[74.07,298,145.3,306.3]];
const ugI=(R_,k)=>{if(R_<=UG[0][0])return UG[0][k];for(let i=1;i<UG.length;i++)if(R_<=UG[i][0]){const a=UG[i-1],b=UG[i],m=(R_-a[0])/(b[0]-a[0]);return mix(a[k],b[k],m);}return UG[18][k];};
const UGK={ro:.85,c:[2048,2048],kpc:31.98,cosi:.44};
PR.rubin=async t=>{TX.ug=await want('ug',()=>pic('ugc.jpg'));};PR.law=async t=>{TX.ug=await want('ug',()=>pic('ugc.jpg'));};
SC.rubin=t=>{const s0=E0(10),e0=E1(10),t86=cs(86),t87=cs(87),t88=cs(88),t89=cs(89),t90=cs(90),t91=cs(91),t92=cs(92),t93=cs(93),t94=cs(94);const r={vg:.35,bl:.6,fade:1-sm(e0-.5,e0,t)};setCam(cam([0,-4,0],[0,0,0],2.2),t);
 const lay=ease(t88-1.4,t88+.5,t),end=sm(t92-.3,t92+.8,t);const sc=mix(mix(.50,.545,ease(s0,t88-1,t)),.335,lay),cx_=mix(960,900,lay),cy_=mix(408,560,lay);const g=sm(s0+.5,t86+1.4,t);
 bindT(3,TX.ug);gl.disable(gl.BLEND);full(P.img,{...U,uA:3,uC:UGK.c,uCs:[cx_,cy_],uSc:sc,uRo:UGK.ro,uGn:1.15*g*mix(1,.62,lay)*(1-.72*end)});
 const px=UGK.kpc*sc,el=(R_,a)=>[cx_+R_*px*Math.cos(a),cy_+R_*px*Math.sin(a)*UGK.cosi];const ring=1-sm(t86+.6,t87+.6,t);{const k=ease(s0+.1,t86+.4,t),m=sm(s0+.1,s0+1.2,t),o_=prj([0,0,0]),u_=prj([1,0,0])[0]-o_[0],rx=mix(291.0,575,k),ry=mix(134.4,575*UGK.cosi,k),yo=mix(445.4,cy_,ease(s0,s0+1.4,t));L3(seg(a=>[(cx_+rx*Math.cos(a)-o_[0])/u_,0,-(yo+ry*Math.sin(a)-o_[1])/u_],0,6.2832,200),GD,mix(4.6,3,m),mix(2.0,1.15,m)*ring);r.bl=mix(1,.6,m);r.vg=mix(.42,.35,m);}
 src(t,t87-.2,t88-.5,'UGC 2885, called Rubin’s Galaxy','Hubble Space Telescope  ·  more than twice as wide as the Milky Way');
 // speeds plotted straight above the places they were measured
 const Y=v=>cy_-20-v*1.36,X=R_=>cx_+R_*px;const ax_=sm(t88-.2,t88+.8,t)*(1-end);if(ax_>0){for(const v of[100,200,300]){pl([[X(0),Y(v)],[X(80),Y(v)]],'#cfc9ba',1,ax_*.22);txt(String(v),X(0)-18,Y(v),25,ax_*.85,'#cfc9ba',400,'right');}txt('speed, km/s',X(0)-18,Y(350),25,ax_*.85,'#cfc9ba',400,'right');for(const R_ of[100,200]){const x=X(R_/3.2616);txt(R_+',000 light-years',x,cy_+150,24,ax_*.7,'#cfc9ba',400);pl([[x,cy_+128],[x,cy_-10]],'#cfc9ba',1,ax_*.25,[3,7]);}}
 const nk=ease(at(88,'should orbit')-.2,at(88,'to pull')+.4,t),n_=1-end;if(nk>0){pl(seg(v=>[X(v),Y(ugI(v,2))],1.7,1.7+(74.07-1.7)*nk,120),'#aeb6c4',4,n_*.95);if(nk>.95)txt('what the visible matter allows',X(74.07),Y(146)+36,27,n_*sm(.95,1,nk),'#d5dbe5',500,'right');}
 const mk_=(i)=>at(90,"don't")-1.6+i*.115;UG.forEach((q,i)=>{const a=sm(mk_(i),mk_(i)+.3,t)*n_;if(a>0){const x=X(q[0]),y=Y(q[1]);pl([[x,cy_],[x,y]],hex.gd,1,a*.28);dot(x,y,7,GD,2.4*a);dot(x,cy_,3,GD,1.6*a);}});
 const m2=sm(at(90,'slow down')-.2,at(90,'slow down')+.6,t)*n_;txt('measured',X(76),Y(300),30,m2,hex.gd,600,'left');txt('298 km/s, out where the light has ended',X(76),Y(300)+36,24,m2*.0,hex.gd,400,'left');
 // four stars: what should happen (grey), what does (gold)
 const w=(t-(t88+.6))*.055;const tk=(R_,k,c,al,a0)=>{const om=ugI(R_,k)/R_*w;for(let i=0;i<34;i++){const a=a0-om+i*.022;const p=el(R_,a);dot(p[0],p[1],i?3.2*(1-i/40):7,c,al*(i?.55*Math.pow(1-i/34,1.5):2.2));}};const ta=sm(t88+.2,t88+1,t)*n_;for(const[R_,a0]of[[24,.9],[46,2.4],[70,3.6]]){tk(R_,2,[.75,.82,.95],ta*.75,a0);const b=sm(t90-1.0,t90,t)*n_;if(b>0)tk(R_,1,GD,b*1.25,a0);}
 src(t,t89-.1,t91-.3,'Vera Rubin measured this galaxy’s speeds in 1980','points: SPARC catalogue');
 // the one tiny acceleration
 const zo=sm(t91-.1,t91+1,t)*n_;if(zo>0){const Rc=11.6,x=X(Rc);pl([[x,Y(335)],[x,cy_+30]],hex.wh,2,zo*.9);ox.save();const G=ox.createLinearGradient(x,0,X(80),0);G.addColorStop(0,'rgba(255,224,138,.20)');G.addColorStop(1,'rgba(255,224,138,.02)');ox.globalAlpha=zo;ox.fillStyle=G;ox.fillRect(x,Y(335),X(80)-x,cy_-Y(335));ox.restore();txt('below one ten-billionth, from here out',x+18,Y(335)-22,27,zo,'#ffeec2',500,'left');}
 const e1=end*(1-sm(t94+.2,t94+1.0,t)*0);const yA=mix(400,250,ease(t94-.4,t94+.8,t));eq('a0',960,yA,122,end,cl((t-t92+.2)/1.6));tag('m',960,yA+78,sm(t92+1.6,t92+2.2,t)*end);txt('from the stars',960,yA-86,31,sm(t93,t93+.6,t)*end,'#d9d2c0',500);
 const b=sm(at(94,'alpha over')-.3,at(94,'alpha over')+.5,t);eq('ainf',960,560,122,b,cl((t-at(94,'alpha over')+.3)/1.8));tag('d',960,652,sm(t94+2.6,t94+3.2,t));txt('from the whole universe',960,472,31,sm(at(94,'a number')-.2,at(94,'a number')+.5,t),hex.gd,500);
 r.sc0=[.5,.5,.42,.42];r.sa0=.6*end;return r;};
