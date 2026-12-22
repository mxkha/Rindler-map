# usage: build.py parts|page
import json,math,subprocess as sp,sys,os,shutil
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
F=24;tl=json.load(open('timeline.json'));N=int(tl['total']*F)
B=[s['t'] for s in tl['scenes'] if s['name'] in('family','threads','ride','horizon','wick','galaxy','data','gap')]
os.makedirs('web',exist_ok=True);fr=[0]+[math.ceil(t*F) for t in B]+[N]
def enc(i):
    a,b=fr[i],fr[i+1];d=(b-a)/F
    sp.run(['ffmpeg','-y','-loglevel','error','-framerate','24','-start_number',str(a),'-i','fr/%05d.jpg','-ss',f'{a/F:.5f}','-t',f'{d:.5f}','-i','audio/final.wav','-frames:v',str(b-a),'-vf','hqdn3d=1.5:1.5:5:5,scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-c:v','libx264','-threads','1','-preset','medium','-crf',CRF,'-maxrate','6M','-bufsize','12M','-g','48','-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709','-af',f'afade=t=in:d=0.12,afade=t=out:st={d-.15:.4f}:d=0.15','-c:a','aac','-b:a','160k','-movflags','+faststart',f'web/p{i}.mp4'],check=True)
CRF='22'
if sys.argv[1]=='parts':
    with ThreadPoolExecutor(4) as ex:list(ex.map(enc,range(len(fr)-1)))
    print([round(os.path.getsize(f'web/p{i}.mp4')/1e6,1) for i in range(len(fr)-1)])
else:
    M=dict(planet=('A real place, then everything is taken away',[],'',''),void=('Flat five-dimensional space',['metric5'],'choice','Flat five-dimensional line element'),cone=('One flash of light',['hyper'],'derived','X squared minus c squared T squared equals xi squared'),
    family=('Every surface at once, each with its own clock',['pre'],'derived','The line element written with xi and tau'),choice=("Rindler's choice: stay on one surface",['choice'],'choice','xi equals c squared over alpha, called L'),threads=('Galaxies carried upward by time',['flrw'],'derived','The line element of an expanding closed universe'),
    balloon=('A closed space that bounces, then grows',['b','Hinf'],'derived','Radius and late expansion rate'),equator=('Straight on the ground, bent from outside',[],'',''),ride=("The push nobody inside can feel",['a4','a5'],'derived','a4 is zero, a5 is alpha'),triangle=('Fire the engine: a right triangle',['pyth'],'derived','a5 squared equals a4 squared plus alpha squared'),
    bend=('The same number bends the surface',['K','Lam'],'derived','Bending and cosmological constant'),horizon=('A horizon, and its warmth',['kappa','temp'],'known physics, evaluated on the slice','Surface gravity and temperature'),wick=('Turn time imaginary, and the surface closes',['w1','w2'],'derived','A minus sign becomes a plus'),loop=('Radius or full circle: two accelerations',['beta'],'known physics','Loop length two pi L over c'),
    galaxy=("Vera Rubin's galaxies",['a0'],'measured','a zero is about 1.2 times ten to the minus ten'),milgrom=("Milgrom's idea about inertia",['inert','law'],'hypothesis, then its consequence','Inertia law and gravity law'),data=('The test: 2,693 real measurements',['cancel'],'derived from the hypothesis','The two pi cancels'),gap=('What is still open',[],'',''),outro=('One number, all the way through',['chain'],'derived','Chain of equal quantities ending in alpha'))
    ST=dict(planet=6,void=34,cone=54,family=74,choice=104,threads=118,balloon=136,equator=152,ride=171,triangle=188.5,bend=203,horizon=218,wick=250,loop=276,galaxy=296,milgrom=329.5,data=353.5,gap=383,outro=402)
    SC=[]
    for i,s in enumerate(tl['scenes']):
        n,q,k,a=M[s['name']];SC.append(dict(t=round(s['t'],2),d=round(s['d'],2),n=n,q=q,k=k,a=a))
        Image.open(f'fr/{int(ST[s["name"]]*F):05d}.jpg').crop((0,94,1920,910)).resize((640,272),Image.LANCZOS).save(f'web/s{i}.jpg',quality=84)
        for e in q:
            im=Image.open(f'eq/{e}.png');im.resize((max(1,im.width*96//im.height),96),Image.LANCZOS).save(f'web/eq-{e}.png',optimize=True)
    Image.open(f'fr/{int(7*F):05d}.jpg').resize((1600,900),Image.LANCZOS).save('web/poster.jpg',quality=86)
    h=open('page.src.html').read().replace('/*PARTS*/',json.dumps([dict(f=f'web/p{i}.mp4',t=round(fr[i]/F,4)) for i in range(len(fr)-1)])).replace('/*SCENES*/',json.dumps(SC,ensure_ascii=False)).replace('/*TOTAL*/',f'{N/F:.3f}')
    open('the-slice.html','w').write(h);print(len(h),sum(os.path.getsize('web/'+f) for f in os.listdir('web'))/1e6)
