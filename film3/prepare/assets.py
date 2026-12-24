# image assets: Rubin's Galaxy, CMB sphere, stars, Webb atlas pieces
import numpy as np,json,sys;from PIL import Image;Image.MAX_IMAGE_PIXELS=None
from scipy.ndimage import gaussian_filter,median_filter,binary_dilation,uniform_filter
what=sys.argv[1]
def tone(r,g,b,k,q):
    I=(r+g+b)/3;f=np.arcsinh(np.clip(I,0,None)*q*k)/np.maximum(I*q,1e-9)/np.arcsinh(k);o=np.stack([r*f*q,g*f*q,b*f*q],-1);m=o.max(-1,keepdims=True);return np.clip(np.where(m>1,o/np.maximum(m,1e-9),o),0,1)
if what=='ugc':
    u=np.load('data/ugc.npy');N=u.shape[1];ok=np.isfinite(u).all(0)
    # fill the thin chip gaps from their neighbours; keep the outer edge of the mosaic
    out=[]
    for i in range(3):
        x=u[i];w=np.isfinite(x).astype('f4');z=np.nan_to_num(x);acc=z.copy();a=w.copy()
        for s in(3,8,20):
            n=gaussian_filter(z*w,s);d=gaussian_filter(w,s);m=(a<.5)&(d>.18);acc[m]=n[m]/d[m]+np.random.default_rng(i).normal(0,.0011,m.sum());a[m]=1
        # single pixels hit in one filter only (cosmic rays): compare with local median
        md=median_filter(acc,5);hot=(acc-md>.012+1.2*np.abs(md));acc[hot]=md[hot];acc[a<.5]=0;out.append(acc)
    R,G,B=out;f=lambda x:gaussian_filter(x,1.2)
    p=.5*(R+B*1.6);bad=(G-p>.02+.55*np.abs(p));bad=binary_dilation(bad,iterations=2);G[bad]=np.minimum(G,p*1.05)[bad]   # charge bleed in one filter
    p=G*.52;bad=(gaussian_filter(B-p,2)>.0011)&(gaussian_filter(G,3)<.006);bad=binary_dilation(gaussian_filter(bad.astype('f4'),4)>.55,iterations=5);B[bad]=p[bad]          # satellite trail
    for cx,cy,rx,ry in((543,298,17,20),(546,329,17,20),(571,395,12,15),(573,424,12,15),(606,357,12,16),(607,386,12,16),(648,452,14,30),(838,470,12,18),(840,505,12,18),(230,945,16,26),(232,972,16,26),(305,752,14,26),(110,830,14,30),(564,98,18,30),(630,165,14,30)):   # optical ghosts
        c=N/1300;y,x=np.ogrid[:N,:N];yy=N-1-y;q=((x-cx*c)/(rx*c))**2+((yy-cy*c)/(ry*c))**2
        y0,y1=int(N-(cy+2.6*ry)*c),int(N-(cy-2.6*ry)*c);x0,x1=int((cx-2.6*rx)*c),int((cx+2.6*rx)*c);y0=max(y0,0);x0=max(x0,0);q=q[y0:y1,x0:x1];ring=(q>1.25)&(q<3.2);inn=np.clip((1.3-q)*5,0,1)
        for z in out:
            t=z[y0:y1,x0:x1];w=ring.astype('f4');fill=gaussian_filter(np.minimum(t,np.median(t[ring])*3)*w,22)/np.maximum(gaussian_filter(w,22),1e-3);t[:]=t*(1-inn)+inn*(fill+np.random.default_rng(1).normal(0,.0009,t.shape))
    cov=(a>.5).astype('f4');cov=np.clip(gaussian_filter(cov,26)*2-1,0,1)
    c=N/1300;from scipy.ndimage import map_coordinates
    for (ax,ay),(bx,by_),wd in(((530,606),(642,496),4.2),((548,592),(562,576),6.),((908,522),(980,452),4.2)):   # charge overflow along the detector columns
        A=np.array([ax*c,N-1-ay*c]);Bp=np.array([bx*c,N-1-by_*c]);dv=Bp-A;ln=np.hypot(*dv);dv/=ln;nv=np.array([-dv[1],dv[0]]);x0,x1=int(min(A[0],Bp[0])-40),int(max(A[0],Bp[0])+40);y0,y1=int(min(A[1],Bp[1])-40),int(max(A[1],Bp[1])+40)
        yy,xx=np.mgrid[y0:y1,x0:x1].astype('f4');s_=(xx-A[0])*dv[0]+(yy-A[1])*dv[1];p_=(xx-A[0])*nv[0]+(yy-A[1])*nv[1]
        m_=np.clip((wd*c*1.0-np.abs(p_))/4+.5,0,1)*np.clip(s_/8,0,1)*np.clip((ln-s_)/8,0,1)
        for z in out:
            o1=map_coordinates(z,[yy-(p_-wd*c*1.9)*nv[1],xx-(p_-wd*c*1.9)*nv[0]],order=1);o2=map_coordinates(z,[yy-(p_+wd*c*1.9)*nv[1],xx-(p_+wd*c*1.9)*nv[0]],order=1);w_=np.clip(p_/(wd*c*1.9)*.5+.5,0,1);t=z[y0:y1,x0:x1];t[:]=t*(1-m_)+m_*(o1*w_+o2*(1-w_))
    for z in out:
        md=median_filter(z,9);dk=(z<md*.72-.0012)&(md>.006);dk=binary_dilation(dk);z[dk]=md[dk]
    r,g,b=[gaussian_filter(x,.7)-.0013 for x in out];
    r,g,b=r*1.,g*.78,b*1.75;L=(r+g+b)/3;cs=[gaussian_filter(median_filter(x[::2,::2],7),1.5) for x in(r,g,b)];l2=sum(cs)/3
    up=lambda z:np.repeat(np.repeat(z,2,0),2,1)[:N,:N]
    ch=[up(np.clip((x+.004)/(l2+.004),.35,2.2)) for x in cs];w=np.clip(L/.25,0,1)*0;wh=np.clip(gaussian_filter((binary_dilation(L>1.6,iterations=6)).astype('f4'),6)*1.3,0,1);r,g,b=[L*(gaussian_filter(q,1)*(1-wh)+wh*t_) for q,t_ in zip(ch,(1.06,1.,.94))]
    rgb=tone(r,g,b,70,2.7)
    l=rgb.mean(-1,keepdims=True);rgb=np.clip(l+(rgb-l)*1.12,0,1)
    # floor
    rgb=np.clip((rgb-.055)/(1-.055),0,1)**1.12;rgb*=cov[...,None]
    im=Image.fromarray((rgb*255).astype('u1')[::-1]);im.crop((552,552,N-552,N-552)).save('film/ugc.jpg',quality=93);print('ugc',im.size)
if what=='cmb':
    from astropy.io import fits;from astropy_healpix import HEALPix;import astropy.units as U
    h=fits.open('data/ilc.fits');d=h[1].data;print(h[1].columns.names,h[1].header.get('ORDERING'),h[1].header.get('COORDSYS'));T=np.asarray(d.field(0)).astype('f8').ravel();hp=HEALPix(512,'nested' if 'NEST' in h[1].header['ORDERING'] else 'ring')
    W=4096;lon=(np.arange(W)+.5)/W*360;lat=90-(np.arange(W//2)+.5)/(W//2)*180;o=np.zeros((W//2,W),'f4')
    for i in range(0,W//2,128):
        L,B=np.meshgrid(lon,lat[i:i+128]);o[i:i+128]=hp.interpolate_bilinear_lonlat(L*U.deg,B*U.deg,T)
    print(np.percentile(o,[1,50,99]));x=np.clip(o/.19*.5+.5,0,1)
    P=np.array([[0,6,18,52],[.22,24,58,128],[.40,96,140,190],[.5,206,204,190],[.62,240,186,112],[.8,214,96,34],[1,96,18,10]],float);c=np.stack([np.interp(x,P[:,0],P[:,i]) for i in(1,2,3)],-1);Image.fromarray(c.astype('u1')).save('film/cmb.jpg',quality=92)
if what=='stars':
    j=json.load(open('data/npm/x/d3-celestial-0.7.35/package/data/stars.14.json'))['features'];o=[]
    for f in j:
        ra,de=np.radians(f['geometry']['coordinates']);m=f['properties']['mag'];
        try:bv=float(f['properties']['bv'])
        except:bv=.6
        o.append((np.cos(de)*np.cos(ra),np.cos(de)*np.sin(ra),np.sin(de),m,bv))
    a=np.array(sorted(o,key=lambda x:x[3]),'f4');print(a.shape,a[:,3].min(),a[:,3].max(),(a[:,3]<6.5).sum());a.tofile('film/stars.bin')
if what=='sparc':
    import re
    G={}
    for l in open('data/SPARC_Lelli2016c.mrt'):
        p=l.split()
        if len(p)>=18 and re.match(r'^[A-Z]',p[0]) and p[1].lstrip('-').isdigit():
            try:G[p[0]]=(float(p[5]),int(p[17]))
            except:pass
    M={}
    for l in open('data/MassModels_Lelli2016c.mrt'):
        p=l.split()
        if len(p)==10 and p[0] in G:
            try:M.setdefault(p[0],[]).append([float(x) for x in p[1:]])
            except:pass
    kpc=3.0857e19;pts=[];gal=[]
    for n,L in M.items():
        inc,Q=G[n]
        if inc<30 or Q==3:continue
        rows=[]
        for D,R,V,e,vg,vd,vb,_,_ in L:
            if V<=0 or e/V>=.1:continue
            gb=(vg*abs(vg)+.5*vd*vd+.7*vb*vb)*1e6/(R*kpc);go=V*V*1e6/(R*kpc)
            if gb>0:rows.append((R,V,np.log10(gb),np.log10(go)))
        if rows:gal.append((n,rows))
    print(len(gal),sum(len(r) for _,r in gal));json.dump(gal,open('film/sparcg.json','w'))
