# original score + sound effects, 126 BPM, synthesized; mixed under the two voices
import json,subprocess,numpy as np
from scipy.signal import fftconvolve,butter,sosfilt
from scipy.io import wavfile
sr=44100;tl=json.load(open('timeline.json'));T=tl['total'];n=int(T*sr);rng=np.random.default_rng(11);SC={s['name']:s for s in tl['scenes']};CU=tl['cues']
def w(s,x):
    for c in CU:
        if c['scene']==s and x in c['text']:return c['t']+c['d']*c['text'].index(x)/len(c['text'])
    raise SystemExit((s,x))
hz=lambda m:440*2**((m-69)/12);B=60/126;BAR=4*B
bus={k:np.zeros((2,n)) for k in('dr','ba','mu','fx','wet')}
def put(b,t,x,g=1,pan=0):
    i=int(t*sr)
    if i<0:x=x[-i:];i=0
    if i>=n:return
    x=x[:n-i];bus[b][0,i:i+len(x)]+=x*g*np.sqrt(.5*(1-pan));bus[b][1,i:i+len(x)]+=x*g*np.sqrt(.5*(1+pan))
bp=lambda x,a,b,o=2:sosfilt(butter(o,[a,b],'band',fs=sr,output='sos'),x);lp=lambda x,a,o=2:sosfilt(butter(o,a,fs=sr,output='sos'),x);hp=lambda x,a,o=2:sosfilt(butter(o,a,'high',fs=sr,output='sos'),x)
tt=lambda d:np.arange(int(d*sr))/sr
t=tt(.42);KICK=np.sin(2*np.pi*np.cumsum(46+130*np.exp(-t*34))/sr)*np.exp(-t*9)*np.minimum(1,t/.002)
t=tt(.09);HAT=hp(rng.standard_normal(len(t)),7500)*np.exp(-t*60);OH=(lambda t:hp(rng.standard_normal(len(t)),6500)*np.exp(-t*16))(tt(.25))
t=tt(.3);CLAP=bp(rng.standard_normal(len(t)),900,5200)*(np.exp(-t*22)+.6*np.exp(-np.abs(t-.012)*300))
def saw(f,d,det=.004,h=24,br=1.2):
    t=tt(d);x=np.zeros(len(t))
    for q in(-det,det*.9,0):
        for k in range(1,h):
            if f*k*(1+q)>9000:break
            x+=np.sin(2*np.pi*f*k*(1+q)*t+k*q*900)/k**br
    return x/3
cache={}
def bass(m):
    if m not in cache:t=tt(B*.46);cache[m]=(lp(saw(hz(m),B*.46),520)+.8*np.sin(2*np.pi*hz(m)*t))*np.exp(-t*5)*np.minimum(1,t/.004)*np.minimum(1,(t[-1]-t)/.02)
    return cache[m]
pc={}
def pluck(m,b):
    k=(m,round(b,1))
    if k not in pc:t=tt(.5);x=saw(hz(m),.5,.003,16);pc[k]=(lp(x,900+4200*b)*np.exp(-t*8)+.3*np.sin(2*np.pi*hz(m)*t)*np.exp(-t*6))*np.minimum(1,t/.003)
    return pc[k]
def pad(m,d,b):
    x=lp(saw(hz(m),d+1.2,.005,14,1.35),500+2300*b);t=tt(d+1.2)[:len(x)];return x*np.clip(t/.5,0,1)*np.clip((d+1.2-t)/1.2,0,1)
def riser(d):
    x=rng.standard_normal(int(d*sr));u=np.linspace(0,1,len(x));o=np.zeros_like(x)
    for a,b,lo in((0,.4,400),(.3,.75,1200),(.6,1,3200)):o+=bp(x,lo,lo*2.6)*np.clip((u-a)*6,0,1)*np.clip((b+.12-u)*8,0,1)
    f=np.cumsum(120*2**(u*2.6))/sr;return (o+.25*np.sin(2*np.pi*f))*u**2.4*np.clip((1-u)*60,0,1)
def boom(f0=50,d=4.):
    t=tt(d);x=np.sin(2*np.pi*np.cumsum(f0*(.55+.9*np.exp(-t*7)))/sr)*np.exp(-t*1.3)+lp(rng.standard_normal(len(t)),300)*np.exp(-t*3.5)*1.6+bp(rng.standard_normal(len(t)),800,5000)*np.exp(-t*14)*.5;return np.tanh(x*1.2)*np.minimum(1,t/.003)
def whoosh(d):
    t=np.linspace(0,1,int(d*sr));return bp(rng.standard_normal(len(t)),350,3800)*np.exp(-((t-.6)/.2)**2)
def rumble(a,b,g):
    L=int((b-a)*sr);x=bp(rng.standard_normal(L),26,130,3);u=np.linspace(0,1,L);put('fx',a,x*np.minimum(1,u*(b-a)*3)*np.minimum(1,(1-u)*(b-a)*4),g)
def ping(m,g=.1,pan=0):
    pass
# energy per scene: kick, bass, arp, pad
E=dict(hole=(.55,.6,.6,.6),void=(0,0,.0,.0),cone=(.0,.55,.55,.5),lock=(.9,.9,.8,.8),fried=(.75,.8,.65,.45),bounce=(.8,.95,.8,.4),bang=(1,1,1,1),dark=(0,0,.12,.35),web=(.85,.8,.8,.8),gal=(.9,.9,.85,.8),data=(.8,.8,.6,.5),lift=(0,.35,.3,.3),hover=(.7,.95,.6,.6),fall=(0,0,.10,.4),eight=(.8,.8,.75,.7),worm=(.8,.85,.8,.6),bridge=(.9,1,.9,.7),loop=(.6,.7,.7,.8),end=(.5,.5,.6,.9))
PR=[(38,(62,65,69,74)),(34,(58,62,65,70)),(41,(60,65,69,72)),(36,(60,64,67,72))]
MUTE=[(w('void','Rule')-.2,SC['cone']['t']+2.2),(w('cone','flash')-.6,w('cone','flash')),(w('lock','Lock it')-.5,w('lock','Lock it')+.12),(w('fried','Boom')-.45,w('fried','Boom')),(w('bounce','Three'),SC['bang']['t']+.1),(w('fried','What does the k'),w('fried','It\'s a switch')),(w('data','So we')-.1,w('data','It\'s a clue')),(w('lift','Let go')-.2,w('lift','Engine on')+.25),(w('fall','cut the')+.6,SC['eight']['t']),(w('bridge','It\'s closing')+1.55,w('bridge','And the long')),(w('loop','Wait')-.1,w('loop','That\'s where')),(w('end','And the last'),w('end','So, you')+1.0)]
mu=lambda t:any(a<=t<b for a,b in MUTE)
def sat(t):
    c='hole'
    for s in tl['scenes']:
        if t>=s['t']-.02:c=s['name']
    return c
k=0
while k*B/4<T-2.5:
    t=k*B/4;s=sat(t);e=E[s];bar=int(t//BAR);root,ch=PR[bar%4];st=k%16;m=mu(t)
    if not m:
        if e[0] and st%4==0:put('dr',t,KICK,.95*e[0])
        if e[0]>.6 and st%2==0:put('dr',t,HAT,(.10 if st%4==2 else .055)*e[0],.25)
        if e[0]>.6 and st%2==1:put('dr',t,HAT,.03*e[0],-.3)
        if e[0]>.7 and st in(4,12):put('dr',t,CLAP,.22*e[0]);put('wet',t,CLAP,.10*e[0])
        if e[0]>.8 and st%4==2:put('dr',t,OH,.06)
        if e[1] and st%2==0:put('ba',t,bass(root+(12 if st in(6,14) else 0)),.42*e[1])
        if e[2]:
            a=ch[(st*3+bar)%4]+(12 if st%8 in(3,6) else 0)
            if (st*5+bar)%8!=0:br=.25+.75*e[2]*(.5+.5*np.sin(t*.35));put('mu',t,pluck(a,br),.12*e[2],.6*np.sin(k*1.7));put('wet',t,pluck(a,br),.08*e[2],-.6*np.sin(k*1.7))
    if st==0 and e[3]:
        for q,z in enumerate((root+12,)+ch):put('mu',t,pad(z,BAR,.2+.6*e[3]),.055*e[3]*(.35 if m else 1),(-.5,.5,-.25,.3,0)[q]);put('wet',t,pad(z,BAR,.3),.04*e[3],(.4,-.5,.3,-.2,0)[q])
    k+=1
HIT=[(w('hole','black hole'),.8),(SC['void']['t'],1.),(w('void','Stars'),.4),(w('void','Planets'),.45),(w('void','Gravity'),.5),(w('void','Gone'),.9),(w('void','There\'s space!'),.5),(w('cone','flash'),1.),(w('lock','Lock it')+.12,1.1),(w('lock','You made')+.35,1.),(w('lock','It fell'),.6),(w('fried','Boom'),1.),(w('fried','whole wave')+.2,.5),(w('fried','That\'s dark'),.9),(w('fried','breaks the'),.6),(w('fried','Empty space')+1,.5),(w('bounce','Three'),.8),(w('bounce','Two'),.9),(w('bounce','One.'),1.),(SC['bang']['t'],2.2),(w('bang','First second'),.6),(w('bang','Three minutes'),.6),(w('bang','Three hundred'),.6),(w('dark','First stars'),1.1),(w('web','it hits zero'),.9),(w('gal','Hold on')+.9,.9),(w('gal','They fly'),.7),(w('data','Alpha over two'),.8),(w('data','No!'),.7),(w('lift','Engine on')+.25,1.2),(w('hover','Same line'),.8),(w('hover','One formula'),.7),(w('fall','cut the')+.7,.9),(w('eight','Eight'),.8),(w('eight','Everything bursts'),.8),(w('eight','Now put'),.6),(w('eight','A universe made'),.7),(w('worm','A shortcut'),.6),(w('worm','Right through'),.8),(w('worm','Your old idea'),.7),(w('bridge','It\'s closing')+1.55,1.5),(w('loop','Two pi'),.7),(w('loop','That\'s the two pi')+.8,.9),(w('end','One choice'),.5),(w('end','One number'),.5),(w('end','An expanding'),.5),(w('end','a black hole'),.5),(w('end','and a door'),.5),(w('end','Still dark')+1.4,1.3)]
bo=[boom(f) for f in(50,56,44)]
for i,(h,g) in enumerate(HIT):put('fx',h,bo[i%3],.34*g);put('wet',h,bo[i%3],.16*g)
for h,d,g in[(SC['void']['t'],1.8,.5),(w('cone','flash'),1.0,.4),(w('lock','Lock it')+.12,1.6,.5),(w('lock','You made')+.35,1.3,.5),(w('fried','Boom'),1.5,.5),(SC['bang']['t'],3.2,1.),(w('dark','First stars'),1.4,.5),(w('gal','Hold on')+.9,1.2,.5),(w('data','Alpha over two'),1.,.35),(w('lift','Engine on')+.25,.7,.3),(w('hover','Same line'),1.,.35),(SC['eight']['t'],1.6,.6),(w('worm','Right through'),1.,.35),(w('bridge','It\'s closing')+1.55,2.6,.7),(w('loop','That\'s the two pi')+.8,.8,.35),(w('end','Still dark')+1.4,1.,.3)]:
    r=riser(d);put('fx',h-d,r,.42*g,rng.uniform(-.3,.3));put('wet',h-d,r,.14*g)
for h in[SC[s]['t'] for s in('cone','fried','bounce','web','gal','data','lift','hover','worm','bridge','loop','end')]:put('fx',h-.45,whoosh(.9),.20,rng.uniform(-.5,.5))
rumble(SC['bang']['t'],w('bang','Three hundred')+2,1.1);rumble(w('lift','Engine on')+.25,w('fall','cut the')+.72,.55);rumble(w('gal','Hold on')+.2,w('gal','See those'),.8);rumble(SC['bridge']['t'],w('bridge','It\'s closing')+1.7,.8);rumble(0,SC['void']['t'],.22)
# mug hits the deck
for dt,g in((.62,1),(.86,.45),(1.0,.25)):
    t=tt(.5);x=sum(a*np.sin(2*np.pi*f*t)*np.exp(-t*q) for f,a,q in((1130,1,14),(2310,.6,18),(3890,.4,26),(610,.5,20)))*np.minimum(1,t/.001);put('fx',w('lift','Engine on')+.25+dt,x,.10*g,-.2)
# heartbeat through the fall and before the bang
def heart(a,b,r):
    x=a
    while x<b:
        t=tt(.25)
        for d,g in((0,1),(.17,.7)):put('fx',x+d,np.sin(2*np.pi*(48+30*np.exp(-t*30))*t)*np.exp(-t*16),.55*g)
        x+=r
heart(w('fall','cut the')+1.4,SC['eight']['t']-.8,.62);heart(w('void','There\'s nothing')-.2,w('void','There\'s space!'),.7)
# relay clicks when the lock and switches move
for h in(w('lock','Lock it')+.12,w('fried','It\'s a switch'),w('fried','k is plus'),w('fried','Flip k'),w('fried','or minus one'),w('data','It\'s a clue')):
    t=tt(.06);put('fx',h,bp(rng.standard_normal(len(t)),1500,6000)*np.exp(-t*90),.5)
L=int(2.6*sr);q=np.arange(L)/sr;ir=[lp(rng.standard_normal(L),5200,1)*np.exp(-q*2.2)*np.minimum(1,q/.01) for _ in(0,1)];ir=[x/np.sqrt((x**2).sum()) for x in ir]
rev=np.stack([fftconvolve(bus['wet'][c],ir[c])[:n] for c in(0,1)])
# side-chain: music breathes with the kick
g=np.ones(n);k=0
env=1-.55*np.exp(-tt(.3)*13)
while k*B<T-2.5:
    t=k*B
    if E[sat(t)][0] and not mu(t):i=int(t*sr);g[i:i+len(env)]=np.minimum(g[i:i+len(env)],env[:max(0,n-i)][:len(g[i:i+len(env)])])
    k+=1
mus=(bus['ba']+bus['mu']+rev*.9)*g+bus['dr']*.85+bus['fx'];mus=np.stack([hp(m,30) for m in mus]);mus=np.tanh(mus*1.1)/1.1
v=np.frombuffer(subprocess.run('ffmpeg -loglevel error -i audio/narration.ogg -ar 44100 -ac 1 -f f32le -'.split(),check=True,capture_output=True).stdout,'<f4').astype(float)[:n];v=np.pad(v,(0,n-len(v)));v=hp(v,85)
pres=bp(v,2500,6500);v=v+.35*pres  # clearer consonants
a=np.abs(v)>.02;rms=lambda x:np.sqrt((x**2).mean());v*=.13/rms(v[a]);v=np.tanh(v*1.6)/1.6
b=int(.02*sr);m=n//b;en=np.array([np.abs(v[i*b:(i+1)*b]).max()>.03 for i in range(m)]).astype(float);ker=np.hanning(21);d=np.interp(np.arange(n)/b,np.arange(m)+.5,np.clip(np.convolve(np.convolve(en,np.ones(11),'same')>0,ker/ker.sum(),'same'),0,1))
mus*=.105/rms(mus);under=1-.66*d;mid=np.stack([bp(x,900,4500,1) for x in mus]);mus=(mus-.45*mid*d)*under
# voice placement: guide a touch left and close, you a touch right
pan=np.zeros(n)
for c in CU:pan[int((c['t']-.05)*sr):int((c['t']+c['d']+.1)*sr)]=-.10 if c['who']=='G' else .16
vv=np.stack([v*np.sqrt(1-pan),v*np.sqrt(1+pan)]);sm=ir[0][:int(.5*sr)]*np.exp(-q[:int(.5*sr)]*7);er=np.stack([fftconvolve(v,sm)[:n]]*2);er*=rms(v)/rms(er)*.07
x=mus+vv+er;fo=np.ones(n);z=int(1.2*sr);fo[-z:]=np.linspace(1,0,z)**1.4;x*=fo;x=np.tanh(x*1.2)/1.2;x/=max(1,np.abs(x).max()/.97);wavfile.write('audio/mix.wav',sr,(x.T*32767).astype('int16'))
act=d>.95;print('voice/music dB while speaking %.1f'%(20*np.log10(rms(vv[:,act])/rms(mus[:,act]))),'peak',np.abs(x).max(),'dur',n/sr)
