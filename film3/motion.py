import sys,numpy as np;from PIL import Image;from concurrent.futures import ProcessPoolExecutor
a,b,d=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3] if len(sys.argv)>3 else 'film/fr'
def one(i):
    im=Image.open(f'{d}/{i:05d}.jpg');im.draft('L',(480,270));return np.asarray(im.convert('L').resize((240,135),Image.BILINEAR)).astype('f4')
if __name__=='__main__':
    with ProcessPoolExecutor(3) as ex:F=np.stack(list(ex.map(one,range(a,b),chunksize=32)))
    d1=np.abs(np.diff(F,axis=0)).mean((1,2));j=[];
    for i in range(1,len(d1)-1):
        # a one-frame jump that is much larger than its neighbours
        nb=np.median(d1[max(0,i-6):i+7]);
        if d1[i]>1.2 and d1[i]>4*nb+.3:j.append((round((a+i+1)/24,2),round(float(d1[i]),1),round(float(nb),2)))
    fl=[round((a+i+1)/24,2) for i in range(1,len(F)-1) if np.abs(F[i]-(F[i-1]+F[i+1])/2).mean()>1.0 and np.abs(F[i+1]-F[i-1]).mean()<.35*np.abs(F[i]-F[i-1]).mean()]
    m=F.mean((1,2));print('jumps',j);print('flicker',fl[:40]);print('brightest',round(float(m.max()),1),'at',round((a+int(m.argmax()))/24,2))
