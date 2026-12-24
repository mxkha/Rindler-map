# build.py enc K | join | page
import json,math,subprocess as sp,sys,os,base64,io
from PIL import Image
F=24;tl=json.load(open('film/timeline.json'));N=int(tl['total']*F);T=[s['t'] for s in tl['scenes']]
fr=[0]+[math.ceil(T[i]*F) for i in range(1,14)]+[N] # credits stay with the last chapter
X=['-c:v','libx264','-preset','medium','-tune','film','-crf','21.5','-maxrate','5M','-bufsize','10M','-g','48','-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709']
def enc(i):
    a,b=fr[i],fr[i+1]
    sp.run(['ffmpeg','-y','-loglevel','error','-framerate','24','-start_number',str(a),'-i','film/fr/%05d.jpg','-frames:v',str(b-a),'-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-threads','2',*X,f'out/v{i}.mp4'],check=True)
    print(i,round(os.path.getsize(f'out/v{i}.mp4')/1e6,1),flush=True)
c=sys.argv[1]
if c=='enc':
    K=int(sys.argv[2]);[enc(i) for i in ([0,7,8,13],[1,4,9,12],[2,5,10],[3,6,11])[K]]
elif c=='join':
    open('out/cat.txt','w').write(''.join(f"file 'v{i}.mp4'\n" for i in range(14)))
    sp.run(['ffmpeg','-y','-loglevel','error','-f','concat','-safe','0','-i','out/cat.txt','-i','final.wav','-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','224k','-t',f'{N/F:.4f}','-movflags','+faststart','-metadata','title=The slice','out/the-slice-documentary.mp4'],check=True);print(os.path.getsize('out/the-slice-documentary.mp4')/1e6)
    for i in range(14):
        a=fr[i];d=(fr[i+1]-a)/F;sp.run(['ffmpeg','-y','-loglevel','error','-i',f'out/v{i}.mp4','-ss',f'{a/F:.5f}','-t',f'{d:.5f}','-i','final.wav','-map','0:v','-map','1:a','-c:v','copy','-af',f'afade=t=in:d=0.03,afade=t=out:st={d-.03:.4f}:d=0.03','-c:a','aac','-b:a','160k','-movflags','+faststart',f'out/web/p{i}.mp4'],check=True);print(i,round(os.path.getsize(f'out/web/p{i}.mp4')/1e6,1),end=' ')
elif c=='page':
    M=json.load(open('cards.json'));eq=json.load(open('film/eq.json'));SC=[]
    for i,s in enumerate(tl['scenes']):
        n,q,k,a,t=M[s['name']];SC.append(dict(t=round(s['t'],2),d=round(tl['scenes'][i+1]['t']-s['t'] if i<14 else tl['total']-s['t'],2),n=n,q=q,k=k,a=a))
        Image.open(f'film/fr/{int(t*F):05d}.jpg').crop((0,94,1920,910)).resize((640,272),Image.LANCZOS).save(f'out/web/s{i}.jpg',quality=85)
        for e in q:
            v=eq[e];v=v if isinstance(v,str) else v.get('src') or v.get('png') or v.get('d') or v.get('b64');im=Image.open(io.BytesIO(base64.b64decode(v.split(',')[-1])));im.resize((max(1,im.width*96//im.height),96),Image.LANCZOS).save(f'out/web/eq-{e}.png',optimize=True)
    Image.open(f'film/fr/{int(9.6*F):05d}.jpg').resize((1600,900),Image.LANCZOS).save('out/web/poster.jpg',quality=86)
    h=open('page.src.html').read().replace('/*PARTS*/',json.dumps([dict(f=f'web/p{i}.mp4',t=round(fr[i]/F,4)) for i in range(14)])).replace('/*SCENES*/',json.dumps(SC,ensure_ascii=False)).replace('/*TOTAL*/',f'{N/F:.3f}')
    open('out/index.html','w').write(h);print(len(h))
