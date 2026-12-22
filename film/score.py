# Synthesizes the score and mixes it under audio/narration.ogg -> audio/mix.wav
import json,subprocess,numpy as np
from scipy.signal import fftconvolve,butter,sosfilt
from scipy.io import wavfile
sr=44100;tl=json.load(open('timeline.json'));T=tl['total'];n=int(T*sr);rng=np.random.default_rng(11)
sc={s['name']:s for s in tl['scenes']};cu=tl['cues']
def at(i,w):
    c=cu[i];return c['t']+c['d']*c['text'].index(w)/len(c['text'])
hz=lambda m:440*2**((m-69)/12)
dry=np.zeros((2,n),np.float32);wet=np.zeros((2,n),np.float32)
def put(buf,t,x,g=1,pan=0):
    i=int(t*sr)
    if i<0: x=x[-i:];i=0
    x=x[:max(0,n-i)]
    buf[0,i:i+len(x)]+=x*g*np.sqrt(.5*(1-pan));buf[1,i:i+len(x)]+=x*g*np.sqrt(.5*(1+pan))
def pad(m,d,bright,att,rel):
    L=int((d+rel)*sr);t=np.arange(L)/sr;f=hz(m);out=np.zeros(L)
    for det in(-.0021,.0,.0024):
        ph=rng.random()*6.28
        for k in range(1,9):
            fk=f*k*(1+det)
            if fk>5200:break
            a=k**-1.25*np.exp(-fk/(500+2600*bright));out+=a*np.sin(2*np.pi*fk*t+ph*k+.5*np.sin(2*np.pi*(.11+.03*k)*t+k))
    e=np.minimum(1,t/att);e=e*e*(3-2*e);r=np.clip((d+rel-t)/rel,0,1);return out*e*r*r*(3-2*r)
def bell(m,g=1):
    t=np.arange(int(5.5*sr))/sr;f=hz(m);x=sum(a*np.sin(2*np.pi*f*r*t)*np.exp(-t*d) for r,a,d in((1,1,.9),(2.001,.35,1.6),(3.01,.13,2.8),(4.2,.05,5)));x*=np.minimum(1,t/.012);return x*g
def boom(f0=52):
    t=np.arange(int(6*sr))/sr;f=f0*(.62+.38*np.exp(-t*2.2));x=np.sin(2*np.pi*np.cumsum(f)/sr)*np.exp(-t*.9)*np.minimum(1,t/.02)
    nz=sosfilt(butter(2,220,fs=sr,output='sos'),rng.standard_normal(len(t)))*np.exp(-t*3)*1.2;return x+nz
def swell(d):
    L=int(d*sr);t=np.arange(L)/L;x=sosfilt(butter(2,[280,2600],'band',fs=sr,output='sos'),rng.standard_normal(L));return x*t**3.2*np.clip((1-t)*30,0,1)
# D dorian voicings (midi), an own slow progression, one chord every half scene or so
CH=[(38,50,57,62,65),(43,50,59,62,69),(36,52,55,60,67),(41,48,57,60,64),(45,52,57,60,64),(38,53,57,60,64),(43,55,58,62,65),(38,50,57,64,69)]
lev=dict(planet=.75,void=.32,cone=.45,family=.55,choice=.85,threads=.95,balloon=1.,equator=.55,ride=.7,triangle=.75,bend=.7,horizon=.85,wick=.7,loop=.8,galaxy=.8,milgrom=.5,data=.7,gap=.42,outro=1.05)
t=0;i=0
for s in tl['scenes']:
    k=max(1,round(s['d']/9.5));d=s['d']/k;g=lev[s['name']]
    for j in range(k):
        ch=CH[i%8] if s['name']!='void' else (38,50,57)
        if s['name']=='outro' and j==k-1: ch=(38,50,57,62,66,69)  # ends in the major
        for q,m in enumerate(ch):
            put(wet,s['t']+j*d-.8,pad(m,d,.25+.6*g,3.2,4.0).astype('f'),g*(.055 if q else .10),(-.6,.5,-.3,.35,.0,.4)[q])
        if g>.5:
            for u in range(3): put(wet,s['t']+(j+.12+u*.31)*d,bell(ch[2+(u*2+i)%(len(ch)-2)]+12).astype('f'),.035*g,rng.uniform(-.7,.7))
        i+=1
hits=[(at(1,'The planet'),.8),(at(4,'one flash'),.9),(at(9,'Pick the'),1.1),(at(11,'That is'),.9),(at(13,'it grows'),.6),(at(17,'it accelerates'),.8),(at(18,'fire the'),.7),(at(22,'That edge'),.8),(cu[25]['t']+cu[25]['d'],1.),(at(28,'A galaxy'),.6),(at(35,'it runs right'),.7),(cu[40]['t']+cu[40]['d']+1,1.1)]
for h,g in hits:
    put(wet,h,boom().astype('f'),.20*g);put(dry,h,boom().astype('f'),.13*g);put(wet,h-2.6,swell(2.6).astype('f'),.05*g,rng.uniform(-.4,.4))
# clocks: four tick rates in the ratio of xi, as in the picture
t0=at(8,'How fast');t1=sc['family']['t']+sc['family']['d']-.3
for R,pan in((.55,-.6),(1.,-.2),(1.5,.25),(2.05,.65)):
    p=1/R;tk=t0
    while tk<t1:
        x=np.arange(1400)/sr;c=np.sin(2*np.pi*(2100+350*R)*x)*np.exp(-x*420);put(dry,tk,c.astype('f'),.05,pan);put(wet,tk,c.astype('f'),.04,pan);tk+=p
# engine rumble
def rumble(a,b,g):
    L=int((b-a)*sr);x=sosfilt(butter(3,[28,110],'band',fs=sr,output='sos'),rng.standard_normal(L));u=np.linspace(0,1,L);put(dry,a,(x*np.minimum(1,u*8)*np.minimum(1,(1-u)*5)).astype('f'),g)
rumble(at(18,'fire the'),sc['triangle']['t']+sc['triangle']['d'],.35);rumble(cu[40]['t']+2,T-1,.35)
L=int(4.6*sr);tt=np.arange(L)/sr;ir=[sosfilt(butter(1,4200,fs=sr,output='sos'),rng.standard_normal(L))*np.exp(-tt*1.35)*np.minimum(1,tt/.02) for _ in(0,1)]
rev=np.stack([fftconvolve(wet[c],ir[c]/np.sqrt((ir[c]**2).sum()))[:n] for c in(0,1)])
mus=dry+wet*.45+rev*.9
mus=np.stack([sosfilt(butter(2,32,'high',fs=sr,output='sos'),m) for m in mus])
v=np.frombuffer(subprocess.run('ffmpeg -loglevel error -i audio/narration.ogg -ar 44100 -ac 1 -f f32le -'.split(),check=True,capture_output=True).stdout,'<f4').astype(float);v=np.pad(v,(0,max(0,n-len(v))))[:n]
vr=lambda x:np.sqrt((x**2).mean());act=np.abs(v)>.02;v*=.10/vr(v[act])
mus*=.055/vr(mus)
# duck under the voice
b=int(.05*sr);m=n//b;en=np.array([np.abs(v[q*b:(q+1)*b]).max()>.03 for q in range(m)]).astype(float);k=np.hanning(23);sm_=np.clip(np.convolve(np.convolve(en,np.ones(9),'same')>0,k/k.sum(),'same'),0,1);d=np.interp(np.arange(n)/b,np.arange(m)+.5,sm_);mus*=1-.55*d
vv=np.stack([v,v]);er=np.stack([fftconvolve(v,ir[c][:int(1.3*sr)]*np.exp(-tt[:int(1.3*sr)]*3))[:n] for c in(0,1)]);er*=vr(v)/vr(er)*.10
x=mus+vv+er;fo=np.ones(n);q=int(1.5*sr);fo[-q:]=np.linspace(1,0,q)**1.5;x*=fo;x=np.tanh(x*1.15)/1.15;x/=max(1,np.abs(x).max()/.97)
wavfile.write('audio/mix.wav',sr,(x.T*32767).astype('int16'))
print('voice rms',vr(v[act]),'music under voice',vr((mus*(d>.9)).sum(0))/2,'peak',np.abs(x).max(),'dur',n/sr)
