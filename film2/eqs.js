const path=require('path'),fs=require('fs');const {chromium}=require('playwright');
const K=require('./node_modules/katex');const kd=path.join(__dirname,'node_modules/katex/dist');
const A='#ffb454',G='#7fc4ff',R='#ff7a5c',Y='#ffe08a';const a=`\\textcolor{${A}}{\\alpha}`,ap=`\\textcolor{${Y}}{\\dfrac{\\alpha}{2\\pi}}`,Lr=`\\textcolor{${G}}{L}`;
const Kc='#ff6fae',kk=`\\textcolor{${Kc}}{k}`,xi=`\\textcolor{${G}}{\\xi}`,ka=`\\textcolor{#ff9a6b}{\\kappa}`;const sech=`\\operatorname{sech}^2\\!\\Big(\\tfrac{${a}\\tau}{c}\\Big)`,kB=`\\textcolor{${Kc}}{(k-1)}\\,${sech}`;
const E={
m5:`ds^2=-c^2dT^2+dX_1^2+dX_2^2+dX_3^2+dX_4^2`,
hyp:`-\\,c^2T^2+|X|^2=${xi}^2`,
rind:`cT=${xi}\\sinh\\tfrac{${a}\\tau}{c}\\qquad X^A=${xi}\\cosh\\tfrac{${a}\\tau}{c}\\;n^A`,
pre:`ds^2=-\\Big(\\frac{${a}${xi}}{c}\\Big)^{2}d\\tau^2+d${xi}^2+${xi}^2\\cosh^2\\!\\Big(\\frac{${a}\\tau}{c}\\Big)d\\Omega_3^2`,
choice:`${xi}=\\frac{c^2}{${a}}\\equiv ${Lr}\\qquad d${xi}=0`,
flrw:`ds^2=-c^2d\\tau^2+b(\\tau)^2\\,d\\Omega_3^2`,
b:`b(\\tau)=${Lr}\\cosh\\!\\Big(\\frac{${a}\\tau}{c}\\Big)`,
flrwT:`ds^2=-c^2dt^2+a(t)^2\\,d\\Omega_3^2`,
f1:`\\Big(\\frac{\\dot b}{b}\\Big)^{2}+\\frac{${kk}c^2}{b^2}=\\frac{8\\pi G}{3}\\,\\rho`,
f2:`\\frac{\\ddot b}{b}=-\\frac{4\\pi G}{3}\\Big(\\rho+\\frac{3P}{c^2}\\Big)`,
h1:`\\Big(\\frac{\\dot b}{b}\\Big)^{2}=\\frac{${a}^2}{c^2}\\Big[1-${sech}\\Big]`,
h2:`\\frac{${kk}c^2}{b^2}=\\frac{${a}^2}{c^2}\\,${kk}\\,${sech}`,
rho:`\\rho=\\frac{3${a}^2}{8\\pi Gc^2}\\Big[1+${kB}\\Big]`,
P:`P=-\\frac{${a}^2}{8\\pi G}\\Big[3+${kB}\\Big]`,
k1:`${kk}=+1\\;\\Rightarrow\\;\\textcolor{${Kc}}{(k-1)}=0`,
rho1:`\\rho=\\frac{3${a}^2}{8\\pi Gc^2}=\\text{constant}`,
P1:`P=-\\rho c^2`,
lam:`\\Lambda=\\frac{3${a}^2}{c^4}`,
acc:`\\frac{\\ddot b}{b}=\\frac{${a}^2}{c^2}`,
mass:`\\dot a^2=a^2+\\frac{\\textcolor{${Kc}}{m}}{a}-1`, mc:`\\textcolor{${Kc}}{m_c}=\\frac{2}{3\\sqrt3}\\approx0.385`,
a5:`\\dfrac{a_5}{${a}}=\\dfrac{\\left|\\,a-m/2a^2\\,\\right|}{\\sqrt{a^2+m/a}}`,a0:`a_0\\approx1.2\\times10^{-10}\\ \\mathrm{m/s^2}`,
ap:`${ap}=0.87\\times10^{-10}\\ \\mathrm{m/s^2}`,
law:`g=\\sqrt{g_N\\,(g_N+2\\,\\square)}`,
nh:`ds^2\\approx-\\Big(\\frac{${ka}${xi}}{c}\\Big)^{2}dt^2+d${xi}^2+\\cdots`,
nr:`ds^2=-\\Big(\\frac{${a}${xi}}{c}\\Big)^{2}d\\tau^2+d${xi}^2+\\cdots`,
ka:`${ka}\\;=\\;${a}`,
T:`T=\\frac{\\hbar\\,${ka}}{2\\pi c\\,k_B}=\\frac{\\hbar\\,${a}}{2\\pi c\\,k_B}`,
cone:`cT=${xi}\\cosh\\varphi\\qquad X^A=${xi}\\sinh\\varphi\\;n^A`,
milne:`ds^2=-c^2dt^2+c^2t^2\\big(d\\varphi^2+\\sinh^2\\!\\varphi\\,d\\Omega^2\\big)`,
mil2:`\\rho=\\frac{3}{8\\pi G}\\Big[\\underbrace{\\frac1{t^2}}_{\\text{expansion}}\\;\\underbrace{-\\,\\frac{c^2}{c^2t^2}}_{${kk}=-1}\\Big]=0\\qquad P=0`,
d4:`\\pi ${Lr}`,d5:`2${Lr}`,
light:`\\frac{d\\chi}{d\\tau}=\\frac{${a}}{c}\\operatorname{sech}\\frac{${a}\\tau}{c}\\;\\;\\Rightarrow\\;\\;\\Delta\\chi_{\\max}=\\pi`,
twopi:`\\frac{c^2}{\\textcolor{${Y}}{2\\pi}${Lr}}=${ap}`,
la:`${a}`,lap:`\\textcolor{${Y}}{\\alpha/2\\pi}`,lxi:`${xi}`,lL:`${Lr}`,lk:`${kk}`,lkap:`${ka}`,lrho:`\\rho`,lP:`P`,
};
(async()=>{fs.mkdirSync('eq',{recursive:true});const br=await chromium.launch();const p=await br.newPage({viewport:{width:2600,height:700}});
let css=fs.readFileSync(kd+'/katex.min.css','utf8').replace(/url\(fonts\/([^)]+\.woff2)\)/g,(m,f)=>`url(data:font/woff2;base64,${fs.readFileSync(kd+'/fonts/'+f).toString('base64')})`);
const out={};
for(const[k,v]of Object.entries(E)){await p.setContent(`<style>${css} body{margin:0;background:transparent;color:#f4f1ea} #e{display:inline-block;padding:14px 18px;font-size:84px;white-space:nowrap}</style><div id=e>${K.renderToString(v,{displayMode:false,throwOnError:true}).replace(/<math.*?<\/math>/s,'')}</div>`);
await p.evaluate(()=>document.fonts.ready);const b=await(await p.$('#e')).screenshot({omitBackground:true,path:`eq/${k}.png`});out[k]=b.toString('base64');}
fs.writeFileSync('eq.json',JSON.stringify(out));console.log(Object.keys(out).length);
await p.setContent('<body style="background:#111;margin:10px">'+Object.keys(E).map(k=>`<img style="height:64px;margin:8px 22px" src="data:image/png;base64,${out[k]}">`).join(''));await p.setViewportSize({width:1900,height:1000});await p.screenshot({path:'eq-sheet.png'});await br.close()})();
