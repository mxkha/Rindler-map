let TL,EQ={},DATA,DISK,P={},B={},R={},ov,ox,cp,cx,tOv,tCp,tN,tP,lastCap=null;
const C=(i)=>TL.cues[i];const cs=i=>C(i).t,ce=i=>C(i).t+C(i).d;
const at=(i,w)=>{const c=C(i),k=c.text.indexOf(w);if(k<0)throw new Error('no "'+w+'" in cue '+i);return c.t+c.d*k/c.text.length;};
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),sm=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x);},mix=(a,b,k)=>a+(b-a)*k,sh_=Math.sinh,ch=Math.cosh;
const ease=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*x*(x*(6*x-15)+10);};
const V={add:(a,b)=>a.map((x,i)=>x+b[i]),sub:(a,b)=>a.map((x,i)=>x-b[i]),mul:(a,k)=>a.map(x=>x*k),dot:(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cross:(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],len:a=>Math.hypot(...a),norm:a=>{const l=Math.hypot(...a)||1;return a.map(x=>x/l);},mix:(a,b,k)=>a.map((x,i)=>x+(b[i]-x)*k)};
function cam(pos,tgt,f=2.2,roll=0,up=[0,0,1]){const z=V.norm(V.sub(tgt,pos));if(Math.abs(z[2])>.999)up=[0,1,0];let x=V.norm(V.cross(z,up)),y=V.cross(x,z);const c=Math.cos(roll),s=Math.sin(roll);const X=V.add(V.mul(x,c),V.mul(y,s)),Y=V.add(V.mul(x,-s),V.mul(y,c));return{uCam:pos,uX:X,uY:Y,uZ:z,uF:f};}
const orb=(r,az,el,t=[0,0,0],f=2.2,roll=0)=>cam(V.add(t,[r*Math.cos(el)*Math.cos(az),r*Math.cos(el)*Math.sin(az),r*Math.sin(el)]),t,f,roll);
// keyframed values: [[t,v],...] eased between neighbours
function kf(t,K){if(t<=K[0][0])return K[0][1];for(let i=1;i<K.length;i++)if(t<K[i][0]){const k=ease(K[i-1][0],K[i][0],t),a=K[i-1][1],b=K[i][1];return Array.isArray(a)?V.mix(a,b,k):mix(a,b,k);}return K[K.length-1][1];}
let CAM;const prj=p=>{const d=V.sub(p,CAM.uCam),z=V.dot(d,CAM.uZ);const k=CAM.uF*408/z;return[960+V.dot(d,CAM.uX)*k,408-V.dot(d,CAM.uY)*k,z];};
const m3=(x,y,z)=>[...x,...y,...z];
function basis(fwd,up){const x=V.norm(fwd),y=V.norm(V.cross(up,x)),z=V.cross(x,y);return m3(x,y,z);}
let sd=7;const rnd=()=>(sd=sd*16807%2147483647)/2147483647;const gs=()=>Math.sqrt(-2*Math.log(rnd()+1e-9))*Math.cos(6.2832*rnd());
const hash3=(x,y,z)=>{const s=Math.sin(x*127.1+y*311.7+z*74.7)*43758.5453;return s-Math.floor(s);};
function n3(x,y,z){const i=[x,y,z].map(Math.floor),f=[x-i[0],y-i[1],z-i[2]].map(q=>q*q*(3-2*q));let s=0;for(let a=0;a<2;a++)for(let b=0;b<2;b++)for(let c=0;c<2;c++)s+=(a?f[0]:1-f[0])*(b?f[1]:1-f[1])*(c?f[2]:1-f[2])*hash3(i[0]+a,i[1]+b,i[2]+c);return s;}
async function init(d){TL=d.tl;DATA=d.data;DISK=d.disk;
 for(const k in d.eq)EQ[k]=await loadImg('data:image/png;base64,'+d.eq[k]);
 for(const k of['sky','surf','bake','planet','gal','ship','down','blur','add','post']){try{P[k]=prog(FSV,SH[k]);}catch(e){throw new Error(k+': '+e.message);}}
 P.pt=prog(SH.ptV,SH.ptF);
 const ni=await loadImg('data:image/png;base64,'+d.noise);tN=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tN);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE,ni);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
 const pl=rt(4096,2048);into(pl);full(P.bake,{});tP=pl.t;
 R.s=rt(W,H);for(const[k,q]of[['a',2],['b',4],['c',8],['d',16],['e',32]]){R[k]=rt(W/q|0,H/q|0);R[k+'2']=rt(W/q|0,H/q|0);}R.st=rt(480,102);R.st2=rt(480,102);
 ov=new OffscreenCanvas(W,H);ox=ov.getContext('2d');cp=new OffscreenCanvas(1920,1080);cx=cp.getContext('2d');tOv=tex(W,H,'8');tCp=tex(1920,1080,'8');R.gw=tex(W,H,'8');
 let a=[];for(let i=0;i<15000;i++){let v=[gs(),gs(),gs()];if(rnd()<.45){v[2]*=.22;v=[v[0],v[1]*.82-v[2]*.57,v[1]*.57+v[2]*.82];}v=V.norm(v);const m=Math.min(6,.10/Math.pow(rnd()+.004,.62));a.push(...v,m,cl(.45+.28*gs()),rnd(),0,0);}B.star=buf(new Float32Array(a));
 a=[];for(let i=0;i<520;i++)a.push(rnd()*6.2832,gs()*.012,.35+.9*Math.pow(rnd(),3)*1.6,0,rnd(),rnd(),rnd(),rnd());B.ring=buf(new Float32Array(a));
 a=[];let k=0;while(k<15000){const v=V.norm([gs(),gs(),gs()]);const q=x=>1-Math.abs(2*n3(v[0]*x+9,v[1]*x+3,v[2]*x+5)-1);const w=Math.pow(q(3.2),4)*Math.pow(q(6.5),2)*1.25;if(rnd()<w+.012){a.push(...v,.35+1.5*Math.pow(rnd(),5),rnd(),rnd(),rnd(),rnd());k++;}}B.web=buf(new Float32Array(a));
 a=[];for(let i=0;i<2600;i++){const v=V.norm([gs(),gs(),gs()]);let c=Math.acos(1-2*rnd());c=Math.pow(rnd(),.5)*1.5;a.push(...v,c,rnd(),rnd(),rnd(),Math.pow(rnd(),4)*1.6);}B.hor=buf(new Float32Array(a));
 a=[];for(const[x,y]of DATA.rar){const r=.12+Math.abs(gs())*.45,t=rnd()*6.2832;a.push((x+10.5)*1.0,(y+10.5)*.62+0,0,1,rnd(),rnd(),r*Math.cos(t),r*Math.sin(t));}B.dat=buf(new Float32Array(a));
 a=[];for(let i=0;i<1400;i++)a.push(rnd(),rnd(),rnd(),.4+rnd(),rnd(),rnd(),rnd(),0);B.dust=buf(new Float32Array(a));
 a=[];for(let i=0;i<26000;i++){const r=Math.min(1.35,-.30*Math.log(rnd()+1e-4)*.9+.03);let t=rnd()*6.2832;if(rnd()<.7){t=(6.4*Math.log(r+.06)+6.2832*(rnd()<.5?0:1)+gs()*.55)/2;}const y=rnd();a.push(r,t,gs()*.012,.5+3*Math.pow(rnd(),9),cl(r<.2?.25+.2*gs():.62+.3*gs()),y,0,0);}B.gst=buf(new Float32Array(a));
}
// ---- overlay drawing
const F_="Jost";
function eq(id,x,y,h,al,rev=1,anchor='c'){if(al<=.003||rev<=0)return 0;const im=EQ[id],s=h/112,w=im.width*s,hh=im.height*s;const x0=anchor==='c'?x-w/2:anchor==='r'?x-w:x;ox.save();ox.globalAlpha=al;if(rev<1){const g=document.createElement?null:null;const t=new OffscreenCanvas(Math.ceil(w)+2,Math.ceil(hh)+2),q=t.getContext('2d');q.drawImage(im,0,0,w,hh);q.globalCompositeOperation='destination-in';const e=rev*1.25;const gr=q.createLinearGradient(0,0,w,0);gr.addColorStop(cl(e-.25),'rgba(0,0,0,1)');gr.addColorStop(cl(e),'rgba(0,0,0,0)');q.fillStyle=gr;q.fillRect(0,0,w+2,hh+2);ox.shadowColor='rgba(0,0,0,.85)';ox.shadowBlur=16;ox.drawImage(t,x0,y-hh/2);}else{ox.shadowColor='rgba(0,0,0,.85)';ox.shadowBlur=16;ox.drawImage(im,x0,y-hh/2,w,hh);}ox.restore();return w;}
const TAG={d:['derived','#8fd0ff'],c:['choice','#ffb454'],i:['known physics','#cfc7b6'],h:['hypothesis','#ff8f70'],m:['measured','#b7f0c8']};
function txt(s,x,y,px,al,col='#f4f1ea',wt=400,anc='center',ls=0){if(al<=.003)return;ox.save();ox.globalAlpha=al;ox.font=`${wt} ${px}px ${F_}`;ox.letterSpacing=ls+'px';ox.textAlign=anc;ox.textBaseline='middle';ox.shadowColor='rgba(0,0,0,.9)';ox.shadowBlur=12;ox.fillStyle=col;ox.fillText(s,x,y);ox.restore();}
function tag(k,x,y,al,anc='center'){const[s,c]=TAG[k];if(al<=.003)return;ox.save();ox.font=`400 27px ${F_}`;const w=ox.measureText(s).width;const x0=anc==='center'?x-w/2:anc==='left'?x+22:x-w;ox.restore();ox.save();ox.globalAlpha=al;ox.fillStyle=c;ox.beginPath();ox.arc(x0-16,y,5.5,0,7);ox.fill();ox.restore();txt(s,x0,y,27,al*.95,c,400,'left');}
function EQT(id,x,y,h,t,t0,t1,k,o={}){const al=sm(t0,t0+.5,t)*(1-sm(t1-.6,t1,t)),rv=cl((t-t0)/(o.d||1.5));eq(id,x,y,h,al,rv,o.a||'c');if(k)tag(k,x+(o.a==='l'?18:0),y+(o.ty||h*.5+48),al*sm(t0+.9,t0+1.5,t),o.a==='l'?'left':'center');return al;}
function pl(ps,col,w,al,dash,close){if(al<=.003||ps.length<2)return;ox.save();ox.globalAlpha=al;ox.strokeStyle=col;ox.lineWidth=w;ox.lineCap='round';ox.lineJoin='round';if(dash)ox.setLineDash(dash);ox.beginPath();let pen=false;for(const p of ps){if(p.length>2&&p[2]<.02){pen=false;continue;}pen?ox.lineTo(p[0],p[1]):ox.moveTo(p[0],p[1]);pen=true;}if(close)ox.closePath();ox.shadowColor=col;ox.shadowBlur=w*3;ox.stroke();ox.shadowBlur=w*7;ox.globalAlpha=al*.6;ox.stroke();ox.restore();}
function arrow(a,b,col,w,al){if(al<=.003)return;const d=Math.hypot(b[0]-a[0],b[1]-a[1]);if(d<6)return;const u=[(b[0]-a[0])/d,(b[1]-a[1])/d],h=Math.min(26,d*.4);pl([a,[b[0]-u[0]*h*.7,b[1]-u[1]*h*.7]],col,w,al);ox.save();ox.globalAlpha=al;ox.fillStyle=col;ox.shadowColor=col;ox.shadowBlur=14;ox.beginPath();ox.moveTo(b[0],b[1]);ox.lineTo(b[0]-u[0]*h-u[1]*h*.42,b[1]-u[1]*h+u[0]*h*.42);ox.lineTo(b[0]-u[0]*h*.72,b[1]-u[1]*h*.72);ox.lineTo(b[0]-u[0]*h+u[1]*h*.42,b[1]-u[1]*h-u[0]*h*.42);ox.fill();ox.restore();}
const seg=(f,a,b,n=80)=>Array.from({length:n+1},(_,i)=>f(a+(b-a)*i/n));
function clock(x,y,r,ang,al,col){if(al<=.003)return;ox.save();ox.globalAlpha=al;ox.fillStyle='rgba(6,9,16,.82)';ox.beginPath();ox.arc(x,y,r,0,7);ox.fill();ox.strokeStyle=col;ox.lineWidth=2.5;ox.shadowColor=col;ox.shadowBlur=12;ox.stroke();for(let i=0;i<12;i++){const a=i*Math.PI/6;ox.beginPath();ox.moveTo(x+Math.cos(a)*r*.8,y+Math.sin(a)*r*.8);ox.lineTo(x+Math.cos(a)*r*.9,y+Math.sin(a)*r*.9);ox.stroke();}ox.lineWidth=3.5;ox.beginPath();ox.moveTo(x,y);ox.lineTo(x+Math.sin(ang)*r*.72,y-Math.cos(ang)*r*.72);ox.stroke();ox.restore();}
// ---- layers
const AMB=[1,.56,.20],BLU=[.30,.52,1.],ICE=[.62,.80,1.];
function sky(k,out=0,tint=[1,1,1]){gl.disable(gl.BLEND);if(k>0)full(P.sky,{...U,uSky:k,uTint:tint});else{gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);}gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);if(k>0||out<1)pts(P.pt,B.star,{...U,uMode:0,uSize:3.1,uGain:.62,uA0:out*1.25});}
function surf(o){const d={uS:1,uNow:0,uNowA:0,uThr:0,uFlash:-99,uBend:0,uPlasma:1,...o};const n=o.L.length,f=(k,i,df)=>o.L[i]?(o.L[i][k]??df):0;const ar=(k,df)=>[0,1,2,3,4].map(i=>f(k,i,df));gl.blendFunc(gl.ONE,gl.ONE);const c=i=>(o.L[i]&&o.L[i].c)||AMB;full(P.surf,{...U,...d,uNs:n,uR0:ar('R',1),uAl:ar('a',1),uZ0:ar('z0',-3),uZ1:ar('z1',3),uGrid:ar('g',1),uCol0:c(0),uCol1:c(1),uCol2:c(2),uCol3:c(3),uCol4:c(4)});}
function ship(pos,fwd,up,sc,o={}){gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);full(P.ship,{...U,uSR:basis(fwd,up),uSP:pos,uSc:sc,uEng:o.eng||0,uSV:o.v??1,uKey:V.norm(o.key||[.3,-.6,.7]),uKeyC:V.mul(o.kc||[3,2.8,2.6],.62),uFil:V.norm(o.fil||[0,0,-1]),uFilC:o.fc||[.05,.07,.12]});}
const P_=(B_,m,o)=>{gl.blendFunc(gl.ONE,gl.ONE);pts(P.pt,B_,{...U,uMode:m,...o});};
const dust=(k,s=3)=>{if(k>0)P_(B.dust,5,{uSize:.0035*s,uGain:.35*k,uA1:s});};
let U;const setCam=(c,t)=>{CAM=c;U={...c,uT:t,uRes:[W,H],uN:1};};
const I3=[1,0,0,0,1,0,0,0,1];
const hyp=(e,ph,R=1)=>[R*ch(e)*Math.cos(ph),R*ch(e)*Math.sin(ph),R*sh_(e)];
