# Hubble images of UGC 2885, the WMAP sky, the JADES distance catalogue (public archives, about 3.3 GB)
from s3 import *
import os
os.makedirs('data',exist_ok=True)
get('nasa-lambda','wmap/dr5/dfp/ilc/wmap_ilc_9yr_v5.fits','data/ilc.fits')
get('stpubdata','mast/hlsp/jades/dr2/goods-s/catalogs/hlsp_jades_jwst_nircam_goods-s-deep_photometry_v2.0_catalog.fits','data/jcat.fits')
for v in('05','06','07','08'):
    for f in('040','050','060'):get('stpubdata',f'hst/public/idne/idne{v}{f}/idne{v}{f}_drc.fits',f'data/u{v}{f}.fits');print(v,f,flush=True)
