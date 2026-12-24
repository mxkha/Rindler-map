import glob,os,re,subprocess,numpy as np
X=os.path.dirname(os.path.abspath(__file__))+'/data/npm/x/';sr=48000
N={'C':0,'Cs':1,'C#':1,'D':2,'Ds':3,'D#':3,'E':4,'F':5,'Fs':6,'F#':6,'G':7,'Gs':8,'G#':8,'A':9,'As':10,'A#':10,'B':11}
def load(p,ch=1):
    r=subprocess.run(['ffmpeg','-v','error','-i',p,'-ac',str(ch),'-ar',str(sr),'-f','f32le','-'],capture_output=True).stdout
    return np.frombuffer(r,'f4').reshape(-1,ch).T.astype('f4')
def f0(x):
    x=x.mean(0);i=int(.8*sr) if len(x)>2.2*sr else len(x)//3;w=x[i:i+32768];w=w*np.hanning(len(w));n=2**18;s=np.abs(np.fft.rfft(w,n));f=np.fft.rfftfreq(n,1/sr);return f,s
def cents(x,m):
    f,s=f0(x);h=440*2**((m-69)/12);best=[]
    for k in(1,2,3):
        q=(f>h*k*2**(-70/1200))&(f<h*k*2**(70/1200))
        if q.any():j=np.where(q)[0][s[q].argmax()];best.append((s[j],1200*np.log2(f[j]/(h*k))))
    return max(best)[1] if best else 0
def bank(files,ch=1):
    B={}
    for m,p in files:
        x=load(p,ch);e=np.abs(x).max(0);th=e.max()*.02;i=max(0,np.argmax(e>th)-200);j=len(e)-np.argmax(e[::-1]>e.max()*.004);x=x[:,i:j];B.setdefault(m,[]).append((x,cents(x,m)))
    return B
def tj(n):
    o=[]
    for p in sorted(glob.glob(X+f'tonejs-instrument-{n}-*/package/*.mp3')):
        q=re.match(r'([A-G]s?)(-?\d)( v2)?\.mp3',os.path.basename(p))
        if q and not q[3]:o.append((12*(int(q[2])+1)+N[q[1]],p))
    return o
def piano(v):
    o=[]
    for p in sorted(glob.glob(X+f'audio-samples-piano-mp3-velocity{v}-*/package/audio/*.mp3')):
        q=re.match(r'([A-G]#?)(\d)v',os.path.basename(p));o.append((12*(int(q[2])+1)+N[q[1]],p))
    return o
def horn(v):
    o=[]
    for p in sorted(glob.glob(X+f'minicut*/package/VSCO-2-CE/Brass/F Horn/sus/*_v{v}_1.wav')):
        q=re.search(r'sus_([A-G]#?)(\d)_',p);o.append((12*(int(q[2])+2)+N[q[1]],p))
    return o
if __name__=='__main__':
    import sys
    for n,f in(('cello',tj('cello')),('contrabass',tj('contrabass')),('violin',tj('violin')),('harp',tj('harp')),('horn2',horn(2))):
        B=bank(f);print(n,[(m,round(x.shape[1]/sr,1),round(c),round(float(20*np.log10(np.sqrt((x**2).mean())+1e-9)))) for m in sorted(B) for x,c in B[m]])
