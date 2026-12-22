# Prints every frame that changes far more than its neighbours. Expected: the flash at 41.8 s and the fades at scene changes.
import numpy as np
from PIL import Image
from multiprocessing import Pool
import glob;N=len(glob.glob('fr/*.jpg'))
def ld(i):
    im=Image.open(f'fr/{i:05d}.jpg');im.draft('L',(240,135));return np.asarray(im.convert('L').resize((240,135),Image.BOX),np.float32)[12:113]
def job(r):
    p=ld(max(0,r[0]-1));o=[]
    for i in range(*r):
        x=ld(i);o.append((i,float(np.abs(x-p).mean()),float(x.mean())));p=x
    return o
with Pool(4) as P:o=sum(P.map(job,[(a,min(N,a+400)) for a in range(0,N,400)]),[])
v=np.array([q[1] for q in o]);m=np.array([np.median(v[max(0,j-12):j+13]) for j in range(N)])
print('median',np.median(v));print([(round(j/24,2),round(v[j],1),round(m[j],1)) for j in range(N) if v[j]>2.2*m[j]+.5])
