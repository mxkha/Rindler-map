from s3 import *
import h5py,io,numpy as np
K=[]
for d,hs in((355,range(17,24)),(356,range(0,5))):
    for h in hs:K+=[k for k,_ in ls('noaa-goes19',f'GLM-L2-LCFA/2026/{d}/{h:02d}/')[1]]
def one(k):
    try:
        with h5py.File(io.BytesIO(S.get(f'https://noaa-goes19.s3.amazonaws.com/{k}',timeout=60).content)) as h:
            s=k.split('_s2026')[1];t0=(int(s[:3])-355)*86400+int(s[3:5])*3600+int(s[5:7])*60+int(s[7:9])
            def v(n):
                a=h[n];x=a[:].astype('f8');u=a.attrs.get('_Unsigned');
                if a.dtype==np.int16 and u is not None:x=a[:].view(np.uint16).astype('f8')
                return x*(a.attrs['scale_factor'][0] if 'scale_factor' in a.attrs else 1)+(a.attrs['add_offset'][0] if 'add_offset' in a.attrs else 0)
            return np.c_[t0+v('flash_time_offset_of_first_event'),v('flash_lat'),v('flash_lon'),v('flash_energy'),v('flash_area')]
    except Exception as e:print(k,e);return np.zeros((0,5))
with ThreadPoolExecutor(12) as ex:R=np.concatenate(list(ex.map(one,K)))
np.save('data/glm.npy',R);print(R.shape,R.min(0),R.max(0))
