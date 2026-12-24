const path=require('path'),fs=require('fs');const {chromium}=require('playwright');const KR=path.dirname(require.resolve('katex/package.json'));const K=require(KR);const kd=KR+'/dist';
const a='\\textcolor{#ffb454}{\\alpha}',L='\\textcolor{#8fc9ff}{L}',x='\\textcolor{#8fc9ff}{\\xi}',k='\\textcolor{#ff8fbf}{k}',P='\\textcolor{#ffe08a}{2\\pi}',ai='\\textcolor{#ffe08a}{a_\\infty}',D='\\color{#6d7178}',se=`\\operatorname{sech}^2\\!\\frac{${a}\\tau}{c}`;
const vp='\\vphantom{\\sqrt{\\frac{\\Lambda}{3}}\\frac{c^2}{L}}',g=t=>`{\\color{#8f8a7e}${t}}`,H='\\textcolor{#b7f0c8}{H_\\infty}',a5='\\textcolor{#ffe08a}{a_5}',ka='\\textcolor{#ff9a62}{\\kappa}',La='\\textcolor{#ff8fbf}{\\Lambda}',Te='\\textcolor{#ff7a5c}{T}';
const E={
chain:`${a}=\\frac{c^2}{${L}}=c\\,H_\\infty=a_5=\\kappa=c^2\\sqrt{\\frac{\\Lambda}{3}}=\\frac{2\\pi c\\,k_BT}{\\hbar}`,
r0:`${vp}${a}`,r1:`${vp}${g('=')}\\;\\frac{${g('c^2')}}{${L}}`,r2:`${vp}${g('=')}\\;${g('c')}\\,${H}`,r3:`${vp}${g('=')}\\;${a5}`,r4:`${vp}${g('=')}\\;${ka}`,r5:`${vp}${g('=')}\\;${g('c^2')}\\sqrt{\\frac{${La}}{3}}`,r6:`${vp}${g('=')}\\;\\frac{${g('2\\pi c\\,k_B')}${Te}}{${g('\\hbar')}}`,
la:`${a}`,lL:`${L}`,lH:`\\textcolor{#b7f0c8}{H}`,la5:`${a5}`,lk:`${ka}`,lLam:`${La}`,lT:`${Te}`,
b:`b=${L}\\cosh\\frac{${a}\\tau}{c}`,Hinf:`${H}=\\frac{${a}}{c}`,ap:`\\frac{${a}}{${P}}`,
aL:`${a}\\times${L}`,aLc:`${a}\\times${L}=c^2`,rad:`${a}=\\frac{c^2}{${L}}`,
};
(async()=>{fs.mkdirSync('eq',{recursive:true});const br=await chromium.launch();const p=await br.newPage({viewport:{width:3400,height:700}});
let css=fs.readFileSync(kd+'/katex.min.css','utf8').replace(/url\(fonts\/([^)]+\.woff2)\)/g,(m,f)=>`url(data:font/woff2;base64,${fs.readFileSync(kd+'/fonts/'+f).toString('base64')})`);
const out={};await p.setContent(`<style>${css} body{margin:0;background:transparent;color:#f4f1ea} #e{display:inline-block;padding:14px 18px;font-size:84px;white-space:nowrap}</style><div id=e></div>`);
for(const[n,v]of Object.entries(E)){await p.evaluate(h=>{document.getElementById('e').innerHTML=h;return document.fonts.ready.then(()=>1)},K.renderToString(v,{displayMode:false,throwOnError:true}).replace(/<math.*?<\/math>/s,''));await p.waitForTimeout(30);const b=await(await p.$('#e')).screenshot({omitBackground:true,path:`eq/${n}.png`});out[n]=b.toString('base64');}
fs.writeFileSync('eq.json',JSON.stringify(out));console.log(Object.keys(out).length);
await p.setContent('<body style="background:#111;margin:10px">'+Object.keys(E).map(k=>`<img style="height:60px;margin:7px 20px" src="data:image/png;base64,${out[k]}">`).join(''));await p.setViewportSize({width:1900,height:1100});await p.screenshot({path:'eq-sheet.png'});await br.close()})();
