import sys,json,subprocess,os,numpy as np
from concurrent.futures import ThreadPoolExecutor
os.chdir(os.path.dirname(os.path.abspath(__file__)))
from script import S,K,CREDITS
import voice as tts
t=tts.make();sr=44100;T=0;cues=[];sc=[];P=[]
for name,lead,L in S:
    s0=T;T+=lead
    for cap,sp,gap in L:
        txt=K(cap) if sp==1 else (sp or cap)
        x,sr=tts.say(t,txt,9,.98,16);x=np.array(x,np.float32);e=np.where(np.abs(x)>.008)[0];x=x[max(0,e[0]-800):e[-1]+4000];x*=.14/np.sqrt((x[np.abs(x)>.02]**2).mean())
        cues.append(dict(i=len(cues),scene=name,t=round(T,3),d=round(len(x)/sr,3),text=cap));P.append((T,x));T+=len(x)/sr+gap
    if name=='credits':T+=CREDITS
    sc.append(dict(name=name,t=round(s0,3),d=round(T-s0,3)))
o=np.zeros(int(T*sr)+1,np.float32)
for a,x in P:k=int(a*sr);o[k:k+len(x)]+=x[:len(o)-k]
subprocess.run('ffmpeg -y -loglevel error -f f32le -ar 44100 -ac 1 -i - -c:a libvorbis -q:a 7 audio/narration.ogg'.split(),input=o.astype('<f4').tobytes(),check=True)
json.dump(dict(total=round(T,3),cues=cues,scenes=sc),open('timeline.json','w'),indent=0,ensure_ascii=False);print(T);[print(s) for s in sc]
