import numpy as np, json
from scipy.integrate import solve_ivp, quad
c=2.99792458e8;Ly=9.4607e15;Mpc=3.0857e22;yr=3.15576e7;Ms=1.98847e30;G=6.6743e-11
al=5.435e-10;H=al/c;L=c*c/al
print('L Gly',L/Ly/1e9)
# 1 car on the hill: h(s)=-(al/c)^2 s^2/2, engine off, brake released at s=L -> is s=L cosh(al t/c)?
w=al/c;s=solve_ivp(lambda t,y:[y[1],w*w*y[0]],[0,3/w],[L,0],rtol=1e-11,atol=1e-3*c,dense_output=True)
T=np.linspace(0,3/w,7);print('car/universe',np.max(np.abs(s.sol(T)[0]/(L*np.cosh(w*T))-1)))
# with matter: pushed uphill, slows, over the top. when does it turn? (flat, Om=.31)
Om=.31;H0=al/c/np.sqrt(1-Om);zt=(2*(1-Om)/Om)**(1/3)-1
age=lambda z:quad(lambda x:1/((1+x)*np.sqrt(Om*(1+x)**3+1-Om)),z,np.inf)[0]/H0/yr/1e9
print('z of brow',zt,'age then',age(zt),'age now',age(0),'ago',age(0)-age(zt))
# 2 near enough and the pull wins: r_bal=(GM c^2/al^2)^(1/3)
for M in(2.5e12,3.5e12,5e12):print('balance distance Mly',M,(G*M*Ms/w**2)**(1/3)/Ly/1e6)
# 3 tides: line between spiral-in and drift-out = synchronous orbit
def syn(M,P):return (G*M*P**2/4/np.pi**2)**(1/3)
print('Mars sync km',syn(6.417e23,88642.7)/1e3,'Phobos 9376; Earth sync',syn(5.972e24,86164)/1e3,'Moon 384400')
R=3389.5;rm=3934;rp=1876 
for k in(1.26,2.44):print('Roche for Phobos km',k*R*(rm/rp)**(1/3))
print('Pluto-Charon: orbit 6.3872 d, Pluto spin 6.3872 d')
print('0-100 km/h at alpha, years',100/3.6/al/yr)
# 4 last flash
g=json.load(open('../film3/film/jades.json'));print('galaxies',len(g['g']),'beyond',sum(q[9]>g['eh'] for q in g['g']),'edge',g['eh'])
# 5 light between opposite points: whole time -> pi; from start to the waist -> pi/2
f=lambda u:1/np.cosh(u);print('all time/pi',quad(f,-50,50)[0]/np.pi,'to the waist/pi',quad(f,-50,0)[0]/np.pi)
print('alpha*L/c^2',al*L/c**2,'alpha/2pi',al/2/np.pi)
