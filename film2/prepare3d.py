import numpy as np
rng=np.random.default_rng(5)
n=128;f=np.fft.fftfreq(n)*n;K=np.sqrt(sum(a**2 for a in np.meshgrid(f,f,f,indexing='ij')));K[0,0,0]=1
def fb(b,s,kmin=1.5):
    z=np.fft.ifftn(np.fft.fftn(np.random.default_rng(s).standard_normal((n,)*3))*K**(-b)*(K>kmin)).real;return z/z.std()
def rank(z):
    s=np.sort(z.ravel()[::7]);return np.searchsorted(s,z.ravel()).reshape(z.shape)/len(s)
a=rank(fb(1.95,1));b=np.clip(1-np.abs(fb(2.05,2))/1.5,0,1)**1.7
np.stack([a*255,b*255],-1).clip(0,255).astype('uint8').tofile('tex/n3.bin')
# Zel'dovich displacement field: how gravity draws a smooth universe into a web
m=48;g=np.fft.fftfreq(m)*m;kx,ky,kz=np.meshgrid(g,g,g,indexing='ij');k2=kx**2+ky**2+kz**2;k2[0,0,0]=1;k=np.sqrt(k2)
P=k**1.0/(1+(k/3.)**2)**2.0*np.exp(-(k/9)**2);d=np.fft.fftn(rng.standard_normal((m,)*3))*np.sqrt(P);d[0,0,0]=0
psi=[np.fft.ifftn(1j*q/k2*d).real for q in(kx,ky,kz)];s=np.std(psi)
dl=np.fft.ifftn(d).real;dl/=dl.std()
q=np.stack(np.meshgrid(*[np.arange(m)]*3,indexing='ij'),-1).reshape(-1,3)/m*2-1;q+=rng.uniform(-.5,.5,q.shape)*2/m
D=np.stack([p.ravel() for p in psi],-1)/s*.085
x=(q+1.15*D)%2;ix=(x/2*56).astype(int)%56;H=np.zeros((56,)*3);np.add.at(H,tuple(ix.T),1)
from scipy.ndimage import gaussian_filter
H=gaussian_filter(H,.7,mode='wrap');dl=np.log(H[tuple(ix.T)]/H.mean());print('dens',np.percentile(dl,[5,50,95]));dl=dl*1.5-1.2
A=np.concatenate([q,rng.random((len(q),1)),D,dl.reshape(-1,1)],1).astype('<f4');rng.shuffle(A);A.tofile('tex/web.bin');print(A.shape)
