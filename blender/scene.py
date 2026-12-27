"""Renders the palace model in Blender, with no window.
blender --background --python-exit-code 1 --python blender/scene.py -- MODEL.glb OUT_FOLDER [--clay] [--light] [--size 1600x900] [--samples 96] [--blend FILE] view [view ...]
A view is name=x,y,z,X,Y,Z[,lens]: the camera, then the point it looks at, in the web model's metres (y is up).
--light drops the fine relief and most of the leaves, so a file saved with --blend can be explored by hand (see explore.py)."""
import bpy, sys, math
from mathutils import Vector

args = sys.argv[sys.argv.index('--') + 1:]
def opt(name, default=None):
    if name not in args: return default
    i = args.index(name); v = args[i + 1]; del args[i:i + 2]; return v
clay = '--clay' in args
if clay: args.remove('--clay')
light = '--light' in args
if light: args.remove('--light')
W, H = map(int, opt('--size', '1600x900').split('x')); samples = int(opt('--samples', '96')); blend = opt('--blend')
model, out, *views = args
up = lambda x, y, z: Vector((x, -z, y))  # the web model is y-up, Blender is z-up

bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=model)
scene = bpy.context.scene

# ---------- Materials: the web model's colours, plus relief and wear ----------
PLASTER = {'white', 'plainWhite', 'cream', 'yellow', 'pink', 'panel'}
PAINT = {'green', 'aqua', 'deep', 'blue', 'olive'}
GROUND = {'road', 'earth', 'forecourt', 'sand', 'concrete', 'paving', 'ground', 'earth2', 'path', 'slab'}
LEAF = {'leaf', 'hedge'}
import os
SCANS = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../public/media/model/skin')
SKINS = {'plaster': ('plaster', 2.4, 0.95, 0.004), 'paint': ('plaster', 2.4, 1.1, 0.004), 'stone': ('stone', 1.8, 0.9, 0.003), 'asphalt': ('asphalt', 4, 1, 0.006), 'sand': ('sand', 3.4, 0.75, 0.007), 'laterite': ('laterite', 3, 0.7, 0.009), 'concrete': ('concrete', 3, 0.8, 0.003), 'roof': ('roof', 3.2, 0.75, 0.004), 'metal': ('metal', 1.6, 0.8, 0.002), 'wood': ('wood', 1.2, 1, 0.003), 'bark': ('bark', 1.3, 1.3, 0.012), 'palm': ('palm', 1.4, 1.2, 0.008)}  # as in src/palace3d.mjs

def wear(m):
    nt = m.node_tree; N = nt.nodes; L = nt.links
    b = next((n for n in N if n.type == 'BSDF_PRINCIPLED'), None)
    if not b: return
    kind = m.name.split('.')[0].split('_')[0]
    def node(t, **k):
        n = N.new(t)
        for a, v in k.items(): setattr(n, a, v)
        return n
    def colour(fac, dark, mode='MULTIPLY'):  # multiplies the base colour by `dark` where fac is 1
        base = b.inputs['Base Color']; mix = node('ShaderNodeMix', data_type='RGBA', blend_type=mode)
        if base.is_linked: L.new(base.links[0].from_socket, mix.inputs[6])
        else: mix.inputs[6].default_value = base.default_value
        mix.inputs[7].default_value = (*dark, 1); L.new(fac, mix.inputs[0]); L.new(mix.outputs[2], base)
    def ramp(src, a, c, hi=1.0):
        r = node('ShaderNodeMapRange', interpolation_type='SMOOTHSTEP'); r.inputs[1].default_value = a; r.inputs[2].default_value = c; r.inputs[4].default_value = hi; L.new(src, r.inputs[0]); return r.outputs[0]
    pos = node('ShaderNodeNewGeometry').outputs['Position']
    def noise(scale, squash=(1, 1, 1), detail=6):
        mp = node('ShaderNodeMapping'); mp.inputs['Scale'].default_value = squash; L.new(pos, mp.inputs[0])
        n = node('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = scale; n.inputs['Detail'].default_value = detail; L.new(mp.outputs[0], n.inputs['Vector']); return n.outputs['Fac']
    def relief(height, strength, distance, r=0.0):
        if light: return
        p = node('ShaderNodeBump'); p.inputs['Strength'].default_value = strength; p.inputs['Distance'].default_value = distance; L.new(height, p.inputs['Height'])
        if r: v = node('ShaderNodeBevel', samples=4); v.inputs['Radius'].default_value = r; L.new(v.outputs[0], p.inputs['Normal'])
        L.new(p.outputs[0], b.inputs['Normal'])
    if m.get('skin') in SKINS:
        # The same scans as on the web, laid on by place in the world from three sides
        file, size, strength, height = SKINS[m['skin']]; img = bpy.data.images.load(f'{SCANS}/{file}.webp', check_existing=True); img.colorspace_settings.name = 'Non-Color'
        def scan(across, shift=0.0):
            mp = node('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (1 / across,) * 3; mp.inputs['Location'].default_value = (shift,) * 3; L.new(pos, mp.inputs[0])
            t = node('ShaderNodeTexImage', image=img, projection='BOX', projection_blend=0.1); L.new(mp.outputs[0], t.inputs[0]); return t.outputs[0]
        near, broad = scan(size), scan(size / 0.17, 0.37)
        both = node('ShaderNodeMix', data_type='RGBA'); both.inputs[0].default_value = 0.35; L.new(near, both.inputs[6]); L.new(broad, both.inputs[7])
        twice = node('ShaderNodeVectorMath', operation='SCALE'); twice.inputs[3].default_value = 2 * strength; L.new(both.outputs[2], twice.inputs[0])
        even = node('ShaderNodeVectorMath', operation='ADD'); even.inputs[1].default_value = (1 - strength,) * 3; L.new(twice.outputs[0], even.inputs[0])
        base = b.inputs['Base Color']; mul = node('ShaderNodeVectorMath', operation='MULTIPLY'); L.new(even.outputs[0], mul.inputs[1])
        if base.is_linked: L.new(base.links[0].from_socket, mul.inputs[0])
        else: mul.inputs[0].default_value = base.default_value[:3]
        L.new(mul.outputs[0], base)
        grey = node('ShaderNodeRGBToBW'); L.new(near, grey.inputs[0]); relief(grey.outputs[0], 1.0, height * 4, 0.018 if kind in PLASTER | PAINT else 0.0)
    if light:
        if kind == 'glass': b.inputs['Base Color'].default_value = (0.02, 0.028, 0.033, 1); b.inputs['Roughness'].default_value = 0.06
        return
    plain = relief if 'skin' not in m else (lambda *a: None)
    if kind in PLASTER | PAINT:
        ao = node('ShaderNodeAmbientOcclusion', samples=6, only_local=True); ao.inputs['Distance'].default_value = 0.55
        colour(ramp(ao.outputs['AO'], 0.85, 0.25, 0.5), (0.5, 0.44, 0.37))
        colour(ramp(noise(1.0, (2.2, 2.2, 0.14)), 0.54, 0.78, 0.42), (0.62, 0.58, 0.51))   # rain streaks
        colour(ramp(noise(0.35), 0.5, 0.75, 0.25), (0.82, 0.78, 0.7))                        # old patches
        z = node('ShaderNodeSeparateXYZ'); L.new(pos, z.inputs[0])
        add = node('ShaderNodeMath', operation='ADD'); s = node('ShaderNodeMath', operation='MULTIPLY'); L.new(noise(2.5), s.inputs[0]); s.inputs[1].default_value = -0.9; L.new(z.outputs[2], add.inputs[0]); L.new(s.outputs[0], add.inputs[1])
        colour(ramp(add.outputs[0], 1.0, 0.25, 0.5), (0.68, 0.52, 0.4))                      # red dust splashed up from the ground
        plain(noise(14, detail=8), 0.22, 0.02, 0.018)
        b.inputs['Roughness'].default_value = 0.85 if kind in PLASTER else 0.55
    elif kind in GROUND:
        colour(ramp(noise(0.12), 0.42, 0.7, 0.35), (0.72, 0.62, 0.54)); colour(ramp(noise(1.7), 0.52, 0.72, 0.28), (0.7, 0.62, 0.55))
        plain(noise(9, detail=10), 0.45, 0.04); b.inputs['Roughness'].default_value = 0.95
    elif kind in LEAF or any(k in m.name for k in ('47702f', '557f38', '3d6329', '658a40')):
        colour(ramp(noise(1.4), 0.4, 0.7, 0.6), (0.45, 0.55, 0.3)); b.inputs['Roughness'].default_value = 0.6; b.inputs['Subsurface Weight'].default_value = 0.0
    elif kind == 'glass':
        b.inputs['Base Color'].default_value = (0.02, 0.028, 0.033, 1); b.inputs['Roughness'].default_value = 0.06
    elif kind in {'dome', 'gold', 'bronze'}:
        b.inputs['Roughness'].default_value = 0.34; b.inputs['Metallic'].default_value = 0.75; b.inputs['Emission Strength'].default_value = 0; plain(noise(5), 0.12, 0.02, 0.01)
    else:
        plain(noise(12), 0.12, 0.015, 0.01)

# Leaves: the web model's smooth puffs and box hedges get small leaf cards over them. Trees share meshes, so this is cheap.
def leaves(me, n, size, rng, core=0.93):
    if light: n //= 14; size *= 2.6
    tris = [(Vector(me.vertices[p.vertices[0]].co), Vector(me.vertices[p.vertices[i]].co), Vector(me.vertices[p.vertices[i + 1]].co), p.normal.copy()) for p in me.polygons for i in range(1, len(p.vertices) - 1)]
    area = [((b - a).cross(c - a)).length for a, b, c, _ in tris]; vs, fs = [], []
    for a, b, c, nrm in rng.choices(tris, area, k=n):
        u, v = rng.random(), rng.random()
        if u + v > 1: u, v = 1 - u, 1 - v
        at = a + (b - a) * u + (c - a) * v + nrm * size * rng.uniform(-0.9, 0.7)
        x = Vector([rng.gauss(0, 1) for _ in range(3)]); x = (x + nrm * 0.5).normalized(); y = x.cross(Vector([rng.gauss(0, 1) for _ in range(3)])).normalized(); L, W = size * rng.uniform(0.7, 1.3), size * 0.32; k = len(vs)
        vs += [at, at + x * L * 0.5 + y * W, at + x * L, at + x * L * 0.5 - y * W]; fs.append((k, k + 1, k + 2, k + 3))
    base = len(me.vertices); old = [tuple(v.co * core) for v in me.vertices]; faces = [tuple(p.vertices) for p in me.polygons]; mats = list(me.materials)
    me.clear_geometry(); me.from_pydata(old + [tuple(v) for v in vs], [], faces + [tuple(i + base for i in f) for f in fs]); me.update()
    if not me.materials: [me.materials.append(m) for m in mats]
import random
for me in bpy.data.meshes:
    name = me.materials[0].name if me.materials and me.materials[0] else ''
    if name.startswith('tint_') and name[5:11] in ('47702f', '557f38', '3d6329', '658a40'): leaves(me, 1500, 0.17, random.Random(me.name))
    elif name.startswith('hedge') and max(abs(c) for v in me.vertices for c in v.co) > 5: # the court's hedges, merged into one full-size mesh
        leaves(me, int(sum(p.area for p in me.polygons) * 170), 0.15, random.Random(me.name), 1)
    elif name.startswith('hedge') and len(me.polygons) < 13: leaves(me, 5000, 0.05, random.Random(me.name))
    elif name.startswith('hedge'): leaves(me, 1400, 0.2, random.Random(me.name))

if clay:
    m = bpy.data.materials.new('clay'); m.use_nodes = True; m.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value = (0.62, 0.6, 0.57, 1); scene.view_layers[0].material_override = m
else:
    for m in bpy.data.materials:
        if m.use_nodes: wear(m)

# ---------- Afternoon sun and sky, in the same direction as on the web ----------
to_sun = up(-75, 105, 85).normalized()
sun = bpy.data.objects.new('Sun', bpy.data.lights.new('Sun', 'SUN')); scene.collection.objects.link(sun)
sun.data.energy = 6; sun.data.angle = math.radians(0.55); sun.data.color = (1, 0.9, 0.74); sun.rotation_euler = to_sun.to_track_quat('Z', 'Y').to_euler()
w = scene.world = bpy.data.worlds.new('Sky'); w.use_nodes = True; nt = w.node_tree; N, L = nt.nodes, nt.links; bg = N['Background']
co = N.new('ShaderNodeTexCoord').outputs['Generated']; sep = N.new('ShaderNodeSeparateXYZ'); L.new(co, sep.inputs[0])
grad = N.new('ShaderNodeValToRGB'); L.new(sep.outputs[2], grad.inputs[0]); e = grad.color_ramp.elements
e[0].position = 0.0; e[0].color = (0.70, 0.76, 0.80, 1); e[1].position = 0.65; e[1].color = (0.13, 0.28, 0.58, 1)
mid = e.new(0.16); mid.color = (0.42, 0.58, 0.76, 1)
# Clouds: noise on a flat ceiling, so they shrink towards the horizon
h = N.new('ShaderNodeMath'); h.operation = 'ADD'; L.new(sep.outputs[2], h.inputs[0]); h.inputs[1].default_value = 0.12
div = N.new('ShaderNodeVectorMath'); div.operation = 'DIVIDE'; L.new(co, div.inputs[0]); L.new(h.outputs[0], div.inputs[1])
cl = N.new('ShaderNodeTexNoise'); cl.inputs['Scale'].default_value = 1.1; cl.inputs['Detail'].default_value = 9; cl.inputs['Roughness'].default_value = 0.56; L.new(div.outputs[0], cl.inputs['Vector'])
amt = N.new('ShaderNodeMapRange'); amt.interpolation_type = 'SMOOTHSTEP'; amt.inputs[1].default_value = 0.5; amt.inputs[2].default_value = 0.74; amt.inputs[4].default_value = 0.85; L.new(cl.outputs['Fac'], amt.inputs[0])
mix = N.new('ShaderNodeMix'); mix.data_type = 'RGBA'; L.new(amt.outputs[0], mix.inputs[0]); L.new(grad.outputs[0], mix.inputs[6]); mix.inputs[7].default_value = (0.95, 0.95, 0.94, 1)
L.new(mix.outputs[2], bg.inputs[0])
# The camera sees the full sky, the walls are lit by a little less of it, so the sun stays in charge
seen = N.new('ShaderNodeMapRange'); L.new(N.new('ShaderNodeLightPath').outputs['Is Camera Ray'], seen.inputs[0]); seen.inputs[3].default_value = 0.6; seen.inputs[4].default_value = 1.0; L.new(seen.outputs[0], bg.inputs[1])

# ---------- Render ----------
p = bpy.context.preferences.addons['cycles'].preferences; p.compute_device_type = 'METAL'; p.get_devices()
for d in p.devices: d.use = d.type == 'METAL'
scene.render.engine = 'CYCLES'; c = scene.cycles; c.device = 'GPU'; c.samples = samples; c.use_denoising = True; c.max_bounces = 6; c.use_adaptive_sampling = True; c.adaptive_threshold = 0.03; c.transparent_max_bounces = 12
scene.view_settings.view_transform = 'AgX'; scene.view_settings.look = 'AgX - Medium High Contrast'; scene.view_settings.exposure = 0.05
scene.render.resolution_x, scene.render.resolution_y = W, H; scene.render.resolution_percentage = 100
cam = bpy.data.objects.new('Camera', bpy.data.cameras.new('Camera')); scene.collection.objects.link(cam); scene.camera = cam; cam.data.clip_start = 0.1; cam.data.clip_end = 2000; cam.data.sensor_fit = 'VERTICAL'
if blend: bpy.ops.wm.save_as_mainfile(filepath=blend)
for v in views:
    name, nums = v.split('='); n = [float(x) for x in nums.split(',')]
    a, t = up(*n[:3]), up(*n[3:6]); cam.location = a; cam.rotation_euler = (t - a).to_track_quat('-Z', 'Y').to_euler(); cam.data.angle = math.radians(n[6] if len(n) > 6 else 45)
    scene.render.filepath = f'{out}/{name}.png'; bpy.ops.render.render(write_still=True); print('RENDERED', name, flush=True)
