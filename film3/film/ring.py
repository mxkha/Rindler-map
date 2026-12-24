# the film's own frames, laid out for the last chapter
import sys,json,os;from PIL import Image;from concurrent.futures import ThreadPoolExecutor
RF,RR,NFR=41,7,16;TL=json.load(open('timeline.json'));end=TL['scenes'][13]['t'];fps=24;fake=len(sys.argv)>1;PV=fake and sys.argv[1]=='pv'
N=RF*RR;W,H=128,54;A=Image.new('RGB',(64*W,72*H));n_last=int(end*fps)-1
S=sorted([f for f in os.listdir('still') if f.endswith('.jpg') and float(f[:-4])<end],key=lambda f:float(f[:-4]))
def one(i):
    out=[]
    t0=2.5+(end-6)*i/(N-1)
    for j in range(NFR):
        p=('pv/%05d.jpg'%int(t0) if PV else 'still/'+S[int(i/N*len(S))]) if fake else f'fr/{int(t0*fps)+j*3:05d}.jpg'
        if fake and j:out.append(out[0]);continue
        out.append(Image.open(p).crop((0,94,1920,910)).resize((W,H),Image.LANCZOS))
    return i,out
with ThreadPoolExecutor(4) as ex:
    for i,o in ex.map(one,range(N)):
        for j,a in enumerate(o):k=i*NFR+j;A.paste(a,((k%64)*W,(k//64)*H))
A.save('ring.jpg',quality=92,subsampling=0);L=Image.open('pv/00550.jpg' if PV else 'still/'+S[-1] if fake else f'fr/{n_last:05d}.jpg').crop((0,94,1920,910));L.save('last.jpg',quality=95);print(N,A.size)
