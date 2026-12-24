# Score for "The slice". One note, A (for alpha), sits in every chord. A 14-note theme gains one note per chapter; the last is never played.
import json,sys,numpy as np,subprocess
from scipy.signal import fftconvolve,butter,sosfilt,sosfiltfilt
from scipy.io import wavfile
from instr import *
tl=json.load(open('film/timeline.json'));T=tl['total'];n=int(T*sr);rng=np.random.default_rng(5);cu=tl['cues'];S={s['name']:s['t'] for s in tl['scenes']}
c0=lambda i:cu[i-1]['t'];c1=lambda i:cu[i-1]['t']+cu[i-1]['d']
dry=np.zeros((2,n+8*sr),'f4');wet=np.zeros((2,n+8*sr),'f4')
lp=lambda f,o=2:butter(o,f,fs=sr,output='sos')
def soft(B,f,o=1):return {m:[(sosfilt(lp(f,o),x).astype('f4'),c) for x,c in v] for m,v in B.items()}
def level(B):
    for m,v in B.items():
        for i,(x,c) in enumerate(v):
            a=x[:,int(.25*sr):int(2.2*sr)];v[i]=(x/np.sqrt((a**2).mean()+1e-9),c)
    return B
BK=dict(vn=level(soft(bank(tj('violin')),3600)),vc=level(soft(bank([q for q in tj('cello') if q[0] not in(60,62,70)]),3400)),cb=level(soft(bank(tj('contrabass')),2200)),hn=level(soft(bank(horn(2)),2600)),hp=bank(tj('harp')),p4=bank(piano(4),2),p8=bank(piano(8),2),p12=bank(piano(12),2))
for k in('hp','p4','p8','p12'):
    g=np.sqrt(np.mean([ (x[:,:sr]**2).mean() for v in BK[k].values() for x,c in v]));BK[k]={m:[(x/g,c) for x,c in v] for m,v in BK[k].items()}
def get(k,m,d,skip=0,alt=0,det=0):
    ks=sorted(BK[k],key=lambda q:abs(q-m)+(.001*q));s=ks[min(alt,len(ks)-1)];x,c=BK[k][s][0];r=2**((m-s)/12-(c-det)/1200)
    L=min(int(d*sr),int((x.shape[1]-skip*sr-4)/r))
    if L<100:return np.zeros((x.shape[0],100),'f4')
    p=skip*sr+np.arange(L)*r;i=p.astype(int);f=(p-i).astype('f4');return x[:,i]*(1-f)+x[:,i+1]*f
def put(x,t,g,pan=0,w=.55,dr=1):
    i=int(t*sr)
    if i<0:x=x[:,-i:];i=0
    L=min(x.shape[1],dry.shape[1]-i)
    if L<=0:return
    x=x[:,:L]*g;l=x[0];r=x[-1];a,b=np.sqrt(.5*(1-pan)),np.sqrt(.5*(1+pan))
    for B,q in((dry,dr*(1-w*.5)),(wet,w)):B[0,i:i+L]+=l*a*q*1.414;B[1,i:i+L]+=r*b*q*1.414
def env(L,att,rel):
    t=np.arange(L)/sr;D=L/sr;a=np.clip(t/max(att,.005),0,1);b=np.clip((D-t)/max(rel,.01),0,1);return (np.sin(a*np.pi/2)**2*np.sin(b*np.pi/2)**2).astype('f4')
def pno(m,t,g=.5,pan=0,d=9,hard=False):
    x=get('p4' if g<.32 else('p12' if hard else 'p8'),m,d);L=x.shape[1];x=x*env(L,.004,min(1.5,L/sr*.4));put(x,t+rng.normal(0,.006),g*.16,pan+(m-66)/90,.60)
def harp(m,t,g=.5,pan=.2):
    x=get('hp',m,6);x=x*env(x.shape[1],.003,.6);put(x,t+rng.normal(0,.008),g*.15,pan,.62)
def bowed(k,m,t,d,g,pan,att,rel,lim):# long note from overlapping bows
    e=0;first=True
    while e<d:
        q=min(d-e,lim*rng.uniform(.85,1.05));last=e+q>=d-.4
        if last:q=d-e
        x=get(k,m,q+(0 if last else .8),.12 if not first else .02,rng.integers(0,2) if not first else 0,rng.normal(0,5));L=x.shape[1]
        ev=env(L,att if first else .8,rel if last else .8);put(x*ev,t+e,g,pan);
        if L/sr<q*.8 and not last:q=max(.6,L/sr-.8)
        e+=q;first=False
        if last:break
def strn(m,t,d,g,att=1.4,rel=1.8,n_=3,spread=.55,pan=0):# a section
    for i in range(n_):
        pn=pan+spread*((i/(max(1,n_-1)))*2-1)*(1 if n_>1 else 0)*(-1 if m>60 else 1);o=rng.uniform(-.05,.12);gg=g*.034/np.sqrt(n_)*rng.uniform(.85,1.1)
        if m>=55:bowed('vn',m,t+o,d,gg,pn,att*rng.uniform(.9,1.2),rel,9)
        elif m>=45:bowed('vc',m,t+o,d,gg*1.05,pn,att*rng.uniform(.9,1.2),rel,2.4)
        else:
            if i<2:bowed('cb',m,t+o,d,gg*1.25,pn*.5,att*rng.uniform(.9,1.1),rel,7)
def horn_(m,t,d,g,att=.7,rel=1.4,pan=.25):
    for i in(0,1):bowed('hn',m,t+i*.03,d,g*.024,pan+.25*i,att,rel,11)
def cello(m,t,d,g,att=.18,rel=.6,pan=-.18,vib=0):
    x=get('vc',m,min(d+rel,6),.03);L=x.shape[1];put(x*env(L,att,min(rel,L/sr*.5)),t,g*.055,pan,.6)
def solo(m,t,d,g,att=.3,rel=.9,pan=.12):
    x=get('vn',m,d+rel,.03);L=x.shape[1];put(x*env(L,att,rel),t,g*.045,pan,.7)
def bass(m,t,g=.6,d=9):pno(m,t,g,0,d,g>.7)
# chords: every one of them holds an A
CH=dict(Dm=([38,45],[53,57,62,64]),Bb=([34,41],[57,62,65,69]),F=([41,48],[57,60,64,69]),Am=([33,45],[55,57,60,64]),G=([43,50],[57,59,62,67]),C=([36,43],[55,57,64,67]),Ds=([38,45],[57,62,64,69]),Em=([40,47],[55,57,62,66]),As=([33,40],[57,62,64,67]),A7=([33,40],[55,57,61,64]),Fh=([41,48],[60,64,69,72]),Bh=([34,46],[62,65,69,74]),Dh=([38,45],[62,65,69,76]),Gh=([43,50],[62,67,69,74]),Ch=([36,48],[60,64,67,69]))
def chord(c,t,d,g,att=1.6,rel=2.4,lo=1,hi=1,n_=2,horn=0,top=None):
    L,H=CH[c]
    if lo:
        for m in L:strn(m,t,d,g*lo*.95,att,rel,2)
    for j,m in enumerate(H):
        if hi:strn(m,t+.05*j,d,g*hi*.8,att,rel,n_)
    if horn:
        for m in(H[0]-12 if H[0]>60 else H[0],H[1]-12 if H[1]>62 else H[1]):horn_(m,t,d,g*horn,att,rel)
    if top:strn(top,t+.3,d,g*.55,att*1.3,rel,2)
def arp(c,t,t1,step,g,pat=(0,2,3,4,5,3),cres=0,inst=harp,sh=0):
    L,H=CH[c];N_=[L[0]+12,L[1]+12]+[h+sh for h in H];i=0;x=t
    while x<t1:
        q=(x-t)/(t1-t);inst(N_[pat[i%len(pat)]%6],x,g*(1+cres*q)*(1.15 if i%len(pat)==0 else .85),(-.35+.14*(i%len(pat))));i+=1;x+=step(x) if callable(step) else step
TH=[69,74,76,77,72,69,70,74,79,77,74,76,73];W=[1,1,1,2,1,1,1,2,1,1,1,2,2]
def theme(k,t0,t1,g,f=lambda m,t,d,g:pno(m,t,g),stretch=1):
    w=W[:k];u=min(.62,(t1-t0)/(sum(w)-w[-1]+1.2));t=t0
    for m,q in zip(TH[:k],w):f(m,t,q*u,g);t+=q*u
    return t
cn=[s['name'] for s in tl['scenes']]
last={}
for i,c in enumerate(cu):
    for j,s in enumerate(tl['scenes']):
        if s['t']<=c['t']:k=j
    last[k]=i+1
# ---- 1 the world, then taken away layer by layer
pno(69,1.0,.45);strn(69,2.0,29.0,.50,3,2.4,2);strn(81,3.6,16.2,.26,3,3,2)
chord('Dm',3.4,6.6,.62,1.6,2.6,horn=0);horn_(57,4.4,5,.8,1.8,2);chord('Bb',8.6,5.4,.72,1.6,2.4,horn=.7);chord('F',12.7,5.6,.66,1.6,2.6,horn=.6);bass(38,3.6,.62);bass(34,8.8,.6);bass(41,12.9,.52)
for m,t in((62,16.6),(65,17.2)):horn_(m-12,t,3.7,.42,.8,.9)
strn(38,16.6,7.2,.5,1.4,.7,2);strn(45,16.6,7.2,.5,1.4,.7,2);strn(62,16.6,12.4,.42,1.2,1.4,2)
for i,(m,t) in enumerate(((50,35.4),(57,36.1),(62,36.8),(69,37.4))):harp(m,t,.8,-.45+.3*i)
bass(26,38.05,.7);harp(38,38.05,.7,0);strn(45,38.4,4.6,.35,1.5,1.5,2);strn(69,39,4.2,.3,1.6,1.6,2)
t=43.6;chord('Ds',t,4.6,.85,1.5,1.0,horn=.8,top=81);bass(26,44.3,.8);pno(69,45.0,.6);pno(81,45.0,.3)
# ---- 2 flash, cone, surfaces
pno(93,50.7,.42,.2);bass(33,50.72,.5);strn(69,51.0,8,.36,1.5,2,2)
seq=[('Ds',52.6,5.2,.34),('Am',57.6,4.6,.34),('Bb',62.0,4.8,.38),('Dm',66.6,3.6,.46),('F',70.0,4.0,.56),('G',73.8,4.2,.46),('C',77.8,4.0,.42),('As',81.6,5.2,.40)]
for c,a,d,g in seq:chord(c,a,d,g,1.6,2.0)
arp('Ds',53,57.4,.62,.36);arp('Am',57.8,61.8,.62,.36);arp('Bb',62.2,66.4,.62,.4);arp('Dm',66.8,69.8,.52,.5,cres=.4);arp('F',70,73.4,.52,.62);arp('G',74,77.6,.62,.42)
for m,t,d in((69,67.6,1.3),(72,68.9,.9),(76,69.8,2.6),(74,72.4,1.4)):cello(m-12,t,d,.9)
for i in range(5):# four clocks, four rates
    pass
for r,m,pn in((.55,69,-.5),(1.,64,-.15),(1.5,62,.2),(2.05,57,.5)):
    x=82.3
    while x<86.6:harp(m,x,.34,pn);x+=.62*r
# ---- 3 the choice
strn(69,90.4,10.6,.42,1.4,1.6,3);pno(57,90.6,.4);bass(38,93.8,.4)
for m,t in((62,94.6),(65,95.8),(64,97.0)):pno(m,t,.34)
chord('Bb',96.8,4.4,.34,1.5,2);bass(33,99.4,.4)
for i,(c,a,d,g) in enumerate((('Dm',101.6,3.8,.52),('F',105.1,3.4,.68),('C',108.2,2.9,.80),('Gh',110.8,3.6,.92),('Bb',114.0,3.6,.62),('F',117.4,3.0,.52),('Am',120.0,2.6,.36),('Dm',122.4,3.6,.46))):chord(c,a,d,g,1.4,1.8,horn=.8 if 104<a<112 else 0,top=81 if a in(108.2,110.8) else None);bass(CH[c][0][0],a+.2,.3+g*.42)
arp('Dm',102,105.2,.44,.46);arp('F',105.3,108.2,.40,.56);arp('C',108.3,110.8,.36,.62);arp('Gh',110.9,114,.36,.66,sh=0)
for m,t,d in((69,105.3,1.4),(72,106.7,1.3),(76,108.3,1.2),(79,109.5,1.2),(81,110.9,2.8)):solo(m,t,d,.75)
# ---- 4 the rate: the pulse starts from nothing and settles, as H does
strn(69,128.4,5.2,.36,1.2,2,2)
rate=lambda x:.26+1.1*(1-np.tanh(max(0,(x-133.0))/2.6))
arp('Dm',133.2,137.8,rate,.5,cres=.5);arp('F',137.9,141.6,.27,.56);arp('Bb',141.7,145.2,.27,.5);arp('Dm',145.3,148.4,.27,.42)
for c,a,d,g in(('Dm',133,5,.42),('F',137.6,4.2,.62),('Bb',141.4,4.2,.62),('Dm',145.2,4,.60)):chord(c,a,d,g,1.4,1.8,horn=.5 if a>137 else 0);bass(CH[c][0][0],a+.2,.5)
pno(57,145.0,.5);pno(69,146.9,.5)
# ---- 5 the substance
for c,a,d,g in(('Bh',151.6,4.8,.90),('F',156.0,4.4,.62),('Am',160.0,4.6,.46),('Em',164.4,5.0,.36)):chord(c,a,d,g,1.3,2,horn=.7 if a<157 else 0,top=81 if a<153 else None);bass(CH[c][0][0],a+.1,.3+g*.45)
for m,t,d in((74,152.2,1.6),(77,153.8,1.5),(76,155.3,2.2)):cello(m-12,t,d,.9)
wv=np.arange(6*sr)/sr # a wave that cancels itself: two notes a hair apart closing onto one
strn(69,165.0,11.4,.5,1.2,1.5,2);x=np.concatenate([get('vn',69,7.6,.3)[0],np.zeros(sr)]);L=len(x);tt=np.arange(L)/sr
def glide(m0,m1,t0,d,g,pan):
    s,c=BK['vn'][69][0];u=np.arange(int(d*sr))/sr/d;k=np.clip((u-.45)/.35,0,1);k=k*k*(3-2*k);mm=m0+(m1-m0)*k;p=.3*sr+np.cumsum(2**((mm-69)/12-c/1200));p=p[p<s.shape[1]-3];i=p.astype(int);f=p-i;y=s[0][i]*(1-f)+s[0][i+1]*f;y=y[None].astype('f4');put(y*env(y.shape[1],1.4,1.2),t0,g*.03,pan,.65)
glide(70.0,69,166.0,9.6,.55,.4);glide(68.0,69,166.4,9.4,.45,-.4)
for c,a,d,g in(('Dm',176.2,10.4,.46),):chord(c,a,d,g,2.0,2.0)
for i in range(11):pno([74,69,65,62][i%4],176.8+i*.55+.030*i*i,.40*(1-i/11.5),.3-.06*i)# matter thins, the chord does not
chord('Bb',183.8,3.0,.6,.9,1.6,horn=.6);bass(34,183.9,.6);chord('F',186.4,3.2,.5,1.4,1.8);chord('Dm',189.2,3.6,.42,1.4,1.8);bass(38,189.3,.4)
# ---- 6 matter: tightening until there is a beginning
chord('Am',193.8,5.2,.34,1.4,1.6);pno(64,199.8,.4)
strn(33,199.4,12.7,.5,2,.25,2);strn(45,201,11.1,.5,2,.25,2)
for i,(m,t) in enumerate(((57,199.9),(58,202.2),(60,204.3),(61,206.2),(62,207.6),(64,208.8),(65,209.9),(67,210.8),(69,211.5))):strn(m,t,212.12-t,.30+.05*i,.9,.22,2)
for m in(26,33,38):pno(m,212.86,1.0,0,12,True)
for c,a,d,g in(('Dh',212.84,6.4,1.45),):
    chord(c,a,d,g,.10,4.2,n_=3,horn=1.5,top=81);chord('Dm',a,d,.8,.08,3.6,horn=1.2)
strn(88,213.4,6.4,.30,1.8,2.6,2);arp('Fh',214.4,219.4,.31,.34,sh=12)
for c,a,d,g in(('Bb',219.0,4.8,.48),('F',223.4,4.4,.48),('C',227.4,3.8,.46),('Dm',230.8,5.2,.46)):chord(c,a,d,g,1.5,1.9);bass(CH[c][0][0],a+.2,.42)
for m,t,d in((69,224.2,1.5),(74,225.7,1.4),(76,227.1,1.2),(77,228.3,2.2),(76,230.6,1.2),(74,231.8,2.4)):cello(m-12,t,d,.8)
# ---- 7 flight along the equator
P3=(0,2,4,5,4,2)
for c,a,b,g in(('Dm',238.4,241.4,.62),('F',241.4,244.4,.68),('C',244.4,247.4,.66),('Bb',247.4,250.6,.66),('Am',250.6,253.4,.44)):arp(c,a,b,.25,g*.82,P3);chord(c,a-.2,b-a+.6,g*.92,1.0,1.4,horn=.7 if a<250 else 0);bass(CH[c][0][0],a,.32+g*.4)
for m,t,d in((69,239.4,1.),(74,240.4,1.),(77,241.4,2.),(76,243.4,1.),(79,244.4,2.),(76,246.4,1.),(77,247.4,1.5),(74,248.9,2.4)):solo(m,t,d,.62)
strn(69,253.4,14.6,.42,1.8,1.6,3);strn(76,254.4,5.6,.28,2,2,2);strn(74,260,6.2,.30,2,2,2);bass(38,257.6,.4);pno(69,260.8,.5);chord('Ds',261.0,6.8,.32,2,1.6,lo=1,hi=.5)
for m in(26,38):bass(m,269.0,.75)
for c,a,d,g in(('Dm',268.8,4.4,.92),('Bb',272.6,3.8,.66),('F',275.8,4.6,.56)):chord(c,a,d,g,.5 if a<270 else 1.4,1.8,horn=1.0 if a<272 else .5);bass(CH[c][0][0],a+.2,.4)
for m,t,d in((62,270.2,1.3),(65,271.5,1.3),(64,272.8,2.2),(62,275.2,1.2),(65,276.4,1.2),(69,277.6,3.0)):cello(m,t,d,.9)
strn(81,274.2,5.6,.34,1.2,1.8,2)
# ---- 8 the edge
for c,a,d,g in(('Gh',283.0,4.6,.46),('F',287.2,4.0,.60),('C',290.8,3.6,.60),('Bb',294.0,4.0,.52),('Am',297.6,4.0,.38)):chord(c,a,d,g,1.6,1.9,top=81 if a<291 else None);bass(CH[c][0][0],a+.2,.38)
arp('F',288,290.8,.36,.42);arp('C',290.9,294,.36,.42)
for m,t,d in((81,293.8,1.3),(79,295.1,1.4),(77,296.5,1.6),(76,298.1,1.9),(74,300,2.6)):solo(m,t,d,.55*(1-.1*(t-293.8)/1.6))
strn(33,301,9,.42,2,1.6,2);strn(57,301.4,8.6,.34,2,1.6,2);pno(57,305.2,.5);bass(33,305.2,.4)
# two different questions, left and right, walk to the same note
for m,t,d in((74,310.6,1.5),(76,312.1,1.3),(77,313.4,1.6)):solo(m,t,d,.75,pan=.8)
for m,t,d in((62,314.4,1.2),(60,315.6,1.2),(58,316.8,1.3)):cello(m,t,d,.95,pan=-.8)
for m,t,d in((74,317.0,1.2),(72,318.2,1.0),(70,319.2,1.2),(69,320.5,4.0)):solo(m,t,d,.7,pan=.8)
for m,t,d in((60,318.2,1.0),(55,319.2,1.2),(57,320.5,2.6),(57,322.4,2.2)):cello(m,t,d,.95,pan=-.8)
chord('Bb',309.8,4.4,.36,1.4,1.8);chord('Gh',314,3.6,.34,1.4,1.8);chord('F',317.4,3.4,.36,1.4,1.8);chord('Dm',320.5,4.6,.58,.9,2.4,horn=.6);bass(38,320.5,.5)
# ---- 9 the circle
CIR=[69,74,77,81,77,74]
x=329.8;i=0
while x<338.2:
    g=.50*np.clip((x-329.6)/2.4,.25,1)*np.clip((338.6-x)/2,.2,1);harp(CIR[i%6]-12*(i%12>=6),x,g,.6*np.sin(i*np.pi/6));i+=1;x+=.27
chord('Ds',326.6,5.2,.30,1.6,1.6);chord('Dm',331.2,4.6,.62,1.6,1.8,horn=.5,top=81);chord('Bb',335.4,4.2,.50,1.4,1.8);bass(38,331.3,.5);bass(34,335.5,.44)
for c,a,d,g in(('F',339.2,3.4,.46),('G',342.2,3.8,.56),('Am',346.0,3.4,.42),('Dm',349.2,5.4,.50),('Bb',356.2,4.6,.40),('F',360.4,4.2,.42),('C',364.4,4.4,.44),('Dm',368.8,3.4,.52)):chord(c,a,d,g,1.5,1.9);bass(CH[c][0][0],a+.2,.38)
for k in range(13):harp([57,62,65,69,74,77,81,77,74,69,65,62,57][k],346.6+k*.36,.5,.6*np.sin(k*np.pi/6))# once around, back home
pno(57,361.2,.4);pno(69,361.2,.4)
# ---- 10 the bridge
chord('Am',373.6,4.6,.36,1.6,1.8);chord('F',377.8,4.8,.42,1.6,1.8)
for m,t,d in((69,378.2,.9),(67,379.1,.8),(65,379.9,.8),(64,380.7,.8),(62,381.5,1.6)):cello(m,t,d,.72)
pno(69,384.2,.5);pno(62,385.4,.5);chord('Bb',382.4,5.2,.36,1.5,1.8);bass(34,382.6,.38)
for c,a,d,g in(('Gh',387.4,4.6,.50),('Dh',391.2,3.6,.50),('Am',394.4,4.8,.34)):chord(c,a,d,g,1.4,1.8);bass(CH[c][0][0],a+.2,.4)
tt=401.0;dt=.26
for m in(57,60,62,64,65,67,69,70,72,73):solo(m+0,tt,dt+.5,.70,.12,.7);harp(m,tt,.42);tt+=dt;dt*=1.30# a climb that slows and stops one step short
chord('As',401.0,7.4,.42,2.4,2,top=81);bass(33,401.2,.4);chord('Bb',408.4,4.6,.40,1.5,1.9);chord('F',412.6,3.6,.38,1.4,1.8);chord('Am',416,4.4,.34,1.4,1.8)
# ---- 11 Rubin's Galaxy
for c,a,d,g in(('Bb',423.2,4.4,.78),('F',427.2,3.4,1.0),('C',430.2,3.4,.92),('Dm',433.2,4.2,.50),('Am',437.0,4.0,.40)):chord(c,a,d,g,1.4,1.9,horn=.95 if a<432 else 0,top=81 if a in(427.2,430.2) else None);bass(CH[c][0][0],a+.2,.3+g*.42)
for m,t,d in((65,424.6,1.2),(69,425.8,1.4),(72,427.4,1.4),(76,428.8,1.3),(74,430.2,1.4),(72,431.6,2.0)):horn_(m-12,t,d+.5,1.15,.15,.6,.1);cello(m-12,t,d,.7)
arp('F',427.4,430.2,.31,.46);arp('C',430.3,433,.31,.42)
for m,t,d in((69,434.4,1.0),(67,435.4,1.0),(65,436.4,1.),(62,437.4,1.1),(60,438.5,1.8)):cello(m-12,t,d,.7)# what should happen: it falls
strn(81,443.0,8.6,.62,.5,2,3);strn(69,443.0,8.6,.46,.6,2,2);chord('Bb',442.8,4.4,.56,1.0,1.8,horn=.5);chord('F',446.8,4.6,.42,1.4,1.8);bass(34,443,.5)# what does: it holds
chord('Dm',451.2,5.2,.36,1.4,1.8);chord('Gh',456.2,4.2,.36,1.4,1.8);chord('F',460.0,4.6,.50,1.4,2,horn=.5);bass(41,460.2,.42);pno(69,457.4,.42);pno(72,461.4,.42)
# ---- 12 the law
chord('Am',468.2,5.2,.32,1.6,1.8);chord('Bb',473.0,4.2,.34,1.5,1.8);bass(33,477.4,.35)
for m,t in((57,480.8),(64,482.2),(69,483.4)):pno(m,t,.42)
chord('Dm',480.2,6.4,.32,1.6,1.8)
for i,(m,t) in enumerate(((62,486.9),(64,489.1),(65,491.8),(67,493.3))):pno(m,t,.42);strn(m,t,496.6-t,.30,1.0,1.2,2);strn(69,t,2.6,.2,1,1.2,2)
chord('Gh',495.2,3.6,.72,1.0,1.8,horn=.7);bass(43,495.3,.5);chord('C',498.4,3.2,.44,1.3,1.8);arp('F',501.4,504.4,.30,.42,P3);arp('Bb',504.4,507.4,.30,.42,P3);chord('F',501.2,3.4,.52,1.2,1.8);chord('Bb',504.2,4.0,.52,1.2,2);bass(41,501.3,.42);bass(34,504.4,.42)
# ---- 13 the measurements
t=510.6
while t<519.0:harp(int(rng.choice([69,74,76,81,86,72,79])),t,.24+.12*rng.random(),rng.uniform(-.8,.8));t+=rng.uniform(.13,.34)
strn(69,511,9,.34,2,1.5,3);strn(38,513,8,.4,3,1.2,2)
t=518.2
while t<523.6:
    q=(t-518.2)/5.4;m=int(rng.choice([57,62,64,65,69,72,74,76,77,81]))+(12 if rng.random()<q*.4 else 0);harp(m,t,.34+.30*q,rng.uniform(-.8,.8));t+=.17-.10*np.sin(np.pi*q)*.9
chord('Bb',518.4,3.4,.44,1.6,1.4);chord('C',521.4,2.6,.60,1.4,1.2);chord('Dm',523.6,4.4,.86,.6,2,horn=.8);bass(26,523.7,.75)
chord('Am',527.6,3.4,.40,1.2,1.4);strn(70,529.6,4.6,.36,.8,1.2,2);strn(45,530.6,4.2,.36,1,1.2,2)# misses, and sounds like it
glide(70,69,533.4,4.6,.6,.3);chord('As',534.2,2.8,.46,1.3,1.0)
for c,a,d,g in(('Fh',536.9,2.8,1.28),('Ch',539.3,2.5,1.24),('Gh',541.4,2.4,1.20),('Bh',543.4,3.4,1.05)):chord(c,a,d,g,.55,1.4,n_=3,horn=1.15,top=81);bass(CH[c][0][0],a,.78);bass(CH[c][0][0]-12 if CH[c][0][0]>36 else CH[c][0][0],a,.6);arp(c,a+.1,a+d-.3,.215,.62)
for m,t,d in((76,536.9,1.6),(77,538.5,.8),(79,539.3,1.4),(76,540.7,.7),(74,541.4,1.3),(79,542.7,.7),(81,543.4,2.4)):solo(m,t,d,1.15,.15,.6);solo(m-12,t,d,.8,.15,.6,-.2)
chord('A7',547.6,2.9,.34,1.2,.35)
# ---- 14 the gap
strn(69,554.0,6.4,.36,1.8,1.4,3);harp(57,554.2,.5);harp(69,554.9,.5);chord('Dm',554.4,4.6,.42,1.6,1.8,top=81);bass(38,557.0,.42);pno(57,557.3,.5)
for m,t in((50,560.9),(45,563.6),(41,567.9)):bass(m,t,.42);strn(m if m>45 else m,t,3.8,.32,1.4,1.8,2)
strn(69,562.6,10,.22,2,2,2)
bass(38,575.2,.55);chord('Ds',575.0,3.4,.40,1.2,1.6,hi=0);strn(45,578,3.4,.5,1,1,2);strn(57,578.4,3.2,.42,.8,1,2);strn(69,579.0,3.0,.5,.8,1,3)
chord('Bb',579.8,2.2,.72,1.2,1.0,horn=.6);chord('F',581.6,1.7,.92,.9,.9,horn=.8,top=81);bass(34,579.9,.5);bass(41,581.7,.6)
def tut(m,t,d,g):
    solo(m,t,d*1.02,1.45*g,.08,.5,.15);solo(m,t+.02,d*1.02,1.1*g,.1,.5,-.3);cello(m-12,t,d*1.0,1.5*g,.08,.5,-.2);horn_(m-12,t,d+.25,1.3*g,.08,.35);pno(m,t,.62*g,0,5);pno(m-12,t,.5*g,0,5)
u=(589.55-583.1)/15.;t=583.1;st=[]
for m,q in zip(TH,W):st.append(t);tut(m,t,(q*u if m!=73 else 1.25),1.0);t+=q*u
for c,a,b,g in(('Dh',st[0],st[4],1.05),('Fh',st[4],st[6],1.1),('Bh',st[6],st[8],1.15),('Gh',st[8],st[10],1.2),('Em',st[10],st[12],1.1),('A7',st[12],st[12]+1.2,1.1)):
    chord(c,a-.05,b-a+.12,g,.22,.55 if c!='A7' else .35,n_=3,horn=1.0,top=81);bass(CH[c][0][0],a,.72);arp(c,a,b-.05,.215,.55)
# silence where the last note should be. then the ship
strn(38,594.6,8.2,.44,2.2,3,2);strn(45,594.8,8.0,.44,2.2,3,2);strn(69,595.2,8.6,.46,2.2,3,3);strn(76,597.4,6.0,.36,2.4,3,2);horn_(57,596.6,5.2,.8,1.6,2);strn(81,598.4,5.2,.30,2,3,2)
# credits: the chords come home, the tune does not; the last sound is the one number
for c,a,d,g in(('Bb',602.4,4.0,.70),('F',606.0,3.6,.74),('G',609.2,3.6,.66),('Dm',612.4,4.2,.52)):chord(c,a,d,g,1.3,2.2,horn=.6);bass(CH[c][0][0],a+.1,.5)
u=.46;t=603.0
for m,q in zip(TH[:12],W):pno(m,t,.5);cello(m-12,t,q*u,.5);t+=q*u
strn(69,611.6,6.2,.42,2,3.2,3);pno(69,616.6,.5,0,6)
# chapter joins: n notes of the theme after chapter n
for k in range(1,12):
    a=c1(last[k])+.12;b=c0(last[k]+1)-.15;e=theme(k+1,a,b,.40);strn(69,a-.3,min(b-a+1.0,5),.26,1.0,1.4,2)
theme(13,545.6,550.55,.50)
# ---- room, balance, voice
L=int(4.2*sr);tt=np.arange(L)/sr;ir=[]
for c in(0,1):
    w=rng.standard_normal(L);a=sosfilt(lp(5200,1),w)*np.exp(-tt*2.0)*.7+sosfilt(lp(1400,1),w)*np.exp(-tt*1.35);a*=np.clip((tt-.018)/.03,0,1);ir.append(a/np.sqrt((a**2).sum()))
rev=np.stack([fftconvolve(wet[c],ir[c])[:dry.shape[1]] for c in(0,1)])
mus=(dry+rev*.85)[:,:n];hp=butter(2,28,'high',fs=sr,output='sos');mus=sosfilt(hp,mus)
# the music breaks off dead after the 13th note, twice
def cut(t0,t1,k=.06):
    x=np.arange(n)/sr;return np.where((x>t0)&(x<t1),np.maximum(k,1-(x-t0)/.55),1)*1.0
g=cut(551.15,553.6)*cut(590.05,594.4,.05);g=sosfiltfilt(lp(3,1),g);mus=mus*np.clip(g,0,1)
v=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i','film/audio/narration.ogg','-ac','1','-ar',str(sr),'-f','f32le','-'],capture_output=True).stdout,'f4');v=np.pad(v,(0,max(0,n-len(v))))[:n]
sp=np.zeros(n)
for c in cu:a,b=int((c['t']-.25)*sr),int((c['t']+c['d']+.25)*sr);sp[a:b]=1
sp=np.clip(sosfiltfilt(lp(.9,1),sp),0,1)
rv=np.sqrt((v[v!=0]**2).mean()) if (v!=0).any() else 1
m0=mus*(.115/np.sqrt((mus[:,int(537*sr):int(545*sr)]**2).mean()))
np.save('mus.npy',m0.astype('f4'));np.save('voice.npy',v);np.save('sp.npy',sp.astype('f4'))
wavfile.write('music.wav',sr,(np.clip(m0.T,-1,1)*32767).astype('i2'));print('peak',abs(m0).max(),'voice rms',rv,'secs',n/sr)
