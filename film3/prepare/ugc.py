import numpy as np,warnings;warnings.filterwarnings('ignore')
from astropy.io import fits;from astropy.wcs import WCS;from scipy.ndimage import map_coordinates,median_filter
from concurrent.futures import ProcessPoolExecutor
RA,DE=58.2604,35.5905  # UGC 2885 centre (refined below)
S=.08;N=5200
def one(a):
    v,f=a;h=fits.open(f'data/u{v}{f}.fits');d=h['SCI'].data.astype('f4');w=WCS(h['SCI'].header)
    d=np.where(np.isfinite(d),d,0);good=(d!=0)
    d=d[:d.shape[0]//2*2,:d.shape[1]//2*2];g=good[:d.shape[0],:d.shape[1]].astype('f4')
    db=(d*g).reshape(d.shape[0]//2,2,-1,2).sum((1,3));gb=g.reshape(d.shape[0]//2,2,-1,2).sum((1,3));db=np.where(gb>2,db/np.maximum(gb,1),np.nan)
    sky=np.nanpercentile(db,8)
    t=WCS(naxis=2);t.wcs.crpix=[N/2,N/2];t.wcs.crval=[RA,DE];t.wcs.cdelt=[-S/3600,S/3600];t.wcs.ctype=['RA---TAN','DEC--TAN']
    out=np.full((N,N),np.nan,'f4');yy,xx=np.mgrid[0:N:8,0:N:8];ra,de=t.all_pix2world(xx.ravel(),yy.ravel(),0);px,py=w.all_world2pix(ra,de,0,quiet=True)
    from scipy.ndimage import zoom
    def up(q):
        q=q.reshape(yy.shape);i=np.arange(N)/8;return map_coordinates(q,np.meshgrid(i,i,indexing='ij'),order=1,mode='nearest').astype('f4')
    X=(up(px)-.5)/2;Y=(up(py)-.5)/2
    o=map_coordinates(np.nan_to_num(db-sky,nan=-9e3),[Y,X],order=1,cval=-9e3);o[o<-50]=np.nan
    return f,v,o.astype('f4'),float(sky)
if __name__=='__main__':
    J=[(v,f) for f in('040','050','060') for v in('05','06','07','08')]
    with ProcessPoolExecutor(3) as ex:R=list(ex.map(one,J))
    out=[]
    for f in('040','050','060'):
        st=np.stack([r[2] for r in R if r[0]==f]);print(f,[round(r[3],4) for r in R if r[0]==f],[round(float(np.isfinite(x).mean()),2) for x in st])
        out.append(np.nanmedian(st,0) if 0 else np.nanmean(st,0))
    np.save('data/ugc.npy',np.stack(out).astype('f4'));print('ok')
