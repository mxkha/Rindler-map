# usage: build.py parts [i..]|master|page
import json,math,subprocess as sp,sys,os,base64,io
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
F=24;tl=json.load(open('timeline.json'));N=int(tl['total']*F);T0={s['name']:s['t'] for s in tl['scenes']}
B=['cone','fried','bounce','bang','web','data','hover','fall','eight','worm','loop'];fr=[0]+[math.ceil(T0[b]*F) for b in B]+[N]
os.makedirs('web',exist_ok=True)
X=['-c:v','libx264','-preset','medium','-crf','22','-maxrate','6M','-bufsize','12M','-g','48','-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709']
def enc(i):
    a,b=fr[i],fr[i+1]
    sp.run(['ffmpeg','-y','-loglevel','error','-framerate','24','-start_number',str(a),'-i','fr/%05d.jpg','-frames:v',str(b-a),'-vf','hqdn3d=1.5:1.5:5:5,scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-threads','2',*X,f'web/v{i}.mp4'],check=True)
    d=(b-a)/F;sp.run(['ffmpeg','-y','-loglevel','error','-i',f'web/v{i}.mp4','-ss',f'{a/F:.5f}','-t',f'{d:.5f}','-i','audio/final.wav','-map','0:v','-map','1:a','-c:v','copy','-af',f'afade=t=in:d=0.03,afade=t=out:st={d-.03:.4f}:d=0.03','-c:a','aac','-b:a','160k','-movflags','+faststart',f'web/p{i}.mp4'],check=True)
    print(i,round(os.path.getsize(f'web/p{i}.mp4')/1e6,1),flush=True)
c=sys.argv[1]
if c=='parts':
    q=list(map(int,sys.argv[2:])) or range(len(fr)-1)
    with ThreadPoolExecutor(2) as ex:list(ex.map(enc,q))
elif c=='master':
    open('cat.txt','w').write(''.join(f"file 'web/v{i}.mp4'\n" for i in range(len(fr)-1)))
    sp.run(['ffmpeg','-y','-loglevel','error','-f','concat','-safe','0','-i','cat.txt','-i','audio/final.wav','-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart','inside-the-slice.mp4'],check=True);print(os.path.getsize('inside-the-slice.mp4')/1e6)
elif c=='page':
    M=json.load(open('cards.json'));eq=json.load(open('eq.json'));SC=[]
    for i,s in enumerate(tl['scenes']):
        n,q,k,a,t=M[s['name']];SC.append(dict(t=round(s['t'],2),d=round(s['d'],2),n=n,q=q,k=k,a=a))
        Image.open(f'fr/{int(t*F):05d}.jpg').resize((640,360),Image.LANCZOS).save(f'web/s{i}.jpg',quality=84)
        for e in q:
            v=eq[e];v=v if isinstance(v,str) else v.get('src') or v.get('png') or v.get('d') or v.get('b64');im=Image.open(io.BytesIO(base64.b64decode(v.split(',')[-1])));im.resize((max(1,im.width*96//im.height),96),Image.LANCZOS).save(f'web/eq-{e}.png',optimize=True)
    Image.open(f'fr/{int(6*F):05d}.jpg').resize((1600,900),Image.LANCZOS).save('web/poster.jpg',quality=86)
    h=open('page.src.html').read().replace('/*PARTS*/',json.dumps([dict(f=f'web/p{i}.mp4',t=round(fr[i]/F,4)) for i in range(len(fr)-1)])).replace('/*SCENES*/',json.dumps(SC,ensure_ascii=False)).replace('/*TOTAL*/',f'{N/F:.3f}')
    open('inside-the-slice.html','w').write(h);print(len(h),fr)
