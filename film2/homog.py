import json,numpy as np
Q=json.load(open('cabin/screens.json'));o=[]
for q in Q:
    A=[];b=[]
    for (x,y),(u,v) in zip(q,[(0,0),(1,0),(1,1),(0,1)]):
        A.append([x,y,1,0,0,0,-u*x,-u*y]);b.append(u);A.append([0,0,0,x,y,1,-v*x,-v*y]);b.append(v)
    h=np.append(np.linalg.solve(A,b),1).reshape(3,3);o.append(h.T.ravel().tolist())
json.dump(o,open('cabin/homog.json','w'))
