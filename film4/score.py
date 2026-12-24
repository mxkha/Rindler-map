# Score for "The hill". Alma has a tune (violin), Leo has a tune (cello). Each is half of one piece. They sound together only once Leo is in the car.
import sys
sys.path.insert(0,'../film3')
src=open('../film3/score.py').read();exec(src[:src.index('# ---- 1 the world')])
Q={c['id']:c for c in cu};a_=lambda i:Q[i]['t'];b_=lambda i:Q[i]['t']+Q[i]['d'];E={s['name']:s['t']+s['d'] for s in tl['scenes']}
def aw(i,w):c=Q[i];return c['t']+c['d']*c['text'].index(w)/len(c['text'])
P0=['F','C','Dm','Bb'];
ALMA=[(72,1),(76,1),(77,2),(76,1),(72,1),(67,2),(69,1),(72,1),(77,2),(74,1.5),(72,.5),(69,2)]
LEO=[(53,2),(57,2),(55,2),(52,2),(50,1),(53,1),(57,2),(58,2),(53,2)]
def tune(M,t,bt,g,f,bars=4,sh=0):
    b=0
    for m,q in M:
        if b>=bars*4-1e-6:break
        f(m+sh,t,q*bt,g);t+=q*bt;b+=q
    return t
vio=lambda m,t,d,g:solo(m,t,d*1.02,g,.16,.5,.18)
cel=lambda m,t,d,g:cello(m,t,d*1.02,g,.10,.4,-.2)
hrp=lambda m,t,d,g:harp(m,t,g,.15)
pn=lambda m,t,d,g:pno(m,t,g,0,6)
def bed(t0,t1,chs,st,g,horn=0,hi=1,ba=.4,n_=2):
    t=t0;i=0
    while t<t1-.4:
        d=min(st,t1-t);c=chs[i%len(chs)];chord(c,t-.1,d+.35,g,1.1,1.5,horn=horn,hi=hi,n_=n_)
        if ba:bass(CH[c][0][0],t,ba)
        t+=st;i+=1
def tip(t0,t1,st,g,seq=(41,48,45,48,43,50,45,48)):# tiptoe: somebody imaginary, pushing
    t=t0;i=0
    while t<t1:harp(seq[i%len(seq)],t,g*(1.1 if i%2==0 else .8),-.25+.1*(i%3));i+=1;t+=st
def waltz(c,t0,t1,st,g):
    L,H=CH[c];i=0;t=t0
    while t<t1-.02:
        m=[L[1],H[1],H[2]][i%3];harp(m+(12 if i%6>2 and i%3 else 0),t,g*(1.15 if i%3==0 else .75),-.2+.2*(i%3));i+=1;t+=st
# 1 the line
pno(69,1.4,.42);pno(81,3.2,.22);strn(69,2.6,10.5,.34,2.5,2,2);pno(65,4.6,.26);chord('Bb',7.9,3.2,.30,1.5,1.5);chord('C',10.9,3.0,.34,1.4,1.3)
t=b_('a3')+1.35;chord('F',t,5.6,.92,.9,2.2,n_=3,horn=.8);bass(29,t,.75);tune(ALMA,t+.5,.62,.62,hrp,1.75)
# 2 the drive, the hill
s=S['night'];b4,b5,b6=a_('b4'),a_('b5'),a_('b6')
bed(s+.2,b4-.2,P0,3.9,.46,horn=.3);t=s+.2
for i in range(5):
    c=P0[i%4]
    if t<b4-.6:arp(c,t,min(t+3.9,b4-.3),.325,.46)
    t+=3.9
tune(ALMA,s+.4,.68,.50,vio,1);tune(LEO,a_('b3')+.2,.9,.8,cel,2)
strn(69,b4-.4,b5-b4+.6,.40,1.2,.8,2);strn(62,b4+.6,b5-b4-.6,.3,1.2,.8,2);pno(57,b4+1.4,.3);pno(64,aw('b4','Nobody'),.3)
bass(38,b5+.95,.8);bass(26,b5+.95,.7);chord('Dm',b5+.9,3.2,.55,.3,1.0);arp('Dm',b5+1.0,b6-.5,lambda x:max(.17,.44-(x-b5)*.09),.42,cres=.4);strn(81,b6-.4,5.6,.30,.8,2.2,2);strn(69,b6-.4,5.6,.34,.8,2.2,2)
# 3 orbits: a slow waltz, because everything here goes round
c5,c9,c12=a_('c5')-.35,a_('c9')-.35,a_('c12')-.35;t=S['orbit']+.4
for c in('F','Dm','Bb','C','F','Bb'):
    d=(c5-S['orbit']-.4)/6;waltz(c,t,t+d,d/6,.50);chord(c,t-.1,d+.3,.36,1,1.4,hi=.8);t+=d
br=aw('c8','the moon will')+.9
x=c5+.2;i=0
while x<br-.05:# faster and closer
    u=(x-c5)/(br-c5);st=.42*(1-u)+.14*u;H=CH['Dm'][1] if u<.45 else CH['As'][1] if u<.8 else CH['A7'][1];harp([H[0]-12,H[1],H[2]][i%3],x,.46+.30*u,-.2+.2*(i%3));i+=1;x+=st
for j,(m,q) in enumerate(((50,0),(52,.25),(53,.45),(55,.62),(57,.75),(58,.86),(61,.94))):strn(m,c5+1+(br-c5-1)*q,(br-c5-1)*(1-q)+.1,.30+.05*j,.8,.15,2)
for m in(26,33,38):pno(m,br,.95,0,9,True)
chord('Dm',br,4.6,.62,.06,2.4,horn=.6)
for i in range(26):harp([86,81,77,74,69,65,62,57][i%8]-(0 if i<16 else 0),br+.10+i*.06+.0035*i*i,.55*(1-i/34),-.6+.05*i)
bed(c9+.1,c12-.3,('F','Am','Bb','Am'),3.7,.34,hi=.8,ba=.25)
x=c9+.4
for i,(m,q) in enumerate(ALMA[:9]):pno(m,x,.46*(1-i/13),.2);x+=q*(.44+.085*i)# a tune that slips away
bed(c12+.1,E['orbit']-.2,('Bb','F','C','F'),3.35,.56,horn=.6);waltz('Bb',c12+.2,c12+3.4,.52,.42);waltz('F',c12+3.5,c12+6.8,.52,.42);pno(69,a_('c13')+.1,.4);pno(77,b_('c13')+.3,.36)
# 4 the car, inside and outside
d2,d4,d5,d6=a_('d2'),a_('d4'),a_('d5'),a_('d6');strn(69,S['car']+.2,d2-S['car']+1,.34,.8,1.4,2);arp('Dm',d2-.2,d2+4.6,lambda x:max(.2,.42-(x-d2)*.045),.50,cres=.3);chord('Dm',d2-.2,5,.40);chord('Bb',d2+4.7,3.6,.40);arp('Bb',d2+4.7,d4-.6,.21,.42);bass(38,d2,.5);bass(34,d2+4.7,.5)
tip(d4-.5,d5-.3,.30,.80);bed(d5-.3,d6-.35,('F','C'),3.75,.66,horn=.7,ba=.55);arp('F',d5-.2,d5+3.4,.29,.46);arp('C',d5+3.5,d6-.4,.29,.46);tune(ALMA,aw('d5',"It's just"),.62,.46,vio,1)
tip(d6-.25,d6+3.3,.30,.72);chord('F',d6+3.4,3.2,.52);chord('Bb',d6+6.5,3.0,.50);arp('F',d6+3.4,d6+6.4,.29,.42);bass(41,d6+3.4,.45);bass(34,d6+6.5,.45)
# 5 dark energy
e2,e3,e5=a_('e2')-.5,a_('e3'),a_('e5');chord('F',S['push']+.2,4.6,.44,1,1.4);pno(65,S['push']+.5,.36);pno(69,S['push']+1.5,.36);pno(72,S['push']+2.6,.36)
bed(e2,e3+1.6,('Dh','Bb','F'),3.4,.64,horn=.6,ba=.5);strn(81,e2+.4,7,.24,1.5,2,2);tip(aw('e3','So whoever')-.1,aw('e5','This one')-.2,.36,.66,(38,45,41,45,34,41,38,41));strn(57,aw('e3','dark')-.2,8.4,.34,1.4,1.5,2);chord('Am',aw('e5','This one')-.2,4.2,.62,.5,2);bass(33,aw('e5','This one')-.1,.6)
# 6 outside
f1,f2,f3,f4,f5,f7,f8,f9,f10=[a_(k) for k in('f1','f2','f3','f4','f5','f7','f8','f9','f10')]
bed(S['outside']+.2,f3-.6,('F','C','Bb','C'),3.3,.42,horn=.2);strn(81,f3-.4,6.4,.22,1.5,1.5,2);strn(69,f3,6.2,.24,1.5,1.5,2);pno(57,f3+.2,.26)
i=0;x=f4+.2
for m in(53,57,60,65,69,72,77,81,84,81,77,72,69,65,60,57,53):harp(m,x,.5,-.5+.06*i);i+=1;x+=(b_('f4')+.4-f4)/17
bd=aw('f5','time bends');chord('Bb',f5+.2,bd-f5+.2,.36);strn(53,bd-1,2.6,.4,1.2,.3,2);strn(58,bd-.2,2,.44,1,.3,2)
chord('F',aw('f5','into this')+.1,4.8,1.0,.5,2.2,n_=3,horn=1.0,top=81);bass(29,aw('f5','into this')+.1,.85);arp('F',aw('f5','into this')+.4,f7-.8,.27,.46,sh=0)
pno(69,f7+.4,.34);strn(69,f7-.5,f8-f7+.7,.34,1,.6,2);arp('Dm',f8+.1,f8+3.4,lambda x:max(.2,.46-(x-f8)*.08),.52,cres=.4);chord('Dm',f8,3.5,.46);chord('C',f8+3.4,3.4,.56,horn=.5);arp('C',f8+3.5,f9-.2,.2,.52);bass(38,f8,.5);bass(36,f8+3.4,.5)
tune(LEO,f9+.2,.54,.62,cel,4);tune(LEO,f9+.2,.54,.36,pn,4,24);bed(f9,f10-.2,P0,2.16,.40,ba=0);chord('F',f10-.1,4.4,.66,.7,2,horn=.6);bass(41,f10,.55)
# 7 letters
g1,g2,g3,g4,g5,g6=[a_(k) for k in('g1','g2','g3','g4','g5','g6')]
for c,x,d in(('Bb',g1-.4,g2-g1+.6),('F',g2,3.4),('C',g2+3.4,g3-g2-3.2),('Dm',g3,3.2),('Bb',g4,4.0),('F',g4+4,4.),('C',g4+7.8,3.0)):chord(c,x,d,.38,1.2,1.5);bass(CH[c][0][0],x+.1,.34)
for m,x in((53,g2),(65,g2+.02),(72,g3),(76,g3+.02),(72,g3+1.4),(77,aw('g4','It pushes')),(81,aw('g4','a five'))):pno(m,x,.40)
tip(g5-.3,g6-.5,.40,.70,(41,48,45,48,38,45,41,45));rt=lambda x:.17+.6*(1-np.tanh(max(0,x-g6-.5)*.52));arp('F',g6+.4,E['letters']-.6,rt,.50);bed(g6-.2,E['letters']-.2,('F','C','F'),3.3,.48,horn=.4)
# 8 the torch: one note leaves with each flash, one answers when it arrives
h1,h2,h3,h4,h5,h6,h7,h8=[a_('h%d'%k) for k in range(1,9)];K=[(h1+1.4,0),(h2,.42),(h2+3,.86),(h3-.2,1.36),(h3+4.2,4.3),(h5-.4,7.5)]
ez=lambda q:q**3*(q*(6*q-15)+10)
def when(v):
    for (a,x),(b,y) in zip(K,K[1:]):
        if x<=v<=y:
            u=np.linspace(0,1,4000);return a+(b-a)*float(np.interp((v-x)/(y-x),ez(u),u))
for i,te in enumerate((0,.7,1.33,1.75,2.3,3.0,3.8,4.7)):
    w=when(te);harp(77,w,.9 if i<3 else .8*(.86**i),-.65);pno(77,w,.34*(.9**i),-.6)
    if np.exp(-te)>.25:v_=when(-np.log(np.exp(-te)-.25));harp(84,v_,.85,.65);pno(72,v_,.36,.6)
bed(S['torch']+.3,h4-.4,('F','Am','Dm','Bb'),4.2,.34,hi=.8,ba=.25);tune(LEO,S['torch']+3.4,1.05,.70,cel,3);strn(69,h4-.4,7,.32,1.2,2,2);strn(57,h4-.4,7,.32,1.2,2,2);tune(LEO,h4+.6,1.3,.5,cel,1)
bed(h5-.4,h7-.5,('Dm','Bb','F','Am'),3.2,.46,horn=.4);chord('Bb',h7-.3,4.6,.42);chord('F',h7+4.2,4.8,.46);chord('Dm',h8-.2,2.8,.44);chord('F',h8+2.2,3.6,.60,1,1.8,horn=.5);pno(69,h8+.2,.4,-.5);pno(69,h8+.7,.4,.5);pno(69,h8+2.3,.46);bass(41,h8+2.2,.5)
# 9 two lines walk towards one note
i1,i2,i3=a_('i1'),a_('i2'),a_('i3');X=i3+1.05;strn(69,S['bridge']+.2,X-S['bridge'],.26,1.5,.4,2);x0=aw('i2','sends');N1=[84,81,79,77,76,74,72,70,69];N2=[50,52,53,57,60,62,64,67,69];d=(X-x0)/8
for k in range(8):solo(N1[k],x0+k*d,d,.46,.12,.35,.5);cello(N2[k],x0+k*d,d,.75,.08,.3,-.5)
chord('F',X-.05,6.2,1.0,.35,2.6,n_=3,horn=.9,top=81);bass(29,X,.85);pno(69,X,.7);pno(81,X+.02,.5);arp('F',X+.4,E['bridge']-.4,.30,.44)
# 10 the stars that stayed
j1,j2,j3,j4,j5,j6,j7=[a_('j%d'%k) for k in range(1,8)]
for c,x,d in(('Dm',S['stars']+.3,3.6),('Bb',S['stars']+3.8,3.4),('F',j2+1.8,2.6),('C',j2+4.2,j3-j2-4.1),('Dh',j3,1.8),('Fh',aw('j3','They all')-.1,3.4),('Am',j4,4.4),('Bb',j5,3.4),('F',j5+3.3,3.2),('C',j5+6.4,3.6),('Dm',j6,6.6),('Bb',j7-.2,3.5),('Am',j7+3.2,5.2)):chord(c,x,d+.3,.72 if c=='Fh' else .44,1,1.6,horn=.7 if c in('Fh','Dm') and x<j4 else .2);bass(CH[c][0][0],x+.1,.36)
arp('F',j2,j3-.3,.34,.36);tune(ALMA,aw('j3','They all')+.2,.6,.52,vio,1);pno(69,aw('j6','alpha'),.44);pno(76,aw('j7','nobody'),.34)
# 11 near enough
k1,k2,k4,k5,k6=[a_(k) for k in('k1','k2','k4','k5','k6')];hop=k5+7.2
bed(S['catch']+.3,k5-.7,('Dm','Bb','F','C','Dm'),3.7,.46,horn=.3);waltz('F',k2+3.4,k2+7,.5,.36);waltz('Bb',k4,k4+4.6,.5,.36)
arp('Dm',k5-.4,k5+1.9,.23,.42);arp('Bb',k5+1.95,k5+3.7,.22,.50);arp('C',k5+3.75,k5+5.4,.20,.60);arp('A7',k5+5.45,hop-.1,.18,.70,cres=.3)
for c,x,d,g in(('Dm',k5-.4,2.4,.30),('Bb',k5+1.9,1.9,.36),('C',k5+3.7,1.8,.44),('A7',k5+5.4,1.9,.54)):chord(c,x,d,g,.5,.4,horn=g*.8);bass(CH[c][0][0],x+.1,.35+.4*g)
for m,x in((62,k5+.3),(65,k5+1.4),(69,k5+2.4),(70,k5+3.4),(72,k5+4.2),(74,k5+5),(76,k5+5.8)):strn(m,x,hop-x,.17,.7,.15,2)
def both(t,bt,g,horn=1.0,bars=4):
    tune(ALMA,t,bt,.95*g,vio,bars);tune(ALMA,t,bt,.42*g,pn,bars);tune(LEO,t,bt,1.15*g,cel,bars);tune(LEO,t,bt,.030/.024*.55*g,lambda m,a,d,q:horn_(m,a,d,q,.25,.6),bars)
    for i in range(bars):c=P0[i%4];chord(c,t+i*4*bt-.08,4*bt+.35,.74*g,.4,1.0,n_=3,horn=0);bass(CH[c][0][0],t+i*4*bt,.62*g);arp(c,t+i*4*bt,t+(i+1)*4*bt-.02,bt/2,.44*g)
bt=(E['catch']-.6-hop)/14;both(hop,bt,1.15)
# 12 reading the line: seven letters, seven notes
L_=[a_('l%d'%k) for k in range(1,16)];pno(69,S['read']+.6,.36);strn(69,S['read']+.4,L_[1]-S['read']+14,.26,1.5,2,2)
for m,x,c in zip((65,67,69,70,72,74,76),L_[1:8],('F','C','F','Bb','F','Bb','C')):
    pno(m,x-.05,.50);pno(m-12,x-.05,.30);strn(m,x,L_[8]-x+.6,.20,.6,1.2,2)
chord('F',L_[8]-.1,4.4,.80,.5,1.8,horn=.7);bass(41,L_[8]-.05,.6);pno(77,L_[8]-.05,.5);arp('F',L_[8]+.1,L_[9]-.7,.27,.42)
tip(L_[9]-.2,aw('l10','a push')-.6,.36,.50);chord('Bb',aw('l10','From')-.2,3.6,.44);chord('C',aw('l10','From')+3.2,3.2,.44)
for c,x,d in(('Dm',L_[10]-.2,4.0),('Bb',L_[11],2.6),('C',L_[11]+2.5,2.5),('F',L_[12],3.0),('Bb',L_[12]+2.9,2.6),('C',L_[12]+5.4,1.7)):chord(c,x,d+.2,.50,1,1.4,horn=.35);bass(CH[c][0][0],x+.1,.4)
pno(72,L_[10]+.2,.36);pno(53,L_[10]+.24,.36);arp('F',L_[12],L_[12]+5.2,.31,.40)
tune(ALMA,aw('l14','Alpha')+.02,.40,.8,vio,.5);tune(LEO,aw('l14','L.'),.62,.95,cel,.5)
t0=b_('l15')+.35;bt=(E['read']-.3-t0)/15.2;both(t0,bt,.96)
t=S['credits']+.1;chord('F',t,8.6,.74,.5,4.5,n_=3,horn=.5);bass(29,t,.7);x=t+.7
for m,q in ((72,.75),(76,.75),(77,1.6),(76,.8),(72,.9),(69,2.6)):pno(m,x,.42);x+=q
pno(41,x-2.3,.4);pno(81,x-1.6,.24)
# ---- room, balance, voice
i0=src.index('# ---- room, balance, voice');R=src[i0:];a=R.index('# the music breaks off');b=R.index("v=np.frombuffer");R=(R[:a]+R[b:]).replace('int(537*sr):int(545*sr)','int(hop*sr):int((hop+8)*sr)');exec(R)
