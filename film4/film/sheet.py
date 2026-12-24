import sys;from PIL import Image,ImageDraw
T=sys.argv[2:];n=int(sys.argv[1]);w=1860//n;h=int(w*.4973)
c=Image.new('RGB',(n*(w+4),((len(T)+n-1)//n)*(h+4)),(70,70,70))
for i,t in enumerate(T):
    im=Image.open(f'still/{t}.jpg').crop((0,125,1920,1080)).resize((w,h));ImageDraw.Draw(im).text((4,2),t,fill=(120,255,120));c.paste(im,((i%n)*(w+4),(i//n)*(h+4)))
c.save('sh.jpg',quality=90)
