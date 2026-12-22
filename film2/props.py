import bpy,math,os,numpy as np
from mathutils import Vector
def scene():
    bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene;w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(.10,.12,.16,1);w.node_tree.nodes['Background'].inputs[1].default_value=.7
    for loc,p,s in(((1.2,2.5,1.6),90,1.6),((-2,.6,1.0),50,1),((0,-1,-1.5),10,1.5)):
        l=bpy.data.lights.new('a','AREA');l.size=s;l.energy=p;o=bpy.data.objects.new('a',l);o.location=loc;o.rotation_mode='QUATERNION';o.rotation_quaternion=Vector(loc).to_track_quat('Z','Y');sc.collection.objects.link(o)
    c=bpy.data.cameras.new('c');co=bpy.data.objects.new('c',c);co.location=(0,-6,0);co.rotation_euler=(math.pi/2,0,0);c.lens=140;sc.collection.objects.link(co);sc.camera=co
    r=sc.render;r.engine='CYCLES';sc.cycles.samples=24;sc.cycles.use_denoising=True;r.film_transparent=True;r.resolution_x=r.resolution_y=400;r.image_settings.file_format='PNG';r.image_settings.color_mode='RGBA';sc.view_settings.view_transform='AgX';return sc
def mat(c,m,r):
    q=bpy.data.materials.new('m');q.use_nodes=True;b=q.node_tree.nodes['Principled BSDF'];b.inputs['Base Color'].default_value=(*c,1);b.inputs['Metallic'].default_value=m;b.inputs['Roughness'].default_value=r;return q
def spin(prof,m,n=96):
    v=[];f=[];k=len(prof)
    for i in range(n):
        a=i*2*math.pi/n;v+=[(r*math.cos(a),r*math.sin(a),z) for r,z in prof]
    for i in range(n):
        for j in range(k-1):f.append((i*k+j,((i+1)%n)*k+j,((i+1)%n)*k+j+1,i*k+j+1))
    me=bpy.data.meshes.new('s');me.from_pydata(v,[],f);me.update();o=bpy.data.objects.new('s',me);bpy.context.scene.collection.objects.link(o);me.materials.append(m)
    for p in me.polygons:p.use_smooth=True
    return o
def run(name,build):
    sc=scene();e=bpy.data.objects.new('e',None);sc.collection.objects.link(e)
    for o in build():o.parent=e
    N=80;A=[]
    for i in range(N):
        a=i*3.6/N;e.rotation_euler=(.5+a,.35*math.sin(a),a);sc.render.filepath=os.path.abspath(f'tex/{name}.png');bpy.ops.render.render(write_still=True)
        from PIL import Image;A.append(Image.open(f'tex/{name}.png').convert('RGBA').copy())
    S=Image.new('RGBA',(400*10,400*8))
    for i,x in enumerate(A):S.paste(x,(400*(i%10),400*(i//10)))
    S.save(f'cabin/{name}.png');print(name)
def mug():
    st=mat((.72,.71,.69),1,.24);en=mat((.75,.18,.03),0,.32);dk=mat((.02,.02,.02),0,.5)
    body=spin([(0,-.36),(.25,-.36),(.285,-.33),(.30,-.28),(.30,.30),(.305,.34)],en);rim=spin([(.305,.34),(.308,.37),(.296,.38),(.284,.37),(.282,.33),(.28,-.30),(0,-.33)],st)
    c=bpy.data.curves.new('h','CURVE');c.dimensions='3D';c.bevel_depth=.028;c.bevel_resolution=6;s=c.splines.new('BEZIER');P=[(.29,0,.22),(.47,0,.20),(.50,0,-.02),(.44,0,-.20),(.29,0,-.22)];s.bezier_points.add(4)
    for p,q in zip(s.bezier_points,P):p.co=q;p.handle_left_type=p.handle_right_type='AUTO'
    h=bpy.data.objects.new('h',c);bpy.context.scene.collection.objects.link(h);c.materials.append(st);return[body,rim,h]
def pen():
    st=mat((.75,.74,.72),1,.2);bk=mat((.02,.022,.03),0,.28)
    return[spin([(0,-.62),(.008,-.61),(.03,-.50),(.034,-.48)],st),spin([(.034,-.48),(.042,-.46),(.044,.05)],bk),spin([(.046,.05),(.047,.08),(.044,.09)],st),spin([(.044,.09),(.042,.52),(.036,.56)],bk),spin([(.036,.56),(.022,.57),(.020,.64),(0,.645)],st)]
run('mug',mug);run('pen',pen)
