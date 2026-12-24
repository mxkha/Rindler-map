import sys,os,subprocess
from PIL import Image
ts=sys.argv[2:];w=int(sys.argv[1])
P=[subprocess.Popen(['node','render.js','still']+ts[k::3],stdout=subprocess.PIPE,text=True) for k in range(min(3,len(ts)))]
for p in P:
    for l in p.communicate()[0].splitlines():
        if 'ERR' in l or 'LOG' in l:print(l[:600])
im=[Image.open(f'still/{t}.jpg').crop((0,94,1920,1050)).resize((w,w*956//1920)) for t in ts if os.path.exists(f'still/{t}.jpg')];c=Image.new('RGB',((w+4)*3,(w*956//1920+4)*((len(im)+2)//3)),(60,60,60))
for i,a in enumerate(im):c.paste(a,((i%3)*(w+4),(i//3)*(w*956//1920+4)))
c.save('sh.jpg',quality=90)
