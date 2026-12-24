from s3 import *
from astropy.io import fits
import numpy as np,time,sys
from concurrent.futures import ThreadPoolExecutor
base='mast/hlsp/jades/dr2/goods-s/images/hlsp_jades_jwst_nircam_goods-s-deep_%s_v2.0_drz.fits'
def hdr(k):
    b=rng('stpubdata',k,0,2880*20);off=0;out=[]
    for _ in range(4):
        h=fits.Header.fromstring(b[off:off+2880*8].decode('latin1').split('END'+' '*77)[0]+'END'+' '*77) if 0 else None
        # find END card
        e=off
        while b[e:e+80].rstrip()!=b'END':e+=80
        h=fits.Header.fromstring(b[off:e+80].decode('latin1'));ds=e+80;ds=-(-ds//2880)*2880;nx,ny=h.get('NAXIS1',0),h.get('NAXIS2',0)
        out.append((h,ds));
        if nx*ny>0 and h['NAXIS']>=2:return h,ds
        off=ds
h,ds=hdr(base%'f200w');print(repr(h)[:2500]);nx,ny=h['NAXIS1'],h['NAXIS2'];print(nx,ny,ds)
h.totextfile('data/jades.hdr',overwrite=True)
B=2
def band(f):
    k=base%f;h,ds=hdr(k);row=nx*4;R=256;out=np.zeros((ny//B,nx//B),np.float32)
    def one(y):
        n=min(R,ny-y);d=np.frombuffer(rng('stpubdata',k,ds+y*row,n*row),'>f4').reshape(n,nx).astype('f4');n=n//B*B;return y,np.nan_to_num(d[:n,:nx//B*B].reshape(n//B,B,nx//B,B).mean((1,3)))
    t=time.time()
    with ThreadPoolExecutor(10) as ex:
        for y,o in ex.map(one,range(0,ny,R)):
            out[y//B:y//B+len(o)]=o
    np.save(f'data/j_{f}.npy',out);print(f,out.shape,round(time.time()-t),'s',flush=True)
for f in sys.argv[1:]:band(f)
