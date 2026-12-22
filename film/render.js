// node render.js still t1 t2 ... | node render.js part K N FPS
const fs=require('fs'),path=require('path');const{chromium}=require('playwright');const b64=f=>fs.readFileSync(f).toString('base64');
(async()=>{const br=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const p=await br.newPage();p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>{if(/error|INVALID/i.test(m.text()))console.log('LOG',m.text().slice(0,300));});
const fd='node_modules/@fontsource/jost/files/';
await p.setContent('<style>'+[300,400,500].map(w=>`@font-face{font-family:Jost;font-weight:${w};src:url(data:font/woff2;base64,${b64(fd+`jost-latin-${w}-normal.woff2`)})}`).join('')+'</style><body></body>');
await p.evaluate(()=>Promise.all([300,400,500].map(w=>document.fonts.load(w+' 40px Jost'))));
for(const f of['gl.js','shaders.js','film.js','scenes.js'])await p.addScriptTag({content:fs.readFileSync(f,'utf8')});
const d={tl:JSON.parse(fs.readFileSync('timeline.json')),data:JSON.parse(fs.readFileSync('sparc.json')),disk:JSON.parse(fs.readFileSync('disk.json')),eq:JSON.parse(fs.readFileSync('eq.json')),noise:b64('noise.png')};
await p.evaluate(d=>film.init(d),d);const a=process.argv.slice(2);
if(a[0]==='still'){fs.mkdirSync('still',{recursive:true});for(const t of a.slice(1)){const s=Date.now();fs.writeFileSync(`still/${t}.jpg`,Buffer.from(await p.evaluate(t=>film.frame(t),+t),'base64'));console.log(t,Date.now()-s,'ms');}}
else{const[K,N,F]=a.slice(1).map(Number);fs.mkdirSync('fr',{recursive:true});const n=Math.floor(d.tl.total*F),B=48;for(let c=K;c*B<n;c+=N)for(let i=c*B;i<Math.min(n,(c+1)*B);i++){const f=`fr/${String(i).padStart(5,'0')}.jpg`;if(fs.existsSync(f))continue;fs.writeFileSync(f+'.t',Buffer.from(await p.evaluate(t=>film.frame(t),i/F),'base64'));fs.renameSync(f+'.t',f);}}
await br.close();})().catch(e=>{console.error(String(e).slice(0,3000));process.exit(1)});
