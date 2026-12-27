"""Turns the scene saved by scene.py --blend into a file for exploring by hand: a camera for each tour stop, and a viewport ready to walk in.
blender --background palace.blend --python-exit-code 1 --python blender/explore.py -- VIEWS.json
VIEWS.json is a list of [name, [x, y, z, X, Y, Z]] in the web model's metres (y is up)."""
import bpy, bmesh, json, math, sys
from mathutils import Vector

up = lambda x, y, z: Vector((x, -z, y))
scene = bpy.context.scene
# Repeated pieces (railings, battlements, tiles) come as thousands of objects. Each set becomes one, which is what makes the view quick. Trees stay as they are: they share their leaves.
sets = {}
for o in scene.objects:
    if o.type == 'MESH' and len(o.data.polygons) < 90: sets.setdefault(o.data.name, []).append(o)
for name, objs in sets.items():
    if len(objs) < 6: continue
    me = objs[0].data; bm = bmesh.new()
    for o in objs:
        c = me.copy(); c.transform(o.matrix_world)
        if o.matrix_world.determinant() < 0: c.flip_normals()
        bm.from_mesh(c); bpy.data.meshes.remove(c)
    new = bpy.data.meshes.new(name + ' set'); bm.to_mesh(new); bm.free()
    for m in me.materials: new.materials.append(m)
    scene.collection.objects.link(bpy.data.objects.new(name + ' set', new))
    bpy.data.batch_remove(objs)
for o in [o for o in scene.objects if o.type == 'EMPTY' and not o.children]: bpy.data.objects.remove(o)
for o in scene.objects: o.select_set(False)
bpy.context.view_layer.objects.active = None
stops = bpy.data.collections.new('Tour stops'); scene.collection.children.link(stops)
for i, (name, v) in enumerate(json.load(open(sys.argv[-1]))):
    c = bpy.data.cameras.new(name); o = bpy.data.objects.new(f'{i + 1:02d} {name}', c); stops.objects.link(o)
    a, t = up(*v[:3]), up(*v[3:]); o.location = a; o.rotation_euler = (t - a).to_track_quat('-Z', 'Y').to_euler()
    c.sensor_fit = 'VERTICAL'; c.angle = math.radians(45); c.clip_start = 0.1; c.clip_end = 2000; c.display_size = 1.5
    if i == 0: scene.camera = o
old = bpy.data.objects.get('Camera')
if old: bpy.data.objects.remove(old)
scene.render.engine = 'BLENDER_EEVEE'; scene.eevee.taa_samples = 8; scene.eevee.taa_render_samples = 64
scene.unit_settings.system = 'METRIC'
for screen in bpy.data.screens:
    for area in screen.areas:
        for s in area.spaces:
            if s.type != 'VIEW_3D': continue
            s.clip_start = 0.1; s.clip_end = 2000; s.lens = 35; s.overlay.show_relationship_lines = False; s.overlay.show_floor = False
            s.shading.type = 'MATERIAL'; s.shading.light = 'STUDIO'; s.shading.color_type = 'TEXTURE'; s.shading.show_cavity = False; s.shading.show_shadows = False; s.shading.use_scene_lights = True; s.shading.use_scene_world = True
            s.region_3d.view_perspective = 'CAMERA'
bpy.ops.file.pack_all()
bpy.ops.wm.save_mainfile(compress=True)
print('SELECTED', sum(o.select_get() for o in scene.objects), 'OBJECTS', len(bpy.data.objects), 'TRIS', sum(len(o.data.loop_triangles) or len(o.data.polygons) for o in bpy.data.objects if o.type == 'MESH'), 'IMAGES', len(bpy.data.images), 'MISSING', [i.name for i in bpy.data.images if i.source == 'FILE' and not i.packed_file])
