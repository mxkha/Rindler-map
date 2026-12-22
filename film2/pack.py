import numpy as np
from PIL import Image
r=np.random.default_rng(1)
for k in 'CLRTI':
    a=np.load(f'tex/ck_{k}.npy').astype(float);x=np.clip(a[...,:3],0,8)/8;x=np.cbrt(x)*255;Image.fromarray(np.clip(x+r.uniform(-.5,.5,x.shape)+.5,0,255).astype('uint8')).save(f'cabin/k{k}.png')
    if k=='C':Image.fromarray((a[...,3].clip(0,1)*255).round().astype('uint8')).save('cabin/kA.png');print(a.shape)
