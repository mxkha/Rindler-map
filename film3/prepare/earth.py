import numpy as np,glob,os,sys;from PIL import Image;from concurrent.futures import ProcessPoolExecutor
os.makedirs('film/earth',exist_ok=True)
def one(f):
    n=os.path.basename(f)[:-4];d=np.load(f);b,r,v=[d[k].astype('f4')/65535*1.2 for k in('b01','b02','b03')];g=.45*r+.10*v+.45*b
    N=5424;y,x=np.mgrid[0:N,0:N].astype('f4');q=np.sqrt((x-N/2)**2+(y-N/2)**2)/(N/2);air=1/np.sqrt(np.clip(1-(q/1.0)**2,.035,1))   # longer path through air towards the limb
    lit=np.clip((r+b)/.25,0,1);hz=np.clip(air**.55,1,3.2)*lit
    r2,g2,b2=r-.012*hz,g-.032*hz,b-.062*hz
    c=np.clip(np.stack([r2,g2*.99,b2*.98],-1),0,1);c=c**(1/2.1);c=np.clip((c-.10)/.90,0,1);l=c.mean(-1,keepdims=True);c=np.clip(l+(c-l)*1.32,0,1);c=c*c*(3-2*c)*.45+c*.55
    c[q>1.0]=0
    im=Image.fromarray((c*255).astype('u1'));im.save(f'film/earth/{n}.jpg',quality=88);Image.open(f'film/earth/{n}.jpg').resize((2712,2712),Image.LANCZOS).save(f'film/earth/{n}h.jpg',quality=90)
    ir=np.clip((d['b13'].astype('f4')/65535*1.2)[::2,::2]*1.35-.22,0,1);Image.fromarray((ir*255).astype('u1')).save(f'film/earth/{n}i.jpg',quality=86);return n
def repair():
    # two frames came down with missing rows: fill them from the frames before and after
    from scipy.ndimage import binary_dilation
    A,B=[dict(np.load(f'data/goes/{n}.npz')) for n in('3551820','3551850')]
    for n,w in(('3551830',1/3),('3551840',2/3)):
        d=dict(np.load(f'data/goes/{n}.npz'))
        for k in('b01','b02','b03'):
            m=binary_dilation((A[k]>0)&(B[k]>0)&(d[k]==0),iterations=2);d[k]=np.where(m,A[k].astype('f4')*(1-w)+B[k].astype('f4')*w,d[k]).astype('u2')
        np.savez(f'data/goes/{n}.npz',**d)
if __name__=='__main__':
    repair()
    F=sorted(glob.glob('data/goes/*.npz'))
    with ProcessPoolExecutor(4) as ex:print(len(list(ex.map(one,F))))
