# motion scan: python3 check_motion.py FIRST LAST  -> frames that change far more than their neighbours, plus black/frozen runs
import numpy as np,os,sys
from PIL import Image
from multiprocessing import Pool
A,Z=int(sys.argv[1]),int(sys.argv[2])
def ld(i):
    im=Image.open(f'fr/{i:05d}.jpg');im.draft('L',(240,135));return np.asarray(im.convert('L').resize((240,135),Image.BOX),np.float32)
def job(r):
    p=ld(max(0,r[0]-1));o=[]
    for i in range(*r):
        x=ld(i);o.append((i,float(np.abs(x-p).mean()),float(x.mean())));p=x
    return o
if __name__=='__main__':
    with Pool(2) as P:o=sum(P.map(job,[(a,min(Z,a+200)) for a in range(A,Z,200)]),[])
    v=np.array([q[1] for q in o]);b=np.array([q[2] for q in o]);m=np.array([np.median(v[max(0,j-12):j+13]) for j in range(len(v))])
    print('jumps',[(round((A+j)/24,2),round(v[j],1),round(m[j],1)) for j in range(len(v)) if v[j]>3*m[j]+2]);print('dark',[round((A+j)/24,2) for j in range(len(v)) if b[j]<3][::12]);print('frozen',[round((A+j)/24,2) for j in range(1,len(v)) if v[j]<.02][::12])
