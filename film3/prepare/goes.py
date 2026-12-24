# real Earth, 21 Dec 2026, GOES-19 full disc: reflectance of bands 1,2,3 + 13 (infrared), 2 km
from s3 import *
import h5py,numpy as np,sys,time,os
from PIL import Image
os.makedirs('data/goes',exist_ok=True)
def keys():
    K=[]
    for d,hs in((355,range(17,24)),(356,range(0,5))):
        for h in hs:K+=[k for k,_ in ls('noaa-goes19',f'ABI-L2-MCMIPF/2026/{d}/{h:02d}/')[1]]
    return K
def one(k):
    s=k.split('_s2026')[1][:7];f=f'data/goes/{s}.npz'
    if os.path.exists(f):return s
    raw=get('noaa-goes19',k,f'data/goes/{s}.nc')
    with h5py.File(raw) as h:
        o={}
        for b in('01','02','03','13'):
            v=h['CMI_C'+b];a=v[:];sc=v.attrs['scale_factor'][0];of=v.attrs['add_offset'][0];bad=a==v.attrs['_FillValue'][0]
            x=a.astype('f4')*sc+of;x[bad]=0 if b!='13' else 300
            x=x if b!='13' else np.clip((300-x)/110,0,1);o['b'+b]=(np.clip(x,0,1.2)/1.2*65535).astype('u2')
        g=h['goes_imager_projection'].attrs;meta=dict(lon=float(g['longitude_of_projection_origin'][0]),x0=float(h['x'].attrs['add_offset'][0]),dx=float(h['x'].attrs['scale_factor'][0]))
    np.savez(f,**o);os.remove(raw);print(s,meta,flush=True);return s
if __name__=='__main__':
    K=keys();print(len(K));t=time.time()
    with ThreadPoolExecutor(2) as ex:list(ex.map(one,K))
    print('done',time.time()-t)
