import numpy as np,json
R=np.load('data/desi.npy');rng=np.random.default_rng(3);Om=.3111;zz=np.linspace(0,7,6000);E=1/np.sqrt(Om*(1+zz)**3+1-Om);D=np.concatenate([[0],np.cumsum((E[1:]+E[:-1])/2*np.diff(zz))])*299792.458/67.4*3.2616e-3
d=np.interp(R[:,2],zz,D)
# keep the full local web, thin the far shells
p=np.clip(np.where(R[:,2]<.25,.33,np.where(R[:,2]<.6,.07,.028)),0,1);k=rng.random(len(R))<p;Q=R[k];d=d[k];a,b=np.radians(Q[:,0]),np.radians(Q[:,1])
o=np.c_[d*np.cos(b)*np.cos(a),d*np.cos(b)*np.sin(a),d*np.sin(b),Q[:,2]].astype('f4');rng.shuffle(o);print(len(R),len(o),(o[:,3]<.25).sum(),d.max());o.tofile('film/desi.bin')
g=np.load('data/glm.npy');print(g.shape,g[:,0].min()/3600,g[:,0].max()/3600)
g=g[np.argsort(g[:,0])];e=g[:,3];keep=(e>np.percentile(e,55));g=g[keep];g2=np.c_[g[:,0],g[:,1],g[:,2],np.clip(np.log10(g[:,3]/1e-14)/3+.35,.15,1.2)].astype('f4')
print(len(g2));sel=g2[::1];sel.tofile('film/glm.bin')
big=np.load('data/glm.npy');m=(big[:,0]>28*3600)&(big[:,0]<28.95*3600)&(abs(big[:,1])<20)&(abs(big[:,2]+68)<14);b=big[m];i=np.argsort(-b[:,3])[:6];print([(round(x[0]/3600,4),*np.round(x[1:3],2),x[3],x[4]/1e6) for x in b[i]])
