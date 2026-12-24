from s3 import *
import h5py,numpy as np;from PIL import Image
P,K=ls('noaa-goes19','ABI-L2-CMIPF/2026/355/17/');k={b:[x for x,_ in K if 'M6'+b in x][0] for b in('C01','C02','C03')};print(k)
W,H=8192,1536;o={}
for b in k:
    f=get('noaa-goes19',k[b],f'data/{b}.nc')
    with h5py.File(f) as h:
        v=h['CMI'];n=v.shape[0];s=21696//n;c=n//2;hw,hh=W//2//s,H//2//s;a=v[c-hh:c+hh,c-hw:c+hw].astype('f4')*v.attrs['scale_factor'][0]+v.attrs['add_offset'][0]
    if s>1:a=np.asarray(Image.fromarray(a).resize((W,H),Image.BICUBIC))
    o[b]=np.clip(a,0,1.2);print(b,n,a.shape)
b,r,v=o['C01'],o['C02'],o['C03'];g=.45*r+.10*v+.45*b;hz=1.0
c=np.clip(np.stack([r-.012,(g-.032)*.99,(b-.062)*.98],-1),0,1);c=c**(1/2.1);c=np.clip((c-.10)/.90,0,1);l=c.mean(-1,keepdims=True);c=np.clip(l+(c-l)*1.32,0,1);c=c*c*(3-2*c)*.45+c*.55
im=Image.fromarray((c*255).astype('u1'));im.save('film/strip.jpg',quality=92)
