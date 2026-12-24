// engine of the documentary: real pictures + drawn geometry
const SC={},TX={},ADD=()=>{gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);},OVER=()=>{gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);};
const GO=[1,.62,.20],WH=[1,.95,.86],BL=[.36,.62,1.],PK=[1,.36,.62],GD=[1,.80,.36],GN=[.45,1,.66],GY=[.55,.58,.64];
const hex={go:'#ffb454',bl:'#8fc9ff',pk:'#ff8fbf',gd:'#ffe08a',wh:'#f4f1ea',gy:'#9a9ea8',gn:'#b7f0c8'};
let JD,SPG,LN=new Float32Array(16*90000),ln=0,LB,DT=new Float32Array(8*12000),dn_=0,DB,SPD=new Float32Array(12*2600),sn=0,SB,TLB;
const IMG=u=>'http://film/'+u;
function T2(img,mip=true,wrap){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE,img);if(mip)gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,mip?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,wrap?gl.REPEAT:gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);return t;}
const pic=async(u,mip=true,wrap)=>{const r=await fetch(IMG(u));if(!r.ok)throw new Error('no '+u);return T2(await createImageBitmap(await r.blob(),{premultiplyAlpha:'none',colorSpaceConversion:'none'}),mip,wrap);};
const f32=async u=>new Float32Array(await(await fetch(IMG(u))).arrayBuffer());
function vao(b,attrs,stride,div){const v=gl.createVertexArray();gl.bindVertexArray(v);gl.bindBuffer(gl.ARRAY_BUFFER,b);attrs.forEach((off,i)=>{gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,4,gl.FLOAT,false,stride*4,off*4);gl.vertexAttribDivisor(i,div);});return v;}
function mk(arr,attrs,stride,div,usage){const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,arr,usage||gl.STATIC_DRAW);return{b,v:vao(b,attrs,stride,div),n:arr.length/stride};}
async function init(d){TL=d.tl;for(const k in d.eq)EQ[k]=await loadImg('data:image/png;base64,'+d.eq[k]);
 for(const k of['earth','img','cmb','body','pln','down','blur','post3'])P[k]=prog(FSV,SH[k]);for(const k of['ln','sp','ds','gl','tr','st','dt','tl'])try{P[k]=prog(SH[k+'V'],SH[k+'F']);}catch(e){throw new Error(k+' '+e.message);}
 tN=await pic('noise.png');gl.bindTexture(gl.TEXTURE_2D,tN);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.REPEAT);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.REPEAT);
 R.s=rt(W,H);for(const[k,q]of[['a',2],['b',4],['c',8],['d',16],['e',32]]){R[k]=rt(W/q|0,H/q|0);R[k+'2']=rt(W/q|0,H/q|0);}
 ov=new OffscreenCanvas(W,H);ox=ov.getContext('2d');cp=new OffscreenCanvas(1920,1080);cx=cp.getContext('2d');tOv=tex(W,H,'8');tCp=tex(1920,1080,'8');
 LB=mk(LN,[0,4,8,12],16,1,gl.DYNAMIC_DRAW);DB=mk(DT,[0,4],8,0,gl.DYNAMIC_DRAW);SB=mk(SPD,[0,4,8],12,1,gl.DYNAMIC_DRAW);
 const s=await f32('stars.bin'),n=s.length/5,q=new Float32Array(n*8);for(let i=0;i<n;i++){q.set(s.subarray(i*5,i*5+4),i*8);q[i*8+4]=cl(1.05-(s[i*5+4]+.3)/1.9);}B.st=mk(q.subarray(0,8*Math.min(n,60000)),[0,4],8,0);const z=q.slice(0,8*3000);for(let i=0;i<3000;i++){const m=z[i*8+3];z[i*8+3]=Math.min(1.6,Math.pow(10,-.4*(m-3.6)*.75))*.9+.05;z[i*8+5]=m<2?2.2:m<3.5?1.5:1.0;}B.tr=mk(z,[0,4],8,96);
 JD=await(await fetch(IMG('jades.json'))).json();SPG=await(await fetch(IMG('sparcg.json'))).json();}
// lazily loaded big things
const LZ={};const want=async(k,f)=>{if(!(k in LZ))LZ[k]=await f();return LZ[k];};
const EFR=[];const ename=i=>{const m=17*60+10*i,d=355+(m>=1440?1:0),mm=m%1440;return d+String(mm/60|0).padStart(2,'0')+String(mm%60).padStart(2,'0');};
async function eframe(i,ir,fl){const k=i+(ir?'i':fl?'':'h');let e=EFR.find(x=>x.k===k);if(!e){e={k,t:await pic('earth/'+ename(i)+(ir?'i':fl?'':'h')+'.jpg')};EFR.push(e);if(EFR.length>8){const o=EFR.shift();gl.deleteTexture(o.t);}}else{EFR.splice(EFR.indexOf(e),1);EFR.push(e);}return e.t;}
const ATL=[8192,0];
function jadesBuf(){const S=100*.06/206265,g=JD.g,o=new Float32Array(g.length*12);g.forEach((a,i)=>{const D=a[9],X=-(a[0]-6900)*S*D,Y=(a[1]-6120)*S*D;const sz=Math.max(a[2],a[3])*S*D;o.set([X,Y,D,sz,a[4],a[5],a[6],a[7],1,1,1,1],i*12);});return mk(o,[0,4,8],12,1);}
async function prep(t){const i=TL.scenes.findIndex(s=>t<s.t+s.d),n=(TL.scenes[i<0?TL.scenes.length-1:i]).name;const J=async()=>{TX.at=await want('at',async()=>{const x=await pic('atlas.jpg');return x;});ATL[1]=JD.ah;B.j=await want('jb',async()=>jadesBuf());};
 if(PR[n])await PR[n](t,J);}
const PR={};
// ---- drawing layers
function L3(ps,c,w,al,o={}){if(al<=.004)return;let la=0;const mn=o.mask;for(let i=1;i<ps.length;i++){const a=ps[i-1],b=ps[i];if(!a||!b)continue;const l=Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]);const k=(o.f?o.f(a,b,i):1)*al;if(k>.004&&ln<89999){const j=ln*16;LN[j]=a[0];LN[j+1]=a[1];LN[j+2]=a[2];LN[j+3]=w;LN[j+4]=b[0];LN[j+5]=b[1];LN[j+6]=b[2];LN[j+7]=0;LN[j+8]=c[0];LN[j+9]=c[1];LN[j+10]=c[2];LN[j+11]=k;LN[j+12]=la;LN[j+13]=la+l;LN[j+14]=o.dash||0;LN[j+15]=0;ln++;}la+=l;}}
function lines(){if(!ln)return;ADD();gl.useProgram(P.ln.p);setU(P.ln,U);gl.bindBuffer(gl.ARRAY_BUFFER,LB.b);gl.bufferSubData(gl.ARRAY_BUFFER,0,LN.subarray(0,ln*16));gl.bindVertexArray(LB.v);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,ln);ln=0;}
function dot(x,y,s,c,g){if(dn_>=12000||g<=.004)return;DT.set([x,y,s,g,c[0],c[1],c[2],0],dn_*8);dn_++;}
const dot3=(p,s,c,g)=>{const q=prj(p);if(q[2]>.02)dot(q[0],q[1],s,c,g);return q;};
function dots(){if(!dn_)return;ADD();gl.bindBuffer(gl.ARRAY_BUFFER,DB.b);gl.bufferSubData(gl.ARRAY_BUFFER,0,DT.subarray(0,dn_*8));gl.useProgram(P.dt.p);setU(P.dt,U);gl.bindVertexArray(DB.v);gl.drawArrays(gl.POINTS,0,dn_);dn_=0;}
// a real galaxy cut-out (number i in the Webb atlas) at p
function gal(i,p,size,g=1,c=[1,1,1]){if(g<=.004||sn>=2600)return;const a=JD.g[i];SPD.set([p[0],p[1],p[2],size,a[4],a[5],a[6],a[7],c[0],c[1],c[2],g],sn*12);sn++;}
const spU={uOf:[0,0,0],uKs:[1,1,1],uSz:1,uGn:1,uEh:0,uEk:0,uMn:2.2,uNear:.02};
function gals(){if(!sn)return;ADD();bindT(3,TX.at);gl.bindBuffer(gl.ARRAY_BUFFER,SB.b);gl.bufferSubData(gl.ARRAY_BUFFER,0,SPD.subarray(0,sn*12));gl.useProgram(P.sp.p);setU(P.sp,{...U,...spU,uAt:ATL,uA:3});gl.bindVertexArray(SB.v);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,sn);sn=0;}
function field(o,n){ADD();bindT(3,TX.at);gl.useProgram(P.sp.p);setU(P.sp,{...U,...spU,uAt:ATL,uA:3,...o});gl.bindVertexArray(B.j.v);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,n||B.j.n);}
function desi(o,n){ADD();gl.useProgram(P.ds.p);setU(P.ds,{...U,uGn:1,uSz:.004,uKs:1,...o});gl.bindVertexArray(B.ds.v);gl.drawArrays(gl.POINTS,0,n||B.ds.n);}
function stars(o,n){ADD();gl.useProgram(P.st.p);setU(P.st,{...U,uOff:0,uGn:1,uLim:7,uSz:5,...o});gl.bindVertexArray(B.st.v);gl.drawArrays(gl.POINTS,0,n||9000);}
function trails(o,n){ADD();gl.useProgram(P.tr.p);setU(P.tr,{...U,uOff:0,uGn:1,uTurn:.1,...o});gl.bindVertexArray(B.tr.v);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,(n||1200)*96);}
const hsun=h=>{const l=(-15*(h-12.03)+75)*Math.PI/180,d=-23.43*Math.PI/180;return[Math.cos(d)*Math.cos(l),Math.cos(d)*Math.sin(l),Math.sin(d)];};
const star0=h=>-((6.036+(h-24)*1.00274)*15-75)*Math.PI/180;
function earth(h,o={}){const x=cl((h-17)*6,0,70.999),i=Math.floor(x);OVER();bindT(3,TX.ea);bindT(4,TX.eb);if(TX.ia){bindT(7,TX.ia);bindT(2,TX.ib);}if(TX.sp)bindT(0,TX.sp);full(P.earth,{...U,uA:3,uB:4,uIA:7,uIB:2,uSt:0,uStK:0,uIR:0,uFl:0,uFp:[0,0,1],uVis:1,uMx:x-i,uSun:hsun(h),...o});}
async function earthTex(h,ir){const x=cl((h-17)*6,0,70.999),i=Math.floor(x);TX.ea=await eframe(i);TX.eb=await eframe(i+1);if(ir){TX.ia=await eframe(i,1);TX.ib=await eframe(i+1,1);}}
const llp=(la,lo,r=1.001)=>{la*=Math.PI/180;lo=(lo+75)*Math.PI/180;return[r*Math.cos(la)*Math.cos(lo),r*Math.cos(la)*Math.sin(lo),r*Math.sin(la)];};
function glm(h,rate,g){const now=h*3600,a=B.gm.t;const lb=v=>{let l=0,r=a.length/4;while(l<r){const m=l+r>>1;a[m*4]<v?l=m+1:r=m;}return l;};const i0=lb(now-rate*.5),i1=lb(now);if(i1<=i0)return;ADD();gl.useProgram(P.gl.p);setU(P.gl,{...U,uNow:now,uRt:rate,uGn:g,uSun:hsun(h)});gl.bindVertexArray(B.gm.v);gl.drawArrays(gl.POINTS,i0,i1-i0);}
// drawn surface of revolution x2+y2-s z2=R2 as fine lines
function quadr(o){const{R:R_=1,s=1,zm=2,zl=-1e9,zh=1e9,c=GO,al=1,w=1.3,nm=36,nr=15,az=6.28319,a0=0,rg=1,mr=1,body=.55}=o;if(al<=.004)return;const zM=s<0?Math.min(zm,R_/Math.sqrt(-s)*.99999):zm;const z_=u=>s<0?zM*Math.sin(u*1.5708)/(1):zM*Math.sinh(u*1.35)/Math.sinh(1.35);const r_=z=>Math.sqrt(Math.max(0,R_*R_+s*z*z));
 const V0=CAM.uCam;const fc=(a,b)=>{const m=[(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2];if(m[2]<zl||m[2]>zh)return 0;const n=V.norm([m[0],m[1],-s*m[2]+1e-9]),v=V.norm(V.sub(V0,m));const d=V.dot(n,v),k=1-Math.abs(d);const e=sm(zM*1.0,zM*.72,Math.abs(m[2]));return(d>0?1:.42)*(.16+.84*k*k)*(s<0?1:.12+.88*e);};
 if(body>0){ADD();full(P.body,{...U,uS:s,uR:R_,uZ0:Math.max(-zM,zl),uZ1:Math.min(zM,zh),uGn:al*body,uCl:c});}
 for(let i=0;i<nm*mr;i++){const f=a0+az*i/nm;const p=[];for(let j=0;j<=44;j++){const z=z_(j/22-1);p.push([r_(z)*Math.cos(f),r_(z)*Math.sin(f),z]);}L3(p,c,w,al*.62,{f:fc});}
 for(let i=0;i<nr*rg;i++){const z=z_(2*(i+.5)/nr-1),r=r_(z);L3(seg(x=>[r*Math.cos(x),r*Math.sin(x),z],a0,a0+az,72),c,w,al*.62,{f:fc});}}
const circ=(r,z,a,b,n=120)=>seg(x=>[r*Math.cos(x),r*Math.sin(x),z],a,b,n);
// surface of revolution from a profile [[r,z],...]
function lathe(pr,o){const{c=GO,al=1,w=1.3,nm=40,step=6,az=6.28319}=o;const V0=CAM.uCam;const nz=pr.map((p,i)=>{const a=pr[Math.max(0,i-1)],b=pr[Math.min(pr.length-1,i+1)];const dr=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dr,dz)||1;return[dz/l,-dr/l];});
 const fc=(p,i)=>{const h=Math.hypot(p[0],p[1])||1e-6;const n=[p[0]/h*nz[i][0],p[1]/h*nz[i][0],nz[i][1]],v=V.norm(V.sub(V0,p)),d=V.dot(n,v),k=1-Math.abs(d);return(d>0?1:.42)*(.16+.84*k*k)*(o.fade?o.fade(p[2]):1);};
 for(let i=0;i<nm;i++){const f=az*i/nm;const p=pr.map(q=>[q[0]*Math.cos(f),q[0]*Math.sin(f),q[1]]);L3(p,c,w,al*.62,{f:(a,b,j)=>fc(b,j)});}
 for(let j=0;j<pr.length;j+=step){const[r,z]=pr[j];if(r<.004)continue;L3(seg(x=>[r*Math.cos(x),r*Math.sin(x),z],0,az,72),c,w,al*.62,{f:(a,b)=>fc(b,j)});}}
// the ship, drawn in lines only. local x forward
const SHIP=(()=>{const L=[];const ring=(x,r,n=16)=>L.push(seg(a=>[x,r*Math.cos(a),r*Math.sin(a)],0,6.28319,n));const pr=[[.72,.02],[.66,.07],[.52,.125],[.34,.16],[-.34,.16],[-.46,.13],[-.56,.13]];pr.forEach(p=>ring(...p));ring(.0,.16);for(let i=0;i<8;i++){const a=i*Math.PI/4;L.push(pr.map(([x,r])=>[x,r*Math.cos(a),r*Math.sin(a)]));}
 for(const s of[1,-1]){L.push([[.02,.16*s,0],[.02,.42*s,0]]);const x0=-.20,x1=.24,y0=.42*s,y1=1.12*s;for(let i=0;i<=5;i++){const y=y0+(y1-y0)*i/5;L.push([[x0,y,0],[x1,y,0]]);}for(let i=0;i<=3;i++){const x=x0+(x1-x0)*i/3;L.push([[x,y0,0],[x,y1,0]]);}}
 for(const[y,z]of[[.065,.065],[-.065,.065],[.065,-.065],[-.065,-.065]]){for(const[x,r]of[[-.56,.028],[-.68,.058]])L.push(seg(a=>[x,y+r*Math.cos(a),z+r*Math.sin(a)],0,6.28319,10));for(let i=0;i<4;i++){const a=i*Math.PI/2;L.push([[-.56,y+.028*Math.cos(a),z+.028*Math.sin(a)],[-.68,y+.058*Math.cos(a),z+.058*Math.sin(a)]]);}}
 L.push([[.18,0,.16],[.18,0,.27]]);for(const r of[.05,.1])L.push(seg(a=>[.18+r*Math.cos(a),r*Math.sin(a),.27+r*r*3.2],0,6.28319,14));for(let i=0;i<4;i++){const a=i*Math.PI/2;L.push([[.18,0,.27],[.18+.1*Math.cos(a),.1*Math.sin(a),.302]]);}
 for(let i=0;i<5;i++){const a=-.5+i*.25;L.push([[.60,.1*Math.sin(a),.1*Math.cos(a)*.95],[.54,.12*Math.sin(a),.12*Math.cos(a)]]);}return L;})();
function shipL(p,fwd,up,sc,al=1,o={}){const x=V.norm(fwd),y=V.norm(V.cross(up,x)),z=V.cross(x,y);const M=q=>[0,1,2].map(i=>p[i]+sc*(x[i]*q[0]+y[i]*q[1]+z[i]*q[2]));const n=SHIP.length,rv=o.rev??1;SHIP.forEach((l,i)=>{const k=cl(rv*n-i);if(k>0)L3(l.map(M),o.c||WH,o.w||1.5,al*k*.85);});if(o.eng>0){for(const[a,b]of[[.065,.065],[-.065,.065],[.065,-.065],[-.065,-.065]])for(let i=0;i<3;i++){const h=.5+.35*Math.sin(U.uT*31+i*2+a*90);L3([[-.69,a,b],[-.69-h*o.eng,a*1.25+(i-1)*.012,b*1.25]].map(M),BL,3.2-i*.8,al*1.8*o.eng);}}}
const arr3=(p,d,c,w,al,hd=.07)=>{if(al<=.004)return;const e=V.add(p,d),l=V.len(d);if(l<1e-3)return;L3([p,e],c,w,al);const u=V.mul(d,1/l),v=V.norm(V.sub(CAM.uCam,e)),s=V.norm(V.cross(u,v)),h=Math.min(hd,l*.5);for(const k of[1,-1])L3([e,V.add(V.sub(e,V.mul(u,h)),V.mul(s,k*h*.45))],c,w,al);};
// ---- overlay text
function ser(s,x,y,px,al,col=hex.wh,anc='center',ls=0,it=false){if(al<=.003)return;ox.save();ox.globalAlpha=al;ox.font=`${it?'italic ':''}400 ${px}px ${FS}`;ox.letterSpacing=ls+'px';ox.textAlign=anc;ox.textBaseline='middle';ox.shadowColor='rgba(0,0,0,.9)';ox.shadowBlur=18;ox.fillStyle=col;ox.fillText(s,x+(anc==='center'?ls/2:0),y);ox.restore();}
function sci(m,e,un,x,y,px,al,col,wt=600){if(al<=.003)return;ox.save();ox.font=`${wt} ${px}px ${F_}`;const a=m+' × 10',w1=ox.measureText(a).width;ox.font=`${wt} ${px*.62}px ${F_}`;const w2=ox.measureText(e).width;ox.font=`${wt} ${px}px ${F_}`;const w3=ox.measureText(' '+un).width;ox.restore();const x0=x-(w1+w2+w3)/2;txt(a,x0,y,px,al,col,wt,'left');txt(e,x0+w1+px*.03,y-px*.34,px*.62,al,col,wt,'left');txt(' '+un,x0+w1+w2+px*.04,y,px,al,col,wt,'left');}
const bw=(t,a,b,f=.6)=>sm(a,a+f,t)*(1-sm(b-f,b,t));
function src(t,a,b,s,s2){const al=bw(t,a,b,.7);if(al<=.003)return;ox.save();ox.globalAlpha=al*.9;{const g=ox.createRadialGradient(330,790,10,330,790,620);g.addColorStop(0,'rgba(0,0,0,.72)');g.addColorStop(.45,'rgba(0,0,0,.45)');g.addColorStop(1,'rgba(0,0,0,0)');ox.fillStyle=g;ox.save();ox.scale(1,.32);ox.translate(0,1690);ox.fillRect(0,0,1000,1100);ox.restore();}ox.globalAlpha=al;ox.fillStyle=hex.gn;ox.fillRect(56,s2?722:750,4,s2?66:34);ox.restore();txt(s,74,s2?738:768,26,al,'#efeadd',500,'left');if(s2)txt(s2,74,773,24,al*.85,'#c9c4b6',400,'left');}
const lab=(s,p,dx,dy,px,al,col,anc='left')=>{const q=prj(p);if(q[2]>.02)txt(s,q[0]+dx,q[1]+dy,px,al,col,500,anc);return q;};
// ---- the little ring that never closes: one mark per chapter
const NC=14;const CHN=['Empty space','The line','The choice','The rate','The substance','Matter','Bending','Warmth','The circle','The bridge','Vera Rubin','The law','The measurements','The gap'];
function mark(t){const i=TL.scenes.findIndex(s=>t<s.t+s.d);if(i<0||i>13)return 0;const s=TL.scenes[i],u=(t-s.t)/s.d,a0=t<cs(0)-1?0:sm(cs(0)-1,cs(0)+1,t)*(1-sm(cs(121)-1,cs(121),t));if(a0<=0)return 0;const X=1822,Y=1012,r=27,g=.62,span=6.28319-g;cx.save();cx.lineCap='butt';for(let k=0;k<NC;k++){const a=-1.5708+g/2+span*k/NC+.03,b=-1.5708+g/2+span*(k+1)/NC-.03;cx.globalAlpha=a0*.28;cx.strokeStyle='#8a8578';cx.lineWidth=3;cx.beginPath();cx.arc(X,Y,r,a,b);cx.stroke();const f=k<i?1:k===i?u:0;if(f>0){cx.globalAlpha=a0*.95;cx.strokeStyle='#ffb454';cx.beginPath();cx.arc(X,Y,r,a,a+(b-a)*f);cx.stroke();}}
 const c=bw(t,s.t+(i?.4:cs(0)-s.t),s.t+(i?6.5:cs(0)+5-s.t),.8);if(c>0){cx.globalAlpha=c*.9;cx.fillStyle='#d9d2c0';cx.font=`400 33px ${FS}`;cx.textAlign='left';cx.textBaseline='middle';cx.fillText((i+1)+'   '+CHN[i],58,1013);}cx.restore();return 1;}
const CUT={};
function render(t){let i=TL.scenes.findIndex(s=>t<s.t+s.d);if(i<0)i=TL.scenes.length-1;const s=TL.scenes[i];ox.clearRect(0,0,W,H);bindT(1,tN);into(R.s);gl.disable(gl.BLEND);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);ln=dn_=sn=0;const r=SC[s.name](t)||{};gals();lines();dots();gl.disable(gl.BLEND);
 bindT(5,tOv);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,gl.RGBA,gl.UNSIGNED_BYTE,ov);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);
 let sr=R.s,first=true;for(const k of['a','b','c','d','e']){into(R[k]);bindT(3,sr.t);full(P.down,{uTx:3,uPx:[1/sr.w,1/sr.h],uK:first?1:0});first=false;if(k!=='a'){into(R[k+'2']);bindT(3,R[k].t);full(P.blur,{uTx:3,uPx:[1/R[k].w,0]});into(R[k]);bindT(3,R[k+'2'].t);full(P.blur,{uTx:3,uPx:[0,1/R[k].h]});}sr=R[k];}
 lastCap=null;const ca=caption(t);const mk_=mark(t);if(mk_){bindT(6,tCp);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,gl.RGBA,gl.UNSIGNED_BYTE,cp);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);}
 into(null);['s','b','c','d','e'].forEach((k,j)=>bindT(8+j,R[k].t));full(P.post3,{uN:1,uTx:8,uB1:9,uB2:10,uB3:11,uB4:12,uOv:5,uCp:6,uFade:r.fade??1,uExp:r.exp||1,uSeed:(t*24)%97,uBar:170,uCpA:ca||mk_?1:0,uVg:r.vg??.5,uBl:r.bl??1,uSc0:r.sc0||[.5,.5,1,1],uSc1:r.sc1||[.5,.5,1,1],uScA:[r.sa0||0,r.sa1||0]});}
window.film={init,frame:async t=>{await prep(t);render(t);const b=await new Promise(r=>cv.toBlob(r,'image/jpeg',.94));const u=new Uint8Array(await b.arrayBuffer());let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode.apply(null,u.subarray(i,i+32768));return btoa(s);}};
