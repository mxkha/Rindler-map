const path=require('path'),fs=require('fs');const {chromium}=require('playwright');const KR=path.dirname(require.resolve('katex/package.json'));const K=require(KR);const kd=KR+'/dist';
const a='\\textcolor{#ffb454}{\\alpha}',L='\\textcolor{#8fc9ff}{L}',x='\\textcolor{#8fc9ff}{\\xi}',k='\\textcolor{#ff8fbf}{k}',P='\\textcolor{#ffe08a}{2\\pi}',ai='\\textcolor{#ffe08a}{a_\\infty}',D='\\color{#6d7178}',se=`\\operatorname{sech}^2\\!\\frac{${a}\\tau}{c}`;
const E={
metric5:`ds_5^2=-c^2dT^2+\\delta_{AB}\\,dX^AdX^B`,
map:`cT=${x}\\sinh\\frac{${a}\\tau}{c}\\qquad X^A=${x}\\cosh\\frac{${a}\\tau}{c}\\;n^A`,
hyper:`|X|^2-c^2T^2=${x}^2`,
pre:`ds_5^2=-\\Big(\\frac{${a}${x}}{c}\\Big)^{2}d\\tau^2+d${x}^2+${x}^2\\cosh^2\\!\\Big(\\frac{${a}\\tau}{c}\\Big)d\\Omega_3^2`,
preh:`{${D}ds_5^2=}-\\Big(\\frac{${a}${x}}{c}\\Big)^{2}d\\tau^2{${D}+d\\xi^2+\\xi^2\\cosh^2\\!\\Big(\\frac{\\alpha\\tau}{c}\\Big)d\\Omega_3^2}`,
prex:`ds^2=-c^{2}d\\tau^2+\\cancel{d${x}^2}+${L}^2\\cosh^2\\!\\Big(\\frac{${a}\\tau}{c}\\Big)d\\Omega_3^2`,
choice:`${x}=\\frac{c^2}{${a}}\\equiv ${L}\\qquad d${x}=0`,
flrw:`ds^2=-c^2d\\tau^2+b(\\tau)^2\\,d\\Omega_3^2`,
b:`b(\\tau)=${L}\\cosh\\frac{${a}\\tau}{c}`,
H:`H(\\tau)=\\frac{\\dot b}{b}=\\frac{${a}}{c}\\tanh\\frac{${a}\\tau}{c}`,Hinf:`H_\\infty=\\frac{${a}}{c}`,same:`${a}=c\\,H_\\infty`,
f1:`\\Big(\\frac{\\dot b}{b}\\Big)^{2}+\\frac{${k}c^2}{b^2}=\\frac{8\\pi G}{3}\\,\\rho`,f2:`\\frac{\\ddot b}{b}=-\\frac{4\\pi G}{3}\\Big(\\rho+\\frac{3P}{c^2}\\Big)`,
rho:`\\rho=\\frac{3${a}^2}{8\\pi Gc^2}\\Big[1+(${k}-1)\\,${se}\\Big]`,P:`P=-\\frac{${a}^2}{8\\pi G}\\Big[3+(${k}-1)\\,${se}\\Big]`,
rho1:`\\rho=\\frac{3${a}^2}{8\\pi Gc^2}`,P1:`P=-\\rho c^2`,Lam:`\\Lambda=\\frac{3${a}^2}{c^4}=\\frac{3}{${L}^2}`,
mass:`\\dot a^2=a^2+\\frac{\\textcolor{#ff8fbf}{m}}{a}-1`,mc:`\\textcolor{#ff8fbf}{m_c}=\\frac{2}{3\\sqrt3}`,
a4:`a_4=0`,a5:`a_5=\\frac{c^2}{${L}}=${a}`,pyth:`a_5^{\\,2}=a_4^{\\,2}+${a}^2`,
kap:`\\kappa=\\frac{c^2}{${L}}=${a}`,
TU:`T_U=\\frac{\\hbar\\,${a}}{2\\pi c\\,k_B}`,TG:`T_{GH}=\\frac{\\hbar\\,\\kappa}{2\\pi c\\,k_B}`,TT:`T=\\frac{\\hbar\\,${a}}{2\\pi c\\,k_B}`,TTh:`{${D}T=}\\frac{{${D}\\hbar\\,\\alpha}}{${P}\\,{${D}c\\,k_B}}`,p2:`${P}`,
w1:`-\\,c^2T^2+|X|^2=${L}^2`,w2:`\\textcolor{#ffe08a}{+}\\,c^2T_E^{\\,2}+|X|^2=${L}^2`,
beta:`\\hbar\\beta=\\frac{${P}\\,c}{${a}}`,chainb:`\\frac{${a}}{2\\pi}=\\frac{c}{\\hbar\\beta}=\\frac{c\\,k_BT_U}{\\hbar}=\\frac{c\\,H_\\infty}{2\\pi}`,
r1:`\\frac{c^2}{${L}}=${a}`,r2:`\\frac{c^2}{${P}\\,${L}}=\\frac{${a}}{${P}}\\equiv ${ai}`,
d4:`\\pi ${L}`,d5:`2${L}`,cone:`cT=${x}\\cosh\\varphi\\qquad X^A=${x}\\sinh\\varphi\\;n^A`,
light:`\\Delta\\chi=\\int_{-\\infty}^{\\infty}\\frac{${a}}{c}\\operatorname{sech}\\frac{${a}\\tau}{c}\\,d\\tau=\\pi`,
a0:`a_0=1.20\\times10^{-10}\\ \\mathrm{m/s^2}`,ainf:`${ai}=\\frac{${a}}{${P}}=0.865\\times10^{-10}\\ \\mathrm{m/s^2}`,
t1:`\\frac{F}{m}=\\frac{2\\pi c\\,k_B}{\\hbar}\\big[\\,T(a)-T(0)\\,\\big]`,t2:`\\frac{F}{m}=\\sqrt{a^2+${a}^2}-${a}`,t3:`g_N=\\sqrt{g^2+${a}^2}-${a}`,t4:`(g_N+${a})^2=g^2+${a}^2`,t5:`g^2=g_N^2+2${a}\\,g_N`,law:`g=\\sqrt{g_N\\,(g_N+2${a})}`,
near:`g\\approx g_N`,far:`v^4=2${a}\\,GM`,law2:`g=\\sqrt{g_N\\,(g_N+2\\,${ai})}`,ap:`\\frac{${a}}{${P}}`,
la:`${a}`,la4:`a_4`,la5:`a_5`,lxi:`${x}`,lL:`${L}`,l2:`${P}\\,${L}`,lH:`H`,lac:`\\frac{${a}}{c}`,ltau:`\\tau`,lsq:`\\sqrt{a^2+${a}^2}`,la_:`a`,lcirc:`\\frac{c^2}{${P}\\,${L}}`,lrad:`\\frac{c^2}{${L}}`,
chain:`${a}=\\frac{c^2}{${L}}=c\\,H_\\infty=a_5=\\kappa=c^2\\sqrt{\\frac{\\Lambda}{3}}=\\frac{2\\pi c\\,k_BT_U}{\\hbar}`,
};
(async()=>{fs.mkdirSync('eq',{recursive:true});const br=await chromium.launch();const p=await br.newPage({viewport:{width:3400,height:700}});
let css=fs.readFileSync(kd+'/katex.min.css','utf8').replace(/url\(fonts\/([^)]+\.woff2)\)/g,(m,f)=>`url(data:font/woff2;base64,${fs.readFileSync(kd+'/fonts/'+f).toString('base64')})`);
const out={};await p.setContent(`<style>${css} body{margin:0;background:transparent;color:#f4f1ea} #e{display:inline-block;padding:14px 18px;font-size:84px;white-space:nowrap}</style><div id=e></div>`);
for(const[n,v]of Object.entries(E)){await p.evaluate(h=>{document.getElementById('e').innerHTML=h;return document.fonts.ready.then(()=>1)},K.renderToString(v,{displayMode:false,throwOnError:true}).replace(/<math.*?<\/math>/s,''));await p.waitForTimeout(30);const b=await(await p.$('#e')).screenshot({omitBackground:true,path:`eq/${n}.png`});out[n]=b.toString('base64');}
fs.writeFileSync('eq.json',JSON.stringify(out));console.log(Object.keys(out).length);
await p.setContent('<body style="background:#111;margin:10px">'+Object.keys(E).map(k=>`<img style="height:60px;margin:7px 20px" src="data:image/png;base64,${out[k]}">`).join(''));await p.setViewportSize({width:1900,height:1100});await p.screenshot({path:'eq-sheet.png'});await br.close()})();
