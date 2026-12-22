# Optional: re-record the narration and rewrite timeline.json. usage: narrate.py [speaker]
import sys,json,subprocess
import numpy as np,voice as tts
from script import S
sid=int(sys.argv[1]) if len(sys.argv)>1 else 9
t=tts.make(); cues=[]; T=2.5; sr=44100; pieces=[]
for i,(sc,cap,sp,gap) in enumerate(S):
    x,sr=tts.say(t,sp or cap,sid,0.97,16); x=np.array(x,dtype=np.float32)
    e=np.where(np.abs(x)>.008)[0]; x=x[max(0,e[0]-800):e[-1]+4000]; x*=.14/np.sqrt((x[np.abs(x)>.02]**2).mean())
    cues.append(dict(i=i,scene=sc,t=round(T,3),d=round(len(x)/sr,3),text=cap)); pieces.append((T,x)); T+=len(x)/sr+gap
    if i+1<len(S) and S[i+1][0]!=sc: T+=1.1
tot=T; out=np.zeros(int(tot*sr)+1,dtype=np.float32)
for a,x in pieces: k=int(a*sr); out[k:k+len(x)]+=x[:len(out)-k]
subprocess.run('ffmpeg -y -loglevel error -f f32le -ar 44100 -ac 1 -i - -c:a libopus -b:a 64k audio/narration.ogg'.split(),input=out.astype('<f4').tobytes(),check=True)
sc=[]
for c in cues:
    if not sc or sc[-1]['name']!=c['scene']: sc.append(dict(name=c['scene'],t=0 if not sc else round(c['t']-.9,3)))
for a,b in zip(sc,sc[1:]+[dict(t=tot)]): a['d']=round(b['t']-a['t'],3)
json.dump(dict(total=round(tot,3),cues=cues,scenes=sc),open('timeline.json','w'),indent=0,ensure_ascii=False)
print('total',tot); [print(s) for s in sc]
