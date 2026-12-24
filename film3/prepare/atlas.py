# Webb/JADES: cut every well-measured galaxy out of the image with its own outline, keep its measured distance
from s3 import *
import numpy as np,json,time;from astropy.io import fits;from scipy.ndimage import gaussian_filter,binary_dilation;from scipy.integrate import quad;from PIL import Image
t0=time.time()
h=fits.open('data/jcat.fits',memmap=True);Z=h['PHOTOZ'].data;Q=h['SIZE'].data
z=np.asarray(Z['EAZY_z_a']);l,u=np.asarray(Z['EAZY_l68']),np.asarray(Z['EAZY_u68']);nf=np.asarray(Z['EAZY_nfilt']);npix=np.asarray(Q['NPIX_DET']);ID=np.asarray(Q['ID']);bb=np.stack([Q['BBOX_XMIN'],Q['BBOX_XMAX'],Q['BBOX_YMIN'],Q['BBOX_YMAX']],1)//2
fl=np.asarray(h['FLAG'].data['FLAG_ST']) if 'FLAG_ST' in h['FLAG'].columns.names else np.zeros(len(z));print([c for c in h['FLAG'].columns.names if 'F' not in c[:1] or 'FLAG_' in c][:12])
good=(z>.05)&(z<15)&((u-l)/(1+z)<.35)&(nf>=8)&(npix>60)&(fl!=1)&(np.asarray(h['FLAG'].data['FLAG_BS'])==0);print('good',good.sum(),'of',len(z),np.percentile(z[good],[5,50,95]))
# segmentation, every second pixel
k='mast/hlsp/jades/dr2/goods-s/images/hlsp_jades_jwst_nircam_goods-s-deep_segmentation_v2.0_drz.fits';b=rng('stpubdata',k,0,2880*40);off=0
while True:
    e=off
    while b[e:e+80].rstrip()!=b'END':e+=80
    H=fits.Header.fromstring(b[off:e+80].decode('latin1'));ds=-(-(e+80)//2880)*2880
    if H.get('NAXIS',0)==2:break
    off=ds
nx,ny=H['NAXIS1'],H['NAXIS2'];bp=H['BITPIX'];print('seg',nx,ny,bp);dt={32:'>i4',-32:'>f4',64:'>i8'}[bp];by=abs(bp)//8
def rows(y):
    n=min(400,ny-y);return y,np.frombuffer(rng('stpubdata',k,ds+y*nx*by,n*nx*by),dt).reshape(n,nx)[::2,::2].astype('i4')
seg=np.zeros((ny//2,nx//2),'i4')
with ThreadPoolExecutor(8) as ex:
    for y,o in ex.map(rows,range(0,ny,400)):o=o[:seg.shape[0]-y//2,:nx//2];seg[y//2:y//2+len(o)]=o
print('seg ok',time.time()-t0)
J={f:np.load(f'data/j_{f}.npy',mmap_mode='r') for f in('f090w','f150w','f200w','f277w','f444w')}
Om=.3111;H0=67.4;DH=299792.458/H0*3.2616e-3 # Gly
zz=np.linspace(0,16,4000);D=np.concatenate([[0],np.cumsum((1/np.sqrt(Om*(1+zz[1:])**3+1-Om)+1/np.sqrt(Om*(1+zz[:-1])**3+1-Om))/2*np.diff(zz))])*DH
eh=quad(lambda a:1/(a*a*np.sqrt(Om/a**3+1-Om)),1,np.inf)[0]*DH;print('event horizon today, Gly comoving',eh,'z',np.interp(eh,D,zz))
idx=np.where(good)[0];idx=idx[np.argsort(-npix[idx])]
A=np.zeros((8192,8192,3),'u1');x=y=rh=0;out=[];S=H.get('CD1_1');n=0;ch=0
def tone(c,k=130,q=6.):
    I=c.mean(-1);f=np.arcsinh(np.clip(I,0,None)*q*k)/np.maximum(I*q,1e-9)/np.arcsinh(k);o=c*f[...,None]*q;m=o.max(-1,keepdims=True);return np.clip(np.where(m>1,o/np.maximum(m,1e-9),o),0,1)
for i in idx:
    x0,x1,y0,y1=bb[i];pd=max(4,int(.18*max(x1-x0,y1-y0)));x0-=pd;y0-=pd;x1+=pd;y1+=pd
    if x0<0 or y0<0 or x1>=seg.shape[1] or y1>=seg.shape[0]:continue
    sg=seg[y0:y1,x0:x1];m=sg==ID[i]
    if m.sum()<12:continue
    c=[np.asarray(J[f][y0:y1,x0:x1]) for f in('f444w','f277w','f200w','f150w','f090w')]
    if min((v[m]==0).mean() for v in c)>.05 or max((v[m]==0).mean() for v in c)>.2:continue
    rgb=np.stack([(c[0]+c[1])*.5*1.04,(c[2]+c[3])*.5*.80,(c[4]*1.15+c[3]*.25)],-1);fx=np.array([max(v[m].sum(),1e-6) for v in c])
    if fx[4]>2.2*fx[2] or fx[2]>3.2*fx[1] or fx[3]>2.0*fx[2] or fx[2]>2.4*fx[3]:continue
    rgb=gaussian_filter(rgb,(.45,.45,0));other=(sg>0)&~m
    sf=gaussian_filter(binary_dilation(m,iterations=max(1,pd//3)).astype('f4'),max(1.,pd/3.2));sf*=1-gaussian_filter(other.astype('f4'),1.);bgd=np.median(rgb[(sg==0)],0) if (sg==0).sum()>20 else 0
    rgb=rgb-bgd;I0=rgb.mean(-1);pk=np.percentile(I0[m],99.2);l=I0[...,None];rgb=l+(rgb-l)*.86
    im=tone(rgb,18,float(np.clip(.95/max(pk,1e-4),.25,16)))*np.clip(sf*1.25-.12,0,1)[...,None]
    hh,ww=im.shape[:2];sc=1
    if max(hh,ww)>380:sc=380/max(hh,ww);im=np.asarray(Image.fromarray((im*255).astype('u1')).resize((int(ww*sc),int(hh*sc)),Image.LANCZOS))/255.;hh2,ww2=im.shape[:2]
    else:hh2,ww2=hh,ww
    if x+ww2+2>8192:x=0;y+=rh+2;rh=0
    if y+hh2+2>8192:break
    A[y:y+hh2,x:x+ww2]=(im*255).astype('u1');dd=float(np.interp(z[i],zz,D));out.append([(x0+x1)/2,(y0+y1)/2,ww,hh,x,y,ww2,hh2,round(float(z[i]),3),round(dd,3),float(im.max())]);x+=ww2+2;rh=max(rh,hh2);n+=1
Image.fromarray(A).save('film/atlas.jpg',quality=92,subsampling=0);json.dump(dict(eh=eh,sx=seg.shape[1],sy=seg.shape[0],g=out),open('film/jades.json','w'));o=np.array(out);print(n,'galaxies, atlas rows',y,'beyond horizon',(o[:,9]>eh).sum(),'max z',o[:,8].max(),time.time()-t0)

# drop the empty rows at the bottom and note the height
a=Image.open('film/atlas.jpg');J=json.load(open('film/jades.json'));m=max(g[5]+g[7] for g in J['g'])+4;m+=-m%16
if a.size[1]!=m:a.crop((0,0,8192,m)).save('film/atlas.jpg',quality=93,subsampling=0)
J['ah']=m;json.dump(J,open('film/jades.json','w'))
