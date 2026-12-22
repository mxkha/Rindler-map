const TW=document.createElement('canvas');const p3=new Set();
async function init(d){TL=d.tl;DATA=d.data;HM=d.hm;for(const k in d.eq)EQ[k]=await loadImg('data:image/png;base64,'+d.eq[k]);
 const mk=(k,s)=>{try{P[k]=prog(FSV,s);}catch(e){throw new Error(k+': '+e.message);}};for(const k of['surf','bake','planet','gal','ship','down','blur','add'])mk(k,SH[k]);for(const k of['sky','bh','bang','neb','worm','box','cab','post'])mk('_'+k,S2[k]);
 P.pt=prog(SH.ptV,SH.ptF);P.p2=prog(S2.pV,S2.pF);
 const it=async(b,mip)=>{const im=await loadImg('data:image/png;base64,'+b);const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,mip===2);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE,im);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);if(mip===1){gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);}else{for(const p of[gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,p,gl.LINEAR);for(const p of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,p,gl.CLAMP_TO_EDGE);}return t;};
 tN=await it(d.noise,1);for(const k in d.k)KT[k]=await it(d.k[k],0);KT.mug=await it(d.mug,2);KT.pen=await it(d.pen,2);
 const bin=b=>Uint8Array.from(atob(b),c=>c.charCodeAt(0));tN3=gl.createTexture();gl.activeTexture(gl.TEXTURE0+15);gl.bindTexture(gl.TEXTURE_3D,tN3);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);gl.texImage3D(gl.TEXTURE_3D,0,gl.RG8,128,128,128,0,gl.RG,gl.UNSIGNED_BYTE,bin(d.n3));for(const p of[gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_3D,p,gl.LINEAR);for(const p of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T,gl.TEXTURE_WRAP_R])gl.texParameteri(gl.TEXTURE_3D,p,gl.REPEAT);gl.activeTexture(gl.TEXTURE0);
 const pl_=rt(4096,2048);into(pl_);full(P.bake,{});tP=pl_.t;
 R.f=rt(1920,1080);R.h=rt(1280,720);R.q=rt(960,540);R.m=rt(1920,1080);for(const[k,q]of[['a',2],['b',4],['c',8],['d',16],['e',32]]){R[k]=rt(W/q|0,H/q|0);R[k+'2']=rt(W/q|0,H/q|0);}R.st=rt(480,135);R.st2=rt(480,135);
 const c2=(w,h)=>{const c=new OffscreenCanvas(w,h);return[c,c.getContext('2d')];};[ov,ox]=c2(W,H);[gv,gx]=c2(W,H);[sv,sx]=c2(1536,205);tOv=tex(W,H,'8');tGw=tex(W,H,'8');tSc=tex(1536,205,'8');
 let a=[];while(a.length<8*2600){const v=[2*rnd()-1,2*rnd()-1,2*rnd()-1];if(V.len(v)<.07)continue;a.push(...v,.45+1.5*Math.pow(rnd(),3),rnd(),rnd(),rnd(),rnd());}B.gx=buf(new Float32Array(a));
 B.web=buf(new Float32Array(bin(d.web).buffer));a=[];for(let i=0;i<9000;i++)a.push(2*rnd()-1,2*rnd()-1,2*rnd()-1,rnd(),rnd(),rnd(),rnd(),rnd());B.sp=buf(new Float32Array(a));
 a=[];for(let i=0;i<30000;i++){const r=Math.min(1.35,-.30*Math.log(rnd()+1e-4)*.9+.03);let t=rnd()*6.2832;if(rnd()<.7){t=(6.4*Math.log(r+.06)+6.2832*(rnd()<.5?0:1)+gs()*.55)/2;}a.push(r,t,gs()*.012,.5+3*Math.pow(rnd(),9),cl(r<.2?.25+.2*gs():.62+.3*gs()),rnd(),0,0);}B.gst=buf(new Float32Array(a));}
let U,CUR;const setCam=(c,t)=>{CAM=c;U={...c,uT:t,uRes:[CUR.w,CUR.h],uN:1,uN3:15};};
const tgt=(r,c,t)=>{CUR=r;into(r);gl.disable(gl.BLEND);gl.clearColor(0,0,0,1);gl.clear(gl.COLOR_BUFFER_BIT);setCam(c,t);bindT(1,tN);};
const ADD=()=>{gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);},OVR=()=>{gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);};
const sky=(k=1,kill=0,t=[1,1,1])=>{gl.disable(gl.BLEND);full(P._sky,{...U,uSky:k,uKill:kill,uTint:t});};
const bh=o=>{gl.disable(gl.BLEND);full(P._bh,{...U,uDisc:1,uSky:1,uSpin:0,uRd:[3,12],uDl:0,uFq:1,...o});};
function surf(o){ADD();const d={uS:1,uNow:0,uNowA:0,uThr:0,uFlash:-99,uBend:0,uPlasma:1,...o};const f=(k,i,df)=>o.L[i]?(o.L[i][k]??df):0;const ar=(k,df)=>[0,1,2,3,4].map(i=>f(k,i,df));const c=i=>(o.L[i]&&o.L[i].c)||AMB;full(P.surf,{...U,...d,uNs:o.L.length,uR0:ar('R',1),uAl:ar('a',1),uZ0:ar('z0',-3),uZ1:ar('z1',3),uGrid:ar('g',1),uCol0:c(0),uCol1:c(1),uCol2:c(2),uCol3:c(3),uCol4:c(4)});}
function ship(pos,fwd,up,sc,o={}){OVR();full(P.ship,{...U,uSR:basis(fwd,up),uSP:pos,uSc:sc,uEng:o.eng||0,uSV:o.v??1,uKey:V.norm(o.key||[.3,-.6,.7]),uKeyC:V.mul(o.kc||[3,2.8,2.6],.62),uFil:V.norm(o.fil||[0,0,-1]),uFilC:o.fc||[.05,.07,.12]});}
const p2=(b,m,o)=>{ADD();pts(P.p2,b,{...U,uMode:m,uGain:1,uA0:1,uA1:1,uA2:1,uP0:[0,0,0],...o});};
const AMB=[1,.56,.20],BLU=[.30,.52,1.],I3=[1,0,0,0,1,0,0,0,1];
const hyp=(e,ph,R=1)=>[R*ch(e)*Math.cos(ph),R*ch(e)*Math.sin(ph),R*sh_(e)];
// in-world lines of light (additive, bloomed, hidden behind the cabin)
let gUsed=false;function gl_(ps,col,w,al,dash){if(al<=.004||ps.length<2)return;gUsed=true;gx.strokeStyle=col;gx.lineWidth=w;gx.globalAlpha=Math.min(1,al);gx.setLineDash(dash||[]);gx.beginPath();let pen=false;for(const p of ps){if(p.length>2&&p[2]<.03){pen=false;continue;}pen?gx.lineTo(p[0],p[1]):gx.moveTo(p[0],p[1]);pen=true;}gx.stroke();}
function gd(p,r,col,al){if(al<=.004||(p.length>2&&p[2]<.03))return;gUsed=true;gx.globalAlpha=Math.min(1,al);gx.fillStyle=col;gx.beginPath();gx.arc(p[0],p[1],r,0,7);gx.fill();}
const g3=(ps,col,w,al,dash)=>gl_(ps.map(prj),col,w,al,dash);
const bar=k=>'rgb('+k+')';
// spoken-word timing
const IDX={};function cues(s){return IDX[s]||(IDX[s]=TL.cues.filter(c=>c.scene===s));}
function w(s,x){for(const c of cues(s)){const k=c.text.indexOf(x);if(k>=0)return c.t+c.d*k/c.text.length;}throw new Error(s+': no "'+x+'"');}
function wE(s,x){for(const c of cues(s))if(c.text.includes(x))return c.t+c.d;throw new Error(s+': no "'+x+'"');}
const pop=(t,a)=>{const x=t-a;return x<0?0:1-Math.exp(-x*9)*Math.cos(x*16);};const hit=(t,a,k=3)=>t<a?0:Math.exp(-(t-a)*k);
const ns=(t,k)=>{const f=x=>{const i=Math.floor(x),q=x-i,s=q*q*(3-2*q);return mix(hash3(i,k,1),hash3(i+1,k,1),s)*2-1;};return f(t)+.5*f(t*2.13+9);};
function big(s,x,y,px,al,col='#fff',wt=500,ls=2,anc='center'){txt(s,x,y,px,al,col,wt,anc,ls);}
function chip(s,x,y,al,col){if(al<=.003)return;ox.save();ox.globalAlpha=al;ox.font='500 27px Jost';ox.letterSpacing='2px';const q=ox.measureText(s).width;ox.fillStyle='rgba(4,7,12,.72)';ox.beginPath();ox.roundRect(x-q/2-20,y-24,q+40,48,8);ox.fill();ox.strokeStyle=col;ox.lineWidth=1.5;ox.stroke();ox.restore();txt(s,x,y+1,27,al,col,500,'center',2);}
// the three live screens on the panel
function screens(t,o){sx.setTransform(1,0,0,1,0,0);sx.globalAlpha=1;sx.fillStyle='#000';sx.fillRect(0,0,1536,205);const T=(s,x,y,p,c,a='left')=>{sx.fillStyle=c;sx.font=`500 ${p}px Jost`;sx.textAlign=a;sx.textBaseline='middle';sx.fillText(s,x,y);};
 const L=(f,x0,x1,c,wd=3)=>{sx.strokeStyle=c;sx.lineWidth=wd;sx.beginPath();for(let i=0;i<=80;i++){const x=x0+(x1-x0)*i/80;const y=f(i/80);i?sx.lineTo(x,y):sx.moveTo(x,y);}sx.stroke();};
 sx.strokeStyle='#1d3a34';sx.lineWidth=1;for(let i=1;i<8;i++){for(const b of[0,512,1024]){sx.beginPath();sx.moveTo(b+i*64,50);sx.lineTo(b+i*64,195);sx.stroke();}}
 const g=o.g??0;T('THRUST',20,28,24,'#6fd8b0');T(g.toFixed(2)+' g',492,28,30,'#d8fff0','right');for(let i=0;i<22;i++){const on=i/22<g/1.6;sx.fillStyle=on?(i>16?'#ff7040':'#58f0b0'):'#12332a';sx.fillRect(22+i*21.4,70,16,on?118:118);}
 T(o.lab||'OUTSIDE',532,28,24,'#7fc4ff');T(o.val||'',1004,28,30,'#e4f3ff','right');if(o.f)L(x=>cl(192-o.f(x)*135,52,195),530,1006,'#8fd0ff',4);if(o.f2){sx.setLineDash([8,8]);L(x=>cl(192-o.f2(x)*135,52,195),530,1006,'#ffb454',3);sx.setLineDash([]);}if(o.mk!==undefined){const x=530+476*cl(o.mk);sx.fillStyle='#fff';sx.beginPath();sx.arc(x,cl(192-o.f(cl(o.mk))*135,52,195),8,0,7);sx.fill();}
 const hr=o.hr||1.15;T('YOU',1044,28,24,'#ffb070');T(Math.round(hr*60)+' bpm',1516,28,30,'#ffe9d4','right');L(x=>{const p=((x*3.2-t*hr)%1+1)%1;return 130-(p<.05?20*Math.sin(p*63):p>.12&&p<.15?-26:p>=.15&&p<.18?72:p>=.18&&p<.21?-34:p>.36&&p<.5?16*Math.sin((p-.36)*22.4):0);},1042,1518,'#ffb070',4);}
function caption(t){let c=null;for(const q of TL.cues)if(t>=q.t-.06&&t<q.t+q.d+.12)c=q;if(!c)return;
 if(!c.ch){const ws=c.text.split(' ');let n=0;const W_=ws.map(x=>{const r={x,a:c.t+c.d*n/c.text.length};n+=x.length+1;r.b=c.t+c.d*n/c.text.length;return r;});c.ch=[];let cur=[],len=0;for(const x of W_){cur.push(x);len+=x.x.length+1;if((/[.!?,]$/.test(x.x)&&len>13)||len>25){c.ch.push(cur);cur=[];len=0;}}if(cur.length){if(len<8&&c.ch.length)c.ch[c.ch.length-1].push(...cur);else c.ch.push(cur);}}
 let k=c.ch.findIndex(h=>t<h[h.length-1].b);if(k<0)k=c.ch.length-1;const h=c.ch[k],y=CAPY;ox.save();ox.font='500 54px Jost';ox.textBaseline='middle';ox.textAlign='left';const sp=15;const wd=h.map(x=>ox.measureText(x.x).width);let tot=wd.reduce((a,b)=>a+b,0)+sp*(h.length-1);let x=960-tot/2;const hc=c.who==='G'?'#ffc65c':'#6fd6ff';
 const s=.94+.06*cl((t-h[0].a+.06)/.09);ox.translate(960,y);ox.scale(s,s);ox.translate(-960,-y);ox.fillStyle='rgba(3,5,9,.62)';ox.beginPath();ox.roundRect(x-30,y-43,tot+60,84,16);ox.fill();ox.fillStyle=hc;ox.fillRect(x-30,y-24,5,46);
 h.forEach((q,i)=>{const on=t>=q.a-.03&&t<q.b-.03,dn=t>=q.b-.03;ox.fillStyle=on?hc:dn?'#fff':'rgba(255,255,255,.62)';ox.fillText(q.x,x,y+2);x+=wd[i]+sp;});ox.restore();}
let CAPY=905;
function graph(o){ // o:{x,y,w,h,x0,x1,y0,y1,al,xl,yl,cv:[{f,c,w,rev,dash}],hz:[[y,label,col]]}
 const X=v=>o.x+(v-o.x0)/(o.x1-o.x0)*o.w,Y=v=>o.y+o.h-(v-o.y0)/(o.y1-o.y0)*o.h;if(o.al<=.004)return{X,Y};ox.save();ox.globalAlpha=o.al;if(!o.nb){ox.fillStyle='rgba(3,7,13,.66)';ox.beginPath();ox.roundRect(o.x-34,o.y-30,o.w+68,o.h+88,14);ox.fill();}ox.strokeStyle='rgba(190,220,255,.55)';ox.lineWidth=2;ox.beginPath();ox.moveTo(o.x,o.y-6);ox.lineTo(o.x,o.y+o.h);ox.lineTo(o.x+o.w,o.y+o.h);ox.stroke();ox.restore();
 for(const[v,l,c]of o.hz||[]){pl([[o.x,Y(v)],[o.x+o.w,Y(v)]],c,1.5,o.al*.6,[7,9]);if(l)txt(l,o.x+o.w-6,Y(v)-20,25,o.al,c,500,'right');}
 ox.save();ox.beginPath();ox.rect(o.x,o.y-8,o.w+4,o.h+16);ox.clip();for(const c of o.cv||[]){const n=140,r=c.rev??1,ps=[];for(let i=0;i<=n*r;i++){const v=mix(c.a??o.x0,c.b??o.x1,i/n),y=c.f(v);if(isFinite(y))ps.push([X(v),cl(Y(y),o.y-60,o.y+o.h+60)]);}pl(ps,c.c,c.w||4,o.al*(c.al??1),c.dash);}ox.restore();
 if(o.xl)txt(o.xl,o.x+o.w/2,o.y+o.h+30,26,o.al,'#c9d6e6',400);if(o.yl)txt(o.yl,o.x+4,o.y-48,27,o.al,'#c9d6e6',500,'left');return{X,Y};}
function render(t){let i=0;while(i<TL.scenes.length-1&&t>=TL.scenes[i+1].t)i++;const S=TL.scenes[i];ox.clearRect(0,0,W,H);gx.globalAlpha=1;gx.clearRect(0,0,W,H);gx.lineCap='round';gx.lineJoin='round';gUsed=false;CAPY=905;
 const o=SC[S.name](t,S.t,S.t+S.d,i)||{};const src=CUR;
 if(gUsed){into(src);ADD();gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,tGw);gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,gl.RGBA,gl.UNSIGNED_BYTE,gv);full(P.add,{...U,uTx:2,uK:o.gk??1.6});}
 gl.disable(gl.BLEND);caption(t);screens(t,o.s||{});const k={C:[.05,.05,.06],L:[.05,.05,.06],R:[.05,.05,.06],T:[.08,.08,.09],I:.55,z:.93,...o.ck};const sk=o.sh??.0,bz=.0016+sk*.012;const dx=ns(t*(.5+sk*9),1)*bz,dy=ns(t*(.55+sk*10),2)*bz,ro=ns(t*(.4+sk*7),3)*bz*.7+(o.ro||0);
 gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,tSc);gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,gl.RGBA,gl.UNSIGNED_BYTE,sv);
 // small blurred copy of the outside view for light on the glass
 into(R.e);bindT(0,src.t);full(P.down,{...U,uTx:0,uPx:[1/90,1/50],uK:0});
 into(R.m);bindT(0,src.t);bindT(3,R.e.t);bindT(2,tSc);['C','L','R','T','I','A'].forEach((q,j)=>bindT(4+j,KT[q]));bindT(10,KT.mug);bindT(11,KT.pen);bindT(1,tN);
 full(P._cab,{...U,uRes:[W,H],uTx:0,uB3:3,uScT:2,uKC:4,uKL:5,uKR:6,uKT:7,uKI:8,uKA:9,uMg:10,uPn:11,uWC:k.C,uWL:k.L,uWR:k.R,uWT:k.T,uWI:[k.I,k.I,k.I],uCz:k.z,uRo:ro,uCo:[dx,dy],uH0:HM[0],uH1:HM[1],uH2:HM[2],uM:o.mug||[0,0,0,0],uMf:[o.mf||0,0,0],uP:o.pen||[0,0,0,0],uPf:[o.pf||0,0,0],uObj:o.ob||[.8,.8,.85],uScA:k.z>1.7?0:.9*(o.sa??1)});
 let pr=R.m;for(const[q,s_]of[['a',1],['b',2],['c',4],['d',8],['e',16]]){into(R[q]);bindT(0,pr.t);full(P.down,{...U,uTx:0,uPx:[.5/pr.w,.5/pr.h],uK:q==='a'?1:0});pr=R[q];}
 for(const q of['b','c','d','e']){into(R[q+'2']);bindT(0,R[q].t);full(P.blur,{...U,uTx:0,uPx:[1/R[q].w,0]});into(R[q]);bindT(0,R[q+'2'].t);full(P.blur,{...U,uTx:0,uPx:[0,1/R[q].h]});}
 into(R.st);bindT(0,R.b.t);full(P.blur,{...U,uTx:0,uPx:[3/480,0]});into(R.st2);bindT(0,R.st.t);full(P.blur,{...U,uTx:0,uPx:[14/480,0]});
 gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,tOv);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,gl.RGBA,gl.UNSIGNED_BYTE,ov);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);
 into(null);bindT(0,R.m.t);bindT(3,R.b.t);bindT(4,R.c.t);bindT(5,R.d.t);bindT(6,R.e.t);bindT(7,R.st2.t);full(P._post,{...U,uRes:[W,H],uTx:0,uOv:2,uB1:3,uB2:4,uB3:5,uB4:6,uSt:7,uFade:o.fade??1,uExp:o.exp??1,uSeed:t*24%97,uZb:o.zb||0,uFlash:o.flash||0,uSc0:o.sc||[.5,.5,.5,.5],uSc1:o.sc1||[.5,.5,.5,.5],uScA:[o.sk||0,o.sk1||0]});}
window.film={init,frame:t=>{render(t);return cv.toDataURL('image/jpeg',.95).split(',')[1];}};
