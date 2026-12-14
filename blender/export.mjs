// Turns the web model into palace.glb for Blender (see README). Repeated pieces are split by colour, which Blender would otherwise lose.
import { BackSide, Color, InstancedMesh, Object3D } from 'three';
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js';
import { build } from '../src/palace3d.mjs';

export async function toGLB() {
  const scene = build(() => {}, 1024); await new Promise(r => setTimeout(r, 5000));
  const drop = []; scene.updateMatrixWorld(true);
  scene.traverse(o => { if (o.material?.side === BackSide || o.isLight || o.userData.web) { drop.push(o); return; } if (o.isInstancedMesh) drop.push(o); });
  for (const o of drop) if (o.isInstancedMesh && !o.userData.web) {
    const sets = new Map(), c = new Color(), tag = o.material;
    for (let i = 0; i < o.count; i++) { if (o.instanceColor) o.getColorAt(i, c); const k = o.instanceColor ? c.getHexString() : ''; (sets.get(k) || sets.set(k, []).get(k)).push(i); }
    for (const [k, ids] of sets) { let m = tag; if (k) { m = tag.clone(); m.color.multiply(new Color('#' + k)); m.name = (tag.name || 'tint') + '_' + k; }
      const n = new InstancedMesh(o.geometry, m, ids.length), q = new Object3D(); ids.forEach((id, j) => { o.getMatrixAt(id, q.matrix); n.setMatrixAt(j, q.matrix); }); o.parent.add(n); n.position.copy(o.position); n.quaternion.copy(o.quaternion); n.scale.copy(o.scale); }
  }
  drop.forEach(o => o.removeFromParent());
  return new GLTFExporter().parseAsync(scene, { binary: true, onlyVisible: true, maxTextureSize: 4096 });
}

const a = document.createElement('a'); a.textContent = 'Save palace.glb'; a.href = '#'; document.body.append(a);
a.onclick = async e => { e.preventDefault(); const l = document.createElement('a'); l.href = URL.createObjectURL(new Blob([await toGLB()])); l.download = 'palace.glb'; l.click(); };
