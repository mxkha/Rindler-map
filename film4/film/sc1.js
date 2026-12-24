const Ix={};const q_=id=>{if(!(id in Ix)){Ix[id]=TL.cues.findIndex(c=>c.id===id);if(Ix[id]<0)throw new Error('cue '+id);}return Ix[id];};
const c0=id=>cs(q_(id)),c1=id=>ce(q_(id)),aw=(id,w)=>at(q_(id),w);const S0=n=>TL.scenes.find(s=>s.name===n).t,E0_=n=>{const s=TL.scenes.find(s=>s.name===n);return s.t+s.d;};
const skyCam=(t,el=.16,az=1.9,f=1.5)=>setCam(cam([0,0,0],[Math.cos(el)*Math.cos(az),Math.cos(el)*Math.sin(az),Math.sin(el)],f),t);
const lab2=(s,x,y,px,al,col)=>ser(s,x,y,px,al,col);
// ===== 1 the line
SC.line=t=>{skyCam(t,.5,1.2+t*.004,1.3);stars({uGn:.55*sm(0,3,t),uLim:6.6});const e=E0_('line');const k=1-sm(c1('a3')+.3,c1('a3')+1.2,t);eq('chain',960,400,mix(88,93,cl(t/16)),k*sm(1.6,2.4,t),cl((t-1.6)/3.0));
 const T=c1('a3')+1.5,a=bw(t,T,e-.3,.9);ser('The hill',960,392,190,a,hex.wh,'center',10);txt('a universe, explained without maths',960,520,34,a*sm(T+.8,T+1.6,t),'#d9d2c0',400);return{vg:.3,fade:1-sm(e-.5,e,t),sc0:[.5,.51,.5,.2],sa0:.6*k};};
// ===== 2 night
const GX=15.6;
SC.night=t=>{const s0=S0('night'),b2=c0('b2')-.45,r={vg:.35,bl:1};
 if(t<b2){skyCam(t,.13,1.9,1.25);stars({uGn:.9,uLim:6.8});const u=t-s0;sky(.9);const tr=u*11,s=mix(150,205,ease(s0,b2,t)),y=430+1.75*s;roadAhead(430,tr,{cd:900/s});rear(960,y,s,{blind:1,jig:1,tl:.8});pflush(1.15);lamps();
  const a=bw(t,aw('b1','Alma')-.1,b2+.2,.35),b=bw(t,aw('b1','Leo')-.1,b2+.2,.35);const Yh=y-1.62*s;ser('Alma',960+1.0*s,Yh-26,56,a,AM);ser('Leo',960-1.0*s,Yh-26,56,b,BU);pl([[960+.82*s,Yh+2],[960+.33*s,y-1.27*s]],AM,2,a*.7);pl([[960-.86*s,Yh+2],[960-.33*s,y-1.27*s]],BU,2,b*.7);r.fade=sm(s0,s0+1.2,t);return r;}
 // from the side
 const b3=c0('b3'),b4=c0('b4'),b5=c0('b5'),b6=c0('b6');const stop=b3+1.0;const arr=x=>{const q=cl((x-(stop-9))/9);return mix(-34,X0,1-Math.pow(1-q,2.2));};
 const hold=c1('b5')+1.9,rt=t<b5?0:t<hold-1?(t-b5)*.62:(hold-1-b5)*.62+(1-Math.pow(1-cl((t-hold+1)/2),2))*.62;const x=t<b5?arr(t):rollX(rt);
 const cu=1-ease(b3-.2,b3+1.5,t),cl4=ease(b4-.3,b4+1.6,t)*(1-ease(aw('b4','Nobody')-.3,aw('b4','Nobody')+1.2,t));const up=ease(b6-.3,E0_('night')+.4,t);
 const zz=Math.exp(mix(mix(Math.log(84),Math.log(1000),cu),Math.log(300),cl4));const cx=mix(mix(x+3.4,x+.10,cu),x+.35,cl4),cy=mix(mix(hy(x)+1.7,hy(x)+1.08,cu),hy(x)+1.02,cl4)+up*26;wcam(cx,cy,zz);
 skyCam(t,.12+up*.75,1.9,1.25);stars({uGn:mix(.9,1.3,up),uLim:6.9});night({sky:1-up*.75});wT();tree(-9,1.25,2);tree(31,.9,5);ground();gate(GX,ease(b3+4.6,b3+6.0,t));wT();
 const out=b3+1.9,lx=t<out?null:mix(X0+.9,GX-1.9,cl((t-out-.2)/3.2)*1)+ .5*ease(b3+4.6,b3+6.0,t);const wk=lx!==null&&t<out+3.4;const inn=cl(1-(t-(out-.35))/.4);
 if(lx!==null)person({who:'leo',x:lx,y:hy(lx)-.02,d:1,m:wk?'walk':'stand',ph:(lx-X0)*3.9,al:cl((t-out+.1)/.35),arm:wk?null:t<b3+6.2?[1.25,.2]:[.15,.25],look:0});
 car({x,leo:t<out?Math.max(.001,inn):0,door:0,blind:1,hl:mix(1,.0,sm(stop+.2,stop+.6,t)),tl:mix(1,.35,sm(stop+.2,stop+.6,t)),in_:1,wh:x/.31,aLook:.05*Math.sin(t*.9)});
 pflush(1.15);lamps();
 const f=bw(t,b4+.9,aw('b4','Nobody')+.1,.4);if(f>0){const y=wp(0,hy(x)-.02)[1]+30;pl([[330,y],[1590,y]],AM,3,f*.9,[16,14]);txt('flat ground, as far as Alma knows',960,y+44,32,f,'#ffd9a0',600);r.sc0=[.5,.07,.3,.06];r.sa0=.75*f;}
 const g=bw(t,aw('b4','the hill')-.4,b5+.5,.4);if(g>0)pl(seg(X=>[...wp(X,hy(X)+.02)],x-14,x+18,60),BU,3.4,g*.9);
 const h=sm(b5-.1,b5+.2,t)*(1-sm(hold+.3,b6+.2,t));if(h>0){const q=wp(x-.2,hy(x)+2.15);txt('the handbrake',q[0],q[1]-4,30,h,'#ffd9a0',500);}
 const ps=bw(t,hold+.1,b6+2.0,.3);if(ps>0){ox.save();ox.globalAlpha=ps*.9;ox.fillStyle='#f4f1ea';ox.fillRect(1700,70,16,58);ox.fillRect(1732,70,16,58);ox.restore();}
 r.fade=1;return r;};
