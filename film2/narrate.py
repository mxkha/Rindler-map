# Optional: re-record the two voices and rewrite timeline.json (needs sherpa-onnx; see ../film/voice.py)
import sys,json,subprocess;sys.path[:0]=['../film','.']
import numpy as np,voice as tts
from script import S
t=tts.make();sr=44100;V=dict(G=(5,1.13),Y=(1,1.10));T=1.6;cues=[];P=[]
JUMP=dict(void=.5,cone=.0,lock=.0,fried=.5,bounce=.4,bang=.3,dark=.0,web=.2,gal=.5,data=.4,lift=.5,hover=.5,fall=.3,eight=.5,worm=.5,bridge=.3,loop=.5,end=.6)
for i,(sc,w,cap,sp,gap) in enumerate(S):
    sid,spd=V[w];x,_=tts.say(t,sp or cap,sid,spd,16);x=np.array(x,np.float32);e=np.where(np.abs(x)>.008)[0];x=x[max(0,e[0]-300):e[-1]+2600];x*=.14/np.sqrt((x[np.abs(x)>.02]**2).mean())
    if i and S[i-1][0]!=sc:T+=JUMP[sc]
    cues.append(dict(i=i,scene=sc,who=w,t=round(T,3),d=round(len(x)/sr,3),text=cap));P.append((T,x));T+=len(x)/sr+gap
out=np.zeros(int(T*sr)+1,np.float32)
for a,x in P:k=int(a*sr);out[k:k+len(x)]+=x[:len(out)-k]
subprocess.run('ffmpeg -y -loglevel error -f f32le -ar 44100 -ac 1 -i - -c:a libopus -b:a 64k audio/narration.ogg'.split(),input=out.astype('<f4').tobytes(),check=True);sc=[]
for c in cues:
    if not sc or sc[-1]['name']!=c['scene']:sc.append(dict(name=c['scene'],t=0 if not sc else round(c['t']-.45*max(.35,JUMP[c['scene']]+.2),3)))
for a,b in zip(sc,sc[1:]+[dict(t=T)]):a['d']=round(b['t']-a['t'],3)
json.dump(dict(total=round(T,3),cues=cues,scenes=sc),open('timeline.json','w'),indent=0,ensure_ascii=False);print('total',T);print([(s['name'],round(s['t'],1),round(s['d'],1)) for s in sc])
