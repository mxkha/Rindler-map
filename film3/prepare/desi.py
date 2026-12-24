from s3 import *
import fsspec,pyarrow.parquet as pq,numpy as np
_,K=ls('stpubdata','mast/public/desi/hats/desi_dr1_zcat/',None,3000);K=[k for k,s in K if k.endswith('.parquet') and '/dataset/Norder' in k]
fs=fsspec.filesystem('https')
f=pq.ParquetFile(fs.open('https://stpubdata.s3.amazonaws.com/'+K[0]));names=f.schema_arrow.names;print(len(K),len(names),[n for n in names if n.lower() in('ra','dec','z','zwarn','spectype','survey','program','zcat_primary','target_ra','target_dec','mean_fiber_ra','mean_fiber_dec','objtype','desi_target','flux_r')])
low={n.lower():n for n in names};C=[low[c] for c in('target_ra','target_dec','z','zwarn','spectype','zcat_primary') if c in low]
def one(k):
    t=pq.ParquetFile(fs.open('https://stpubdata.s3.amazonaws.com/'+k,block_size=8<<20)).read(columns=C).to_pandas();t.columns=[c.lower() for c in t.columns]
    q=(t.zwarn==0)&(t.z>.003)&(t.spectype.isin(['GALAXY','QSO',b'GALAXY',b'QSO']))
    if 'zcat_primary' in t:q&=t.zcat_primary.astype(bool)
    t=t[q];return np.c_[t.target_ra,t.target_dec,t.z,t.spectype.isin(['QSO',b'QSO'])].astype('f4')
with ThreadPoolExecutor(12) as ex:R=np.concatenate(list(ex.map(one,K)))
np.save('data/desi.npy',R);print(R.shape,R.min(0),R.max(0),np.percentile(R[:,2],[5,25,50,75,95]))
