# Which galaxy does each of the 2,693 published RAR points belong to? Match them to the mass models of the 153 galaxies
# that pass the published cuts (run after: assets.py sparc). Writes film/sparcg.json, brightest galaxy first.
import json,numpy as np
from scipy.optimize import linear_sum_assignment
from scipy.spatial.distance import cdist
rows=[]
for l in open('data/RAR.mrt'):
    try:v=[float(x) for x in l.split()]
    except ValueError:continue
    if len(v)==4:rows.append(v)
rar=np.array([[round(r[0],2),round(r[2],2)] for r in rows]);assert len(rar)==2693,len(rar)
gal=json.load(open('film/sparcg.json'));F=[(i,q) for i,(n,R) in enumerate(gal) for q in R];x=np.array([q[2:] for _,q in F])
D=cdist(rar,x)*1000;a,b=linear_sum_assignment(np.minimum(D,400));print('largest shift, dex',D[a,b].max()/1000)
keep={j:rar[i] for i,j in zip(a,b)};G={}
for l in open('data/SPARC_Lelli2016c.mrt'):
    p=l.split()
    if len(p)>=18 and p[1].isdigit():G[p[0]]=(float(p[5]),int(p[17]),float(p[7]))
by={n:[] for n,(i,q,_) in G.items() if i>=30 and q!=3}
for j,(i,q) in enumerate(F):
    if j in keep:by[gal[i][0]].append([q[0],q[1],float(keep[j][0]),float(keep[j][1])])
o=sorted(by.items(),key=lambda z:-G[z[0]][2]);print(len(o),'galaxies,',sum(len(v) for _,v in o),'points');json.dump(o,open('film/sparcg.json','w'))
