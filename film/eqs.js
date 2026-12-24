const path=require('path'),fs=require('fs');const {chromium}=require('playwright');
const K=require('katex');const kd=path.join(__dirname,'node_modules/katex/dist');
const A='#ffb454',G='#7fc4ff',R='#ff7a5c',Y='#ffe08a';const a=`\\textcolor{${A}}{\\alpha}`,ap=`\\textcolor{${Y}}{\\dfrac{\\alpha}{2\\pi}}`,Lr=`\\textcolor{${G}}{L}`;
const E={
metric5:`ds^2=-c^2dT^2+dX_1^2+dX_2^2+dX_3^2+dX_4^2`,
hyper:`|X|^2-c^2T^2=\\xi^2`,
pre:`ds^2=d\\xi^2-\\Big(\\frac{\\xi ${a}}{c}\\Big)^{2}d\\tau^2+\\xi^2\\cosh^2\\!\\Big(\\frac{${a}\\tau}{c}\\Big)\\,d\\Omega_3^2`,
rate:`d\\tau_{\\rm clock}=\\frac{\\xi ${a}}{c^2}\\,d\\tau`,
choice:`\\xi=\\frac{c^2}{${a}}\\equiv ${Lr}\\,,\\qquad d\\xi=0`,
flrw:`ds^2=-c^2d\\tau^2+${Lr}^2\\cosh^2\\!\\Big(\\frac{${a}\\tau}{c}\\Big)\\,d\\Omega_3^2`,
b:`b(\\tau)=${Lr}\\cosh\\!\\Big(\\frac{${a}\\tau}{c}\\Big)`,
Hinf:`H\\;\\longrightarrow\\;H_\\infty=\\frac{${a}}{c}`,
a4:`a_4=0`, a5:`a_5=\\frac{c^2}{${Lr}}=${a}`,
pyth:`a_5^{\\,2}=a_4^{\\,2}+${a}^2`,
K:`\\text{bending}=\\frac{1}{${Lr}}=\\frac{${a}}{c^2}`, Lam:`\\Lambda=\\frac{3}{${Lr}^2}=\\frac{3${a}^2}{c^4}`,
kappa:`\\kappa=\\frac{c^2}{${Lr}}=${a}`,
temp:`T_{\\rm Hawking}=T_{\\rm Unruh}=\\frac{\\hbar ${a}}{2\\pi c\\,k_B}`,
temp2:`T=\\frac{\\hbar ${a}}{\\textcolor{${Y}}{2\\pi}\\,c\\,k_B}`,
w1:`-\\,c^2T^2+|X|^2=${Lr}^2`, w2:`\\textcolor{${Y}}{+}\\,c^2T_E^{\\,2}+|X|^2=${Lr}^2`,
beta:`\\frac{\\hbar}{k_BT}=\\frac{\\textcolor{${Y}}{2\\pi} ${Lr}}{c}`,
r1:`\\frac{c^2}{${Lr}}=${a}=5.4\\times10^{-10}\\ \\mathrm{m/s^2}`,
r2:`\\frac{c^2}{\\textcolor{${Y}}{2\\pi} ${Lr}}=${ap}=0.87\\times10^{-10}\\ \\mathrm{m/s^2}`,
a0:`a_0\\approx1.2\\times10^{-10}\\ \\mathrm{m/s^2}`, ap:`${ap}\\approx0.87\\times10^{-10}\\ \\mathrm{m/s^2}`,
inert:`\\frac{F}{m}=\\sqrt{a^2+${a}^2}-${a}`,
law:`g=\\sqrt{g_N\\,(g_N+2${a})}`,
cancel:`\\frac{F}{m}=\\cancel{2\\pi}\\left[\\frac{\\sqrt{a^2+${a}^2}}{\\cancel{2\\pi}}-\\frac{${a}}{\\cancel{2\\pi}}\\right]`,cancel2:`\\frac{F}{m}=\\sqrt{a^2+${a}^2}-${a}`,
la:`${a}`,lap:`\\textcolor{${Y}}{\\alpha/2\\pi}`,la4:`a_4`,la5:`a_5`,lxi:`\\xi`,lL:`${Lr}`,l2pi:`\\textcolor{${Y}}{2\\pi} ${Lr}`,lFm:`F/m`,la_:`a`,lsq:`\\sqrt{a^2+${a}^2}`,
chain:`\\frac{c^2}{${Lr}}\\;=\\;c\\,H_\\infty\\;=\\;a_5\\;=\\;c^2\\sqrt{\\Lambda/3}\\;=\\;\\kappa\\;=\\;${a}`,
};
(async()=>{fs.mkdirSync('eq',{recursive:true});const br=await chromium.launch();const p=await br.newPage({viewport:{width:2600,height:700}});
let css=fs.readFileSync(kd+'/katex.min.css','utf8').replace(/url\(fonts\/([^)]+\.woff2)\)/g,(m,f)=>`url(data:font/woff2;base64,${fs.readFileSync(kd+'/fonts/'+f).toString('base64')})`);
const out={};
for(const[k,v]of Object.entries(E)){await p.setContent(`<style>${css} body{margin:0;background:transparent;color:#f4f1ea} #e{display:inline-block;padding:14px 18px;font-size:84px;white-space:nowrap}</style><div id=e>${K.renderToString(v,{displayMode:false,throwOnError:true}).replace(/<math.*?<\/math>/s,'')}</div>`);
await p.evaluate(()=>document.fonts.ready);const b=await(await p.$('#e')).screenshot({omitBackground:true,path:`eq/${k}.png`});out[k]=b.toString('base64');}
fs.writeFileSync('eq.json',JSON.stringify(out));console.log(Object.keys(out).length);
await p.setContent('<body style="background:#111;margin:10px">'+Object.keys(E).map(k=>`<img style="height:64px;margin:8px 22px" src="data:image/png;base64,${out[k]}">`).join(''));await p.setViewportSize({width:1900,height:1000});await p.screenshot({path:'eq-sheet.png'});await br.close()})();
