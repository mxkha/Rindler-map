import numpy as np,json,subprocess,sys;from scipy.signal import sosfiltfilt,butter;from scipy.io import wavfile
sr=48000;m=np.load('mus.npy').astype('f8');v=np.load('voice.npy').astype('f8');sp=np.load('sp.npy').astype('f8');n=m.shape[1]
tl=json.load(open('film/timeline.json'));x=np.arange(n)/sr
# lift quiet passages only (slow, never the silences)
h=sr//20;N=n//h;e=np.sqrt((m[:,:N*h].reshape(2,N,h)**2).mean((0,2)))+1e-7;e=np.exp(sosfiltfilt(butter(1,.35,fs=20,output='sos'),np.log(e)));L=20*np.log10(e)
G=np.clip((-25-L)*.62,0,11)*np.clip((L+60)/12,0,1);G=sosfiltfilt(butter(1,.3,fs=20,output='sos'),G);m=m*10**(np.interp(x,(np.arange(N)+.5)/20,G)/20)
# under the voice: down 9 dB, and a gentle dip where speech lives
d=10**(-7.0*sp/20);mid=sosfiltfilt(butter(1,[900,3800],'band',fs=sr,output='sos'),m);m2=(m-.42*sp*mid)*d*1.05
vg=v*1.22;out=m2+vg[None]
r=lambda s,a,b:20*np.log10(np.sqrt((s[...,int(a*sr):int(b*sr)]**2).mean())+1e-9)
for q in range(3):
    ex=np.zeros(n)
    for c in tl['cues']:
        a,b=c['t'],c['t']+c['d'];k=r(vg,a,b)-r(m2,a,b)
        if k<12.5:ex[int((a-.12)*sr):int((b+.08)*sr)]=k-12.5
    h2=sr//50;e2=ex[::h2];e2=sosfiltfilt(butter(1,1.6,fs=50,output='sos'),e2);m2=m2*10**(np.interp(np.arange(n),np.arange(len(e2))*h2,e2)/20)
out=m2+vg[None];bad=[]
for i,c in enumerate(tl['cues']):
    a,b=c['t'],c['t']+c['d'];s=r(vg,a,b)-r(m2,a,b)
    if s<11.5:bad.append((i+1,round(s,1)))
print('voice over music under 11 dB in',bad)
pk=np.abs(out).max();print('peak',pk);out=np.tanh(out*.98/ max(1,pk/1.05))*1.0;out/=max(1,np.abs(out).max()/.89)
wavfile.write('mix.wav',sr,(out.T*32767).astype('i2'))
if len(sys.argv)>1:
    import matplotlib;matplotlib.use('Agg');import matplotlib.pyplot as plt
    f,ax=plt.subplots(4,1,figsize=(20,13));h=sr//4;N=n//h;R=lambda s:20*np.log10(np.sqrt((s[...,:N*h].reshape(*s.shape[:-1],N,h)**2).mean(-1)).max(0)+1e-6) if s.ndim>1 else 20*np.log10(np.sqrt((s[:N*h].reshape(N,h)**2).mean(-1))+1e-6)
    t=np.arange(N)/4;M,V=R(m2),R(vg)
    for k in(0,1):
        ax[k].plot(t,M,c='#c80');ax[k].plot(t,V,c='#48a',lw=.6);ax[k].set_ylim(-70,-8);ax[k].set_xlim(k*265,k*265+266);[ax[k].axvline(s['t'],c='k',lw=.5) for s in tl['scenes']];ax[k].grid(alpha=.3);ax[k].set_xticks(range(k*265,k*265+266,10))
    for k,(a,b) in enumerate(((290,312),(430,450))):
        s=m[:,int(a*sr):int(b*sr)].mean(0);ax[2+k].specgram(s,NFFT=8192,Fs=sr,noverlap=6144,xextent=(a,b),vmin=-130,vmax=-50);ax[2+k].set_ylim(50,1500);ax[2+k].set_xticks(range(a,b+1))
    plt.tight_layout();plt.savefig('mix.png',dpi=75)
    dd=np.abs(np.diff(m,axis=1)).max(0);j=np.argsort(dd)[-2000:];print('largest steps',sorted({round(q/sr,1) for q in j})[:20],dd.max())
