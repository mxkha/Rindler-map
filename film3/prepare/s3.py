import requests,re,io
from concurrent.futures import ThreadPoolExecutor
S=requests.Session();ad=requests.adapters.HTTPAdapter(pool_maxsize=32,max_retries=3);S.mount('https://',ad)
def ls(b,p,delim='/',mx=5000):
    P,K,tok=[],[],None
    while True:
        q={'list-type':2,'prefix':p,'max-keys':1000}
        if delim:q['delimiter']=delim
        if tok:q['continuation-token']=tok
        t=S.get(f'https://{b}.s3.amazonaws.com/',params=q,timeout=60).text
        P+=re.findall(r'<CommonPrefixes><Prefix>([^<]+)',t);K+=[(a,int(s)) for a,s in re.findall(r'<Key>([^<]+)</Key>.*?<Size>(\d+)</Size>',t)]
        m=re.search(r'<NextContinuationToken>([^<]+)',t)
        if not m or len(K)+len(P)>=mx:return P,K
        tok=m[1]
def rng(b,k,a,n):return S.get(f'https://{b}.s3.amazonaws.com/{k}',headers={'Range':f'bytes={a}-{a+n-1}'},timeout=120).content
def cards(b,k,n=28800):
    t=rng(b,k,0,n).decode('latin1');d={}
    for i in range(0,len(t)-80,80):
        c=t[i:i+80]
        if c[8:10]=='= ' and c[:8].strip() not in d:d[c[:8].strip()]=c[10:].split(' /')[0].strip().strip("'").strip()
    return d
def get(b,k,f):
    import os
    if os.path.exists(f):return f
    size=int(S.head(f'https://{b}.s3.amazonaws.com/{k}').headers['Content-Length']);n=16<<20
    with ThreadPoolExecutor(8) as ex:
        with open(f+'.t','wb') as o:
            for x in ex.map(lambda a:rng(b,k,a,min(n,size-a)),range(0,size,n)):o.write(x)
    os.rename(f+'.t',f);return f
