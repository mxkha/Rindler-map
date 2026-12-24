import bpy,math,random,sys,os
from mathutils import Vector,Matrix
random.seed(3)
Q=float(os.environ.get('Q','1'));SPP=int(os.environ.get('SPP','96'));LS=os.environ.get('LS','C L R T I').split()
bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene;D=bpy.data
def mat(name,col,met=0,rough=.5,noise=0,scale=30,bump=0,emit=None,es=1,wear=0,coat=0):
    m=D.materials.new(name);m.use_nodes=True;n=m.node_tree.nodes;l=m.node_tree.links;b=n['Principled BSDF'];b.inputs['Base Color'].default_value=(*col,1);b.inputs['Metallic'].default_value=met;b.inputs['Roughness'].default_value=rough
    if coat:b.inputs['Coat Weight'].default_value=coat
    if emit:b.inputs['Emission Color'].default_value=(*emit,1);b.inputs['Emission Strength'].default_value=es
    tc=n.new('ShaderNodeTexCoord');
    if noise or bump:
        t=n.new('ShaderNodeTexNoise');t.inputs['Scale'].default_value=scale;t.inputs['Detail'].default_value=8;t.inputs['Roughness'].default_value=.65;l.new(tc.outputs['Object'],t.inputs['Vector'])
        if noise:
            r=n.new('ShaderNodeMapRange');r.inputs[1].default_value=.3;r.inputs[2].default_value=.7;r.inputs[3].default_value=max(.03,rough-noise);r.inputs[4].default_value=min(1,rough+noise);l.new(t.outputs[0],r.inputs[0]);l.new(r.outputs[0],b.inputs['Roughness'])
        if bump:
            p=n.new('ShaderNodeBump');p.inputs['Strength'].default_value=bump;p.inputs['Distance'].default_value=.002;l.new(t.outputs[0],p.inputs['Height']);l.new(p.outputs[0],b.inputs['Normal'])
    if wear: # bare metal on edges
        g=n.new('ShaderNodeNewGeometry');t2=n.new('ShaderNodeTexNoise');t2.inputs['Scale'].default_value=55;t2.inputs['Detail'].default_value=6;l.new(tc.outputs['Object'],t2.inputs['Vector'])
        bv=n.new('ShaderNodeBevel');bv.samples=4;bv.inputs[0].default_value=.006
        dt=n.new('ShaderNodeVectorMath');dt.operation='DOT_PRODUCT';l.new(bv.outputs[0],dt.inputs[0]);l.new(g.outputs['Normal'],dt.inputs[1])
        mr=n.new('ShaderNodeMapRange');mr.inputs[1].default_value=.985;mr.inputs[2].default_value=.90;l.new(dt.outputs['Value'],mr.inputs[0])
        mu=n.new('ShaderNodeMath');mu.operation='MULTIPLY';l.new(mr.outputs[0],mu.inputs[0]);r2=n.new('ShaderNodeMapRange');r2.inputs[1].default_value=.42;r2.inputs[2].default_value=.58;l.new(t2.outputs[0],r2.inputs[0]);l.new(r2.outputs[0],mu.inputs[1])
        mx=n.new('ShaderNodeMix');mx.data_type='RGBA';mx.inputs['A'].default_value=(*col,1);mx.inputs['B'].default_value=(.5,.48,.45,1);l.new(mu.outputs[0],mx.inputs['Factor']);l.new(mx.outputs['Result'],b.inputs['Base Color']);l.new(mu.outputs[0],b.inputs['Metallic'])
    return m
M=dict(hull=mat('hull',(.36,.37,.38),0,.42,.14,24,.25,wear=1),dark=mat('dark',(.035,.037,.042),0,.5,.15,60,.3,wear=1),black=mat('black',(.012,.012,.014),0,.35,.1,40,.1),rubber=mat('rubber',(.012,.012,.012),0,.75,.1,90,.4),steel=mat('steel',(.62,.61,.6),1,.28,.12,70,.12),pad=mat('pad',(.045,.043,.042),0,.82,.08,260,.9),yel=mat('yel',(.72,.42,.03),0,.45,.12,40,.2,wear=1),
 red=mat('red',(.6,.03,.02),0,.35,.1,50,.1),white=mat('white',(.7,.69,.66),0,.4,.1,50,.1),orange=mat('orange',(.75,.2,.02),0,.6,.1,200,.5),paper=mat('paper',(.86,.74,.22),0,.85),ink=mat('ink',(.02,.02,.06),0,.6),lab=mat('lab',(.62,.62,.6),0,.6),
 eA=mat('eA',(0,0,0),0,.3,emit=(1,.42,.08),es=7),eG=mat('eG',(0,0,0),0,.3,emit=(.12,1,.45),es=5),eB=mat('eB',(0,0,0),0,.3,emit=(.25,.6,1),es=6),eR=mat('eR',(0,0,0),0,.3,emit=(1,.06,.03),es=8),eW=mat('eW',(0,0,0),0,.3,emit=(1,.82,.6),es=5),glass=mat('glass',(.01,.012,.015),0,.06,0,coat=1))
def add(ob,m,bev=0,seg=3):
    ob.data.materials.append(M[m]) if hasattr(ob.data,'materials') else None
    if bev:
        b=ob.modifiers.new('b','BEVEL');b.width=bev;b.segments=seg;b.limit_method='ANGLE'
    return ob
def box(c,s,m,bev=.004,rot=(0,0,0)):
    bpy.ops.mesh.primitive_cube_add(size=1,location=c,rotation=rot);o=bpy.context.object;o.scale=s;bpy.ops.object.transform_apply(location=False,rotation=False,scale=True);return add(o,m,bev)
def cyl(c,r,h,m,rot=(0,0,0),bev=.0015,v=32,r2=None):
    bpy.ops.mesh.primitive_cone_add(radius1=r,radius2=r if r2 is None else r2,depth=h,location=c,rotation=rot,vertices=v);o=bpy.context.object;add(o,m,bev)
    for p in o.data.polygons:p.use_smooth=len(p.vertices)==4
    return o
def beam(a,b,w,h,m,up=(0,0,1),bev=.012,off=0):
    a,b=Vector(a),Vector(b);y=(b-a).normalized();x=y.cross(Vector(up)).normalized();z=x.cross(y);bpy.ops.mesh.primitive_cube_add(size=1);o=bpy.context.object;o.scale=(w,(b-a).length,h);bpy.ops.object.transform_apply(location=False,rotation=False,scale=True);o.matrix_world=Matrix((( x.x,y.x,z.x,0),(x.y,y.y,z.y,0),(x.z,y.z,z.z,0),(0,0,0,1)));o.location=(a+b)/2+z*off;add(o,m,bev);return o,x,y,z
def tube(ps,r,m):
    c=D.curves.new('t','CURVE');c.dimensions='3D';c.bevel_depth=r;c.bevel_resolution=5;s=c.splines.new('BEZIER');s.bezier_points.add(len(ps)-1)
    for p,q in zip(s.bezier_points,ps):p.co=q;p.handle_left_type=p.handle_right_type='AUTO'
    o=D.objects.new('t',c);sc.collection.objects.link(o);c.materials.append(M[m]);return o
def text(s,loc,rot,size,m='lab',al='CENTER'):
    c=D.curves.new('x','FONT');c.body=s;c.size=size;c.align_x=al;c.align_y='CENTER';c.extrude=.0002;o=D.objects.new('x',c);o.location=loc;o.rotation_euler=rot;sc.collection.objects.link(o);c.materials.append(M[m]);return o
# ---- canopy. eye at origin, looking +y
BL,BR,TR,TL=(-.96,1.24,-.37),(.96,1.24,-.37),(.80,1.12,.50),(-.80,1.12,.50)
SBL,SBR=(-1.42,.35,-.33),(1.42,.35,-.33);STL,STR=(-1.18,.30,.50),(1.18,.30,.50)
eye=Vector((0,0,0))
def strut(a,b,w,h):
    mid=(Vector(a)+Vector(b))/2;up=(eye-mid).normalized();o,x,y,z=beam(a,b,w,h,'hull',up,.014)
    beam(Vector(a)+z*h*.42,Vector(b)+z*h*.42,w*.52,.012,'dark',up,.004)
    for s in(-1,1):beam(Vector(a)+x*s*w*.5,Vector(b)+x*s*w*.5,.018,h*.75,'rubber',up,.006)
    L=(Vector(b)-Vector(a)).length;n=int(L/.115)
    for i in range(n+1):
        for s in(-1,1):
            p=Vector(a)+y*(L*(i+.5)/(n+1))+x*s*w*.36+z*(h*.5+.0002)
            if L*(i+.5)/(n+1)<L:
                bpy.ops.mesh.primitive_cylinder_add(radius=.0068,depth=.004,vertices=6,location=p);q=bpy.context.object;q.rotation_mode='QUATERNION';q.rotation_quaternion=z.to_track_quat('Z','Y')@Matrix.Rotation(random.random()*6,3,'Z').to_quaternion();add(q,'steel',.001,2)
strut(BL,TL,.085,.09);strut(BR,TR,.085,.09);strut(TL,TR,.10,.09);strut(BL,BR,.07,.08);strut(TL,STL,.10,.09);strut(TR,STR,.10,.09);strut(BL,SBL,.10,.09);strut(BR,SBR,.10,.09)
for c in(BL,BR,TL,TR):
    up=(eye-Vector(c)).normalized();bpy.ops.mesh.primitive_cylinder_add(radius=.078,depth=.10,vertices=8,location=Vector(c)+up*.012);o=bpy.context.object;o.rotation_mode='QUATERNION';o.rotation_quaternion=up.to_track_quat('Z','Y');add(o,'hull',.01)
    for k in range(6):
        t=o.rotation_quaternion@Vector((.054*math.cos(k*1.047),.054*math.sin(k*1.047),.053));bpy.ops.mesh.primitive_cylinder_add(radius=.007,depth=.008,vertices=6,location=o.location+t);q=bpy.context.object;q.rotation_mode='QUATERNION';q.rotation_quaternion=o.rotation_quaternion;add(q,'steel',.001,2)
# ---- glare shield and panel
def prism(prof,x0,x1,m,bev=.01):
    v=[(x0,y,z) for y,z in prof]+[(x1,y,z) for y,z in prof];n=len(prof);f=[tuple(range(n)),tuple(range(2*n-1,n-1,-1))]+[(i,i+n,(i+1)%n+n,(i+1)%n) for i in range(n)];me=D.meshes.new('p');me.from_pydata(v,[],f);me.update();o=D.objects.new('p',me);sc.collection.objects.link(o);import bmesh;bm=bmesh.new();bm.from_mesh(me);bmesh.ops.recalc_face_normals(bm,faces=bm.faces);bm.to_mesh(me);return add(o,m,bev,4)
prism([(1.26,-.40),(1.02,-.352),(.985,-.362),(.985,-.385),(1.26,-.46)],-1.3,1.3,'pad',.012)
P0=Vector((0,1.0,-.385));Pd=Vector((0,-.17,-.16)).normalized();Pn=Vector((0,-.16,.17)).normalized();rx=math.atan2(-Pn.y,Pn.z)
prism([(1.03,-.372),(1.0,-.380),(.80,-.568),(.80,-.8),(1.03,-.8)],-1.3,1.3,'dark',.006)
def pp(x,s,h=0):return P0+Vector((x,0,0))+Pd*s+Pn*h
rot=(rx,0,0)
def pbox(x,s,w,l,h,m,bev=.003):return box(pp(x,s,h/2),(w,l,h),m,bev,rot)
def pcyl(x,s,r,h,m,**k):return cyl(pp(x,s,h/2),r,h,m,rot,**k)
SCR=[(-.52,.092,.30,.12),(0,.092,.44,.12),(.52,.092,.30,.12)]
for x,s,w,l in SCR:
    pbox(x,s,w+.035,l+.03,.016,'black',.006)
    pbox(x,s,w,l,.0175,'glass',.001)
    for i in range(int(w/.028)):pbox(x-w/2+.018+i*.028,s-l/2-.0085,.012,.006,.021,'white' if i%3 else 'eA',.001)
import json
def uv(p):return [.5+p.x/p.y/(2*.99),.5-p.z/p.y/(2*.99*1188/2112)]
json.dump([[uv(pp(x+a*w/2,s+b*l/2,.0182)) for a,b in((-1,-1),(1,-1),(1,1),(-1,1))] for x,s,w,l in SCR],open('cabin/screens.json','w'))
for x,t in((-.52,'PROPULSION'),(.0,'GUIDANCE'),(.52,'LIFE SUPPORT')):text(t,pp(x,.006,.001),rot,.011)
for g,(x0,x1) in enumerate(((-.335,-.245),(.245,.335),(-1.0,-.70),(.70,1.0))):
    n=int((x1-x0)/.03)+1
    for r in range(4):
        for i in range(n):
            x=x0+i*(x1-x0)/max(1,n-1);s=.032+r*.034;k=random.random()
            if g<2 or k<.45:
                m=random.choice(['white','lab','dark','dark','red','eA','eG','eB','lab']);pbox(x,s,.020,.020,.004,'black',.001);pbox(x,s,.016,.016,.010,m,.002)
            elif k<.85:
                pcyl(x,s,.008,.006,'steel',v=6);o=cyl(pp(x,s,.016)+Vector((0,random.choice([-.004,.005]),0)),.0032,.022,'steel',(rx+random.choice([-.35,.35]),0,0),r2=.0045)
            else:
                pcyl(x,s,.012,.014,'black',v=24,r2=.010);pbox(x,s-.004,.002,.010,.0150,'white',0)
for x in(-.86,.86):text('MAIN BUS',pp(x,.012,.001),rot,.010)
box(pp(-.29,.01,.004),(.09,.012,.004),'yel',.001,rot);text('CAUTION',pp(-.29,.01,.0065),rot,.009,'ink')
for t,x,z in(('MIND THE HORIZON',-.05,-.3655),):text(t,(x,1.2035-.005,-.372),(math.pi/2-.3,0,0),.017)
# sticky note
o=box(Vector((.335,1.005,-.345)),(.085,.0008,.07),'paper',0,(-.35,.06,.05));text('k = +1 ?',(.335,1.0035-.004,-.342),(math.pi/2-.35,.06,.05),.020,'ink')
# grab rails, cables, hand controllers
for s in(-1,1):
    tube([(s*.60,1.02,-.335),(s*.60,.985,-.29),(s*.70,.955,-.285),(s*.82,.93,-.29),(s*.84,.95,-.335)],.011,'yel')
    tube([(s*1.02,1.13,-.30),(s*.99,1.0,-.02),(s*.93,.98,.22),(s*.86,1.0,.46)],.009,'rubber');tube([(s*1.05,1.10,-.30),(s*1.03,.98,-.05),(s*.955,.96,.2),(s*.88,.98,.46)],.006,'orange')
    for z,x,y in((-.12,1.005,1.0),(.1,.965,.98),(.3,.915,.985)):box((s*x,y-.005,z),(.05,.022,.014),'black',.003,(0,s*.2,0))
    b=Vector((s*.62,.80,-.44));cyl(b+Vector((0,0,-.05)),.045,.05,'rubber',r2=.022);cyl(b+Vector((0,0,.0)),.017,.12,'black',(.15,0,0));o=box(b+Vector((0,.006,.075)),(.042,.05,.07),'black',.014,(.2,0,0));cyl(b+Vector((0,-.004,.115)),.007,.01,'red')
# overhead
prism([(1.16,.53),(.98,.505),(.62,.44),(.62,.6),(1.16,.62)],-.62,.62,'dark',.008)
On=Vector((0,-.065,-.36)).normalized()
for i in range(19):
    x=-.54+i*.06
    for j,y in enumerate((.93,.885)):
        z=.505-(.98-y)*.18-.006;k=(i*7+j*3)%5
        if k<3:cyl((x,y,z-.012),.0035,.026,'steel',(.5 if (i+j)%3 else -.3,0,0),r2=.005);cyl((x,y,z-.001),.009,.006,'steel',v=6)
        else:box((x,y,z-.004),(.022,.018,.010),['eA','lab','eG','white','eR'][(i+j)%5],.002)
tube([(-.7,1.05,.44),(-.45,1.0,.468),(0,.99,.462),(.4,1.0,.47),(.7,1.05,.44)],.008,'rubber')
for s in(-1,1): # side pods under the side windows
    prism([(1.05,-.36),(.30,-.30),(.30,-.75),(1.05,-.75)],s*1.05 if s<0 else .98,s*.98 if s<0 else 1.5,'hull',.012)
box((0,-.9,0),(4,.05,3),'pad',0);box((0,.0,-1.0),(4,3,.05),'dark',0);box((0,-.3,.95),(4,1.8,.05),'hull',0)
for s in(-1,1):box((s*1.7,-.35,0),(.05,1.5,2.4),'hull',.01)
# ---- camera
cam=D.cameras.new('c');co=D.objects.new('c',cam);sc.collection.objects.link(co);co.rotation_euler=(math.pi/2,0,0);sc.camera=co;cam.sensor_fit='HORIZONTAL';cam.angle=2*math.atan(.9*1.1);cam.clip_start=.02
cam.dof.use_dof=True;cam.dof.focus_distance=1.15;cam.dof.aperture_fstop=9
# ---- lights, one render each
def area(n,loc,size,size_y,p,spread=2.4):
    l=D.lights.new(n,'AREA');l.shape='RECTANGLE';l.size=size;l.size_y=size_y;l.energy=p;l.spread=spread;o=D.objects.new(n,l);o.location=loc;o.rotation_mode='QUATERNION';o.rotation_quaternion=(Vector(loc)-Vector((0,.7,-.1))).to_track_quat('Z','Y');sc.collection.objects.link(o);o.visible_camera=False;return o
LT=dict(C=area('C',(0,9,.6),7,4,1500),L=area('L',(-7,5.5,1.4),2.0,2.6,1300),R=area('R',(7,5.5,1.4),2.0,2.6,1300),T=area('T',(0,5,7.5),4,2.5,1400))
w=D.worlds.new('w');sc.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[1].default_value=0
r=sc.render;r.engine='CYCLES';sc.cycles.samples=SPP;sc.cycles.use_denoising=True;sc.cycles.max_bounces=7;sc.cycles.caustics_reflective=False;sc.cycles.sample_clamp_indirect=4
r.film_transparent=True;r.resolution_x=int(2112*Q);r.resolution_y=int(1188*Q);r.image_settings.media_type='IMAGE' if hasattr(r.image_settings,'media_type') else None
r.image_settings.file_format='OPEN_EXR';r.image_settings.color_depth='16';r.image_settings.color_mode='RGBA'
sc.view_settings.view_transform='Standard'
em=[m for k,m in M.items() if k[0]=='e' and len(k)==2]
for k in LS:
    for n,o in LT.items():o.hide_render=n!=k
    for m in em:m.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value=0 if k!='I' else {'eA':4,'eG':2,'eB':3,'eR':4,'eW':2.4}[m.name]
    r.filepath=os.path.abspath(f'tex/ck_{k}.exr');bpy.ops.render.render(write_still=True)
    im=D.images.load(r.filepath);import numpy as np;a=np.empty(len(im.pixels),np.float32);im.pixels.foreach_get(a);a=a.reshape(im.size[1],im.size[0],4)[::-1];np.save(f'tex/ck_{k}.npy',a.astype(np.float16));print(k,a[...,:3].mean(),a[...,:3].max(),flush=True)
