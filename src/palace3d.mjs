// The Emir's palace and the Central Mosque in 3D.
// Plan: traced from satellite imagery (one unit is one metre, +x is east, +z is south, the mosque is the origin).
// Heights and details: measured from photographs and drone film. Lettering: cut from CC0 photographs of the walls.
// Bundled into public/js/palace3d.js (see README).
import {
  ACESFilmicToneMapping, BackSide, BoxGeometry, BufferGeometry, CanvasTexture, CatmullRomCurve3, Color, ConeGeometry, CylinderGeometry,
  DirectionalLight, DoubleSide, ExtrudeGeometry, Float32BufferAttribute, Fog, Group, HemisphereLight, InstancedMesh, LatheGeometry, MathUtils, Mesh, MeshBasicMaterial,
  MeshStandardMaterial, Object3D, PCFShadowMap, Path, PerspectiveCamera, PlaneGeometry, PMREMGenerator, RepeatWrapping, Scene, ShaderMaterial, Shape, ShapeGeometry, SphereGeometry,
  SRGBColorSpace, TextureLoader, TorusGeometry, TubeGeometry, Vector2, Vector3, WebGLRenderer,
} from 'three';
import { COLORS, ROOFS, TREES } from './town3d.mjs';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

/* ---------- Tools ---------- */
// Deterministic, so the city looks the same on every visit
let seed = 7;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

function painted(w, h, draw, repeat) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; t.anisotropy = 8;
  if (repeat) { t.wrapS = t.wrapT = RepeatWrapping; t.repeat.set(...(Array.isArray(repeat) ? repeat : [repeat, repeat])); }
  return t;
}
// Uneven render, rain streaks and dust. `by` is how many times it repeats per metre.
const grain = (base, spots, streaks, by) => painted(512, 512, (g, w, h) => {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 6000; i++) { const v = rnd(); g.fillStyle = `rgba(${v > 0.5 ? '255,255,255' : spots},${0.02 + rnd() * 0.05})`; const r = 1 + rnd() * 3; g.fillRect(rnd() * w, rnd() * h, r, r); }
  for (let i = 0; i < streaks; i++) { const x = rnd() * w, y = rnd() * h, l = 30 + rnd() * 120, f = g.createLinearGradient(0, y, 0, y + l); f.addColorStop(0, `rgba(${spots},.13)`); f.addColorStop(1, `rgba(${spots},0)`); g.fillStyle = f; g.fillRect(x, y, 1 + rnd() * 4, l); }
}, by);

const mat = (color, o = {}) => new MeshStandardMaterial({ color, roughness: 0.9, ...o });
/* Real surfaces: nine CC0 scans from Poly Haven with their own colour taken out, so the colours measured here stay.
   They are laid on by place in the world, not by the shape of each piece, so a pebble has its true size on every wall.
   [file, metres across, strength, relief in metres, rain streaks and dust at the foot] */
const SKINS = { plaster: ['plaster', 2.4, 0.95, 0.004, 0.5], paint: ['plaster', 2.4, 1.1, 0.004, 0.3], stone: ['stone', 1.8, 0.9, 0.003, 0.22], asphalt: ['asphalt', 4, 1, 0.006, 0], sand: ['sand', 3.4, 0.75, 0.007, 0], laterite: ['laterite', 3, 0.7, 0.009, 0], concrete: ['concrete', 3, 0.8, 0.003, 0], roof: ['roof', 3.2, 0.75, 0.004, 0], metal: ['metal', 1.6, 0.8, 0.002, 0], wood: ['wood', 1.2, 1, 0.003, 0], bark: ['bark', 1.3, 1.3, 0.012, 0], palm: ['palm', 1.4, 1.2, 0.008, 0] };
let scan = () => null;
function skin(m, kind) {
  const [file, size, strength, relief, rain] = SKINS[kind], map = { value: scan(file) }, set = { value: [1 / size, strength, relief, rain] };
  m.userData.skin = kind; m.customProgramCacheKey = () => 'skin';
  m.onBeforeCompile = s => {
    s.uniforms.skinMap = map; s.uniforms.skinSet = set;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vAt; varying vec3 vOut;').replace('#include <project_vertex>', `#include <project_vertex>
      vec4 sAt = vec4(transformed, 1.); vec3 sOut = objectNormal;
      #ifdef USE_INSTANCING
        sAt = instanceMatrix * sAt; sOut = mat3(instanceMatrix) * sOut;
      #endif
      vAt = (modelMatrix * sAt).xyz; vOut = mat3(modelMatrix) * sOut;`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vAt; varying vec3 vOut; uniform sampler2D skinMap; uniform float skinSet[4]; float skinHigh;').replace('#include <map_fragment>', `#include <map_fragment>
      { vec3 n = abs(vOut); bool lies = n.y > max(n.x, n.z); vec2 q = lies ? vAt.xz : vec2(n.x > n.z ? vAt.z : vAt.x, vAt.y);
        vec3 near = texture2D(skinMap, q * skinSet[0]).rgb, broad = texture2D(skinMap, q.yx * skinSet[0] * 0.17 + 0.37).rgb;
        vec3 d = near * 1.3 + broad * 0.7; skinHigh = dot(near, vec3(0.333));
        diffuseColor.rgb *= max(vec3(0.), 1. + (d - 1.) * skinSet[1]);
        if (skinSet[3] > 0. && !lies) {
          float run = texture2D(skinMap, vec2(q.x * 0.55, q.y * 0.035)).g, foot = smoothstep(2.1, 0.5, vAt.y - broad.r * 1.4);
          diffuseColor.rgb *= 1. - skinSet[3] * 0.55 * smoothstep(0.55, 0.72, run);
          diffuseColor.rgb *= mix(vec3(1.), vec3(0.86, 0.71, 0.59), foot * skinSet[3]);
        } }`).replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
      { vec3 a = dFdx(-vViewPosition), b = dFdy(-vViewPosition), u = cross(b, normal), v = cross(normal, a); float k = dot(a, u);
        normal = normalize(abs(k) * normal - sign(k) * (dFdx(skinHigh) * u + dFdy(skinHigh) * v) * skinSet[2] * 5.); }`);
  };
  return m;
}
// Clipped hedge with its red flowers, court paving with joints, and the seams of the lead domes. None of these touch rnd(), so the town stays put.
const dice = n => { const v = Math.sin(n * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v); };
const clipped = () => painted(512, 256, (g, w, h) => { g.fillStyle = '#23401a'; g.fillRect(0, 0, w, h); for (let i = 0; i < 5200; i++) { const x = dice(i) * w, y = dice(i + 0.3) * h; g.fillStyle = ['#3d6b25', '#4f8330', '#2f5720', '#679a3c', '#82ad4a'][Math.floor(dice(i + 0.6) * (y < h * 0.3 ? 5 : 4))]; g.beginPath(); g.ellipse(x, y, 5, 2.6, dice(i + 0.9) * 3.14, 0, 7); g.fill(); } g.fillStyle = '#d3271f'; for (let i = 0; i < 26; i++) { g.beginPath(); g.arc(dice(i + 70.2) * w, dice(i + 80.4) * h, 3.6, 0, 7); g.fill(); } }, 1);
const tiled = (a, b) => painted(512, 512, (g, w) => { g.fillStyle = a; g.fillRect(0, 0, w, w); for (let j = 0; j < 8; j++) for (let i = 0; i < 4; i++) { g.fillStyle = `rgba(${dice(i + j * 9.1) > 0.5 ? '255,250,240' : '70,58,48'},${dice(i * 3 + j) * 0.1})`; g.fillRect(i * 128 + (j % 2) * 64, j * 64, 128, 64); } g.strokeStyle = b; g.lineWidth = 2.5; for (let j = 0; j < 8; j++) { g.beginPath(); g.moveTo(0, j * 64); g.lineTo(w, j * 64); for (let i = 0; i < 5; i++) { g.moveTo(i * 128 + (j % 2) * 64, j * 64); g.lineTo(i * 128 + (j % 2) * 64, j * 64 + 64); } g.stroke(); } }, 0.2);
const speckled = () => painted(1024, 128, (g, w, h) => { g.fillStyle = '#b89d74'; g.fillRect(0, 0, w, h); for (let i = 0; i < 2600; i++) { g.fillStyle = ['rgba(116,84,48,.32)', 'rgba(224,204,168,.32)', 'rgba(150,116,74,.35)'][i % 3]; g.beginPath(); g.ellipse(dice(i) * w, dice(i + 0.4) * h, 3 + dice(i + 0.7) * 11, 2 + dice(i + 0.2) * 3, 0.7 + dice(i + 0.5) * 0.5, 0, 7); g.fill(); } g.strokeStyle = 'rgba(84,62,38,.5)'; g.lineWidth = 1.5; for (let i = 0; i < 18; i++) { g.beginPath(); g.moveTo(i * w / 18, 0); g.lineTo(i * w / 18, h); g.stroke(); } });
const leadSheets = () => painted(1024, 256, (g, w, h) => { g.fillStyle = '#837b7b'; g.fillRect(0, 0, w, h); for (let i = 0; i < 48; i++) for (let j = 0; j < 7; j++) { g.fillStyle = `rgba(${dice(i + j * 5.3) > 0.5 ? '200,190,188' : '30,26,28'},${dice(i * 2.7 + j) * 0.08})`; g.fillRect(i * w / 48, j * h / 7, w / 48, h / 7); } g.strokeStyle = 'rgba(40,34,36,.3)'; g.lineWidth = 2; for (let i = 0; i < 48; i++) { g.beginPath(); g.moveTo(i * w / 48, 0); g.lineTo(i * w / 48, h); g.stroke(); } });
const made = {};
const mats = () => { Object.assign(made, {
  white: mat('#ffffff', { map: grain('#f3f3f1', '120,120,115', 70, 0.12) }), plainWhite: mat('#f1f1ef'), whitewash: mat('#f1f1ef'), green: mat('#0a8162'), aqua: mat('#4dbfae'), olive: mat('#8d864d'), deep: mat('#0a6b52'),
  blue: mat('#426a79'), ceiling: mat('#aab2b3'), slot: mat('#46575a'), glass: mat('#3d4d55', { roughness: 0.25 }), wood: mat('#5a4030'),
  bronze: mat('#8a6532', { metalness: 0.25, roughness: 0.5 }), dome: mat('#a17f4a', { metalness: 0.22, roughness: 0.55 }), iron: mat('#23302c', { roughness: 0.6 }),
  gold: mat('#e0a32e', { metalness: 0.3, roughness: 0.32, emissive: '#6a4000', emissiveIntensity: 0.28 }),
  blueRoof: mat('#3f6a8c', { roughness: 0.6 }), redRoof: mat('#8e4430', { roughness: 0.8 }), rust: mat('#8a4a2c'), slab: mat('#a39c8c', { map: grain('#ffffff', '70,80,50', 60, 0.12) }), tealRoof: mat('#76a283'), greyRoof: mat('#8d969c'), beigeRoof: mat('#b59b77'),
  yellow: mat('#dfc684'), cream: mat('#e3cda6'), brick: mat('#a5603c'), panel: mat('#cf9a68'), grey: mat('#6d615d', { roughness: 0.6 }), copper: mat('#d08a5c', { roughness: 0.55 }), dark: mat('#241e1b'),
  road: mat('#ffffff', { map: grain('#94877d', '60,55,50', 0, 0.04) }), earth: mat('#ffffff', { map: grain('#bf8c68', '115,65,40', 0, 0.03) }), forecourt: mat('#ffffff', { map: grain('#b18d7b', '95,65,50', 0, 0.045) }), sand: mat('#ffffff', { map: grain('#cbb192', '120,95,70', 0, 0.03) }),
  lime: mat('#b9c596', { map: grain('#ffffff', '70,80,50', 40, 0.14) }), concrete: mat('#ffffff', { map: grain('#cfc4b2', '110,100,85', 30, 0.06) }), path: mat('#b9b3a2'), leaf: mat('#4c7a35'), trim: mat('#e9d6b0'), hedge: mat('#ffffff', { map: clipped() }), court: mat('#ffffff', { map: tiled('#c2b199', '#ae9d86') }), pink: mat('#ffffff', { map: tiled('#c8a596', '#b89384') }), granite: mat('#ffffff', { roughness: 0.45, map: speckled() }), lead: mat('#ffffff', { roughness: 0.55, map: leadSheets() }), trunk: mat('#6f5440'), earth2: mat('#ffffff', { map: grain('#b08a68', '95,60,40', 0, 0.05) }), paving: mat('#ffffff', { map: grain('#b7a48a', '90,75,60', 0, 0.2) }), pavers: mat('#f0dfc4', { map: painted(512, 512, (g, w, h) => { g.fillStyle = '#8b8073'; g.fillRect(0, 0, w, h); for (let j = 0; j < 16; j++) for (let i = -1; i < 8; i++) { const v = 150 + rnd() * 34; g.fillStyle = `rgb(${v + 14},${v + 2},${v - 12})`; g.beginPath(); g.roundRect(i * 64 + (j % 2) * 32 + 2, j * 32 + 2, 60, 28, 5); g.fill(); } }, 0.5) }), redPavers: mat('#b56a58'),
  ground: mat('#ffffff', { map: grain('#b98a66', '110,60,35', 0, 0.02) }),
  leaves: mat('#ffffff', { side: DoubleSide, alphaTest: 0.45, map: painted(256, 256, (g, w, h) => { for (let i = 0; i < 84; i++) { const r = Math.sqrt(rnd()) * 108, t = rnd() * 6.3, v = 120 + rnd() * 135; g.fillStyle = `rgb(${v},${v},${v * 0.9})`; g.save(); g.translate(128 + Math.cos(t) * r, 128 + Math.sin(t) * r); g.rotate(rnd() * 6.3); g.beginPath(); g.moveTo(-20, 0); g.quadraticCurveTo(0, -11, 20, 0); g.quadraticCurveTo(0, 11, -20, 0); g.fill(); g.restore(); } }) }),
}); Object.entries({ plaster: ['white', 'whitewash', 'cream', 'yellow', 'panel', 'trim'], paint: ['green', 'deep', 'aqua', 'olive', 'blue'], stone: ['brick', 'granite', 'pink', 'copper'], asphalt: ['road'], sand: ['earth', 'forecourt', 'earth2', 'sand'], laterite: ['ground'], concrete: ['court', 'concrete', 'path', 'slab', 'paving', 'pavers', 'redPavers'], roof: ['blueRoof', 'redRoof', 'rust', 'tealRoof', 'beigeRoof'], metal: ['iron'], wood: ['wood'] }).forEach(([kind, list]) => list.forEach(k => skin(made[k], kind))); };
const M = made;

const add = (to, geo, m, x = 0, y = 0, z = 0, ry = 0) => {
  const o = new Mesh(geo, m);
  o.position.set(x, y, z); o.rotation.y = ry; o.castShadow = o.receiveShadow = true;
  to.add(o);
  return o;
};
const box = (to, m, w, h, d, x, y, z, ry) => add(to, new BoxGeometry(w, h, d), m, x, y + h / 2, z, ry);
const dome = (to, m, r, x, y, z, squash = 1) => { const o = add(to, new SphereGeometry(r, 40, 18, 0, Math.PI * 2, 0, Math.PI / 2), m, x, y, z); o.scale.y = squash; return o; };
const many = (to, geo, m, spots) => {
  const o = new InstancedMesh(geo, m, spots.length), d = new Object3D();
  spots.forEach(([x, y, z, sx = 1, sy = sx, sz = sx, ry = 0], i) => { d.position.set(x, y, z); d.scale.set(sx, sy, sz); d.rotation.y = ry; d.updateMatrix(); o.setMatrixAt(i, d.matrix); });
  o.castShadow = o.receiveShadow = true; o.frustumCulled = false;
  to.add(o);
  return o;
};
const flat = (to, w, h, m, x, y, z, ry = 0) => { const o = add(to, new PlaneGeometry(w, h), m, x, y, z, ry); o.castShadow = false; return o; };
const extrude = (shape, depth) => new ExtrudeGeometry(shape, { depth, bevelEnabled: false, curveSegments: 6 });
const label = (text, font, color, w = 1024, h = 160) => new MeshStandardMaterial({ transparent: true, roughness: 0.8, side: DoubleSide, depthWrite: false, map: painted(w, h, g => { g.font = font; g.fillStyle = color; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, w / 2, h / 2, w * 0.97); }) });

// A pixel of the satellite picture as a place on the ground. Roofs lean in that picture, so the height `h` moves them back.
const at = (px, py, h = 0) => [(px + 0.11 * h - 433) * 0.2953, (py - 1.45 * h - 562) * 0.2953];
// A wall from A to B, as seen from outside with A on the left: x runs along it, +z points out
function facing(to, A, B) {
  const g = new Group(), dx = B[0] - A[0], dz = B[1] - A[1];
  g.position.set(A[0], 0, A[1]); g.rotation.y = Math.atan2(-dz, dx); to.add(g);
  return [g, Math.hypot(dx, dz)];
}
const outline = (points, S = Shape) => { const s = new S(); points.forEach(([x, z], i) => (i ? s.lineTo(x, -z) : s.moveTo(x, -z))); s.closePath(); return s; };
function ground(to, m, points, y) { const o = add(to, new ShapeGeometry(outline(points)), m, 0, y, 0); o.rotation.x = -Math.PI / 2; o.castShadow = false; return o; }
function block(to, wall, roof, points, h, y = 0) { const g = extrude(outline(points), h), o = add(to, g, [roof, wall], 0, y, 0); o.rotation.x = -Math.PI / 2; return o; }

/* ---------- The palace's own shapes ---------- */
// Its arch: straight up, a tight shoulder, then a nearly straight run to the point. Drawn from right to left.
function arch(s, x0, x1, spring, shoulder, top) {
  const c = (x0 + x1) / 2, k = (x1 - x0) / 2, y = shoulder + (top - shoulder) * 0.5;
  s.lineTo(x1, spring); s.lineTo(x1, shoulder);
  s.quadraticCurveTo(x1, y - (top - shoulder) * 0.06, c + k * 0.66, y + (top - shoulder) * 0.1);
  s.lineTo(c, top);
  s.lineTo(c - k * 0.66, y + (top - shoulder) * 0.1);
  s.quadraticCurveTo(x0, y - (top - shoulder) * 0.06, x0, shoulder);
  s.lineTo(x0, spring);
}
const door = (x, w, shoulder, top, y = 0) => { const p = new Path(), b = y || -0.2; p.moveTo(x - w / 2, b); p.lineTo(x + w / 2, b); arch(p, x - w / 2, x + w / 2, y + 0.1, shoulder, top); p.closePath(); return p; };
// A row of arches on columns, cut as one opening so that only the columns stand between them
function arcade(x0, n, pitch, w, y, spring, shoulder, top) {
  const p = new Path(), l = x0 + (pitch - w) / 2;
  p.moveTo(l, y || -0.2); p.lineTo(l + (n - 1) * pitch + w, y || -0.2);
  for (let i = n - 1; i >= 0; i--) arch(p, l + i * pitch, l + i * pitch + w, spring, shoulder, top);
  p.closePath();
  return p;
}
// A wall with openings. The cut edges are green, as they are painted.
function wall(to, w, y0, y1, depth, holes, z, face = M.white, edge = M.green) {
  y0 ||= -0.3;
  const s = new Shape(); s.moveTo(0, y0); s.lineTo(w, y0); s.lineTo(w, y1); s.lineTo(0, y1); s.closePath(); s.holes = holes;
  const g = extrude(s, depth), side = g.groups.pop();
  g.addGroup(side.start, 24, 0); g.addGroup(side.start + 24, side.count - 24, 1);
  return add(to, g, [face, edge], 0, 0, z);
}
// The battlements: necks with pointed heads, scooped between. Horns stand at the corners.
function battlements(to, L, y, z, { pitch = 0.63, depth = 0.22, x = 0, ry = 0, horns = false, m = M.white } = {}) {
  const n = Math.max(1, Math.round(L / pitch)), p = L / n, s = new Shape();
  s.moveTo(0, -0.12); s.lineTo(L, -0.12); s.lineTo(L, horns ? 0.46 : 0);
  if (horns) s.quadraticCurveTo(L - 0.1, 0.1, L - 0.35, 0);
  for (let i = n - 1; i >= 0; i--) {
    const c = p * (i + 0.5);
    if (!(horns && i === n - 1)) s.lineTo(c + p / 2, 0);
    s.quadraticCurveTo(c + 0.17, 0.06, c + 0.14, 0.24); s.lineTo(c + 0.14, 0.33); s.lineTo(c, 0.48); s.lineTo(c - 0.14, 0.33); s.lineTo(c - 0.14, 0.24); s.quadraticCurveTo(c - 0.17, 0.06, c - p / 2, 0);
  }
  if (horns) { s.lineTo(0.35, 0); s.quadraticCurveTo(0.1, 0.08, 0, 0.46); }
  s.closePath();
  const o = add(to, extrude(s, depth), m, x, y, z, ry);
  return o;
}
// The green sill: a band with a stepped hump under every column
function sill(to, x0, n, pitch, y, band, hump, depth, z, m = M.green) {
  const s = new Shape(), L = n * pitch, t = y + band;
  s.moveTo(x0, y); s.lineTo(x0 + L, y); s.lineTo(x0 + L, t + hump);
  for (let i = n; i >= 0; i--) {
    const c = x0 + i * pitch;
    if (i < n) { s.lineTo(c + 0.42, t); s.quadraticCurveTo(c + 0.4, t + hump * 0.75, c + 0.2, t + hump * 0.8); s.lineTo(c + 0.17, t + hump); }
    if (i > 0) { s.lineTo(c - 0.17, t + hump); s.lineTo(c - 0.2, t + hump * 0.8); s.quadraticCurveTo(c - 0.4, t + hump * 0.75, c - 0.42, t); }
  }
  s.closePath();
  add(to, extrude(s, depth), m, 0, 0, z);
}
function railing(to, x0, n, pitch, y, h, z) {
  const bars = [], rails = [], k = Math.round((pitch - 0.3) / 0.17);
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < k; j++) bars.push([x0 + i * pitch + 0.15 + (pitch - 0.3) * (j + 0.5) / k, y + h / 2, z, 0.03, h, 0.03]);
    rails.push([x0 + (i + 0.5) * pitch, y + h, z, pitch - 0.2, 0.05, 0.05], [x0 + (i + 0.5) * pitch, y + h + 0.17, z, pitch - 0.2, 0.035, 0.035]);
  }
  many(to, new BoxGeometry(1, 1, 1), M.plainWhite, [...bars, ...rails]);
}
const columns = (to, xs, y0, y1, r, z, m = M.green) => many(to, new CylinderGeometry(1, 1, 1, 14), m, xs.map(x => [x, (y0 + y1) / 2, z, r, y1 - y0, r]));
const row = (n, f) => Array.from({ length: n }, (_, i) => f(i));

/* One wing: a pointed arcade upstairs, standing out over a wider arcade at street level */
function wing(to, A, B, depth, { n, low, grille, hall, sign, open = 0 }) {
  const [g, L] = facing(to, A, B), pitch = L / n, w = pitch * 0.8, H = 7.2;
  wall(g, L, 2.85, H, 0.3, [arcade(0, n, pitch, w, 3.25, 5, 5.22, 5.95)], -0.3);
  battlements(g, L, H, -0.26);
  sill(g, 0, n, pitch, 3.25, 0.34, 0.32, 0.36, -0.31);
  columns(g, row(n + 1, i => Math.min(Math.max(i * pitch, 0.1), L - 0.1)), 3.9, 5.03, 0.125, -0.15);
  railing(g, 0, n, pitch, 3.59, 0.42, -0.15);
  box(g, M.ceiling, L, 0.4, 3.2, L / 2, 2.86, -1.9); box(g, M.ceiling, L, 0.2, depth - 0.7, L / 2, 6.35, -depth / 2); if (open) box(g, M.ceiling, L, 0.3, depth - 3.6, L / 2, 3, -depth / 2 - 1.5);
  const shut = L - open * pitch; box(g, M.blue, shut, 4, 0.2, shut / 2, 3, -2.9); if (open) box(g, M.blue, 0.2, 4, depth - 3, shut, 3, -depth / 2 - 1.4);
  // Doors and vent blocks on the gallery wall
  for (let i = 1; i < n - open; i += 3) { box(g, i % 2 ? M.wood : M.slot, 0.9, i % 2 ? 2.1 : 0.7, 0.06, (i + 0.5) * pitch, i % 2 ? 3.35 : 5.1, -2.77); }
  // Street level
  const path = new Path(), m = 0.28, end = low[low.length - 1];
  path.moveTo(low[0][0] + m, -0.2); path.lineTo(end[0] + end[1] - m, -0.2);
  for (let i = low.length - 1; i >= 0; i--) arch(path, low[i][0] + m, low[i][0] + low[i][1] - m, 1.78, 2.02, 2.76);
  path.closePath();
  wall(g, L, 0, 2.95, 0.3, [path], -1.2);
  columns(g, low.slice(1).map(h => h[0]), 0, 1.8, 0.15, -1.05);
  box(g, M.blue, L, 2.95, 0.2, L / 2, 0, -4.3);
  for (let i = 0; i < low.length; i += 2) box(g, M.slot, 1.1, 1.1, 0.06, low[i][0] + low[i][1] / 2, 1, -4.17);
  if (grille) { const [x, k] = low[low.length - 1]; many(g, new BoxGeometry(1, 1, 1), M.plainWhite, [...row(18, i => [x + 0.35 + i * (k - 0.7) / 17, 1.25, -1.05, 0.035, 2.5, 0.035]), ...row(13, i => [x + k / 2, 0.1 + i * 0.2, -1.05, k - 0.6, 0.035, 0.035])]); }
  box(g, M.concrete, L - 0.3, 0.16, 4.2, L / 2, 0, -2.2);
  // The bay beside the north block is closed, with a door
  if (low[0][0] > 1) { const x = low[0][0]; box(g, M.blue, x + 0.1, 2.9, 0.12, x / 2, 0, -1); box(g, M.wood, 0.95, 2.05, 0.06, x * 0.62, 0, -0.92); box(g, M.glass, 0.7, 0.8, 0.06, x * 0.2, 1.1, -0.92); }
  // The far sign is out of focus in the only photograph that shows it, so its place and size are real but it cannot be read
  if (sign) flat(g, 3, 0.3, sign, L * 0.79, 3.05, 0.02);
  // The court side: plainer, with the same arches below
  const back = new Group(); back.position.set(L, 0, -depth); back.rotation.y = Math.PI; g.add(back);
  const bn = Math.round(L / 3.3), bp = L / bn;
  wall(back, L, 0, H, 0.3, [...(open ? [] : [arcade(0, bn, bp, bp * 0.86, 0, 1.85, 2.05, 2.75)]), ...(open ? [arcade(0.15, open, pitch, w, 3.6, 5, 5.22, 5.95)] : [])], -0.3); if (open) { railing(back, 0.15, open, pitch, 3.6, 0.5, -0.15); columns(back, row(open, i => 0.15 + (i + 1) * pitch), 3.6, 5.03, 0.12, -0.15); } battlements(back, L, H, -0.26);
  if (open) stair(back, L); else { columns(back, row(bn - 1, i => (i + 1) * bp), 0, 1.9, 0.16, -0.15); box(back, M.blue, L, 2.9, 0.1, L / 2, 0, -2); }
  if (!open) for (let i = 0; i < bn; i++) { box(back, M.wood, 1.3, 1.2, 0.08, (i + 0.5) * bp, 0.95, -1.92); if ((i + 0.5) * bp > open * pitch + 0.9) box(back, M.glass, 1.5, 1.1, 0.1, (i + 0.5) * bp, 4.4, 0.01); }
  if (hall) flat(back, 7.5, 0.6, label(hall, '700 96px "Instrument Sans",sans-serif', '#9c7a3c'), hall.length > 5 ? L - 6 : L / 2, 3.3, 0.03);
  for (const x of [0.12, L - 0.12]) { box(g, M.white, 0.24, H - 2.9, depth - 0.4, x, 2.9, -depth / 2); box(g, M.white, 0.24, 2.95, depth - 1.4, x, 0, -depth / 2 - 0.5); }
  return { g, L, H };
}
// The outside stair on the court side, against the gate block: one flight up to the first floor and a second above it to the roof, between solid white walls with a round opening
function stair(to, L) {
  const X = L - 7, run = 5.9, w = 1.35, n = 18, a = 3.3 / run, b = 3.4 / run, steps = [], shade = mat('#c3c8c4'), wallAt = (pts, z, hole, m = M.white) => { const s = new Shape(pts.map(q => new Vector2(X + q[0], q[1]))); if (hole) { const p = new Path(); p.absarc(X + hole[0], hole[1], hole[2], 0, Math.PI * 2, true); s.holes = [p]; } add(to, extrude(s, 0.16), m, 0, 0, z); };
  for (let i = 0; i < n; i++) { const x = X + (i + 0.5) * run / n; steps.push([x, a * (i + 0.5) * run / n, 0.1 + w / 2, run / n, 0.2, w], [x, 3.3 + b * (i + 0.5) * run / n, 0.1 + w / 2, run / n, 0.2, w]); }
  many(to, new BoxGeometry(1, 1, 1), M.concrete, steps); box(to, M.white, 1.1, 0.2, w + 0.2, X + run + 0.5, 3.15, 0.1 + w / 2); box(to, M.white, 1.5, 0.2, w + 0.2, X - 0.7, 3.2, 0.1 + w / 2);
  const z = 0.1 + w;
  wallAt([[-0.5, 0], [0.4, 0], [run, 2.95], [run + 1.05, 2.95], [run + 1.05, 4.3], [run, 4.3], [0, 1], [-0.5, 1]], z);
  wallAt([[-1.5, 3.05], [0.1, 3.05], [run, 6.35], [run + 1.05, 6.35], [run + 1.05, 7.75], [run, 7.7], [0, 4.3], [-1.5, 4.3]], z);
  // Set back between the two flights: the infill with its round opening, and the window under the stair
  const inner = z - 0.5;
  wallAt([[0.4, 0], [run + 1.05, 0], [run + 1.05, 6.4], [run, 6.4], [0.3, 3.2], [0.3, 0.6]], inner, [3.6, 3.75, 0.55], shade);
  box(to, M.slot, 1.3, 1.3, 0.04, X + 3.6, 3.1, inner - 0.1); box(to, M.slot, 0.9, 0.95, 0.05, X + 4.9, 0.9, inner + 0.16); box(to, M.plainWhite, 0.04, 0.95, 0.07, X + 4.9, 0.9, inner + 0.17);
  const ring = add(to, new TorusGeometry(0.57, 0.06, 8, 40), mat('#2c8f7c'), X + 3.6, 3.75, inner + 0.17); ring.castShadow = false;
  box(to, M.plainWhite, 0.85, 2, 0.06, X - 1.7, 0, 0.02); many(to, new BoxGeometry(1, 1, 1), M.slot, row(21, i => [X - 2.2 + (i % 7) * 0.2, 5.5 + Math.floor(i / 7) * 0.22, 0.02, 0.13, 0.14, 0.04])); box(to, M.white, 2.2, 0.14, 0.5, X - 1.2, 6, 0.2);
}
const pitched = (to, m, L, depth, x, y, z) => { const r = new Group(); for (const s of [-1, 1]) { const o = box(r, m, L, 0.08, depth / 2 + 0.1, 0, 0, s * depth / 4); o.rotation.x = s * 0.09; } r.position.set(x, y, z); to.add(r); };

/* The older street block north of the wings: broad bays upstairs, shops and windows below */
function northBlock(to) {
  const [g, L] = facing(to, at(655, 531.7, 7.4), at(626, 666.7, 7.4)), D = 7.8, n = 10, start = 10.4, pitch = (L - start - 0.3) / n, H = 7.9;
  wall(g, L, 2.52, H, 0.3, [arcade(start, n, pitch, pitch * 0.9, 3, 4.65, 4.85, 5.85)], -0.3); battlements(g, L, H, -0.26, { horns: true });
  sill(g, start, n, pitch, 3, 0.22, 0.2, 0.36, -0.31); railing(g, start, n, pitch, 3.22, 0.55, -0.15);
  columns(g, row(n + 1, i => start + i * pitch), 3.3, 4.7, 0.13, -0.15);
  box(g, M.blue, L - start, 4, 0.2, (L + start) / 2, 2.8, -2.6); box(g, M.ceiling, L - start, 0.2, 2.6, (L + start) / 2, 6.6, -1.5); box(g, M.ceiling, L, 0.4, 4, L / 2, 2.54, -2);
  for (const x of [2.4, 4.4, 6.6, 8.6]) box(g, M.glass, 0.95, 1.1, 0.1, x, 4, 0);
  for (let i = 0; i < n; i++) box(g, i % 2 ? M.wood : M.glass, 0.95, i % 2 ? 2.1 : 1.1, 0.06, start + (i + 0.5) * pitch, i % 2 ? 2.95 : 3.8, -2.47);
  // Street level, with one wide way through
  wall(g, L, 0, 2.6, 0.3, [door(L * 0.6, 5.4, 2.1, 2.45)], -1.6); box(g, M.slot, 5.4, 2.5, 0.1, L * 0.6, 0, -4);
  for (let i = 0; i < 13; i++) { const x = 1.6 + i * 3.15; if (Math.abs(x - L * 0.6) > 3.6) box(g, i % 3 === 1 ? M.wood : M.glass, i % 3 === 1 ? 0.95 : 1.25, i % 3 === 1 ? 2.05 : 1.1, 0.08, x, i % 3 === 1 ? 0 : 1, -1.29); }
  columns(g, row(12, i => 0.15 + i * (L - 0.3) / 11), 0, 2.56, 0.07, -0.14, M.deep);
  box(g, M.white, L, H, 0.3, L / 2, 0, -D + 0.15); battlements(g, L, H, -D + 0.05);
  box(g, M.white, 0.3, H, D - 1.6, 0.15, 0, -D / 2 - 0.8); box(g, M.white, 0.3, H - 2.5, 1.7, 0.15, 2.5, -0.9); battlements(g, D - 0.4, H, 0, { x: 0.04, ry: Math.PI / 2 }).position.z = -0.1;
  // The south side turns the corner with one wide balcony arch, over a door and windows
  const f = new Group(); f.position.set(L, 0, 0); f.rotation.y = Math.PI / 2; g.add(f);
  wall(f, D, 2.52, H, 0.3, [arcade(0.35, 1, 3.3, 2.9, 3, 4.75, 4.95, 5.85)], -0.3); battlements(f, D, H, -0.26);
  sill(f, 0.35, 1, 3.3, 3, 0.22, 0.2, 0.36, -0.31); railing(f, 0.35, 1, 3.3, 3.22, 0.55, -0.15);
  box(f, M.white, D - 1.6, 2.6, 0.3, D / 2 + 0.8, 0, -0.35); box(f, M.wood, 0.9, 2.05, 0.06, 3.2, 0, -0.18); for (const x of [2.1, 4.5]) box(f, M.glass, 0.8, 1.1, 0.06, x, 1, -0.18);
  pitched(g, M.redRoof, L - 0.6, D - 0.8, L / 2, 7.45, -D / 2);
}

/* The gatehouse, its tower, medallion, dome and flag */
function gatehouse(to, art) {
  const [g, W] = facing(to, at(609, 776, 8.4), at(617, 815, 8.4)), D = 9.5, H = 8.34, c = W / 2;
  const openings = () => [door(c - 0.08, 3.8, 2.38, 3.62), door(c - 4.18, 1.65, 2.12, 2.93), door(c + 4.06, 1.76, 2.12, 2.93), arcade(c - 4.62, 4, 2.31, 2.02, 4.74, 6.56, 6.95, 7.52)];
  const face = (z, ry) => {
    const f = new Group(); f.position.set(ry ? W : 0, 0, z); f.rotation.y = ry; g.add(f);
    wall(f, W, 0, H, 0.36, openings(), -0.36);
    battlements(f, W, H, -0.24, { horns: true });
    sill(f, c - 4.62, 4, 2.31, 4.74, 0.42, 0.3, 0.42, -0.37); railing(f, c - 4.62, 4, 2.31, 5.16, 0.42, -0.18);
    columns(f, [c - 2.31, c, c + 2.31], 5.46, 6.6, 0.14, -0.18);
    return f;
  };
  const front = face(0, 0); face(-D, Math.PI);
  // Sides, floors and the blue passages between
  for (const x of [0.15, W - 0.15]) { box(g, M.white, 0.3, H, D - 0.7, x, 0, -D / 2); battlements(g, D - 0.3, H, -0.15, { x: x < 1 ? 0.02 : W - 0.24, ry: Math.PI / 2 }); }
  box(g, M.blue, W - 0.6, 0.5, D - 0.7, c, 4.1, -D / 2); box(g, M.slab, W - 0.5, 0.25, D - 0.5, c, 7.95, -D / 2);
  box(g, M.ceiling, W - 0.6, 0.1, D - 0.7, c, 7.84, -D / 2);
  for (const [x0, x1] of [[0.3, c - 5.02], [c - 3.33, c - 2], [c + 1.84, c + 3.16], [c + 4.96, W - 0.3]]) box(g, M.blue, x1 - x0, 4.1, D - 0.72, (x0 + x1) / 2, 0, -D / 2);
  for (const z of [-3.2, -6.4]) columns(g, [c - 2.31, c, c + 2.31], 4.6, 7.9, 0.16, z);
  box(g, M.blue, 0.1, 3.3, D - 0.8, 0.36, 4.6, -D / 2); box(g, M.wood, 0.06, 2.1, 0.9, 0.44, 4.6, -3);
  // The inner arch, rounder than the outer one, and its iron gates folded back
  for (const [x, w, r, y] of [[c - 0.08, 3.84, 1.45, 2], [c - 4.18, 1.69, 0.68, 1.9], [c + 4.06, 1.8, 0.72, 1.9]]) {
    const s = new Shape(); s.moveTo(x - w / 2, 0); s.lineTo(x + w / 2, 0); s.lineTo(x + w / 2, 4.1); s.lineTo(x - w / 2, 4.1); s.closePath();
    const p = new Path(); p.moveTo(x - r, 0); p.lineTo(x + r, 0); p.lineTo(x + r, y); p.absellipse(x, y, r, r * 1.12, 0, Math.PI, false); p.closePath(); s.holes = [p];
    add(g, extrude(s, 0.25), [M.blue, M.green], 0, 0, -2.6);
    for (const k of [-1, 1]) ironLeaf(g, x + k * (r - 0.03), -2.62, r * 0.98, y + r * 0.7, k);
  }
  // The greeting over the gate, as it is written on the wall
  flat(front, 8.46, 3, art('gate.webp'), c - 0.08, 3.27, 0.035);
  box(front, M.slot, 0.28, 0.34, 0.14, c - 0.1, 4.68, 0.1);
  flat(front, 0.56, 0.16, label('SUFHI GATE', '700 110px "Instrument Sans",sans-serif', '#6d6455', 640), c + 2.36, 1.88, 0.02);

  // The tower
  const t = new Group(); t.position.set(c + 0.08, 0, -1.67 - 2.46); g.add(t);
  const S = 4.92, top = 11.22;
  box(t, M.white, S - 0.04, top - 8, S - 0.04, 0, 8, 0); box(t, M.slab, S - 0.5, 0.1, S - 0.5, 0, top - 0.06, 0);
  const name = label('ILORIN', '700 120px "Instrument Serif","Times New Roman",serif', '#7b5a30', 512, 128), medal = art('medal.webp');
  for (let k = 0; k < 4; k++) {
    const f = new Group(); f.rotation.y = -k * Math.PI / 2; t.add(f);
    // The rim rises to a horn at each corner
    const s = new Shape(); s.moveTo(-S / 2, -0.1); s.lineTo(S / 2, -0.1); s.lineTo(S / 2, 0.66); s.quadraticCurveTo(S / 2 - 0.12, 0.34, S / 2 - 0.55, 0.3); s.lineTo(-S / 2 + 0.55, 0.3); s.quadraticCurveTo(-S / 2 + 0.12, 0.34, -S / 2, 0.66); s.closePath();
    add(f, extrude(s, 0.2), M.white, 0, top, S / 2 - 0.2);
    for (const x of [-2.15, -1.72, -1.27, 1.27, 1.72, 2.15]) box(f, M.slot, 0.13, 2.25, 0.06, x, 8.25, S / 2 - 0.02);
    box(f, M.bronze, 2.66, 0.05, 0.08, 0, 10.5, S / 2); box(f, M.plainWhite, 2.3, 2.2, 0.04, 0, 8.3, S / 2 - 0.01);
    flat(f, 2, 0.5, name, 0, 10.98, S / 2 + 0.03);
    const rim = add(f, new CylinderGeometry(0.82, 0.82, 0.12, 48), M.bronze, 0, 9.58, S / 2 + 0.05); rim.rotation.x = Math.PI / 2;
    flat(f, 1.62, 1.62, medal, 0, 9.58, S / 2 + 0.12);
  }
  dome(t, M.dome, 1.91, 0, top, 0, 1.08);
  add(t, new CylinderGeometry(0.03, 0.04, 3.4, 8), M.plainWhite, -0.12, top + 1.93, S / 2 - 0.35).rotation.z = 0.07;
  const flag = add(t, new PlaneGeometry(0.82, 0.5, 12, 1), new MeshStandardMaterial({ side: DoubleSide, roughness: 0.9, map: painted(96, 48, x => { x.fillStyle = '#0b7d4b'; x.fillRect(0, 0, 96, 48); x.fillStyle = '#fff'; x.fillRect(32, 0, 32, 48); }) }), -0.66, top + 3.25, S / 2 - 0.35);
  const v = flag.geometry.attributes.position; for (let i = 0; i < v.count; i++) { const x = v.getX(i) - 0.41; v.setZ(i, Math.sin(x * 6) * 0.07); v.setY(i, v.getY(i) + x * 0.5); } flag.geometry.computeVertexNormals();
  // Moss on the terrace
  box(g, mat('#7d8a3c'), 2, 0.03, 3, 1.5, 8.2, -5.5);
}
// One leaf of the iron gates: bars with spearheads, scrolls above and below, standing open against the passage wall
function ironLeaf(to, x, z, w, h, side) {
  const leaf = new Group(), bar = (a, b, c, d, r = 0.022) => { const l = Math.hypot(c - a, d - b), o = add(leaf, new CylinderGeometry(r, r, l, 6), M.iron, (a + c) / 2, (b + d) / 2, 0); o.rotation.z = Math.atan2(a - c, d - b); };
  const scroll = (cx, cy, r, s = 1) => { const pts = row(16, i => { const a = i / 15 * Math.PI * 2.6, k = r * (1 - i / 19); return new Vector3(cx + s * Math.cos(a) * k, cy + Math.sin(a) * k, 0); }); add(leaf, new TubeGeometry(new CatmullRomCurve3(pts), 22, 0.016, 5), M.iron); };
  const tall = h - 0.15; bar(0, 0, 0, tall, 0.035); bar(w, 0, w, tall * 0.72, 0.035); bar(0, 0.06, w, 0.06); bar(0, 0.72, w, 0.72); bar(0, tall * 0.8, w, tall * 0.62); bar(0, tall * 0.88, w, tall * 0.7);
  const n = Math.max(3, Math.round(w / 0.2));
  for (let i = 1; i < n; i++) { const a = i * w / n, b = tall * (0.62 - 0.1 * Math.sin(i / n * Math.PI)); bar(a, 0.72, a, b, 0.014); add(leaf, new ConeGeometry(0.03, 0.14, 6), M.iron, a, b + 0.06, 0); }
  const k = Math.max(2, Math.round(w / 0.34)); for (let i = 0; i < k; i++) { const a = (i + 0.5) * w / k; scroll(a, 0.54, w / k * 0.4, i % 2 ? 1 : -1); scroll(a, 0.24, w / k * 0.4, i % 2 ? -1 : 1); }
  scroll(w * 0.3, tall * 0.94, w * 0.17); scroll(w * 0.62, tall * 0.83, w * 0.15, -1);
  leaf.position.set(x, 0.03, z); leaf.rotation.y = side < 0 ? Math.PI / 2 - 0.16 : Math.PI / 2 + 0.16; to.add(leaf);
}

/* The round wall before the gate and the four pillars inside it, one for each war won */
function pillars(to) {
  const worn = mat('#ffffff', { map: painted(512, 512, (c, w, h) => { c.fillStyle = '#0d8463'; c.fillRect(0, 0, w, h); for (let i = 0; i < 5200; i++) { c.fillStyle = rnd() > 0.5 ? 'rgba(0,50,40,.1)' : 'rgba(170,240,215,.09)'; c.fillRect(rnd() * w, rnd() * h, 1 + rnd() * 5, 1 + rnd() * 2); } for (let i = 0; i < 12; i++) { c.fillStyle = `rgba(${rnd() > 0.6 ? '170,100,75' : '190,205,195'},.3)`; const x = rnd() * w, y = rnd() * h; for (let j = 0; j < 12; j++) c.fillRect(x + rnd() * 34, y + rnd() * 16, 2 + rnd() * 8, 1 + rnd() * 5); } }, 0.5) });
  const [x, z] = at(574.6, 780.4), g = new Group(); g.position.set(x - 0.84, 0, z - 0.17); g.scale.set(1.22, 1, 1.22); to.add(g);
  const curve = (pts, h, m, w) => { const s = new Shape(); const o = pts.map(p => p[0]), i = pts.map(p => p[1]).reverse(); [...o, ...i].forEach(([a, b], k) => (k ? s.lineTo(a, -b) : s.moveTo(a, -b))); s.closePath(); const e = add(g, extrude(s, h), m, 0, w, 0); e.rotation.x = -Math.PI / 2; };
  // A circle cut flat on the side that faces the gate, where it opens. The outline comes from the satellite picture and the film.
  const rim = new CatmullRomCurve3([[582.9, 774.8], [579.7, 771.4], [576.1, 770.5], [573, 772.3], [569, 776.7], [567.1, 781], [567, 785], [568.4, 788], [573.2, 789.2], [579.5, 789.9], [581.5, 785.9], [581.7, 780]].map(q => { const [a, b] = at(...q); return new Vector3(a - x, 0, b - z); }), false, 'centripetal').getSpacedPoints(110);
  const band = t => rim.map((q, i) => { const a = rim[Math.max(i - 1, 0)], b = rim[Math.min(i + 1, rim.length - 1)], k = Math.hypot(b.x - a.x, b.z - a.z); return [[q.x, q.z], [q.x + (b.z - a.z) / k * t, q.z - (b.x - a.x) / k * t]]; });
  curve(band(0.24), 1.22, worn, 0); curve(band(0.28), 0.05, M.greyRoof, 1.22);
  // The wall that ties the basin to the gatehouse climbs with the ground
  const tail = new CatmullRomCurve3([[583.6, 773], [592, 770.8], [600, 769], [610, 766.5]].map(q => { const [a, b] = at(...q); return new Vector3(a, 0, b); })).getSpacedPoints(24);
  const sheet = (m, rows) => { // joins neighbouring points into one smooth skin; each row lists the points across it
    const v = [], uv = [], ix = [], w = rows[0].length; let d = 0; rows.forEach((r, i) => { if (i) d += Math.hypot(r[0][0] - rows[i - 1][0][0], r[0][2] - rows[i - 1][0][2]); r.forEach(q => { v.push(...q); uv.push(d / 4, q[1] / 4); }); });
    for (let i = 1; i < rows.length; i++) for (let k = 1; k < w; k++) { const a = (i - 1) * w + k - 1, b = a + 1, c = a + w, e = c + 1; ix.push(a, b, c, b, e, c); }
    const o = new BufferGeometry(); o.setAttribute('position', new Float32BufferAttribute(v, 3)); o.setAttribute('uv', new Float32BufferAttribute(uv, 2)); o.setIndex(ix); o.computeVertexNormals(); m.side = DoubleSide; add(to, o, m);
  };
  const line = tail.map((p, i) => { const a = tail[Math.max(i - 1, 0)], b = tail[Math.min(i + 1, tail.length - 1)], k = Math.hypot(b.x - a.x, b.z - a.z) || 1; return { x: p.x, z: p.z, u: (b.z - a.z) / k, v: -(b.x - a.x) / k, low: lift(p.x, p.z) - 0.2, top: 1.22 + i / (tail.length - 1) * (RISE - 0.1) }; });
  for (const e of [-0.12, 0.12]) sheet(worn, line.map(q => [[q.x + q.u * e, q.low, q.z + q.v * e], [q.x + q.u * e, q.top, q.z + q.v * e]]));
  const grey = mat('#8d969c'); sheet(grey, line.map(q => [[q.x - q.u * 0.14, q.top, q.z - q.v * 0.14], [q.x - q.u * 0.14, q.top + 0.05, q.z - q.v * 0.14], [q.x + q.u * 0.14, q.top + 0.05, q.z + q.v * 0.14], [q.x + q.u * 0.14, q.top, q.z + q.v * 0.14]]));
  sheet(worn, [line[0], line[0]].map((q, i) => [[q.x + q.u * (i ? 0.12 : -0.12), q.low, q.z + q.v * (i ? 0.12 : -0.12)], [q.x + q.u * (i ? 0.12 : -0.12), q.top, q.z + q.v * (i ? 0.12 : -0.12)]]));
  block(g, M.concrete, M.concrete, band(0.12).map(q => q[1]), 0.3);
  const worn2 = mat('#c9c5b8');
  // Four short carved posts with forked heads in a row, on a raised floor: one green, three white with a green band
  [[0.75, 1.15, 0.03, 1], [0.35, 0.4, 0.1, 0], [-0.05, -0.4, 0, 0], [-0.5, -1.05, -0.05, 0]].forEach(([a, b, lean, green]) => {
    const q = new Group(), one = green ? M.green : worn2; q.position.set(a, 0.3, b); q.rotation.x = lean; q.scale.set(0.82, 1, 0.82); g.add(q);
    add(q, new CylinderGeometry(0.085, 0.095, 0.74, 12), one, 0, 0.37, 0); for (let i = 0; i < (green ? 9 : 2); i++) { const o = add(q, new TorusGeometry(0.088, 0.014, 5, 14), one, 0, green ? 0.06 + i * 0.075 : 0.08 + i * 0.56, 0); o.rotation.x = Math.PI / 2 + 0.2; }
    if (!green) add(q, new CylinderGeometry(0.095, 0.095, 0.26, 12), M.deep, 0, 0.36, 0);
    for (const k of [-1, 1]) { const o = add(q, new SphereGeometry(0.05, 10, 8), mat('#55504a'), 0, 0.79, k * 0.07); o.scale.set(1, 1.7, 0.8); }
  });
}

/* ---------- Painted Hausa patterns on the two halls of the court ---------- */
function patterns(kind, w, h) {
  const k = 90, dark = '#6f675c', mid = '#98907f', pale = '#e9e6da';
  return new MeshStandardMaterial({ roughness: 0.9, map: painted(Math.round(w * k), Math.round(h * k), g => {
    g.scale(k, k); g.fillStyle = '#dec583'; g.fillRect(0, 0, w, h); g.lineJoin = 'round';
    const line = (c, t) => { g.strokeStyle = c; g.lineWidth = t; g.stroke(); };
    const star = (x, y, r, pinch = 0.2) => { g.beginPath(); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 - Math.PI / 2, b = a + Math.PI / 4; g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r * 1.2); g.quadraticCurveTo(x + Math.cos(b) * r * pinch, y + Math.sin(b) * r * pinch, x + Math.cos(a + Math.PI / 2) * r, y + Math.sin(a + Math.PI / 2) * r * 1.2); } g.closePath(); };
    // Crossed loops over a four-pointed star
    const knot = (x, y, s) => {
      star(x, y, s * 1.12); g.fillStyle = dark; g.fill(); line('#fff', 0.03);
      for (const a of [-1, 1]) { g.save(); g.translate(x, y); g.rotate(a * 0.78); for (const [q, c, t] of [[0.27, dark, 0], [0.22, pale, 1], [0.17, mid, 1], [0.1, dark, 1], [0.05, pale, 1]]) { g.beginPath(); g.roundRect(-s * q, -s * 1.22 + (0.27 - q) * s, s * q * 2, s * 2.44 - (0.27 - q) * 2 * s, s * q); g.fillStyle = c; g.fill(); } g.restore(); }
      g.save(); g.translate(x, y); g.rotate(0.78); g.strokeStyle = pale; g.lineWidth = s * 0.035; for (let i = -2; i <= 2; i++) { g.beginPath(); g.moveTo(i * s * 0.1, -s * 0.26); g.lineTo(i * s * 0.1, s * 0.26); g.stroke(); g.beginPath(); g.moveTo(-s * 0.26, i * s * 0.1); g.lineTo(s * 0.26, i * s * 0.1); g.stroke(); } g.restore();
    };
    const dagger = (x, y, s) => { star(x, y, s * 0.5, 0.25); g.fillStyle = pale; g.fill(); line(dark, s * 0.13); star(x, y, s * 0.2); g.fillStyle = dark; g.fill(); g.beginPath(); g.moveTo(x, y - s * 0.6); g.lineTo(x, y - s); g.moveTo(x, y + s * 0.6); g.lineTo(x, y + s * 1.05); line(dark, s * 0.09); };
    const post = (x, y0, y1, s) => { for (const [q, c] of [[0.5, dark], [0.4, pale], [0.34, mid], [0.26, pale]]) { g.beginPath(); g.moveTo(x - s * q, y1); g.lineTo(x - s * q, y0 + s * 0.4); g.quadraticCurveTo(x - s * q, y0 + s * (0.5 - q), x, y0 + s * (0.5 - q) - (q > 0.45 ? s * 0.22 : 0)); g.quadraticCurveTo(x + s * q, y0 + s * (0.5 - q), x + s * q, y0 + s * 0.4); g.lineTo(x + s * q, y1); g.closePath(); g.fillStyle = c; g.fill(); } for (let y = y0 + s; y < y1 - s * 0.2; y += s * 0.62) { g.beginPath(); g.moveTo(x, y - s * 0.3); g.lineTo(x + s * 0.17, y); g.lineTo(x, y + s * 0.3); g.lineTo(x - s * 0.17, y); g.closePath(); line(dark, s * 0.06); } };
    const chain = (x, y, s, n) => { for (let i = 0; i < n; i++) { const c = y + i * s * 1.12; for (const a of [-1, 1]) { g.save(); g.translate(x, c); g.rotate(a * Math.PI / 4); for (const [q, t] of [[0.27, dark], [0.22, pale], [0.18, mid], [0.12, dark], [0.07, pale]]) { g.beginPath(); g.roundRect(-s * q, -s * 0.72 + (0.27 - q) * s, s * 2 * q, s * 1.44 - (0.27 - q) * 2 * s, s * q); g.fillStyle = t; g.fill(); } g.restore(); } } g.beginPath(); g.moveTo(x, y - s * 0.62); g.lineTo(x, y - s * 0.85); g.moveTo(x, y + (n - 1) * s * 1.12 + s * 0.6); g.lineTo(x, y + (n - 1) * s * 1.12 + s * 0.9); line(dark, 0.06); };
    const filled = (x, y, rx, ry) => { g.save(); g.translate(x, y); g.scale(rx, ry); for (const [q, c] of [[1, dark], [0.8, mid]]) { g.beginPath(); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2; g.lineTo(Math.cos(a) * q, Math.sin(a) * q); g.quadraticCurveTo(Math.cos(a + Math.PI / 4) * 0.3 * q, Math.sin(a + Math.PI / 4) * 0.3 * q, Math.cos(a + Math.PI / 2) * q, Math.sin(a + Math.PI / 2) * q); } g.closePath(); g.fillStyle = c; g.fill(); } g.fillStyle = pale; for (const [a, b] of [[0, 0], [0, 0.3], [0, -0.3], [0.26, 0], [-0.26, 0], [0.13, 0.15], [-0.13, 0.15], [0.13, -0.15], [-0.13, -0.15]]) { g.beginPath(); g.moveTo(a, b - 0.11); g.lineTo(a + 0.08, b); g.lineTo(a, b + 0.11); g.lineTo(a - 0.08, b); g.closePath(); g.fill(); } g.restore(); };
    const spear = (x, y0, y1) => { g.beginPath(); g.moveTo(x, y0); g.lineTo(x + 0.13, y0 + 0.46); g.lineTo(x + 0.03, y0 + 0.43); g.lineTo(x + 0.03, y0 + 0.6); g.lineTo(x - 0.03, y0 + 0.6); g.lineTo(x - 0.03, y0 + 0.43); g.lineTo(x - 0.13, y0 + 0.46); g.closePath(); g.fillStyle = dark; g.fill(); g.beginPath(); g.moveTo(x, y0 + 0.6); g.lineTo(x, y1); line(dark, 0.045); for (const t of [0.48, 0.97]) { g.beginPath(); g.ellipse(x, y0 + (y1 - y0) * t, 0.05, 0.075, 0, 0, 7); g.fillStyle = pale; g.fill(); line(dark, 0.02); } };
    const four = (x, y, s) => chain(x, y, s, 1);
    if (kind === 'stars') {
      // Distances run back from the corner beside the verse wall
      const at = l => w - l;
      for (let l = 5.49; l < w; l += 1.77) { filled(at(l), 1.24, 0.87, 0.75); filled(at(l), 2.57, 0.3, 0.52); }
      post(at(4.46), 0.72, h, 0.72); post(at(2), 0.72, h, 0.72); knot(at(3.05), 1.25, 0.62);
      { const x = at(3.05); g.beginPath(); g.moveTo(x, 2.02); g.lineTo(x, 2.35); line(dark, 0.07); star(x, 2.75, 0.24, 0.3); g.fillStyle = pale; g.fill(); line(dark, 0.07); for (const k of [-1, 1]) { g.beginPath(); g.arc(x + k * 0.27, 2.84, 0.07, 0, 7); line(dark, 0.05); } g.beginPath(); g.moveTo(x, 3); g.lineTo(x, 3.35); line(dark, 0.06); }
      chain(at(0.9), 0.93, 0.62, 3); spear(at(0.22), 0.4, 2.85);
    } else if (kind === 'side') {
      spear(0.2, 0.4, 2.85);
      for (const x of [0.85, 1.85, 3.3, 4.2]) {
        for (const [q, c] of [[0.4, dark], [0.33, pale], [0.27, dark]]) { g.beginPath(); g.moveTo(x - q, h); g.lineTo(x - q, 1.75 - q * 0.2); g.lineTo(x, 1.85 - q); g.lineTo(x + q, 1.75 - q * 0.2); g.lineTo(x + q, h); g.closePath(); g.fillStyle = c; g.fill(); }
        for (const [q, c] of [[0.21, pale], [0.17, dark], [0.14, pale]]) { g.beginPath(); g.moveTo(x - q, h); g.lineTo(x - q, 1.95); g.arc(x, 1.95, q, Math.PI, 0); g.lineTo(x + q, h); g.closePath(); g.fillStyle = c; g.fill(); }
        for (const y of [2.06, 2.34, 2.62]) { star(x, y, 0.1, 0.4); g.fillStyle = '#fff'; g.fill(); line(dark, 0.035); }
        g.beginPath(); g.moveTo(x, 0.5); g.lineTo(x, 1.48); line(dark, 0.035); filled(x, 0.88, 0.2, 0.24); filled(x, 0.52, 0.08, 0.14);
      }
      for (const y of [1.12, 2.2]) four(2.58, y, 0.42);
    } else if (kind === 'crosses') {
      for (const x of [9.4, 7.45, 5.6]) knot(w - x, 1.5, 0.66);
      for (const [a, b, c] of [[w - 4.22, w - 2.28, w - 0.56]]) { post(a, 1.05, h, 0.7); knot(b, 1.92, 1.12); dagger(b, 3.4, 0.42); post(c, 1.05, h, 0.66); }
    } else {
      post(0.74, 1, h, 0.66); knot(2.45, 1.92, 1.12); dagger(2.45, 3.4, 0.42); post(4.2, 1, h, 0.7);
      for (let x = 7; x < w - 1; x += 1.7) { star(x, 1.5, 0.55, 0.45); g.fillStyle = mid; g.fill(); line(dark, 0.06); }
    }
  }) });
}
// Low round scallops, as on the halls' roofs
function scallops(to, L, y, z, p, m, depth = 0.2, tip = 0) {
  const n = Math.round(L / p), q = L / n, s = new Shape(); s.moveTo(0, -0.1); s.lineTo(L, -0.1); s.lineTo(L, 0);
  for (let i = n - 1; i >= 0; i--) { const c = (i + 0.5) * q; s.quadraticCurveTo(c + q * 0.42, q * 0.45, c + q * 0.08, q * 0.5); if (tip) s.lineTo(c, q * 0.5 + tip); s.lineTo(c - q * 0.08, q * 0.5); s.quadraticCurveTo(c - q * 0.42, q * 0.45, i * q, 0); }
  s.closePath(); add(to, extrude(s, depth), m, 0, y, z);
}
// The yellow halls carry a row of open loops instead
function loops(to, L, y, z, p, m, depth = 0.2) {
  const n = Math.round(L / p), q = L / n, r = q / 2, holes = [], s = new Shape(); s.moveTo(0, -0.12); s.lineTo(L, -0.12); s.lineTo(L, 0.1);
  for (let i = n - 1; i >= 0; i--) { const c = (i + 0.5) * q, k = new Path(); s.absellipse(c, 0.1, r, r * 0.95, 0, Math.PI, false); k.moveTo(c - r * 0.7, 0.04); k.lineTo(c + r * 0.7, 0.04); k.lineTo(c + r * 0.7, 0.1); k.absellipse(c, 0.1, r * 0.7, r * 0.66, 0, Math.PI, false); k.closePath(); holes.push(k); }
  s.closePath(); s.holes = holes; add(to, extrude(s, depth), m, 0, y, z);
}
const window4 = (to, x, y, z, w, h) => { box(to, M.plainWhite, w + 0.2, h + 0.2, 0.1, x, y - 0.1, z); box(to, M.glass, w, h, 0.06, x, y, z + 0.05); box(to, M.plainWhite, 0.07, h, 0.05, x, y, z + 0.09); box(to, M.plainWhite, w, 0.07, 0.05, x, y + h * 0.62, z + 0.09); };

// The ledge round the patterned halls: slim piers carry little round arches under it
function ledge(to, l, m, over = 0) {
  const y = 2.7, n = Math.round(l / 1.05), q = l / n, s = new Shape(); s.moveTo(0, y); s.lineTo(l, y); s.lineTo(l, y - 0.62);
  for (let i = n - 1; i >= 0; i--) { const c = (i + 0.5) * q, w = q / 2 - 0.11; s.lineTo(c + w, y - 0.62); s.absarc(c, y - 0.62 + 0.02, w, 0, Math.PI, false); s.lineTo(i * q, y - 0.62); }
  s.closePath(); add(to, extrude(s, 0.22), m, 0, 0, 0.5); box(to, m, l + over, 0.14, 0.86, l / 2, y, 0.4);
  for (let i = 0; i <= n; i++) box(to, m, 0.2, y - 0.5, 0.6, Math.min(Math.max(i * q, 0.1), l - 0.1), 0, 0.4);
}
function court(to, art) {
  const slabs = mat('#ffffff', { map: painted(1024, 1024, (c, w, h) => { c.fillStyle = '#d3c3a4'; c.fillRect(0, 0, w, h); for (let i = 0; i < 2600; i++) { c.fillStyle = `rgba(${['150,105,70', '235,222,195', '120,100,75', '205,170,125'][i % 4]},.07)`; c.beginPath(); c.ellipse(rnd() * w, rnd() * h, 6 + rnd() * 60, 3 + rnd() * 16, rnd() * 0.6 - 0.3, 0, 7); c.fill(); }
    const N = 5, q = row(N + 1, j => row(N + 1, i => [(i + (i % N ? (rnd() - 0.5) * 0.35 : 0)) * w / N, (j + (j % N ? (rnd() - 0.5) * 0.35 : 0)) * h / N])); for (let i = 0; i <= N; i++) { q[N][i][0] = q[0][i][0]; q[i][N][1] = q[i][0][1]; }
    const crack = (a, b, t) => { c.beginPath(); c.moveTo(...a); for (let k = 1; k < 9; k++) c.lineTo(a[0] + (b[0] - a[0]) * k / 9 + (rnd() - 0.5) * 7, a[1] + (b[1] - a[1]) * k / 9 + (rnd() - 0.5) * 7); c.lineTo(...b); c.strokeStyle = 'rgba(150,112,78,.35)'; c.lineWidth = t * 2.6; c.stroke(); c.strokeStyle = 'rgba(88,66,48,.85)'; c.lineWidth = t; c.stroke(); };
    for (let j = 0; j <= N; j++) for (let i = 0; i <= N; i++) { if (i < N) crack(q[j][i], q[j][i + 1], 2.4); if (j < N) crack(q[j][i], q[j + 1][i], 2.4); if (i < N && j < N && rnd() > 0.72) crack(q[j][i], q[j + 1][i + 1], 1.3); } }, 1 / 15) });
  ground(to, skin(slabs, 'concrete'), [[641, 773], [645, 750], [700, 742], [722, 775], [726, 830], [712, 838], [655, 845], [645, 812]].map(p => at(...p)), 0.05);
  // The low green kerb by the gate where an old building stood
  { const [g] = facing(to, at(645, 776), at(654, 824));
    const k = new Shape([[0, 0], [1.9, 0.2], [1.6, 1.5], [0.2, 1.75]].map(q => new Vector2(...q))); k.holes = [new Path([[0.2, 0.2], [1.65, 0.38], [1.42, 1.32], [0.36, 1.52]].map(q => new Vector2(...q)))]; const o = add(g, extrude(k, 0.3), M.aqua, 0.9, 0, -0.6); o.rotation.x = -Math.PI / 2; const e = box(g, M.earth, 1.35, 0.16, 1.25, 1.85, 0, -1.45); e.castShadow = false;
    // The drain that has broken open between the kerb and the lamp post
    const crack = []; for (let i = 0; i < 26; i++) { const t = i / 25; crack.push([1.4 - t * 0.6 + Math.sin(i * 2.1) * 0.07, 0.055, -0.4 + t * 2.2 - (t > 0.2 ? 0 : 0), 0.12 + Math.abs(Math.sin(i * 1.7)) * 0.14, 0.03, 0.3, Math.sin(i * 3.3) * 0.5]); } many(g, new BoxGeometry(1, 1, 1), M.dark, crack).castShadow = false; }
  // The verse wall is the base line here: x runs along it from the north hall, z out into the court. All of this was solved from one photograph and one film frame together.
  const [g, , O, e, nrm] = (() => { const A = at(719, 785, 5), B = at(726, 836, 5), [g, L] = facing(to, A, B), e = [(B[0] - A[0]) / L, (B[1] - A[1]) / L]; return [g, L, A, e, [-e[1], e[0]]]; })();
  const spot = (x, z) => [O[0] + e[0] * x + nrm[0] * z, O[1] + e[1] * x + nrm[1] * z];
  // North hall: stars, posts and knots facing the gate, and a second painted face over a ledge towards the verse wall
  {
    const H = 5.96, D = 11.5, Z = 4.7, [q, L] = facing(to, spot(-15.3, Z), spot(-2.7, Z)); let x;
    box(q, M.yellow, L - 0.04, H, D, L / 2, 0, -D / 2 - 0.02); flat(q, L, H, patterns('stars', L, H), L / 2, H / 2, 0.01); loops(q, L, H, -0.2, 0.9, M.yellow);
    box(q, M.rust, L - 0.4, 0.12, D - 0.4, L / 2, H, -D / 2 - 0.1);
    for (let l = 5.3; l < L - 0.5; l += 1.2) { const s = new Shape(); x = L - l; s.moveTo(x - 0.46, 0.06); s.lineTo(x + 0.46, 0.06); s.lineTo(x + 0.46, 2.62); s.quadraticCurveTo(x + 0.42, 2.8, x + 0.25, 2.8); s.lineTo(x - 0.25, 2.8); s.quadraticCurveTo(x - 0.42, 2.8, x - 0.46, 2.62); s.closePath(); add(q, new ShapeGeometry(s), M.dark, 0, 0, 0.02).castShadow = false; box(q, M.beigeRoof, 0.9, 0.34, 0.04, x, 0.06, 0.02); }
    x = L - 3.05; window4(q, x, 1, 0.03, 0.95, 1.3); box(q, M.yellow, 1.5, 0.08, 0.3, x, 2.44, 0.14);
    x = L - 0.9; const leaf = (w, h, m, z, y = 0) => { const s = new Shape(); s.moveTo(x - w, y); s.lineTo(x + w, y); s.lineTo(x + w, h - w); s.absarc(x, h - w, w, 0, Math.PI, false); s.closePath(); add(q, new ShapeGeometry(s), m, 0, 0, z).castShadow = false; };
    const lime = mat('#a3bb42'); leaf(0.62, 2.82, M.deep, 0.02); leaf(0.57, 2.77, lime, 0.03); box(q, M.slot, 1.1, 2.18, 0.03, x, 0.02, 0.03); leaf(0.37, 1.88, lime, 0.07, 0.22); leaf(0.25, 1.72, M.slot, 0.08, 0.35);
    for (let i = 0; i < 4; i++) { const b = add(q, new CylinderGeometry(0.1, 0.1, 0.03, 12), M.slot, x, 2.46, 0.05); b.scale.set(0.45, 1, 2.1); b.rotation.set(Math.PI / 2, i * Math.PI / 4, 0); }
    const [f, K] = facing(to, spot(-2.7, Z), spot(-2.7, 0)), U = H; flat(f, K, U, patterns('side', K, U), K / 2, U / 2, 0.01); loops(f, K, H, -0.2, 0.9, M.yellow);
    const n = 6, p = K / n, y = 3.06, s = new Shape(); s.moveTo(0, y); s.lineTo(K, y); s.lineTo(K, 2.5); for (let i = n - 1; i >= 0; i--) { const c = (i + 0.5) * p, w = p / 2 - 0.08; s.lineTo(c + w, 2.5); s.absarc(c, 2.56, w, 0, Math.PI, false); s.lineTo(i * p, 2.5); } s.closePath(); add(f, extrude(s, 0.4), M.yellow, 0, 0, 0);
    for (let i = 0; i <= n; i++) box(f, M.yellow, 0.16, 2.5, 0.34, Math.min(Math.max(i * p, 0.08), K - 0.08), 0, 0.17); box(f, M.olive, K, 2.5, 0.03, K / 2, 0.02, 0.02);
    box(f, M.plainWhite, 0.85, 0.6, 0.35, K - 0.6, 0.12, 0.8); const fan = add(f, new CylinderGeometry(0.22, 0.22, 0.02, 20), M.slot, K - 0.75, 0.42, 0.985); fan.rotation.x = Math.PI / 2;
  }
  // Shehu Abdulkadir Hall under its lobed canopy, with the verse on the wall above it
  {
    const S = -2.7, L = 13, H = 4.52, DP = 0.34, bays = [-2.5, -1.62, -0.7, 0.24, 8.17, 9.09, 10.02, 10.9];
    { const w = new Group(); w.position.x = S; g.add(w); const p = new Path(); p.moveTo(11.5 - S, -0.2); p.lineTo(L - S - 0.1, -0.2); p.lineTo(L - S - 0.1, 2.1); p.lineTo(11.5 - S, 2.1); p.closePath();
      const holes = bays.map(x => { const c = Math.max(x - S, 0.4) - (x < -2 ? 0.17 : 0), b = new Path(), q = x < -2 ? 0.2 : 0.35; b.moveTo(c - q, 0.02); b.lineTo(c + q, 0.02); b.lineTo(c + q, 3.42); b.quadraticCurveTo(c + q - 0.02, 3.77, c, 3.77); b.quadraticCurveTo(c - q + 0.02, 3.77, c - q, 3.42); b.closePath(); return b; });
      wall(w, L - S, 0, H, DP, [...holes, p], -DP, M.white, M.white); box(w, M.white, 11.4 - S, H - 0.1, 0.1, (11.4 - S) / 2, 0, -DP - 0.05); box(w, M.slot, 1.5, 2.2, 0.1, 12.3 - S, 0, -1.6); scallops(w, L - S, H, -0.3, 0.66, M.white, 0.3, 0.07); }
    for (const b of bays) { const x = Math.max(b, S + 0.4), z = 0.02 - DP; box(g, M.beigeRoof, 0.66, 1.26, 0.03, x, 1.12, z); box(g, M.glass, 0.58, 1.18, 0.04, x, 1.16, z + 0.01); for (const y of [1.5, 1.9]) { const l = box(g, M.slot, 0.58, 0.03, 0.2, x, y, z + 0.1); l.rotation.x = 0.5; } }
    // Raised letters: a few thin copies, the back ones darker, clear of the scallops that stick out of the wall
    for (const [z, c] of [[0.085, 0x7d6a48], [0.105, 0x7d6a48], [0.125, 0x7d6a48], [0.145, 0xffffff]]) { const m = art('verse.webp').clone(); m.color.setHex(c); flat(g, 9.65, 1.537, m, 4.17, 4.19, z); }
    for (const x of [12, 12.9]) { box(g, M.greyRoof, 0.8, 1.15, 0.45, x, 0.08, 0.75); for (const y of [0.4, 0.9]) { const o = add(g, new CylinderGeometry(0.24, 0.24, 0.02, 18), M.slot, x, y, 0.98); o.rotation.x = Math.PI / 2; } }
    // The old street lamp with its cross arm, and the newer solar one by the south bays
    { const x = -1.25, z = 2.4; box(g, M.concrete, 0.6, 0.22, 0.6, x, 0, z); add(g, new CylinderGeometry(0.05, 0.07, 6, 10), M.greyRoof, x, 3, z); box(g, M.slot, 1.5, 0.06, 0.06, x, 5.94, z); add(g, new SphereGeometry(0.2, 14, 10), M.plainWhite, x - 0.05, 6.2, z + 0.12); box(g, M.plainWhite, 0.18, 0.34, 0.1, x, 1.9, z + 0.08); }
    { const x = 8.75, z = 2.2; box(g, M.greyRoof, 0.1, 5.6, 0.1, x, 0, z); box(g, M.concrete, 0.5, 0.12, 0.5, x, 0, z); const lit = box(g, M.beigeRoof, 0.55, 0.06, 0.8, x, 5.55, z + 0.25); lit.rotation.x = 0.45; }
    const h = new Group(); h.position.x = 0.7; g.add(h);
    const w = 6.89, d = 2.11, top = 3.1, out = 4; box(h, M.white, w, top, d, w / 2, 0, d / 2);
    // Four vaults run from the hall out over the door; each is open in front and the ends are closed
    const lobes = [[0.26, 1.78], [1.9, 3.3], [3.5, 4.9], [5.14, 6.6]], s = new Shape(), foot = 2.64; s.moveTo(-0.02, foot);
    for (const [a, b] of lobes) { const c = (a + b) / 2; s.lineTo(a, foot); s.bezierCurveTo(a + 0.04, 3.08, a + 0.3, 3.26, c, 3.26); s.bezierCurveTo(b - 0.3, 3.26, b - 0.04, 3.08, b, foot); }
    s.lineTo(w - 0.1, foot); s.lineTo(w - 0.1, 3.22); for (const [a, b] of [...lobes].reverse()) { const c = (a + b) / 2; s.bezierCurveTo(c + 0.62, 3.2, c + 0.5, 3.45, c, 3.45); s.bezierCurveTo(c - 0.5, 3.45, c - 0.62, 3.2, a - 0.06, 3.2); } s.lineTo(-0.02, 3.2); s.closePath();
    add(h, extrude(s, out - d), M.white, 0, 0, d); box(h, M.slot, w - 0.3, 0.04, out - 0.5, w / 2, 3.2, out / 2 - 0.2); box(h, M.white, 0.14, 0.95, out, w - 0.17, foot - 0.02, out / 2);
    const mid = 3.27, blue = mat('#33508e', { roughness: 0.15 }), K = 1.08; flat(h, 2.6, 0.39, art('hall.webp'), mid, 2.555, d + 0.02);
    box(h, M.plainWhite, 1.23, 2.27, 0.08, mid, 0, d); box(h, M.slot, 0.015, 2.16, 0.02, mid, 0.04, d + 0.045); box(h, M.bronze, 0.04, 0.2, 0.06, mid + 0.04, 1.06, d + 0.05);
    for (const k of [-0.28, 0.28]) {
      const pane = (a, t, r, z, m) => { const o = new Shape(); o.moveTo(-0.14 - r, a * K - r); o.lineTo(0.14 + r, a * K - r); o.lineTo(0.14 + r, t * K); if (t > 1.6) o.absarc(0, t * K, 0.14 + r, 0, Math.PI, false); o.lineTo(-0.14 - r, t * K); o.closePath(); add(h, new ShapeGeometry(o), m, mid + k, 0, d + z).castShadow = false; };
      for (const [r, z, m] of [[0.012, 0.045, M.bronze], [0, 0.05, blue]]) { pane(1.5, 1.8, r, z, m); pane(0.58, 1.36 + r, r, z, m); } pane(0.15, 0.45, 0, 0.05, M.bronze);
    }
    for (const x of [1.15, 5.7]) { box(h, M.plainWhite, 1.82, 1.54, 0.06, x, 0.76, d); box(h, M.glass, 1.7, 1.42, 0.05, x, 0.82, d + 0.02); box(h, mat(x < 3 ? '#1c2a52' : '#2a211f', { roughness: 0.2 }), 0.66, 1.36, 0.03, x - 0.05, 0.85, d + 0.035); if (x < 3) box(h, mat('#cbbfa8'), 0.5, 1.36, 0.03, x + 0.6, 0.85, d + 0.036); for (const k of [-0.76, -0.6, -0.4, -0.1, 0.32, 0.52, 0.71]) box(h, M.plainWhite, Math.abs(k + 0.1) < 0.4 || k === 0.32 ? 0.05 : 0.022, 1.42, 0.03, x + k, 0.82, d + 0.05); }
    // A side window on the south end, and a lantern each side of the door
    box(h, M.plainWhite, 0.04, 1.5, 1.4, w, 0.78, d / 2 + 0.2); box(h, M.glass, 0.05, 1.4, 1.28, w + 0.01, 0.83, d / 2 + 0.2); box(h, M.plainWhite, 0.03, 1.4, 0.05, w + 0.04, 0.83, d / 2 + 0.2);
    for (const x of [2.3, 4.34]) { box(h, M.slot, 0.2, 0.26, 0.1, x, 1.5, d + 0.05); box(h, M.ceiling, 0.12, 0.18, 0.04, x, 1.54, d + 0.11); }
    box(h, M.trunk, 1.9, 0.07, 0.35, 1.5, 0.45, d + 0.9); for (const x of [0.65, 1.5, 2.35]) box(h, M.trunk, 0.07, 0.45, 0.3, x, 0, d + 0.9);
    for (const x of [S + 0.15, L - 0.1]) box(g, M.white, 0.25, H, 7, x, 0, -3.9);
    box(g, M.rust, L - S, 0.1, 4, (L + S) / 2, 4.3, -2.4);
  }
  // The white house behind, with its own dome between four turrets
  {
    const c = at(748, 801, 10), g = new Group(); g.position.set(c[0] + 0.4, 0, c[1]); g.rotation.y = -1.43 + Math.PI / 2; to.add(g);
    // The domed tower stands forward of the wings on the court side (-x). Heights read from the solved film frame.
    const X0 = -2.75, X1 = 5.6, W = X1 - X0, m = (X0 + X1) / 2, D = 15, H = 6.9, T = 2.93; box(g, M.white, W, H, D, m, 0, 0); box(g, M.slab, W - 0.5, 0.06, D - 0.5, m, H, 0); box(g, M.white, W + 0.4, 0.14, D + 0.4, m, H - 0.2, 0); many(g, new BoxGeometry(0.22, 0.2, 0.3), M.white, row(16, i => [X0 - 0.12, H - 0.3, -7 + i * 0.93]));
    for (const [x, z, l, ry] of [[X0, D / 2 - 0.2, W, 0], [X0, -D / 2, W, 0], [X0, D / 2, D, Math.PI / 2], [X1 - 0.2, D / 2, D, Math.PI / 2]]) battlements(g, l, H + 0.1, z, { x, ry, pitch: 1.5, horns: true });
    box(g, M.white, T * 2 + 0.3, H + 1.45, T * 2 + 0.3, 0, 0, 0); box(g, M.white, T * 2 + 0.6, 0.16, T * 2 + 0.6, 0, H + 1.4, 0);
    for (const a of [-1, 1]) for (const b of [-1, 1]) { box(g, M.white, 1.1, a < 0 ? H + 2.35 : 2.35, 1.1, a * T, a < 0 ? 0 : H, b * T); add(g, new CylinderGeometry(0.42, 0.72, 0.22, 8), M.white, a * T, H + 2.46, b * T); add(g, new SphereGeometry(0.36, 18, 12), M.dome, a * T, H + 2.62, b * T); }
    dome(g, M.dome, 2.5, 0, H + 1.6, 0, 1); add(g, new CylinderGeometry(0.02, 0.03, 1, 6), M.greyRoof, 0, H + 4.5, 0); add(g, new CylinderGeometry(0.03, 0.05, 6, 6), M.greyRoof, 1.6, H + 4, 3.4);
    const lattice = new MeshStandardMaterial({ roughness: 0.9, map: painted(64, 128, x => { x.fillStyle = '#6f6a60'; x.fillRect(0, 0, 64, 128); x.strokeStyle = '#e9e5da'; x.lineWidth = 5; for (let i = 0; i < 4; i++) for (let j = 0; j < 8; j++) { x.beginPath(); x.arc(8 + i * 16, 8 + j * 16, 7, 0, 7); x.stroke(); } }) });
    for (let k = 0; k < 4; k++) { const f = new Group(); f.rotation.y = k * Math.PI / 2; g.add(f); for (const x of [-1.42, 0, 1.42]) { box(f, M.ceiling, 0.7, 1.12, 0.03, x, k === 3 ? 6.35 : H + 0.2, T + 0.14); flat(f, 0.58, 1, lattice, x, k === 3 ? 6.91 : H + 0.76, T + 0.17); } }
    for (const z of [-5.3, 5.3]) { box(g, M.beigeRoof, 0.06, 1.3, 1.5, X0, 5, z); box(g, M.glass, 0.07, 1.1, 1.3, X0 - 0.01, 5.1, z); }
  }
  // South hall: crosses and posts on two faces, over a ledge with pilasters
  {
    const A = at(752, 828, 6.6), N = at(710.4, 833, 6.6), S = at(719, 898, 6.6), H = 6.95;
    const [g, L] = facing(to, A, N), [f, K] = facing(to, N, S);
    box(f, M.yellow, K, H, L - 0.1, K / 2, 0, -L / 2); box(f, M.beigeRoof, K - 0.5, 0.2, L - 0.5, K / 2, H, -L / 2);
    const U = 4.1; flat(g, L, U, patterns('crosses', L, U), L / 2, H - U / 2, 0.08); flat(f, K, U, patterns('long', K, U), K / 2, H - U / 2, 0.03);
    for (const [q, l] of [[g, L], [f, K]]) { loops(q, l, H, -0.14, 0.9, M.yellow, 0.24); ledge(q, l, M.yellow, q === g ? 0.9 : 0.3); box(q, M.olive, l - 0.1, 2.62, 0.04, l / 2, 0.16, q === g ? 0.08 : 0.04); box(q, mat('#b9c79b'), l + 0.1, 0.16, 1.15, l / 2, 0, 0.45); if (q === g) window4(q, l - 1.02, 0.35, 0.1, 0.72, 1.62); for (const x of q === g ? [2.4, 5.4] : [2.44, 5.9, 9.4, 12.9, 16.4]) window4(q, x, 0.85, 0.06, q === g ? 0.75 : 1.2, 1.2); }
  }
  // Boards on the ledge: both faces carry the hall's name
  {
    const A = at(752, 828, 6.6), N = at(710.4, 833, 6.6), S = at(719, 898, 6.6), [g, L] = facing(to, A, N), [f] = facing(to, N, S), tag = (w, draw) => mat('#ffffff', { map: painted(w * 256, 80, (c, W, H) => { c.fillStyle = '#e4e2da'; c.fillRect(0, 0, W, H); c.fillStyle = '#c08363'; draw(c, W, H); }) });
    const board = (q, x, w, m) => { box(q, M.plainWhite, w, 0.32, 0.05, x, 2.6, 0.86); flat(q, w, 0.32, m, x, 2.76, 0.89); };
    board(f, 1.6, 2.5, tag(2.5, (c, W, H) => { c.font = '800 50px "Instrument Sans",sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('SHEHU ZULKARNAINI HALL', W / 2, H / 2 + 3, W * 0.8); }));
    board(g, L - 1.55, 1.9, tag(1.9, (c, W, H) => { c.font = '800 50px "Instrument Sans",sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('SHEHU ZULKARNAINI HALL', W / 2, H / 2 + 3, W * 0.88); }));
  }
  // The white range south of the court: a balcony of four round arches stands out over windows and a door, then a plainer set-back wall
  {
    // Widths come from the satellite picture, which shows this front obliquely; openings were then solved against one frame of film
    const A = at(707.2, 844.7, 6.4), B = at(653, 850, 6.4), [g, L] = facing(to, A, B), H = 6.4, D = 11.5, E = 9.2, x0 = 0.86, P = 1.88, F = 2.5;
    const p = new Path(); p.moveTo(x0 + 0.1, 3.3); p.lineTo(x0 + 4 * P - 0.1, 3.3); for (let i = 3; i >= 0; i--) { const x = x0 + i * P; p.lineTo(x + P - 0.1, 4.64); p.absarc(x + P / 2, 4.64, P / 2 - 0.1, 0, Math.PI, false); p.lineTo(x + 0.1, 4.64); } p.closePath();
    wall(g, E, F, H, 0.3, [p], -0.3, M.white, M.aqua); battlements(g, E, H, -0.26); flat(g, 2.75, 0.34, label('SHEHU SHITTA CHAMBERS', '800 96px "Instrument Sans",sans-serif', '#a98442'), 3.75, 2.7, 0.02); box(g, M.white, E, 0.2, 2, E / 2, F, -1.1); for (const x of [0.12, E - 0.12]) { box(g, M.white, 0.24, H - F, 2, x, F, -1.1); box(g, mat('#6f9da0'), 0.2, H - F - 0.5, 1.6, x + (x < 1 ? 0.08 : -0.08), F + 0.25, -1.15); }
    sill(g, x0, 4, P, 3.1, 0.2, 0.15, 0.36, -0.31, M.aqua); box(g, M.aqua, 4 * P + 0.1, 0.24, 0.06, x0 + 2 * P, 2.88, 0); railing(g, x0, 4, P, 3.3, 0.45, -0.15); columns(g, row(3, i => x0 + (i + 1) * P), 3.5, 4.74, 0.11, -0.15, M.aqua); for (const x of [2.6, 4.5, 6.4]) window4(g, x, 3.55, -1.9, 1, 1.2); box(g, mat('#2c8f7c'), E - 0.3, 3.2, 0.1, E / 2, 2.7, -1.95); box(g, M.ceiling, E, 0.2, 2, E / 2, 5.95, -1.1);
    box(g, M.white, E - 1.55, F, 1.4, (E + 1.55) / 2, 0, -1.4); for (const x of [3.14, 5.79]) window4(g, x, 1.15, -0.7, 1, 1.04); box(g, M.slot, 1.25, 2.01, 0.06, 8.27, 0.1, -0.69); { const leaf = box(g, M.plainWhite, 0.66, 2, 0.05, 8.58, 0.1, -0.64); leaf.castShadow = false; } box(g, M.aqua, 1.6, 0.12, 0.5, 8.27, 0, -0.5); for (const x of [1.68, 4.5, 7.2, E - 0.15]) box(g, M.white, 0.28, F, 0.75, x, 0, -0.42);
    // Beside the south hall the upper floor runs on over a blue iron gate with a round head
    { const d = new Shape(); d.moveTo(0.2, 0); d.lineTo(1.5, 0); d.lineTo(1.5, 1.6); d.absarc(0.85, 1.6, 0.65, 0, Math.PI, false); d.closePath(); add(g, new ShapeGeometry(d), M.slot, 0, 0, -0.9).castShadow = false; const iron = mat('#27406f'), q = []; for (let i = 0; i < 7; i++) q.push([0.28 + i * 0.19, 1, -0.86, 0.05, 2, 0.04]); for (const y of [0.1, 0.95, 1.6]) q.push([0.85, y, -0.86, 1.3, 0.07, 0.04]); many(g, new BoxGeometry(1, 1, 1), iron, q); box(g, iron, 1.25, 0.85, 0.03, 0.85, 0.1, -0.87); }
    box(g, M.white, L, H - 0.2, D - 2, L / 2, 0, -D / 2 - 1); box(g, M.white, L - E, H, 0.9, (L + E) / 2, 0, -1.65); battlements(g, L - E, H, -1.4, { x: E });
    many(g, new BoxGeometry(1, 1, 1), M.slot, row(98, i => [9.27 + i % 7 * 0.22, 1.76 + Math.floor(i / 7) * 0.237, -1.19, 0.14, 0.14, 0.04]));
    // West end: the upper floor stands out on piers, two windows above and two below
    { const X = 10.95, W = L - X, m = X + W / 2; box(g, M.white, W, H - F, 1.5, m, F, -0.75); battlements(g, W, H, -0.26, { x: X }); for (const x of [X + 0.15, 14, L - 0.15]) box(g, M.white, 0.28, F, 0.5, x, 0, -1);
      for (const x of [12.54, 14.85]) window4(g, x, 3.75, 0, 0.98, 1.22); for (const x of [13, 14.95]) window4(g, x, 1.1, -1.18, 1, 1.13);
      add(g, new CylinderGeometry(0.06, 0.08, 6, 10), M.greyRoof, 13.45, 3, 1.5); const top = box(g, M.slot, 0.7, 0.05, 0.34, 13.45, 6, 1.6); top.rotation.x = 0.3; box(g, M.concrete, 0.55, 0.14, 0.55, 13.45, 0, 1.5); }
    pitched(g, M.rust, L - 0.6, D - 2.4, L / 2, H - 0.25, -D / 2 - 0.8);
  }
  // Long metal roof north of the court, the courtyard ranges behind, and the round hut
  const plain = [[[645, 712], [661, 712], [684, 716], [676, 764], [645, 756], 4.6, 'white', 'greyRoof'], [[686, 701], [842, 703], [842, 732], [686, 734], 4, 'yellow', 'rust'], [[756, 860], [790, 860], [788, 905], [767, 905], [767, 892], [755, 892], 6.4, 'lime', 'tealRoof'],
    [[792, 803], [822, 803], [842, 838], [836, 888], [790, 886], 4.2, 'yellow', 'blueRoof'], [[792, 890], [824, 892], [822, 935], [786, 930], 4, 'yellow', 'redRoof'], [[765, 800], [790, 803], [788, 850], [772, 848], 3.6, 'white', 'slab'], [[720, 905], [752, 900], [755, 862], [722, 862], 8, 'yellow', 'slab']];
  for (const p of plain) { const roof = p.pop(), w = p.pop(), h = p.pop(); block(to, M[w], M[roof], p.map(q => at(...q, h)), h); }
  ground(to, M.sand, [[766, 740], [819, 740], [819, 795], [766, 795]].map(p => at(...p)), 0.06);
  const [hx, hz] = at(794, 774, 3); add(to, new CylinderGeometry(2.6, 2.6, 2.3, 28), M.yellow, hx, 1.15, hz); add(to, new ConeGeometry(3.5, 1.9, 28), M.rust, hx, 3.2, hz);
}
// The paved lane from the square to the villa's yard, from Theresa Adido's film: the "Shitta Gate" wall, the yellow building's side, the green school (Madrasat Sheikh Alimi) at the end, and a tin shed.
// The satellite picture places them; sizes of windows and of the shed are judged by eye from the film.
function lanePast(to) {
  // The palace ground falls away here, so the paving is laid over the slope and every part stands at the height of its own spot
  const on = (...spots) => { const o = new Group(); o.position.y = Math.min(...spots.map(q => lift(...at(...q)))); to.add(o); return o; };
  { const path = list => t => { const f = t * (list.length - 1), i = Math.min(Math.floor(f), list.length - 2), k = f - i; return at(list[i][0] + (list[i + 1][0] - list[i][0]) * k, list[i][1] + (list[i + 1][1] - list[i][1]) * k); };
    const north = path([[652, 878.5], [668, 878], [710, 881], [722, 894], [756, 903], [782, 912], [840, 941], [870, 948]]), south = path([[660, 896], [690, 909], [716, 911], [728, 930], [745, 940], [800, 985], [830, 1000]]), n = 72, m = 14, v = [], uv = [], ix = [];
    for (let i = 0; i <= n; i++) for (let j = 0; j <= m; j++) { const A = north(i / n), B = south(i / n), x = A[0] + (B[0] - A[0]) * j / m, z = A[1] + (B[1] - A[1]) * j / m; v.push(x, lift(x, z) + 0.06, z); uv.push(x, -z); if (i < n && j < m) { const a = i * (m + 1) + j; ix.push(a, a + 1, a + m + 1, a + 1, a + m + 2, a + m + 1); } }
    const g = new BufferGeometry(); g.setAttribute('position', new Float32BufferAttribute(v, 3)); g.setAttribute('uv', new Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals(); add(to, g, M.pavers).castShadow = false; }
  const rough = mat('#ffffff', { roughness: 1, map: grain('#e6e2d8', '95,85,75', 120, 0.3) }), unit = (g, x, y) => { box(g, M.plainWhite, 0.8, 0.55, 0.32, x, y, 0.2); const o = add(g, new CylinderGeometry(0.19, 0.19, 0.02, 14), M.slot, x - 0.12, y + 0.28, 0.37); o.rotation.x = Math.PI / 2; };
  const pane = (g, x, y, w, h) => { box(g, M.plainWhite, w + 0.12, h + 0.12, 0.05, x, y - 0.06, 0.02); box(g, M.glass, w, h, 0.05, x, y, 0.04); box(g, M.plainWhite, 0.05, h, 0.04, x, y, 0.06); };
  // The wall with the gate's name, and the black iron leaf folded back opposite it
  { const [g, L] = facing(on([659, 894], [641, 901]), at(659, 894), at(637, 902.6)); box(g, rough, L, 2.7, 0.35, L / 2, 0, -0.18); box(g, rough, 0.75, 3.1, 0.5, 0.35, 0, -0.18); flat(g, 0.95, 0.26, label('SHITTA GATE', '800 100px "Instrument Sans",sans-serif', '#4a4744'), 0.62, 1.95, 0.09); box(g, M.slab, 0.95, 0.12, 0.6, 0.35, 3.1, -0.18); }
  { const [g] = facing(on([663, 881]), at(660, 880.5), at(669, 880.5)), q = row(13, i => [0.1 + i * 0.2, 1.2, 0, 0.03, 2.1, 0.03]); for (const y of [0.15, 1.1, 2.25]) q.push([1.3, y, 0, 2.6, 0.07, 0.05]); many(g, new BoxGeometry(1, 1, 1), M.iron, q); }
  // The yellow building's end: hooded windows and cooling units, over a low cream front with a round arch
  { const [g, L] = facing(on([736, 892]), at(720, 905, 8), at(752, 900, 8)); for (const x of [2, L - 2]) { pane(g, x, 4.7, 1.2, 1.3); unit(g, x + 1.5, 4.6); }
    // A low house built against it, gable towards the gate: a blind arch fills the end, the long side has a cooler and a door under deep eaves
    const front = mat('#e6dcae'), x0 = L * 0.5, x1 = L + 0.2, D = 2.3, H = 3.2, gab = new Shape(); gab.moveTo(0, 0); gab.lineTo(D, 0); gab.lineTo(D, H); gab.lineTo(0, H + 0.85); gab.closePath(); const body = add(g, extrude(gab, x1 - x0), front, x0, 0, 0); body.rotation.y = -Math.PI / 2; body.position.x = x1;
    const eave = box(g, M.beigeRoof, x1 - x0 + 0.5, 0.14, Math.hypot(D + 0.45, 1), (x0 + x1) / 2, H + 0.4, D / 2 + 0.18); eave.rotation.x = 0.354;
    const end = new Group(); end.position.set(x0 - 0.02, 0, 0); end.rotation.y = -Math.PI / 2; g.add(end); // its x runs from the tall wall out to the lane
    const arch = (R, m, z) => { const a = new Shape(); a.moveTo(-R, 0); a.lineTo(R, 0); a.lineTo(R, 1.75); a.absarc(0, 1.75, R, 0, Math.PI, false); a.closePath(); add(end, new ShapeGeometry(a), m, D / 2 - 0.05, 0.05, z); }; arch(1, mat('#d8b99a'), 0.01); arch(0.93, mat('#e9e2be'), 0.02); arch(0.42, mat('#c3c79c'), 0.03);
    const side = new Group(); side.position.z = D; g.add(side); unit(side, x0 + 1.1, 1.5); box(side, M.slot, 0.3, 0.8, 0.04, x0 + 0.5, 2.1, 0.01); box(side, M.slot, 0.6, 0.35, 0.04, x0 + 1.1, 2.1, 0.01); box(side, mat('#34465a'), 0.85, 2.05, 0.06, x1 - 0.7, 0.05, 0.02);
    // A clipped hedge behind a kerb, up to the low house
    box(g, M.hedge, x0 - 0.7, 1.05, 0.8, (x0 - 0.3) / 2, 0.05, 0.65); box(g, M.concrete, x0 - 0.5, 0.2, 0.16, (x0 - 0.3) / 2, 0, 1.18); }
  // The school. From the lane: a shaded bay with paired windows, pipes and an arched way in; a bay with a tall barred window over the door; then a blank wing with the name on it
  { const gr = on([768, 896]), [x0, z0] = at(767, 887), [, z1] = at(767, 898.5), [w0, w1] = at(762.5, 909), x2 = at(779, 900)[0], H = 6.4, d = w1 - z1; box(gr, M.lime, x2 - x0, H, z1 - z0, (x0 + x2) / 2, 0, (z0 + z1) / 2); box(gr, M.lime, x2 - w0, H + 0.35, d, (w0 + x2) / 2, 0, (z1 + w1) / 2); box(gr, M.slab, x2 - w0 + 0.1, 0.1, d + 0.1, (w0 + x2) / 2, H + 0.35, (z1 + w1) / 2); box(gr, M.slab, x2 - x0 + 0.5, 0.12, z1 - z0, (x0 + x2) / 2 - 0.2, H, (z0 + z1) / 2);
    const [g, L] = facing(gr, [x0, z0], [x0, z1]), [f, F] = facing(gr, [w0, z1], [w0, w1]), shade = mat('#8d9a76'), iron = [];
    flat(f, F * 0.86, F * 0.86 * 0.1, label('MADRASAT SHEIKH ALIMI', '800 92px "Instrument Sans",sans-serif', '#4c5340', 1280, 128), F / 2, 5.45, 0.004);
    box(g, shade, L * 0.52, H - 0.5, 0.03, L * 0.26, 0, 0.01); for (const x of [L * 0.13, L * 0.39]) { pane(g, x, 4.05, 0.62, 0.95); pane(g, x, 2.35, 0.62, 0.4); } unit(g, L * 0.4, 1.75); { const a = new Shape(); a.moveTo(-0.5, 0); a.lineTo(0.5, 0); a.lineTo(0.5, 1.75); a.quadraticCurveTo(0, 2.1, -0.5, 1.75); a.closePath(); add(g, new ShapeGeometry(a), M.dark, L * 0.16, 0, 0.035); }
    for (const x of [0.06, L * 0.27, L * 0.52]) add(g, new CylinderGeometry(0.055, 0.055, H - 0.1, 8), M.plainWhite, x, H / 2, 0.09); box(g, M.lime, L * 0.48, 0.2, 0.22, L * 0.76, 3.05, 0.08);
    box(g, M.glass, 1.05, 1.75, 0.03, L * 0.76, 3.55, 0.02); for (let i = 0; i < 5; i++) iron.push([L * 0.76 - 0.525 + i * 0.2625, 4.425, 0.05, 0.035, 1.75, 0.03]); for (let i = 0; i < 5; i++) iron.push([L * 0.76, 3.55 + i * 0.4375, 0.05, 1.08, 0.035, 0.03]); many(g, new BoxGeometry(1, 1, 1), M.iron, iron);
    box(g, M.dark, 1.15, 2.5, 0.04, L * 0.76, 0, 0.02); box(g, M.wood, 0.95, 2.05, 0.04, L * 0.76, 0, 0.04);
    const [b, B] = facing(gr, [w0, w1], [x2, w1]); for (const y of [1, 4.1]) pane(b, B * 0.6, y, 1.3, 1.2); }
  // South side: a whitewashed wall with a band of pierced blocks, a sheet-metal leaf, and a shed of mesh and black tin
  { const [g, L] = facing(on([690, 909.5], [667, 899.5]), at(690, 909.5), at(667, 899.5)); box(g, rough, L, 1.95, 0.25, L / 2, 0, -0.13); const q = []; for (let i = 0; i < Math.floor(L / 0.3); i++) for (const y of [1.45, 1.68]) q.push([0.2 + i * 0.3, y, 0.005, 0.17, 0.13, 0.03]); many(g, new BoxGeometry(1, 1, 1), M.dark, q); const leaf = box(g, mat('#8f9ba3', { roughness: 0.5 }), 1.5, 2.3, 0.05, L - 0.8, 0.05, 0.5); leaf.rotation.y = -0.5; }
  { const [g, L] = facing(on([716, 911.5], [691, 910]), at(716, 911.5), at(691, 910)), tin = mat('#4a4541', { roughness: 0.8 }), W = L - 2.4, post = mat('#6b7a86', { roughness: 0.6 }), q = [], wire = []; const t = box(g, tin, L + 0.9, 0.06, 4.2, L / 2, 2.95, -1); t.rotation.x = 0.16; box(g, M.greyRoof, L * 0.45, 0.9, 0.05, L * 0.75, 3.2, -0.7);
    for (let i = 0; i < 5; i++) q.push([i * W / 4, 1.42, 0, 0.1, 2.84, 0.1]); for (const y of [0.3, 1.05, 2.05]) q.push([W / 2, y, 0, W, 0.06, 0.05]); for (const x of [W * 0.5 + 0.06, W * 0.75 - 0.06]) q.push([x, 1.02, 0.07, 0.06, 2, 0.05]); for (const y of [0.1, 2]) q.push([W * 0.625, y, 0.07, W / 4, 0.06, 0.05]); many(g, new BoxGeometry(1, 1, 1), post, q); const brace = box(g, post, Math.hypot(W / 4, 1.8), 0.05, 0.04, W * 0.625, 1.05, 0.07); brace.rotation.z = -Math.atan2(1.8, W / 4);
    for (let i = 0; i * 0.14 < W; i++) wire.push([i * 0.14, 1.2, 0.02, 0.01, 1.75, 0.01]); for (let i = 0; i < 12; i++) wire.push([W / 2, 0.36 + i * 0.15, 0.02, W, 0.01, 0.01]); many(g, new BoxGeometry(1, 1, 1), M.iron, wire);
    box(g, M.cream, 2.4, 2.35, 0.18, L - 1.2, 0, 0); const slots = []; for (let c = 0; c < 6; c++) for (let k = 0; k < 4; k++) slots.push([W + 0.4 + c * 0.32, 0.62 + k * 0.42 + (c % 2) * 0.2, 0.092, 0.045, 0.24, 0.01]); many(g, new BoxGeometry(1, 1, 1), M.slot, slots); box(g, M.concrete, 2.6, 0.18, 0.5, L - 1.2, 0, 0.3); box(g, M.dark, L, 2.45, 0.08, L / 2, 0, -2.7); box(g, M.dark, 0.08, 2.5, 2.7, 0, 0, -1.4); box(g, M.dark, 0.08, 2.5, 2.7, L, 0, -1.4); box(g, M.dark, L, 0.04, 2.7, L / 2, 0, -1.4); box(g, M.wood, 1.6, 0.5, 0.3, W * 0.35, 0.9, -0.9); box(g, M.wood, 1.2, 0.9, 0.5, W * 0.85, 0, -1.1);
    const horn = add(g, new ConeGeometry(0.3, 0.42, 16, 1, true), mat('#c9ccca', { side: DoubleSide }), L - 0.4, 2.35, 0.45); horn.rotation.x = -0.5; }
}
/* Block stalls under a tin roof. Where they stand in the compound is a guess: no picture shows it. */
const render = () => made.render ??= new MeshStandardMaterial({ roughness: 0.95, map: painted(512, 256, (c, w, h) => {
  c.fillStyle = '#cdb88f'; c.fillRect(0, 0, w, h); const f = c.createLinearGradient(0, h * 0.35, 0, h); f.addColorStop(0, 'rgba(150,112,70,0)'); f.addColorStop(0.35, 'rgba(150,112,70,.55)'); f.addColorStop(1, 'rgba(118,86,56,.8)'); c.fillStyle = f; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 2600; i++) { c.fillStyle = rnd() > 0.5 ? 'rgba(255,240,205,.1)' : 'rgba(70,50,30,.1)'; c.fillRect(rnd() * w, rnd() * h, 1 + rnd() * 6, 1 + rnd() * 5); }
  for (let i = 0; i < 9; i++) { c.fillStyle = `rgba(${rnd() > 0.5 ? '120,98,76' : '226,208,170'},.5)`; const x = rnd() * w, y = h * (0.55 + rnd() * 0.4); c.beginPath(); for (let j = 0; j < 9; j++) c.lineTo(x + Math.cos(j * 0.7) * (8 + rnd() * 20), y + Math.sin(j * 0.7) * (5 + rnd() * 12)); c.fill(); }
}) });
// The palace stables: two low plastered ranges round an earth yard, beyond the tennis court, from a visitor's film and the satellite picture
function stables(to) {
  const p = list => list.map(q => at(...q)), H = 2.75;
  ground(to, M.earth2, p([[1226, 905], [1318, 915], [1258, 1112], [1196, 1112], [1204, 1040], [1222, 990]]), 0.05);
  const range = (A, B, D) => {
    const [g, L] = facing(to, at(...A), at(...B)), n = Math.round(L / 3.9), q = L / n, holes = [], slots = [], bars = [];
    for (let i = 0; i < n; i++) {
      const x = (i + 0.5) * q, d = new Path(); d.moveTo(x - 0.53, 0); d.lineTo(x + 0.53, 0); d.lineTo(x + 0.53, 2.1); d.lineTo(x - 0.53, 2.1); d.closePath(); holes.push(d);
      if (i < n - 1) for (let k = 0; k < 4; k++) slots.push([x + q / 2 - 0.42 + k * 0.28, 1.72, 0.01, 0.17, 0.17, 0.05]);
      const kind = i % 4; // barred, open, half door, broken planks
      if (kind === 0) { for (let k = 0; k < 8; k++) bars.push([x - 0.46 + k * 0.13, 1.05, 0.02, 0.028, 2.1, 0.028]); for (const y of [0.12, 0.75, 1.4, 2.04]) bars.push([x, y, 0.02, 1.04, 0.045, 0.035]); }
      if (kind === 2) { const o = new Group(); o.position.set(x - 0.5, 0, 0.1); o.rotation.y = -1.1; g.add(o); for (const y of [0.15, 0.5, 0.85, 1.2]) box(o, M.iron, 1, 0.05, 0.04, 0.5, y, 0); for (const k of [0, 1]) box(o, M.iron, 0.05, 1.3, 0.04, k, 0, 0); }
      if (kind === 3) [0, 0.28, 0.56].forEach((k, j) => { const o = box(g, M.beigeRoof, 0.2, 1.5 - j * 0.12, 0.05, x - 0.36 + k, 0, 0.06); o.rotation.z = (j - 1) * 0.03; });
      for (const k of [-0.56, 0.56]) box(g, M.trunk, 0.07, 2.16, 0.1, x + k, 0, 0.02); box(g, M.trunk, 1.2, 0.08, 0.1, x, 2.1, 0.02);
    }
    const s = new Shape(); s.moveTo(0, 0); s.lineTo(L, 0); s.lineTo(L, H); s.lineTo(0, H); s.closePath(); s.holes = holes;
    const f = add(g, extrude(s, 0.22), render(), 0, 0, -0.22), u = f.geometry.attributes.uv, v = f.geometry.attributes.position; for (let i = 0; i < u.count; i++) u.setXY(i, v.getX(i) / 5.5, v.getY(i) / H); render().map.wrapS = RepeatWrapping;
    many(g, new BoxGeometry(1, 1, 1), M.dark, slots); many(g, new BoxGeometry(1, 1, 1), M.iron, bars);
    box(g, M.dark, L - 0.3, H - 0.1, 0.1, L / 2, 0, -1.6); box(g, render(), L, H - 0.35, 0.2, L / 2, 0, -D); for (const x of [0.1, L - 0.1]) box(g, render(), 0.2, H - 0.15, D, x, 0, -D / 2);
    const roof = box(g, M.rust, L + 0.6, 0.06, D + 0.9, L / 2, H + 0.02, -D / 2 + 0.2); roof.rotation.x = 0.07; box(g, M.trunk, L + 0.6, 0.16, 0.06, L / 2, H + 0.05, 0.64);
    // A raised walk and a drain along the doors
    box(g, M.concrete, L, 0.14, 1.1, L / 2, 0, 0.55); box(g, M.slab, L, 0.2, 0.18, L / 2, 0, 1.35);
    return g;
  };
  range([1235, 908], [1304, 922], 4.4); range([1317, 908], [1257, 1108], 4.8);
  // Block wall and water trough under the trees
  const block = new MeshStandardMaterial({ roughness: 0.95, map: painted(512, 512, (c, w, h) => { c.fillStyle = '#cdb496'; c.fillRect(0, 0, w, h); for (let j = 0; j < 8; j++) for (let i = -1; i < 5; i++) { c.fillStyle = ['#b39a80', '#a98f76', '#bda387', '#b09478'][Math.floor(rnd() * 4)]; c.fillRect(i * 128 + (j % 2) * 64 + 4, j * 64 + 4, 120, 56); } for (let i = 0; i < 1800; i++) { c.fillStyle = rnd() > 0.5 ? 'rgba(255,240,220,.1)' : 'rgba(80,55,35,.1)'; c.fillRect(rnd() * w, rnd() * h, 1 + rnd() * 5, 1 + rnd() * 4); } }, 0.55) });
  const [g] = facing(to, at(1207, 1050), at(1224, 985)), wallOf = (w, h, d, x, y, z) => { const q = new Shape(); q.moveTo(0, 0); q.lineTo(w, 0); q.lineTo(w, h); q.lineTo(0, h); q.closePath(); return add(g, extrude(q, d), block, x, y, z); };
  wallOf(19, 1.1, 0.22, 0, 0, 0); wallOf(8, 0.5, 0.22, 0, 1.1, 0); wallOf(1, 0.9, 0.22, 11, 1.1, 0);
  for (const [x, z, w, d] of [[8.5, 0.35, 5.2, 0.2], [8.5, 1.75, 5.2, 0.2], [8.5, 0.35, 0.2, 1.6], [13.5, 0.35, 0.2, 1.6]]) box(g, M.slab, w, 0.72, d, x + w / 2, 0, z + d / 2); box(g, M.trunk, 4.8, 0.3, 1.2, 11.1, 0, 1.05);
  const a = horse(g, 10.1, 3.35, 'black'), b = horse(g, 11.3, 3.5, 'grey'); a.rotation.y = Math.PI - 0.1; b.rotation.y = Math.PI + 0.2;
  const c = horse(to, ...at(1268, 950), 'bay'); c.rotation.y = 2.2;
  const tub = box(to, M.trunk, 0.5, 0.3, 0.35, ...(([x, z]) => [x, 0, z])(at(1273, 968))); tub.rotation.y = 0.4;
}
// The royal chalet, where visiting Emirs stay: pink marble, balustrades and a dull gold dome, in its own paved yard
function chalet(to) {
  ground(to, M.pavers, [[728, 893], [760, 897], [840, 940], [905, 955], [1030, 992], [1092, 1005], [1140, 1018], [1160, 1080], [1140, 1150], [1075, 1180], [1035, 1130], [960, 1085], [880, 1020], [800, 985], [738, 932]].map(q => at(...q)), 0.045);
  const H = 5.91, poly = [[1066, 1066], [1081, 1069], [1090, 1034], [1111, 1040], [1115, 1026], [1138, 1030], [1127, 1076], [1158, 1088], [1145, 1142], [1122, 1136], [1111, 1136], [1100, 1180], [1079, 1176], [1083, 1160], [1060, 1153], [1068, 1121], [1053, 1116]].map(q => at(...q, H));
  const marble = mat('#ffffff', { roughness: 0.6, map: painted(512, 512, (c, w, h) => { c.fillStyle = '#cfa894'; c.fillRect(0, 0, w, h); for (let i = 0; i < 900; i++) { c.strokeStyle = rnd() > 0.5 ? 'rgba(170,110,90,.14)' : 'rgba(245,220,205,.2)'; c.lineWidth = 1 + rnd() * 4; const x = rnd() * w, y = rnd() * h; c.beginPath(); c.moveTo(x, y); c.lineTo(x + rnd() * 40 - 20, y + rnd() * 50); c.stroke(); } c.strokeStyle = 'rgba(120,80,66,.45)'; c.lineWidth = 2; for (let j = 0; j < 8; j++) { c.beginPath(); c.moveTo(0, j * 64); c.lineTo(w, j * 64); for (let i = 0; i < 5; i++) { c.moveTo(i * 128 + (j % 2) * 64, j * 64); c.lineTo(i * 128 + (j % 2) * 64, j * 64 + 64); } c.stroke(); } }, 0.24) });
  const pane = mat('#27375c', { roughness: 0.15 }), stone = mat('#ffffff', { map: grain('#8f7350', '50,35,20', 30, 0.5) }), trim = mat('#8a5f58'), posts = [], body = block(to, marble, M.slab, poly, H);
  body.castShadow = true;
  const baluster = new LatheGeometry([[0.085, 0], [0.085, 0.07], [0.06, 0.1], [0.085, 0.15], [0.08, 0.22], [0.045, 0.36], [0.042, 0.46], [0.065, 0.5], [0.065, 0.54], [0.05, 0.57], [0.075, 0.62], [0.075, 0.67]].map(([a, b]) => new Vector2(a, b * 0.89)), 10);
  const rail = (g, L, y, z) => { box(g, stone, L, 0.05, 0.3, L / 2, y, z); box(g, stone, L, 0.18, 0.3, L / 2, y + 0.64, z); box(g, M.slab, L, 0.04, 0.36, L / 2, y + 0.82, z); const n = Math.round(L / 0.31); many(g, baluster, stone, row(n, i => [(i + 0.5) * L / n, y + 0.05, z])); for (const x of [0.14, L - 0.14]) box(g, stone, 0.28, 0.82, 0.32, x, y, z); };
  const light = (g, x, y, arched) => { const q = (w, t, z, m) => { const o = new Shape(); o.moveTo(-w, -t); o.lineTo(w, -t); o.lineTo(w, 1.15); if (arched) o.absarc(0, 1.15, w, 0, Math.PI, false); else { o.lineTo(w, 1.35 + t); o.lineTo(-w, 1.35 + t); } o.lineTo(-w, -t); o.closePath(); add(g, new ShapeGeometry(o), m, x, y, z).castShadow = false; }; q(0.78, 0.16, 0.02, trim); q(0.6, 0, 0.04, pane); box(g, M.plainWhite, 0.06, arched ? 1.7 : 1.35, 0.04, x, y, 0.05); box(g, M.plainWhite, 1.2, 0.06, 0.04, x, y + 0.85, 0.05); };
  // Walls run so that the outside lies on the left of each step, as `facing` wants the other way round
  poly.forEach((A, i) => { const B = poly[(i + 1) % poly.length], [g, L] = facing(to, B, A); rail(g, L, H, -0.2); if (L < 5 || i === poly.length - 1) return; const n = Math.round(L / 4.3); for (let k = 0; k < n; k++) { const x = (k + 0.5) * L / n; light(g, x, 1.2, false); light(g, x, 3.75, true); } });
  // The dome: a low drum with small arched windows, then a ribbed, weathered shell that curves up to a point
  { const [dx, dz] = at(1081, 1098, H + 1), R = 4.35, d = new Group(), seamed = mat('#6f6050'); d.position.set(dx - 0.09, H, dz + 0.34); to.add(d); const shell = mat('#ffffff', { roughness: 0.75, map: grain('#93835f', '70,58,38', 90, 0.07) });
    add(d, new CylinderGeometry(R - 0.12, R - 0.12, 0.95, 40), M.cream, 0, 0.47, 0); add(d, new TorusGeometry(R, 0.17, 10, 48).rotateX(Math.PI / 2), shell, 0, 0.98, 0); for (let i = 0; i < 18; i++) { const a = i * Math.PI / 9, o = box(d, pane, 0.46, 0.55, 0.05, Math.sin(a) * (R - 0.12), 0.2, Math.cos(a) * (R - 0.12), a); o.castShadow = false; }
    const line = row(21, i => { const t = i / 20, a = t * Math.PI / 2; return new Vector2(Math.max(R * Math.cos(a) ** 0.82 * (1 - 0.16 * t * t), 0.66), 1 + 4.3 * Math.sin(a) ** 1.08); }); add(d, new LatheGeometry([...line, new Vector2(0.42, 5.5), new Vector2(0.27, 5.8), new Vector2(0.2, 6.2), new Vector2(0, 6.25)], 48), shell); add(d, new CylinderGeometry(0.05, 0.07, 1.1, 8), seamed, 0, 6.7, 0); add(d, new SphereGeometry(0.17, 12, 10), seamed, 0, 6.75, 0);
    for (let i = 0; i < 9; i++) { const a = i * Math.PI * 2 / 9, seam = line.map(v => new Vector3(Math.sin(a) * (v.x + 0.015), v.y + 0.01, Math.cos(a) * (v.x + 0.015))); add(d, new TubeGeometry(new CatmullRomCurve3(seam), 20, 0.022, 5), seamed); } }
  // The porch stands in the middle of the front: ten square piers under a balustraded terrace. Sizes come from a square-on photograph, scaled by the man walking past.
  const [f0] = facing(to, at(1066, 1066, H), at(1053, 1116, H)), g = new Group(), L = 11.2, d = 4.2; g.position.x = 2.25; f0.add(g);
  box(g, marble, L, 0.8, d, L / 2, 2.75, d / 2); box(g, trim, L + 0.06, 0.04, d + 0.03, L / 2, 3.07, d / 2); box(g, M.slab, L + 1, 0.16, d + 0.8, L / 2, 0, d / 2);
  many(g, new BoxGeometry(0.5, 2.7, 0.5), marble, [0.25, 1.6, 2.82, 4.04, 5.14, 6.24, 7.36, 8.54, 9.69, L - 0.25].map(x => [x, 1.4, d - 0.3])); for (const x of [0.25, L - 0.25]) box(g, marble, 0.5, 2.7, 0.5, x, 0.05, 0.3);
  const f = new Group(); f.position.z = d; g.add(f); rail(f, L, 3.55, -0.18); for (const k of [0.15, L - 0.15]) { const q = new Group(); q.position.x = k; q.rotation.y = Math.PI / 2; g.add(q); q.position.z = d; rail(q, d, 3.55, 0); }
  box(g, mat('#8f6f64'), L - 0.6, 2.6, 0.03, L / 2, 0.16, 0); box(g, mat('#5d4a43'), L - 0.6, 0.03, d - 0.7, L / 2, 2.72, d / 2);
  { const arch = new Shape(); arch.moveTo(-1, 0); arch.lineTo(1, 0); arch.lineTo(1, 1.65); arch.absellipse(0, 1.65, 1, 0.75, 0, Math.PI, false); arch.closePath(); add(g, new ShapeGeometry(arch), M.dark, L / 2, 0.16, 0.03); for (const k of [-0.47, 0.47]) { box(g, M.wood, 0.86, 1.75, 0.06, L / 2 + k, 0.16, 0.03); box(g, M.bronze, 0.5, 1.2, 0.03, L / 2 + k, 0.45, 0.07); }
    for (const x of [1.9, L - 1.9]) { box(g, trim, 1.75, 1.85, 0.06, x, 0.7, 0.02); box(g, M.beigeRoof, 1.45, 1.55, 0.05, x, 0.85, 0.05); for (const a of [-0.35, 0.35]) for (const [y, t] of [[0.92, 0.85], [1.85, 0.45]]) box(g, pane, 0.6, t, 0.04, x + a, y, 0.07); } }
  // Above the terrace, a yellow half-round front with a double door and four panes
  { const gold = new Shape(), yellow = mat('#ffffff', { roughness: 0.6, map: grain('#cf9a2c', '120,75,20', 30, 0.2) }); gold.moveTo(-1.42, 0); gold.lineTo(1.42, 0); gold.absellipse(0, 0, 1.42, 1.59, 0, Math.PI, false); gold.closePath(); add(g, new ShapeGeometry(gold), yellow, L / 2, 3.56, 0.05); for (const [x, c] of [[-0.95, '#4f7fb5'], [-0.33, '#2b1d24'], [0.33, '#2b1d24'], [0.95, '#4f7fb5']]) box(g, mat(c), 0.36, 0.75, 0.03, L / 2 + x, 4.05, 0.07); for (const q of [[0.012, 1.5, 0, 3.6], [0.012, 1.5, -0.66, 3.6], [0.012, 1.5, 0.66, 3.6], [1.5, 0.014, 0, 4.85]]) box(g, trim, q[0], q[1], 0.02, L / 2 + q[2], q[3], 0.065); }
  flat(g, 2.42, 0.25, new MeshStandardMaterial({ roughness: 0.7, map: painted(1024, 106, (c, w, h) => { c.fillStyle = '#d3dae2'; c.fillRect(0, 0, w, h); c.fillStyle = '#24312f'; c.font = '800 66px "Instrument Sans",sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('SULTAN SAAD ABUBAKAR III VILLA', w / 2, h / 2 + 4, w * 0.92); }) }), 5.65, 3.38, d + 0.03);
  { const pipe = add(f0, new CylinderGeometry(0.065, 0.065, 1.6, 10), M.aqua, 6.7, H - 0.1, 0.5); pipe.rotation.z = Math.PI / 2 + 0.13; pipe.rotation.y = 0.5; }
  // The planter is as wide as the porch: a fat band of worn gold tile between white courses, with two fan palms in it
  { const tile = mat('#ffffff', { roughness: 0.45, map: painted(64, 512, (c, w, h) => { c.fillStyle = '#8f6c35'; c.fillRect(0, 0, w, h); for (let i = 0; i < 900; i++) { c.fillStyle = `rgba(${rnd() > 0.6 ? '225,200,150' : '70,45,15'},.16)`; c.fillRect(rnd() * w, rnd() * h, 3 + rnd() * 9, 2 + rnd() * 3); } c.strokeStyle = '#3c2c14'; c.lineWidth = 3; for (let y = 0; y <= h; y += 64) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); } }, 0.15) }), z = d + 1.7, P = 10.2, bed = new Group(); bed.position.x = 0.33; g.add(bed);
    const band = new Shape(); band.moveTo(0, 0.2); band.quadraticCurveTo(0.4, 0.42, 0, 0.64); band.lineTo(-0.2, 0.64); band.lineTo(-0.2, 0.2); band.closePath(); const o = add(bed, new ExtrudeGeometry(band, { depth: P + 0.2, bevelEnabled: false, curveSegments: 10 }), tile, P + 0.1, 0, z); o.rotation.y = -Math.PI / 2;
    box(bed, M.whitewash, P + 0.3, 0.2, 0.34, P / 2, 0, z - 0.05); box(bed, M.whitewash, P + 0.4, 0.12, 0.34, P / 2, 0.64, z - 0.02); box(bed, M.earth2, P, 0.66, 1.1, P / 2, 0, z - 0.7); for (const x of [0, P]) box(bed, tile, 0.3, 0.7, 1.4, x, 0, z - 0.7);
    bushes(bed, row(60, i => { const x = [3, 3.3, 5.4, 5.9, 6.5, 7, 7.5, 8, 8.6, 9.2, 9.7][i % 11] + rnd() * 0.5 - 0.25; return [x, 0.85 + rnd() * 0.55, z - 0.75 + rnd() * 0.4, 0.2 + rnd() * 0.16, 0.18 + rnd() * 0.16, 0.22, i]; }), '#5a6a3c'); }
  // The round bed, palms, hedge and tank tower in front
  const [bx, bz] = at(996.7, 1048); add(to, new CylinderGeometry(2.3, 2.3, 0.28, 36), M.concrete, bx, 0.14, bz); add(to, new CylinderGeometry(2.05, 2.05, 0.34, 36), M.earth2, bx, 0.17, bz);
  bushes(to, row(70, i => { const a = i * 2.4, q = 1.75 * Math.sqrt(i / 70), w = 0.4 + rnd() * 0.1, h = 0.36 + rnd() * 0.1; return [bx + Math.cos(a) * q, 0.52, bz + Math.sin(a) * q, w, h, 0.4, a]; }).filter((q, i) => i % 2));
  palms(to, [[1036, 990, 4.5], [1060, 998, 4.5]].map(([a, b, h]) => [...at(a, b), h])); fanPalms(to, [[...at(1045, 1066, 2), 4.9, 0], [...at(1036.5, 1097, 2), 6.1, 0.07]]);
  const [tx, tz] = at(1160, 1036), t = new Group(); t.position.set(tx, 0, tz); t.rotation.y = -0.2; to.add(t); const steel = mat('#777a7c'); for (const a of [-1.5, 1.5]) for (const b of [-1.5, 1.5]) box(t, steel, 0.14, 9, 0.14, a, 0, b);
  for (const y of [2.8, 5.8, 8.8]) for (const k of [-1.5, 1.5]) { box(t, steel, 3, 0.1, 0.08, 0, y, k); box(t, steel, 0.08, 0.1, 3, k, y, 0); } box(t, steel, 4.6, 0.12, 4.6, 0, 9, 0); box(t, M.greyRoof, 2.7, 1.9, 2.7, 0, 9.12, 0);
}
// The villa's yard, from a guided walk on film and the satellite picture: the hall gate, the weathered yellow wall, the garage house, the red tank tower, the Gwandu house, and what was parked there
function yard(to) {
  const old = mat('#ffffff', { map: painted(512, 512, (g, w, h) => { g.fillStyle = '#dcc28a'; g.fillRect(0, 0, w, h); for (let i = 0; i < 70; i++) { const x = rnd() * w, l = 20 + rnd() * 130, f = g.createLinearGradient(0, 0, 0, l); f.addColorStop(0, 'rgba(70,60,45,.4)'); f.addColorStop(1, 'rgba(70,60,45,0)'); g.fillStyle = f; g.fillRect(x, 0, 3 + rnd() * 16, l); } for (let i = 0; i < 26; i++) { g.fillStyle = 'rgba(235,225,200,.35)'; g.beginPath(); g.ellipse(rnd() * w, h * (0.6 + rnd() * 0.4), 8 + rnd() * 40, 5 + rnd() * 18, 0, 0, 7); g.fill(); } }, 0.3) }), cream = mat('#e4d6ba', { map: grain('#ffffff', '120,100,70', 40, 0.12) }), eave = mat('#6b4a3c');
  const run = (pts, h) => pts.slice(1).forEach((b, i) => { const a = at(...pts[i]), c = at(...b), L = Math.hypot(c[0] - a[0], c[1] - a[1]), ry = Math.atan2(a[1] - c[1], c[0] - a[0]), n = Math.max(1, Math.round(L / 4)); box(to, old, L, h, 0.22, (a[0] + c[0]) / 2, 0, (a[1] + c[1]) / 2, ry); for (let k = 0; k <= n; k++) box(to, old, 0.38, h + 0.06, 0.36, a[0] + (c[0] - a[0]) * k / n, 0, a[1] + (c[1] - a[1]) * k / n, ry); });
  run([[850, 940], [921, 974], [926, 964], [950, 967], [1012, 993], [1036, 1003], [1042, 991]], 2.7); run([[1090, 1005], [1092, 999], [1136, 1011]], 2.7);
  // Eight-pointed stars of red pavers are laid into the tan ones, one inside another, as Theresa Adido's film shows
  { const bars = []; for (const [a, b, R] of [[872, 976, 6.2], [940, 1008, 6.2]]) { const [x, z] = at(a, b); for (const k of [1, 0.66, 0.34]) for (const turn of [0, Math.PI / 4]) for (let i = 0; i < 4; i++) { const t = turn + 0.5 + i * Math.PI / 2, d = R * k * 0.72; bars.push([x + Math.sin(t) * d, z + Math.cos(t) * d, d * 2, t]); } } bars.forEach(([x, z, l, t], i) => box(to, M.redPavers, l + 0.3, 0.012, 0.34, x, 0.046 + (i % 8) * 0.0015, z, t)); }
  // Shehu Aliyu II Hall: a tall front wall with a low arched gate
  { const [g, L] = facing(to, at(1042, 991, 4), at(1090, 1005, 4)), x = L * 0.45, H = 4, p = new Path(); p.moveTo(x - 1.5, -0.2); p.lineTo(x + 1.5, -0.2); p.lineTo(x + 1.5, 2.25); p.quadraticCurveTo(x, 3.05, x - 1.5, 2.25); p.closePath(); wall(g, L, 0, H, 0.3, [p], -0.3, cream, cream); box(g, old, L + 0.2, 0.16, 0.5, L / 2, H, -0.15);
    box(g, mat('#2f6f74'), 3.4, 3.1, 0.06, x, 0, -0.9); const bars = [], slats = []; for (let i = 0; i < 12; i++) bars.push([x - 1.38 + i * 0.25, 0.62, -0.12, 0.035, 1.2, 0.035]); for (let i = 0; i < 8; i++) slats.push([x - 1.25 + i * 0.36, 1.85, -0.14, 0.13, 0.95, 0.02]); for (const y of [0.1, 1.2, 1.42, 2.35]) bars.push([x, y, -0.12, 2.9, 0.06, 0.06]); for (const k of [-1.46, 0, 1.46]) bars.push([x + k, 1.15, -0.12, 0.08, 2.4, 0.08]);
    many(g, new BoxGeometry(1, 1, 1), mat('#8a7350'), bars); many(g, new BoxGeometry(1, 1, 1), M.plainWhite, slats); flat(g, 4.2, 0.62, label('SHEHU ALIYU II HALL', '800 108px "Instrument Sans",sans-serif', '#2c4a46'), x, 3.42, 0.02);
    const D = 27, B = new Group(); B.position.z = -D / 2 - 0.4; g.add(B); box(B, cream, L - 0.6, 4.2, D, L / 2, 0, 0); pitched(g, M.redRoof, L, D, L / 2, 4.2, -D / 2 - 0.4); }
  const win = (g, x, y, w = 1.2, h = 1.3) => { box(g, mat('#4a3b30'), w + 0.14, h + 0.14, 0.06, x, y - 0.07, 0.02); box(g, M.glass, w, h, 0.05, x, y, 0.04); for (const k of [-0.25, 0.25]) box(g, mat('#4a3b30'), 0.05, h, 0.03, x + k * w, y, 0.07); };
  const house = (A, B, D, H, roof, skin = cream, set = 0) => { const [g, L] = facing(to, at(...A, H), at(...B, H)); box(g, skin, L, H, D - set, L / 2, 0, -(D + set) / 2); const hip = new BufferGeometry(), v = [[-0.9, 0, -0.9], [L + 0.9, 0, -0.9], [L + 0.9, 0, D + 0.9], [-0.9, 0, D + 0.9], [D * 0.42, 2.1, D / 2], [L - D * 0.42, 2.1, D / 2]].map(([x, y, z]) => [x, y + H, -z]); hip.setAttribute('position', new Float32BufferAttribute([[0, 1, 5], [0, 5, 4], [2, 3, 4], [2, 4, 5], [1, 2, 5], [3, 0, 4]].flat().flatMap(i => v[i]), 3)); hip.setAttribute('uv', new Float32BufferAttribute(new Float32Array(36), 2)); hip.computeVertexNormals(); add(g, hip, mat(roof, { roughness: 0.75, side: DoubleSide })); box(g, eave, L + 1.8, 0.14, D + 1.8, L / 2, H - 0.1, -D / 2); return [g, L]; };
  // The garage house: five blue-grey doors, windows above, and an outside stair with a green rail
  { const [g, L] = house([1050, 1149], [997.5, 1119], 12.5, 6.2, '#c98f74', mat('#d8d4c9', { map: grain('#ffffff', '120,110,95', 40, 0.1) })), w = (L - 0.5) / 5; for (let i = 0; i < 5; i++) { const x = 0.25 + (i + 0.5) * w; box(g, mat('#7a7f83'), w - 0.5, 2.5, 0.06, x, 0, 0.01); const ribs = row(9, k => [x - (w - 0.7) / 2 + k * (w - 0.7) / 8, 1.25, 0.05, 0.03, 2.4, 0.03]); many(g, new BoxGeometry(1, 1, 1), mat('#5d6265'), ribs); win(g, x, 4.1); }
    const st = []; for (let i = 0; i < 16; i++) st.push([L + 0.8, (i + 1) * 0.1, -1 - i * 0.3, 1.3, (i + 1) * 0.2, 0.32]); many(g, new BoxGeometry(1, 1, 1), M.concrete, st); box(g, M.concrete, 1.5, 0.2, 3, L + 0.8, 3, -7.2); const rl = []; for (let i = 0; i < 16; i += 2) rl.push([L + 1.42, (i + 1) * 0.2 + 0.45, -1 - i * 0.3, 0.04, 0.9, 0.04]); for (let i = 0; i < 6; i++) rl.push([L + 1.5, 3.65, -5.9 - i * 0.5, 0.04, 0.9, 0.04]); many(g, new BoxGeometry(1, 1, 1), M.green, rl); const hand = box(g, M.green, 0.06, 0.06, 5.7, L + 1.42, 2.65, -3.2); hand.rotation.x = 0.588; box(g, M.green, 0.06, 0.06, 2.8, L + 1.5, 4.08, -7.2); }
  // The tank tower of red steel between the two houses
  { const [x, z] = at(987, 1128), t = new Group(), red = mat('#8d3f35'), q = []; t.position.set(x, 0, z); t.rotation.y = -0.7; to.add(t); for (const a of [-1.1, 1.1]) for (const b of [-1.1, 1.1]) q.push([a, 4, b, 0.12, 8, 0.12]); for (const y of [2, 4, 6, 8]) for (const k of [-1.1, 1.1]) q.push([0, y, k, 2.2, 0.08, 0.08], [k, y, 0, 0.08, 0.08, 2.2]); many(t, new BoxGeometry(1, 1, 1), red, q); add(t, new CylinderGeometry(1.15, 1.15, 2.1, 22), M.dark, 0, 9.1, 0); dome(t, M.dark, 1.15, 0, 10.15, 0, 0.3); }
  // The Gwandu house: balconies behind round arches with iron rails, a tall middle bay, and gables along the eaves. The film shows its southern half and the middle;
  // the roof in the satellite picture is the same on both sides of a notch, so the other half is its mirror image.
  { const walls = mat('#dcc795', { map: grain('#ffffff', '120,95,55', 40, 0.1) }), white = mat('#e9e3d4'), red = mat('#c4584a', { roughness: 0.7 }), DEEP = 1.7, F = 3.15, [g, L] = house([985, 1112], [921, 1055], 9.8, 6.2, '#cf7a66', walls, DEEP), mid = L / 2, arch = 3.7, off = 3.75;
    const round = (x, r, spring) => { const q = new Path(); q.moveTo(x - r, F + 0.16); q.lineTo(x + r, F + 0.16); q.lineTo(x + r, spring); q.absarc(x, spring, r, 0, Math.PI, false); q.closePath(); return q; };
    wall(g, L, 0, F, 0.3, [], -0.3, walls, walls); wall(g, L, F, 6.2, 0.3, [round(mid - off, arch / 2, 4.05), round(mid, 0.95, 4.75), round(mid + off, arch / 2, 4.05)], -0.3, walls, walls); box(g, walls, L, 0.2, DEEP, mid, F - 0.05, -DEEP / 2); for (const x of [0.15, L - 0.15]) box(g, walls, 0.3, 6.2, DEEP, x, 0, -DEEP / 2);
    box(g, white, L + 0.05, 0.14, 0.1, mid, F - 0.02, 0.03); for (const x of [mid - 1.6, mid + 1.6]) box(g, white, 0.3, 6.2, 0.2, x, 0, 0.08);
    const rails = []; for (const [x, w] of [[mid - off, arch], [mid, 1.9], [mid + off, arch]]) { for (const y of [F + 0.28, F + 0.95]) rails.push([x, y, -0.12, w, 0.045, 0.045]); for (let k = 0; k <= w / 0.16; k++) rails.push([x - w / 2 + k * 0.16, F + 0.6, -0.12, 0.022, 0.7, 0.022]); } many(g, new BoxGeometry(1, 1, 1), M.iron, rails);
    box(g, white, L - 0.6, 0.08, DEEP - 0.3, mid, 5.98, -DEEP / 2 - 0.1); for (const [x, r, y] of [[mid - off, arch / 2, 4.05], [mid, 0.95, 4.75], [mid + off, arch / 2, 4.05]]) { add(g, new TorusGeometry(r + 0.05, 0.07, 6, 28, Math.PI), white, x, y, 0.02); for (const k of [-1, 1]) box(g, white, 0.14, y - F - 0.1, 0.1, x + k * (r + 0.05), F + 0.1, 0.02); }
    { const b = new Group(), shade = mat('#b39c6c'); b.position.z = -DEEP; g.add(b); for (const k of [-1, 0, 1]) box(b, shade, k ? arch + 0.6 : 2.6, 2.8, 0.02, mid + k * off, F + 0.15, 0.01); for (const k of [-1, 1]) { box(b, M.wood, 0.95, 2.1, 0.07, mid + k * off - k * 0.75, F + 0.15, 0.03); win(b, mid + k * off + k * 0.75, F + 0.95, 1, 1.2); } box(b, M.wood, 0.95, 2.1, 0.07, mid, F + 0.15, 0.03); }
    for (const k of [-1, 1]) { for (const d of [7.3, 10.6]) { win(g, mid + k * d, 4.15, 1.25, 1.3); win(g, mid + k * d, 0.95, 1.25, 1.2); } win(g, mid + k * off, 0.95, 1.5, 1.2); }
    box(g, white, 1.9, 2.6, 0.08, mid, 0, 0.03); box(g, M.wood, 1.4, 2.35, 0.08, mid, 0, 0.06); box(g, M.slab, 3, 0.16, 1.2, mid, 0, 0.6);
    const gable = (x, w, h, y = 6.1) => { const tri = e => { const q = new Shape(); q.moveTo(-w / 2 - e, -e * 0.4); q.lineTo(w / 2 + e, -e * 0.4); q.lineTo(0, h + e); q.closePath(); return q; }; add(g, extrude(tri(0.22), 4.4), red, x, y + 0.12, -3.55); add(g, extrude(tri(0), 0.12), walls, x, y, 0.82); const t = Math.atan2(h, w / 2), l = Math.hypot(h, w / 2) + 0.3; for (const k of [-1, 1]) { const o = box(g, white, l, 0.16, 0.16, 0, 0, 0); o.position.set(x + k * w / 4, y + h / 2 + 0.1, 0.92); o.rotation.z = -k * t; } };
    for (const k of [-1, 1]) { gable(mid + k * off, 4.6, 1.75); gable(mid + k * 8.9, 3.4, 1.15); } gable(mid, 2.9, 0.9);
    flat(g, 4.4, 0.46, label('ABDULLAHI GWANDU', '800 112px "Instrument Sans",sans-serif', '#4b3a2c'), mid - 8.9, 2.72, 0.03);
    // Black and white kerb with a low hedge in front of it
    const n = Math.round(L / 0.6); for (const c of [0, 1]) many(g, new BoxGeometry(0.6, 0.2, 0.16), c ? M.plainWhite : M.dark, row(n, i => [(i + 0.5) * 0.6, 0.1, 1.75]).filter((q, i) => i % 2 === c && Math.abs(q[0] - mid) > 1.6)); bushes(g, row(26, i => [0.6 + i * (L - 1.2) / 25, 0.3, 1.2, 0.36, 0.3, 0.34, i]).filter(q => Math.abs(q[0] - mid) > 2)); }
  // Hedges and kerb along the south side, palms and shrubs by the hall gate, and a steel mast behind the trees
  { const line = [[824, 984], [850, 1012], [880, 1036], [908, 1062]].map(q => at(...q)); line.slice(1).forEach((b, i) => { const a = line[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]), ry = Math.atan2(a[1] - b[1], b[0] - a[0]); box(to, M.hedge, L, 1.2, 1.1, (a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, ry); for (let k = 0, n = Math.round(L / 0.6); k < n; k++) { const t = (k + 0.5) / n; box(to, k % 2 ? M.plainWhite : M.dark, L / n, 0.2, 0.18, a[0] + (b[0] - a[0]) * t - Math.sin(ry) * 0.9, 0, a[1] + (b[1] - a[1]) * t - Math.cos(ry) * 0.9, ry); } }); }
  bushes(to, [[1050, 1001, 1], [1056, 1004, 0.8], [1074, 1009, 0.9], [1080, 1010, 0.7], [1104, 1012, 0.8], [1116, 1014, 0.7], [1030, 1006, 1.1]].map(([a, b, q], i) => { const [x, z] = at(a, b); return [x, q * 0.7, z, q, q, q, i]; }));
  { const [x, z] = at(1200, 946), q = [], h = 34, n = 11; for (let i = 0; i < n; i++) { const w = 3.4 * (1 - i / n * 0.7), y = (i + 0.5) * h / n; for (const a of [-1, 1]) for (const b of [-1, 1]) q.push([x + a * w / 2, y, z + b * w / 2, 0.14, h / n, 0.14]); for (const a of [-1, 1]) q.push([x + a * w / 2, y, z, 0.08, 0.08, w], [x, y, z + a * w / 2, w, 0.08, 0.08]); } many(to, new BoxGeometry(1, 1, 1), mat('#8c8f92'), q); }
  // The horse carriage under its black cover, on four white spoked wheels
  { const [x, z] = at(1008, 1106), c = new Group(); c.position.set(x, 0, z); c.rotation.y = 0.9; to.add(c); const q = new Shape(); [[-1.5, 0.75], [1.4, 0.75], [1.55, 1.2], [1.2, 1.95], [0.3, 2.05], [-0.4, 1.7], [-1.35, 1.75], [-1.65, 1.25]].forEach((v, i) => (i ? q.lineTo(...v) : q.moveTo(...v))); add(c, new ExtrudeGeometry(q, { depth: 1.1, bevelThickness: 0.16, bevelSize: 0.12, bevelSegments: 3 }).translate(0, 0, -0.55), mat('#23272d', { roughness: 0.8 }));
    for (const [a, b] of [[-1.1, 0.55], [1.15, 0.45]]) for (const k of [-0.85, 0.85]) { add(c, new TorusGeometry(b, 0.04, 8, 28), M.plainWhite, a, b, k); const s = []; for (let i = 0; i < 6; i++) s.push(i); for (const i of s) { const o = box(c, M.plainWhite, b * 1.9, 0.035, 0.035, a, b - 0.0175, k); o.rotation.z = i * Math.PI / 6; } } for (const k of [-0.3, 0.3]) box(c, M.plainWhite, 2.6, 0.06, 0.06, -2.7, 0.62, k); }
}
// The tennis court beside the chalet, inside its wire fence, and the two masts beyond
function tennis(to) {
  const c = [[1142, 776], [1258, 823], [1218, 935], [1110, 915]].map(q => at(...q)); ground(to, mat('#9a5f50'), c, 0.06);
  const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], on = (u, v) => mix(mix(c[0], c[1], u), mix(c[3], c[2], u), v), quad = (m, u0, v0, u1, v1, y) => ground(to, m, [on(u0, v0), on(u1, v0), on(u1, v1), on(u0, v1)], y), tar = mat('#85827f'), line = mat('#d9d4c8');
  for (const [a, b] of [[0.14, 0.5], [0.53, 0.89]]) { quad(line, 0.2, a, 0.83, b, 0.07); for (const [u, w] of [[0.2, 0.33], [0.33, 0.515], [0.515, 0.7], [0.7, 0.83]]) quad(tar, u + 0.004, a + 0.006, w - 0.004, b - 0.006, 0.08); const A = on(0.515, a - 0.01), B = on(0.515, b + 0.01), l = Math.hypot(B[0] - A[0], B[1] - A[1]); box(to, M.dark, l, 0.95, 0.04, (A[0] + B[0]) / 2, 0.08, (A[1] + B[1]) / 2, Math.atan2(A[1] - B[1], B[0] - A[0])); }
  const wire = new MeshStandardMaterial({ transparent: true, alphaTest: 0.3, side: DoubleSide, roughness: 0.6, map: painted(64, 64, g => { g.strokeStyle = '#8d9292'; g.lineWidth = 5; g.beginPath(); g.moveTo(0, 0); g.lineTo(64, 64); g.moveTo(64, 0); g.lineTo(0, 64); g.stroke(); }, 2.4) });
  c.forEach((A, i) => { const B = c[(i + 1) % 4], L = Math.hypot(B[0] - A[0], B[1] - A[1]), ry = Math.atan2(A[1] - B[1], B[0] - A[0]), o = flat(to, L, 3.6, wire.clone(), (A[0] + B[0]) / 2, 1.9, (A[1] + B[1]) / 2, ry); const u = o.geometry.attributes.uv; for (let k = 0; k < u.count; k++) u.setXY(k, u.getX(k) * L, u.getY(k) * 3.6); box(to, M.cream, L, 1.1, 0.18, (A[0] + B[0]) / 2, 0, (A[1] + B[1]) / 2, ry); for (let k = 0; k <= 8; k++) { const [x, z] = mix(A, B, k / 8); add(to, new CylinderGeometry(0.04, 0.04, 3.9, 6), M.greyRoof, x, 1.95, z); } });
  const rods = [], steel = mat('#8c8f92'); for (const [a, b, h] of [[1630, 1536, 70], [1572, 1601, 48]]) { const [x, z] = at(a, b), n = Math.round(h / 4); for (let i = 0; i < n; i++) { const w = 2.6 * (1 - i / n * 0.75), y = (i + 0.5) * h / n; for (const p of [-1, 1]) for (const q of [-1, 1]) rods.push([x + p * w / 2, y, z + q * w / 2, 0.16, h / n, 0.16]); for (const p of [-1, 1]) rods.push([x + p * w / 2, y, z, 0.1, 0.1, w], [x, y, z + p * w / 2, w, 0.1, 0.1]); } } many(to, new BoxGeometry(1, 1, 1), steel, rods);
}
// Bay, with a heavy black mane down the neck, as photographed in the stall. Built as one smooth skin over a spine.
function horse(to, x, z, color) {
  const coat = { bay: '#92502f', black: '#2a2422', grey: '#cfc9c0' }[color], h = new Group(), c = mat(coat, { roughness: 0.42 }), kind = color, hair = kind === 'grey' ? mat('#d8c9a4') : mat('#17110f', { roughness: 0.5 }), hoof = M.dark;
  // Rings along a path, each with its own width and depth, joined into a skin
  const skin = (m, rings, seg = 18) => {
    const P = [], I = [];
    rings.forEach(([y, d, w, t, lean = 0, a = 0], i) => { for (let k = 0; k <= seg; k++) { const q = k / seg * Math.PI * 2, u = Math.cos(q) * t; P.push(a + Math.sin(q) * w, y + u * Math.cos(lean), d - u * Math.sin(lean)); if (i && k < seg) { const b = i * (seg + 1) + k, e = b - seg - 1; I.push(e, e + 1, b, b, e + 1, b + 1); } } });
    const g = new BufferGeometry(); g.setAttribute('position', new Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); const o = add(h, g, m); return o;
  };
  const two = mat(coat, { roughness: 0.42, side: DoubleSide });
  // Rump to chest
  skin(two, [[1.16, -1.02, 0.02, 0.03], [1.18, -0.98, 0.15, 0.2], [1.2, -0.86, 0.25, 0.31], [1.21, -0.66, 0.29, 0.35], [1.2, -0.4, 0.28, 0.33], [1.16, -0.1, 0.28, 0.33], [1.14, 0.2, 0.27, 0.34], [1.17, 0.46, 0.25, 0.36], [1.2, 0.64, 0.21, 0.3], [1.19, 0.78, 0.12, 0.2], [1.19, 0.83, 0.02, 0.05]]);
  // Neck, poll, head down to the muzzle
  skin(two, [[1.3, 0.42, 0.16, 0.33, 0.5], [1.42, 0.62, 0.15, 0.28, 0.7], [1.58, 0.8, 0.115, 0.22, 0.8], [1.73, 0.94, 0.095, 0.18, 0.75], [1.83, 1.06, 0.09, 0.155, 0.35], [1.83, 1.16, 0.095, 0.15, -0.25], [1.76, 1.26, 0.09, 0.14, -0.75], [1.65, 1.36, 0.075, 0.115, -0.95], [1.53, 1.46, 0.06, 0.085, -1], [1.45, 1.53, 0.06, 0.075, -1], [1.41, 1.57, 0.035, 0.045, -1]]);
  const limb = (a, pts) => skin(two, pts.map(([y, d, r, t]) => [y, d, r, t ?? r, -Math.PI / 2, a]), 12);
  for (const a of [-0.13, 0.13]) { limb(a, [[1.16, 0.56, 0.1, 0.15], [0.95, 0.57, 0.08, 0.11], [0.75, 0.58, 0.058, 0.07], [0.54, 0.59, 0.055, 0.06], [0.48, 0.59, 0.045], [0.3, 0.585, 0.033, 0.04], [0.16, 0.59, 0.04, 0.045], [0.08, 0.62, 0.045, 0.05]]); limb(a * 1.15, [[1.2, -0.7, 0.13, 0.23], [0.98, -0.7, 0.11, 0.19], [0.8, -0.76, 0.075, 0.11], [0.62, -0.86, 0.052, 0.08], [0.52, -0.87, 0.045, 0.055], [0.32, -0.82, 0.035, 0.042], [0.16, -0.8, 0.042, 0.046], [0.08, -0.77, 0.046, 0.05]]); for (const [k, d] of [[1, 0.64], [1.15, -0.755]]) add(h, new CylinderGeometry(0.05, 0.068, 0.09, 12), hoof, a * k, 0.045, d); }
  for (const a of [-0.055, 0.055]) { const o = add(h, new ConeGeometry(0.035, 0.15, 8), c, a, 2.02, 1.07); o.rotation.x = -0.15; add(h, new SphereGeometry(0.02, 10, 8), hoof, a * 1.55, 1.77, 1.23); }
  // Mane: locks hanging over the near side, a forelock, and a long tail
  const lock = [], down = new CylinderGeometry(0.5, 0.18, 1, 5).translate(0, -0.5, 0);
  for (let i = 0; i < 46; i++) { const t = i / 45, y = 1.6 + t * 0.4 - t * t * 0.02, d = 0.5 + t * 0.6; for (const a of [-1, 1]) lock.push([a * (0.05 + 0.02 * Math.sin(i * 2.3)), y + 0.02, d - (1 - t) * 0.05, 0.07, (a > 0 ? 0.5 : 0.26) + 0.1 * Math.sin(i * 1.7), 0.045, i]); }
  for (let i = 0; i < 6; i++) lock.push([(i - 2.5) * 0.02, 1.99, 1.16 + (i % 2) * 0.02, 0.03, 0.22, 0.03, i]);
  many(h, down, hair, lock);
  skin(mat(kind === 'grey' ? '#d8c9a4' : '#17110f', { side: DoubleSide }), [[1.36, -0.97, 0.03, 0.03, -1.2], [1.25, -1.06, 0.05, 0.05, -1.5], [1, -1.09, 0.075, 0.07, -1.57], [0.7, -1.08, 0.085, 0.07, -1.57], [0.42, -1.05, 0.06, 0.05, -1.57], [0.3, -1.04, 0.01, 0.01, -1.57]], 10);
  // Rope round the neck
  if (kind === 'black') { const o = add(h, new SphereGeometry(0.05, 10, 8), M.plainWhite, 0, 1.79, 1.35); o.scale.set(0.8, 1.6, 0.5); o.rotation.x = -0.9; }
  if (kind === 'grey') { const spot = mat('#7b7572', { roughness: 0.5 }); for (let i = 0; i < 26; i++) { const a = (i % 2 ? 1 : -1) * (0.75 + rnd() * 0.9), d = -0.8 + rnd() * 1.3, o = add(h, new SphereGeometry(1, 8, 6), spot, Math.sin(a) * 0.265, 1.17 + Math.cos(a) * 0.31, d); o.scale.set(0.035 + Math.abs(Math.cos(a)) * 0.05, 0.04 + rnd() * 0.07, 0.05 + rnd() * 0.08); } }
  if (kind === 'bay') { const o = add(h, new TorusGeometry(0.2, 0.012, 6, 28), M.plainWhite, 0, 1.52, 0.78); o.scale.set(0.66, 1.18, 1); o.rotation.x = -0.75; }
  h.position.set(x, 0.12, z); to.add(h); return h;
}

/* ---------- The mosque, turned a little north of east as it stands ---------- */
const ribbed = (() => { const made = {}; return n => made[n] ??= (() => { const g = new SphereGeometry(1, n * 6, 14, 0, Math.PI * 2, 0, Math.PI / 2), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), a = Math.atan2(z, x), k = 0.93 + 0.07 * Math.abs(Math.cos(a * n / 2)); p.setX(i, x * k); p.setZ(i, z * k); } g.computeVertexNormals(); return g; })(); })();
const melon = (to, m, r, x, y, z, n = 14, sy = 1) => { const o = add(to, ribbed(n), m, x, y, z); o.scale.set(r, r * sy, r); return o; };
const finial = (to, x, y, z, s = 1) => {
  add(to, new CylinderGeometry(0.06 * s, 0.14 * s, 2.4 * s, 8), M.gold, x, y + 1.1 * s, z);
  for (const [k, r] of [[0.35, 0.34], [0.95, 0.26], [1.45, 0.18]]) add(to, new SphereGeometry(r * s, 12, 8), M.gold, x, y + k * s, z);
  const c = add(to, new TorusGeometry(0.34 * s, 0.065 * s, 8, 20, Math.PI * 1.55), M.gold, x, y + 2.6 * s, z); c.rotation.z = Math.PI * 0.72;
};
// Dark cap on each gold dome, cut along its edge into twelve leaf-shaped points
const collar = (to, r, x, y, z, sy) => {
  const m = made.cap ??= mat('#ffffff', { roughness: 0.6, alphaTest: 0.5, map: painted(1536, 256, (c, w, h) => {
    c.fillStyle = '#5d5557'; c.fillRect(0, 0, w, h * 0.6);
    for (let i = 0; i < 12; i++) { const q = (a, b) => [(i + 0.5 + a / 2) * w / 12, b * h]; c.beginPath(); c.moveTo(...q(-1, 0.59)); c.quadraticCurveTo(...q(-0.3, 0.6), ...q(-0.26, 0.73)); c.quadraticCurveTo(...q(-0.62, 0.72), ...q(-0.52, 0.83)); c.quadraticCurveTo(...q(-0.2, 0.82), ...q(0, 0.98)); c.quadraticCurveTo(...q(0.2, 0.82), ...q(0.52, 0.83)); c.quadraticCurveTo(...q(0.62, 0.72), ...q(0.26, 0.73)); c.quadraticCurveTo(...q(0.3, 0.6), ...q(1, 0.59)); c.closePath(); c.fill(); }
  }) });
  const o = add(to, new SphereGeometry(r * 1.008, 72, 10, 0, Math.PI * 2, 0, 0.6), m, x, y, z); o.scale.y = sy; o.castShadow = false;
};
const striped = (to, x, z, r, spring, w = 0.42, n = 11, y0 = 0, legs = true, pale = M.whitewash) => {
  const g = new Group(); g.position.set(x, y0, z); to.add(g);
  const mats = [pale, M.brick];
  for (let i = 0; i < n; i++) { const a = Math.PI * (i + 0.5) / n, o = box(g, mats[i % 2], w, Math.PI * (r + w / 2) / n * 1.02, 0.14, Math.cos(a) * (r + w / 2), 0, 0); o.position.y = spring + Math.sin(a) * (r + w / 2); o.rotation.z = a; }
  if (legs) { const k = Math.round(spring / 0.55); for (const s of [-1, 1]) for (let i = 0; i < k; i++) box(g, mats[(k - i + 1) % 2], w, spring / k * 1.01, 0.14, s * (r + w / 2), i * spring / k, 0); }
};
const roundDoor = (x, r, spring, y = 0) => { const p = new Path(); p.moveTo(x - r, y); p.lineTo(x + r, y); p.lineTo(x + r, spring); p.absarc(x, spring, r, 0, Math.PI, false); p.closePath(); return p; };
const wallC = (to, w, h, d, holes, z, m, e = M.cream) => { const s = new Shape(); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(w / 2, h); s.lineTo(-w / 2, h); s.closePath(); s.holes = holes; return add(to, extrude(s, d), [m, e], 0, 0, z); };

function minaret(to, x, z) {
  const g = new Group(), oct = (m, r0, r1, h, y) => add(g, new CylinderGeometry(r1, r0, h, 8).rotateY(Math.PI / 8), m, 0, y + h / 2, 0);
  const shaft = made.shaft ??= mat('#ffffff', { map: painted(128, 256, (c, w, h) => { c.fillStyle = '#e0cba8'; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(120,98,72,.4)'; c.lineWidth = 1.5; for (let j = 0; j < 8; j++) { c.strokeRect(-4, j * 32, w + 8, 32); c.beginPath(); c.moveTo(j % 2 ? 40 : 88, j * 32); c.lineTo(j % 2 ? 40 : 88, j * 32 + 32); c.stroke(); } }, [8, 3]) });
  { const p = new Shape(); p.moveTo(-2.3, 0); p.lineTo(2.3, 0); p.lineTo(2.3, 4.9); p.lineTo(-2.3, 4.9); p.closePath(); add(g, extrude(p, 4.6), ashlar(), 0, 0, -2.3); } box(g, M.brick, 4.8, 0.7, 4.8, 0, 4.85, 0); box(g, M.cream, 4.2, 0.9, 4.2, 0, 5.5, 0);
  oct(M.cream, 2.35, 1.85, 2, 6.4); oct(shaft, 1.85, 1.72, 1.6, 8.4);
  for (let i = 0; i < 8; i++) { const f = new Group(); f.rotation.y = i * Math.PI / 4; g.add(f); for (const [m, w, h, out] of [[M.brick, 0.92, 1.45, 0], [M.trim, 0.46, 1.02, 0.03]]) { const p = box(f, m, w, h, 0.08, 0, 0, 2.1 * 0.924 + out); p.position.y = 7.4; p.rotation.x = -0.245; } } oct(M.brick, 1.85, 1.85, 0.2, 10);
  const rail = made.rail ??= mat('#ffffff', { side: DoubleSide, alphaTest: 0.5, map: painted(256, 192, (c, w, h) => { c.strokeStyle = '#dcc6a0'; c.lineWidth = 13; c.strokeRect(6, 6, w - 12, h - 12); c.lineWidth = 8; for (const x of [46, 128, 210]) for (const y of [52, 140]) { for (const a of [0, Math.PI / 4]) { c.save(); c.translate(x, y); c.rotate(a); c.strokeRect(-25, -25, 50, 50); c.restore(); } } for (const x of [87, 169]) { c.beginPath(); c.arc(x, 96, 22, 0, 7); c.stroke(); } }, [8, 1]) });
  const gallery = (y, r) => { // the flare, its framed panels, the balcony and its pierced rail
    oct(M.brick, r + 0.07, r + 0.07, 0.16, y); oct(M.cream, r, r * 1.38, 1.7, y + 0.16); oct(M.brick, r * 1.42, r * 1.62, 0.3, y + 1.86); oct(M.cream, r * 1.5, r * 1.7, 0.22, y + 2.16); oct(M.brick, r * 1.74, r * 1.74, 0.5, y + 2.38); { const o = add(g, new CylinderGeometry(r * 1.63, r * 1.63, 0.9, 8, 1, true).rotateY(Math.PI / 8), rail, 0, y + 3.37, 0); o.castShadow = false; } box(g, M.dark, 0.42, 1.15, 0.2, 0, y + 2.9, r * 0.86);
    for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, f = new Group(); f.rotation.y = a; g.add(f); const p = box(f, M.brick, 0.62, 1.05, 0.08, 0, y + 0.48, r * 1.18 * 0.94); p.rotation.x = 0.27; const q = box(f, M.cream, 0.3, 0.72, 0.08, 0, y + 0.64, r * 1.18 * 0.94 + 0.03); q.rotation.x = 0.27; const b = a + Math.PI / 8; box(g, M.brick, 0.2, 1.05, 0.2, Math.sin(b) * r * 1.66, y + 2.88, Math.cos(b) * r * 1.66); }
  };
  oct(shaft, 1.62, 1.5, 10.6, 10.1); gallery(20.7, 1.5); oct(shaft, 1.38, 1.26, 11.9, 24.1); gallery(35.95, 1.26); oct(M.cream, 0.98, 0.95, 2.3, 39.35); oct(M.brick, 1.2, 1.2, 0.22, 41.6);
  add(g, new ConeGeometry(1.08, 5.8, 8).rotateY(Math.PI / 8), M.gold, 0, 44.7, 0); add(g, new CylinderGeometry(0.03, 0.03, 0.9), M.gold, 0, 47.8, 0);
  for (const [y, h, r] of [[11.4, 8, 1.5], [26, 8.4, 1.27]]) for (let i = 0; i < 4; i++) { const f = new Group(); f.rotation.y = i * Math.PI / 2; g.add(f); box(f, M.brick, 0.56, h + 0.3, 0.1, 0, y - 0.15, r * 0.985); for (const e of [0.33, 0.66]) box(f, M.trim, 0.32, 0.05, 0.1, 0, y + h * e, r * 0.985 + 0.04); box(f, M.dark, 0.32, h, 0.1, 0, y, r * 0.985 + 0.03); }
  g.position.set(x, 0, z); to.add(g);
}
/* A flat slab with its four corners cut off, and the stepped brick cornice built from three of them */
const slab = (to, m, half, cut, y, h) => { const p = new Shape(), c = half - cut; [[-c, -half], [c, -half], [half, -c], [half, c], [c, half], [-c, half], [-half, c], [-half, -c]].forEach((q, i) => (i ? p.lineTo(...q) : p.moveTo(...q))); p.closePath(); return add(to, extrude(p, h).rotateX(-Math.PI / 2), m, 0, y, 0); };
const cornice = (to, half, cut, y0, y1) => { const h = y1 - y0; slab(to, M.brick, half - 0.3, cut, y0, h * 0.3); slab(to, M.brick, half - 0.12, cut, y0 + h * 0.3, h * 0.45); slab(to, M.brick, half, cut, y0 + h * 0.75, h * 0.22); slab(to, M.cream, half - 0.1, cut, y1 - 0.02, 0.02); };
// Cut stone with joints of a true size, on the mosque and the houses in its court
const ashlar = () => made.ashlar ??= skin(new MeshStandardMaterial({ roughness: 0.85, map: painted(256, 256, (x, w) => { for (let j = 0; j < 4; j++) for (let i = -1; i < 3; i++) { x.fillStyle = ['#dfcfb2', '#d9c8aa', '#e2d3b8', '#dccbaf'][(i + 4 + j * 3) % 4]; x.fillRect(i * 128 + (j % 2) * 64, j * 64, 128, 64); } x.strokeStyle = 'rgba(120,98,72,.55)'; x.lineWidth = 2; for (let j = 0; j < 4; j++) { x.strokeRect(-9, j * 64, w + 18, 64); for (let i = 0; i < 3; i++) { x.beginPath(); x.moveTo(i * 128 + (j % 2) * 64, j * 64); x.lineTo(i * 128 + (j % 2) * 64, j * 64 + 64); x.stroke(); } } }, [0.56, 0.56]) }), 'stone');
/* Ilorin Central Mosque. Heights and widths were solved from four photographs of the west side together, with the plan from the satellite picture, then checked on a photograph of the south side: half the points fell within 11 cm. */
function mosque(art) {
  const g = new Group();
  // Raised straps in cream: small square rings joined by kinked bars, which leave large and small eight-pointed stars in turn. A ring every 23 cm, sixteen across a side panel
  const lattice = new MeshStandardMaterial({ roughness: 0.85, map: painted(512, 512, (c, w) => {
    const p = w / 2; c.fillStyle = '#a14d2b'; c.fillRect(0, 0, w, w); c.lineJoin = 'miter';
    const net = (dx, dy, ink, wide) => { c.strokeStyle = ink; c.lineWidth = wide * p; for (let i = -1; i < 3; i++) for (let j = -1; j < 3; j++) {
      const x = i * p + dx, y = j * p + dy, k = (i + j) % 2 ? -1 : 1, q = 0.195 * p; c.strokeRect(x - q, y - q, q * 2, q * 2);
      for (const turn of [0, 1]) { c.beginPath(); for (const [a, b] of [[0.2, 0.2], [0.36, 0.2], [0.5, -0.01], [0.64, 0.2], [0.8, 0.2]]) turn ? c.lineTo(x + b * k * p, y + a * p) : c.lineTo(x + a * p, y + b * k * p); c.stroke(); } } };
    net(3, 7, '#5f2814', 0.15); net(0, 0, '#ecd9ae', 0.15); net(0, 0, '#c9b184', 0.018);
  }, 2.2) });
  // Bands that could not be read in any photograph stay plain: no invented letters on a mosque
  const surround = mat('#b98068', { roughness: 0.8 }), pane = mat('#b9b4a8', { roughness: 0.5 });
  const shade = mat('#7a6a58'), wood = skin(mat('#4a2c1b', { roughness: 0.5 }), 'wood');
  const gloom = mat('#84745f'), tread = mat('#c4a67a', { roughness: 0.7 }), soil = mat('#4a3628'), brown = mat('#6b3f2e', { roughness: 0.7 }), yellow = mat('#dcc47c', { roughness: 0.7 }), paper = mat('#b9a98a', { roughness: 0.4 });
  const planter = mat('#ffffff', { roughness: 0.6, map: painted(256, 128, (c, w, h) => { for (let i = 0; i < 12; i++) for (let j = 0; j < 4; j++) { c.fillStyle = (i + j) % 2 ? ['#b08d76', '#a47c64', '#bd9d86'][(i * 5 + j) % 3] : ['#e0d3bf', '#d6c7b1'][(i + j * 3) % 2]; c.fillRect(i * w / 12, j * h / 4, w / 12 - 1, h / 4 - 1); } }) });
  // Six-sided iron lantern with a pointed top
  const lamp = (f, x, y, z) => { add(f, new CylinderGeometry(0.17, 0.1, 0.34, 6), paper, x, y, z); for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3, o = box(f, M.dark, 0.022, 0.36, 0.022, x + Math.sin(a) * 0.14, y - 0.18, z + Math.cos(a) * 0.14); o.castShadow = false; } add(f, new ConeGeometry(0.2, 0.26, 6), M.dark, x, y + 0.3, z); add(f, new ConeGeometry(0.11, 0.16, 6).rotateX(Math.PI), M.dark, x, y - 0.24, z); };
  // Sago palm: a low whorl of stiff fronds, each with narrow leaflets down both sides
  const sago = new BufferGeometry(); { const p = []; for (let i = 0; i < 34; i++) { const a = i * 2.4, c = Math.cos(a), n = Math.sin(a), up = 1.15 - i / 34 * 1.05, q = (r, y, w) => [c * r - n * w, y, n * r + c * w], at = t => [1.05 * t, up * t - 0.75 * t * t * (0.5 + up * 0.5)]; for (let k = 0; k < 16; k++) { const t = (k + 1.5) / 17.5, [r0, y0] = at(t), [r1, y1] = at(Math.min(1, t + 0.045)), w = 0.17 * Math.sin(Math.PI * (t * 0.85 + 0.1)); for (const e of [-1, 1]) p.push(...q(r0, y0, 0), ...q(r1, y1, 0), ...q(r0 + 0.09, y0 + 0.03, e * w)); } } sago.setAttribute('position', new Float32BufferAttribute(p, 3)); sago.computeVertexNormals(); }
  const takbir = art('takbir.webp');
  const unread = mat('#ffffff', { map: grain('#b56136', '90,40,20', 0, 0.1) });
  const verse = { south: art('south.webp'), west: art('west.webp'), westRight: art('west-right.webp'), southRight: art('south-right.webp'), southLeft: art('south-left.webp'), northRight: art('north-right.webp'), north: art('north.webp'), northLeft: art('north-left.webp'), east: art('east.webp'), eastFlank: art('east-flank.webp'), eastRight: art('east-right.webp') };
  const stone = ashlar();
  const plinth = new MeshStandardMaterial({ roughness: 0.7, map: painted(128, 64, (x, w, h) => { for (let i = 0; i < 8; i++) for (let j = 0; j < 4; j++) { x.fillStyle = ['#b9a68d', '#a38d74', '#cdbda4', '#93806b'][(i * 3 + j * 5 + (i * j) % 3) % 4]; x.fillRect(i * 16, j * 16, 15, 15); } }, [6, 1]) });
  const tiles = new MeshStandardMaterial({ color: '#ffffff', metalness: 0.32, roughness: 0.34, emissive: '#5a3600', emissiveIntensity: 0.25, map: painted(1024, 256, (x, w, h) => { x.fillStyle = '#e0a838'; x.fillRect(0, 0, w, h); for (let i = 0; i < 64; i++) for (let j = 0; j < 14; j++) { x.fillStyle = `rgba(${rnd() > 0.5 ? '255,225,140' : '120,70,0'},${rnd() * 0.14})`; x.fillRect(i * 16, j * 18.3, 16, 18.3); } x.strokeStyle = 'rgba(110,66,8,.2)'; x.lineWidth = 1; for (let i = 0; i < 64; i++) { x.beginPath(); x.moveTo(i * 16, 0); x.lineTo(i * 16, h); x.stroke(); } for (let j = 0; j < 14; j++) { x.beginPath(); x.moveTo(0, j * 18.3); x.lineTo(w, j * 18.3); x.stroke(); } }) });
  box(g, M.path, 58, 0.3, 58, 0, 0, 0);
  // A plain wall whose stone joints keep their true size
  const block = (to, w, h, d, x, y, z) => { const p = new Shape(); p.moveTo(-w / 2, 0); p.lineTo(w / 2, 0); p.lineTo(w / 2, h); p.lineTo(-w / 2, h); p.closePath(); return add(to, extrude(p, d), stone, x, y, z - d / 2); };
  const A = 23.9, L1 = 5.55, B = 19.9, L2 = 7.48, C = 16.4, L3 = 9.47, D = 8.7, L4 = 16.13;
  // Three stepped roofs, the top one with its corners cut
  const core = 20.9; box(g, stone, core * 2, L1 - 1, core * 2, 0, 0.2, 0); box(g, M.trim, A * 2 - 0.9, 0.25, A * 2 - 0.9, 0, 4.72, 0); cornice(g, A, 0.01, 4.85, L1);
  box(g, M.cream, B * 2 - 0.7, L2 - L1, B * 2 - 0.7, 0, L1 - 0.3, 0); cornice(g, B, 0.01, 6.86, L2);
  slab(g, stone, C - 0.35, 2.6, L2 - 0.3, L3 - L2); cornice(g, C, 2.7, 8.84, L3);
  // The tower under the dome: square at the foot, eight-sided under its cornice, so each corner is cut to a long triangle
  { const h = D - 0.45, c = h - 1.9, y0 = L3, y1 = 15.35, P = [], U = [], tri = (...v) => v.forEach(([x, y, z]) => { P.push(x, y, z); U.push(x + z, y); });
    for (let i = 0; i < 4; i++) { const t = i * Math.PI / 2, r = (x, y, z) => [x * Math.round(Math.cos(t)) + z * Math.round(Math.sin(t)), y, z * Math.round(Math.cos(t)) - x * Math.round(Math.sin(t))]; tri(r(-h, y0, h), r(h, y0, h), r(c, y1, h)); tri(r(-h, y0, h), r(c, y1, h), r(-c, y1, h)); tri(r(h, y0, h), r(h, y1, c), r(c, y1, h)); }
    const q = new BufferGeometry(); q.setAttribute('position', new Float32BufferAttribute(P, 3)); q.setAttribute('uv', new Float32BufferAttribute(U, 2)); q.computeVertexNormals(); add(g, q, stone, 0, 0, 0); }
  cornice(g, D, 2.1, 15.24, L4);
  for (let k = 0; k < 4; k++) {
    const f = new Group(); f.rotation.y = k * Math.PI / 2; g.add(f);
    // Side arcades: four striped arches each side of the porch, three ribbed domes on each of the two lower roofs
    // The arcades are open walks behind a low wall, with windows and a carved door at the back and a lantern under the ceiling
    const face = A - 0.45; if (k !== 1) for (const s of [-1, 1]) {
      const sp = new Shape(); sp.moveTo(-5.75, 0); sp.lineTo(5.75, 0); sp.lineTo(5.75, 4.5); sp.lineTo(-5.75, 4.5); sp.closePath(); sp.holes = row(4, i => roundDoor((i - 1.5) * 1.99, 0.8, 3.12, 0.6)); add(f, extrude(sp, 0.4), stone, s * 13.7, 0.35, face - 0.28);
      box(f, M.pink, 11.4, 0.3, face - core, s * 13.7, 0.2, (face + core) / 2); block(f, 0.4, 4.4, 3, s * 8.1, 0.3, 22.3); box(f, gloom, 11.3, 4.25, 0.04, s * 13.7, 0.5, core + 0.02); box(f, gloom, 0.04, 4.25, 2.1, s * 8.33, 0.5, 22); box(f, gloom, 11.3, 0.04, 2.2, s * 13.7, 4.68, 22.05);
      for (let i = 0; i < 4; i++) {
        const x = s * (10.71 + i * 1.99), z = core + 0.03; striped(f, x, face + 0.12, 0.76, 2.52, 0.23, 9, 0.95, true, M.trim);
        if (i) { box(f, M.brick, 1.02, 2.65, 0.1, x, 0.95, z); box(f, M.slot, 0.68, 2.3, 0.06, x, 1.1, z + 0.05); for (const y of [1.85, 2.6]) box(f, M.dark, 0.68, 0.05, 0.05, x, y, z + 0.08); box(f, M.brick, 1.25, 0.22, 0.16, x, 3.5, z + 0.02); }
        else { box(f, M.brick, 1.5, 3.2, 0.1, x, 0.5, z); box(f, wood, 1.2, 2.95, 0.08, x, 0.5, z + 0.04); box(f, M.dark, 0.03, 2.4, 0.04, x, 0.5, z + 0.09); flat(f, 1.1, 0.45, lattice, x, 3.15, z + 0.1); }
      }
      lamp(f, s * 14.69, 3.35, 22.2); box(f, M.dark, 0.03, 0.95, 0.03, s * 14.69, 3.8, 22.2);
    }
    for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { melon(f, M.copper, 1.55, s * (9.65 + i * 3.7), L1 - 0.15, 21.9, 14, 0.83); melon(f, M.copper, 1.58, s * (8 + i * 3.58), L2 - 0.15, 16.5, 14, 0.81); }
    // The porch: star lattice in frames, five arches with a tall one in the middle, plain stone on its short sides
    const z = 26.46, W = 16.32, T = 9.58, arches = [[-4.82, 0.77, 3.55], [-2.63, 0.77, 3.55], [0, 1.21, 5.05], [2.63, 0.77, 3.55], [4.82, 0.77, 3.55]];
    if (k !== 1) wallC(f, W, 9.1, 0.5, arches.map(a => roundDoor(...a)), z - 0.5, stone, M.cream);
    const lace = (x0, x1, y0, y1, holes = []) => { const p = new Shape(); p.moveTo(x0, y0); p.lineTo(x1, y0); p.lineTo(x1, y1); p.lineTo(x0, y1); p.closePath(); p.holes = holes; const o = add(f, new ShapeGeometry(p), lattice, 0, 0, z + 0.03); o.castShadow = false; };
    const bar = (x, y, w, h) => box(f, M.trim, w, h, 0.1, x, y, z + 0.02);
    const frame = (x0, x1, y0, y1) => { bar((x0 + x1) / 2, y1 - 0.12, x1 - x0, 0.12); bar(x0 + 0.06, y0, 0.12, y1 - y0); bar(x1 - 0.06, y0, 0.12, y1 - y0); };
    if (k !== 1) {
    for (const s of [-1, 1]) { const [p, q] = s < 0 ? [-8.04, -6] : [6, 8.04]; lace(p + 0.12, q - 0.12, 0.72, 6.86); frame(p, q, 0.6, 6.98); bar((p + q) / 2, 0.6, q - p, 0.12); flat(f, q - p, 0.34, plinth, (p + q) / 2, 0.44, z + 0.06); }
    // The lattice stops at each arch's cream hood
    { const p = new Shape(), e = 5.7, top = 6.86; p.moveTo(-e, 3.6); for (const [x, r, y] of arches) { const R = r + 0.42; p.lineTo(Math.max(x - R, -e), y); for (let i = 0; i <= 14; i++) { const t = Math.PI * (1 - i / 14); p.lineTo(MathUtils.clamp(x + Math.cos(t) * R, -e, e), y + Math.sin(t) * R); } } p.lineTo(e, 3.6); p.lineTo(e, top); p.lineTo(-e, top); p.closePath(); const o = add(f, new ShapeGeometry(p), lattice, 0, 0, z + 0.03); o.castShadow = false; frame(-5.82, 5.82, 3.55, 6.98); }
    for (const [x, r, y] of arches) { striped(f, x, z + 0.06, r, y - 0.35, 0.3, r > 1 ? 11 : 7, 0.35, true, M.trim); const h = add(f, new TorusGeometry(r + 0.37, 0.06, 6, 28, Math.PI), M.trim, x, y, z + 0.05); h.castShadow = false; }
    { const o = add(f, new CylinderGeometry(0.28, 0.28, 0.12, 16).rotateX(Math.PI / 2), M.brick, 0, 6.87, z + 0.1); o.castShadow = false; }
    box(f, shade, W - 1, 6.4, 0.1, 0, 0.3, z - 2.94); for (const x of [-2.63, 0, 2.63]) { box(f, wood, x ? 1.5 : 2, x ? 3.3 : 4.2, 0.08, x, 0.35, z - 2.86); flat(f, x ? 1.2 : 1.6, 0.55, M.slot, x, x ? 3.2 : 4.05, z - 2.8); box(f, M.slot, 0.04, x ? 2.5 : 3.3, 0.03, x, 0.4, z - 2.81); }
    }
    const band = (m, w, x, zz, ry) => { const o = new Group(); o.position.set(x, 0, zz); o.rotation.y = ry; f.add(o); box(o, M.trim, w, 1.36, 0.08, 0, 7.54, 0); flat(o, w - 0.26, 1.1, m, 0, 8.22, 0.05); const r = add(o, new CylinderGeometry(0.12, 0.12, w + 0.2, 8).rotateZ(Math.PI / 2), M.brick, 0, 7.14, 0.03); r.castShadow = false; };
    const side = ['south', 'east', 'north', 'west'][k]; if (k !== 1) band(verse[side] || unread, 16.14, 0, z + 0.03, 0);
    else {
      // The wall towards Mecca: no doors. Its middle stands forward with a great medallion, and small square windows take the place of the arcades
      const e = z + 1.3, panel = (w, h, d, x, y, zz) => { block(f, w, h, d, x, y, zz); };
      panel(W, 9.1, 0.5, 0, 0, z - 0.25); panel(8.5, 9.1, 1.6, 0, 0, z + 0.47);
      const lace2 = (x0, x1, zz, y0 = 0.75, y1 = 6.82) => { const p = new Shape(); p.moveTo(x0, y0); p.lineTo(x1, y0); p.lineTo(x1, y1); p.lineTo(x0, y1); p.closePath(); const o = add(f, new ShapeGeometry(p), lattice, 0, 0, zz + 0.03); o.castShadow = false; for (const x of [x0, x1]) box(f, M.trim, 0.12, y1 - y0 + 0.18, 0.1, x, y0 - 0.08, zz + 0.02); for (const y of [y0 - 0.12, y1 - 0.02]) box(f, M.trim, x1 - x0 + 0.12, 0.12, 0.1, (x0 + x1) / 2, y, zz + 0.02); };
      for (const s of [-1, 1]) { const [p, q] = s < 0 ? [-8.04, -4.37] : [4.37, 8.04]; lace2(p, q, z); band(s > 0 ? verse.eastFlank : unread, 3.8, s * 6.2, z + 0.03, 0); lace2(...(s < 0 ? [-4.09, -2.82] : [2.82, 4.09]), e - 0.03, 1.76); }
      lace2(-4.09, 4.09, e - 0.03, 0.4, 1.44); // the strip of stars that runs below the medallion
      band(verse.east, 8.4, 0, e, 0); // The short sides of the middle bay carry stars in both panels, three rings across, and no writing
      for (const s of [-1, 1]) { const p = new Shape(); p.moveTo(-0.34, 0.75); p.lineTo(0.34, 0.75); p.lineTo(0.34, 6.82); p.lineTo(-0.34, 6.82); p.closePath(); const x = s * 4.26, c = z + 0.65, o = add(f, new ShapeGeometry(p), lattice, x + s * 0.02, 0, c, s * Math.PI / 2); o.castShadow = false;
        for (const q of [-0.4, 0.4]) box(f, M.trim, 0.05, 6.3, 0.1, x, 0.64, c + q); for (const y of [0.63, 6.8]) box(f, M.trim, 0.05, 0.12, 0.8, x, y, c); box(f, M.trim, 0.06, 1.36, 0.94, x, 7.54, c); const t = new Shape(); t.moveTo(-0.34, 7.67); t.lineTo(0.34, 7.67); t.lineTo(0.34, 8.77); t.lineTo(-0.34, 8.77); t.closePath(); add(f, new ShapeGeometry(t), lattice, x + s * 0.04, 0, c, s * Math.PI / 2).castShadow = false; box(f, M.brick, 0.14, 0.2, 1.26, x, 7.04, c); }
      flat(f, 4.9, 5.07, takbir, 0, 4.24, e + 0.03); for (const x of [-2.51, 2.51]) box(f, M.trim, 0.14, 5.22, 0.1, x, 1.64, e); for (const y of [1.62, 6.8]) box(f, M.trim, 5.16, 0.12, 0.1, 0, y, e);
      for (const [o, y, h] of [[0.06, 9.03, 0.2], [0.22, 9.21, 0.26], [0.35, 9.45, 0.19]]) box(f, M.brick, 8.5 + o * 2, h, 1.8, 0, y, e - 0.9 + o);
      for (const s of [-1, 1]) {
        block(f, 11.4, 4.45, 2.6, s * 13.7, 0.35, face - 1.18);
        // Tall narrow windows of four leaded panes in pink stone surrounds, and an iron door: on the north side it is the Chief Imam's office
        for (const [x, w] of [[9.35, 1.05], [10.85, 0.62], [12.8, 0.62], [14.4, 0.62], [16.4, 0.62], [18.05, 0.62]]) { const door = w > 1, h = 2.95, y0 = door ? 0.45 : 0.6; box(f, surround, w + 0.42, h + 0.05, 0.07, s * x, y0, face + 0.13); box(f, surround, w + 0.75, 0.36, 0.1, s * x, y0 + h, face + 0.14); box(f, door ? M.dark : M.slot, w, h, 0.06, s * x, y0, face + 0.15);
          if (door) for (const e of [-1, 1]) for (let i = 0; i < 4; i++) { const o = add(f, new SphereGeometry(0.1, 8, 6), M.dark, s * x + e * 0.26, y0 + 0.5 + i * 0.68, face + 0.18); o.scale.set(0.8, 1.6, 0.35); }
          else { for (const e of [-1, 1]) box(f, pane, 0.045, h, 0.05, s * x + e * (w / 2 - 0.02), y0, face + 0.17); for (let i = 0; i < 5; i++) box(f, pane, w, 0.05, 0.05, s * x, y0 + i * (h - 0.05) / 4, face + 0.17); for (let i = 0; i < 4; i++) { const o = add(f, new TorusGeometry(0.17, 0.018, 4, 8), shade, s * x, y0 + 0.37 + i * h / 4, face + 0.18); o.castShadow = false; } } }
        if (s > 0) { flat(f, 1.35, 0.2, label('مكتب الإمام الجامع', '700 112px "Geeza Pro","Noto Naskh Arabic",serif', '#23201d', 1024, 150), 9.35, 4.22, face + 0.16); flat(f, 1.35, 0.17, label('OFFICE OF THE CHIEF IMAM', '800 76px "Instrument Sans",sans-serif', '#23201d', 1024, 120), 9.35, 4.02, face + 0.16); }
      }
    }
    for (const s of [-1, 1]) { const p = new Shape(); p.moveTo(-4.35, 0); p.lineTo(4.35, 0); p.lineTo(4.35, 9.1); p.lineTo(-4.35, 9.1); p.closePath(); const o = add(f, extrude(p, 0.4), stone, s * (W / 2 - 0.4), 0, z - 4.35, s * Math.PI / 2); band(verse[side + (s > 0 ? 'Right' : 'Left')] || unread, 8.5, s * (W / 2 + 0.03), z - 4.35, s * Math.PI / 2); }
    // A tall narrow window in the short wall beside the Chief Imam's door
    if (k === 1) { box(f, surround, 0.08, 3, 1.04, W / 2 + 0.02, 0.6, z - 1.5); box(f, surround, 0.12, 0.34, 1.35, W / 2 + 0.03, 3.6, z - 1.5); box(f, M.slot, 0.06, 2.95, 0.62, W / 2 + 0.06, 0.6, z - 1.5); for (let i = 0; i < 5; i++) box(f, pane, 0.06, 0.05, 0.62, W / 2 + 0.08, 0.6 + i * 0.725, z - 1.5); }
    box(f, M.cream, W - 0.4, 0.3, 8.7, 0, T - 0.4, z - 4.4); box(f, stone, W - 0.6, 3.6, 0.3, 0, 5.6, z - 8.55);
    for (const [o, y, h] of [[0.06, 9.03, 0.18], [0.22, 9.21, 0.24], [0.35, 9.45, 0.13]]) { box(f, M.brick, W + o * 2, h, 0.6, 0, y, z - 0.3 + o); for (const s of [-1, 1]) box(f, M.brick, 0.6, h, 8.7, s * (W / 2 - 0.3 + o), y, z - 4.35); }
    const gd = add(f, new SphereGeometry(2.81, 36, 20, 0, Math.PI * 2, 0, Math.PI * 0.55), tiles, 0, T + 0.42, z - 3.6); gd.scale.y = 1.185; collar(f, 2.81, 0, T + 0.42, z - 3.6, 1.185); finial(f, 0, 13.2, z - 3.6, 0.77);
    if (k !== 1) for (let i = 0; i < 3; i++) box(f, tread, 12, 0.14, 2.1 - i * 0.42, 0, 0.12 + i * 0.14, z + 1 - i * 0.21);
    if (k === 3) for (const s of [-1, 1]) {
      // West court: tiled planters beside the steps, and fenced beds with a pair of lanterns in front of the arcades
      box(f, planter, 2.2, 0.62, 1.5, s * 7.15, 0.28, z + 0.85); box(f, M.dark, 1.9, 0.02, 1.2, s * 7.15, 0.9, z + 0.85);
      const x0 = 8.9, x1 = 18.9, z0 = 24, z1 = 27.2, rails = [], bars = [];
      box(f, soil, x1 - x0, 0.1, z1 - z0, s * (x0 + x1) / 2, 0.28, (z0 + z1) / 2);
      const side = (ax, az, bx, bz) => { const l = Math.hypot(bx - ax, bz - az), n = Math.round(l / 0.29), ry = Math.atan2(az - bz, bx - ax); for (let i = 0; i <= n; i++) bars.push([ax + (bx - ax) * i / n, 0.88, az + (bz - az) * i / n]); for (const y of [0.62, 1.2]) rails.push([(ax + bx) / 2, y, (az + bz) / 2, l, 1, 1, ry]); const c = Math.round(l); for (let i = 0; i < c; i++) box(f, i % 2 ? yellow : brown, l / c * 0.99, 0.26, 0.24, ax + (bx - ax) * (i + 0.5) / c, 0.26, az + (bz - az) * (i + 0.5) / c, ry); };
      side(s * x0, z1, s * x1, z1); side(s * x0, z0, s * x0, z1); side(s * x1, z0, s * x1, z1);
      many(f, new BoxGeometry(0.05, 1.15, 0.05), M.dark, bars); many(f, new BoxGeometry(1, 0.045, 0.045), M.dark, rails);
      for (const a of [0.75, -0.75]) { const o = box(f, M.dark, 1.35, 0.045, 0.045, s * (x0 + 1.4), 0.88, z1 + 0.04); o.rotation.z = a; }
      bushes(f, row(5, i => [s * (x0 + 2.6 + i * 1.75), 0.95, 25.5 + (i % 2) * 0.5, 0.72 + (i * 7 % 4) * 0.09]));
      const px = s * (x0 + 0.95), pz = 25.1; add(f, new CylinderGeometry(0.045, 0.06, 2.7, 10), M.dark, px, 1.6, pz); add(f, new CylinderGeometry(0.12, 0.2, 0.5, 10), M.dark, px, 0.5, pz); box(f, M.dark, 0.7, 0.05, 0.05, px, 2.85, pz); for (const e of [-1, 1]) lamp(f, px + e * 0.34, 3.2, pz);
    }
    for (const s of k === 0 ? [-1] : []) {
      // Sago palms in square brick kerbs, one to each arch: left of the south porch, as filmed
      const at4 = row(4, i => [s * (10.71 + i * 1.99), 25.9]); box(f, M.pink, 10, 0.02, 0.9, s * 13.7, 0.3, 24.3);
      for (const [x, zz] of at4) { for (const [dx, dz, w, d] of [[0, 0.6, 1.36, 0.16], [0, -0.6, 1.36, 0.16], [0.6, 0, 0.16, 1.1], [-0.6, 0, 0.16, 1.1]]) box(f, brown, w, 0.2, d, x + dx, 0.3, zz + dz); box(f, soil, 1.1, 0.06, 1.1, x, 0.3, zz); }
      many(f, new CylinderGeometry(0.15, 0.2, 0.6, 9), M.trunk, at4.map(([x, zz]) => [x, 0.6, zz])); many(f, sago, mat('#4d7a38', { side: DoubleSide }), at4.map(([x, zz], i) => [x, 0.9, zz, 1.3, 1.45, 1.3, i * 1.3]));
    }
    // Great grey half-dome, with its ring of little pierced windows
    const ring = add(f, new CylinderGeometry(7.25, 7.25, 0.75, 48), M.cream, 0, L3 + 0.3, 8.7); ring.castShadow = false; add(f, new CylinderGeometry(7.5, 7.35, 0.4, 48), M.brick, 0, L3 + 0.85, 8.7); for (let i = 0; i < 13; i++) { const a = (i - 6) * 0.235, w = box(f, M.brick, 0.5, 0.5, 0.1, Math.sin(a) * 7.25, L3 + 0.08, 8.7 + Math.cos(a) * 7.25); w.rotation.y = a; }
    dome(f, M.lead, 7.4, 0, L3 + 1.05, 8.9, 0.67);
    dome(f, M.lead, 2.8, 10.85, L3, 10.85, 1.04);
  }
  grounds(g);
  for (const x of [-1, 1]) for (const z of [-1, 1]) minaret(g, x * 21.6, z * 21.6);
  for (const x of [-1, 1]) for (const z of [-1, 1]) { add(g, new CylinderGeometry(1.46, 1.46, 0.95, 24), M.lead, x * 5.65, L4 + 0.48, z * 5.65); dome(g, M.lead, 1.46, x * 5.65, L4 + 0.95, z * 5.65, 1.03); }
  add(g, new CylinderGeometry(5.55, 5.75, 1.4, 48), M.brick, 0, L4 + 0.7, 0); many(g, new BoxGeometry(0.34, 0.7, 0.2), M.cream, row(40, i => { const a = i / 40 * Math.PI * 2; return [Math.sin(a) * 5.66, L4 + 0.95, Math.cos(a) * 5.66, 1, 1, 1, a]; })); add(g, new CylinderGeometry(5.95, 5.6, 0.45, 48), M.brick, 0, L4 + 1.6, 0); add(g, new CylinderGeometry(5.7, 5.95, 0.4, 48), M.brick, 0, L4 + 2, 0);
  const main = add(g, new SphereGeometry(5.5, 64, 28, 0, Math.PI * 2, 0, Math.PI * 0.55), tiles, 0, L4 + 3, 0); main.scale.y = 1.11; collar(g, 5.5, 0, L4 + 3, 0, 1.11); finial(g, 0, 25.1, 0, 1.48);
  return g;
}
// A mosque gate: striped arches with pierced screens, stone flowers, a fluted gold dome
// Round the mosque, measured on a film taken straight above it: the red and white kerb, the fenced beds on three sides, the small trees by the walls and the cooling plant on the roof
function grounds(g) {
  const red = [], pale = [], rail = [], post = [], small = [], soil = mat('#4a3628'), white = mat('#ddd8cc', { roughness: 0.6 });
  const kerb = (ax, az, bx, bz, y = 0.08) => { const l = Math.hypot(bx - ax, bz - az), n = Math.round(l / 0.75), ry = Math.atan2(az - bz, bx - ax); for (let i = 0; i < n; i++) (i % 2 ? pale : red).push([ax + (bx - ax) * (i + 0.5) / n, y, az + (bz - az) * (i + 0.5) / n, l / n * 0.99, 1, 1, ry]); };
  const R = 28.3; for (const s of [-1, 1]) for (const t of [-1, 1]) { kerb(s * 9, t * R, s * R, t * R, 0.34); kerb(s * R, t * 9, s * R, t * R, 0.34); }
  for (const [x0, x1, z0, z1] of [[10.3, 24.7, 30.1, 33.6], [-26.8, -11.5, 31.2, 34.4], [8.5, 27, -33.6, -31], [-27, -11.5, -33.8, -31], [31.7, 34.8, -28, -11], [31.7, 34.8, -8, 0.5]]) {
    const w = x1 - x0, d = z1 - z0, long = w > d, n = Math.round(Math.max(w, d) / 1.15); box(g, soil, w, 0.12, d, (x0 + x1) / 2, 0.02, (z0 + z1) / 2);
    const edge = [[x0, z0, x1, z0], [x1, z0, x1, z1], [x1, z1, x0, z1], [x0, z1, x0, z0]]; for (const [a, b, c, e] of edge) { kerb(a, b, c, e); const l = Math.hypot(c - a, e - b), ry = Math.atan2(b - e, c - a), m = Math.round(l / 0.32); for (const y of [0.45, 0.95]) rail.push([(a + c) / 2, y - 0.1, (b + e) / 2, l, 1, 1, ry]); for (let i = 0; i < m; i++) post.push([a + (c - a) * i / m, 0.5, b + (e - b) * i / m]); }
    for (let i = 0; i < n; i++) { const t = (i + 0.5) / n, o = (i % 2 - 0.5) * 0.7; small.push([long ? x0 + w * t : (x0 + x1) / 2 + o, 0.4, long ? (z0 + z1) / 2 + o : z0 + d * t, 0.62 + (i * 7 % 4) * 0.08]); }
  }
  const bar = new BoxGeometry(1, 0.22, 0.2); many(g, bar, M.brick, red); many(g, bar, M.cream, pale); many(g, new BoxGeometry(1, 0.04, 0.04), M.dark, rail); many(g, new BoxGeometry(0.035, 0.85, 0.035), M.dark, post); bushes(g, small);
  // Small clipped trees in round red kerbs, along the north arcade and the east wall
  const tree = [[25.9, -25.6], [25.9, -20.2], [25.9, -15.6], [25.9, -11.6], [22.4, -26], [17.2, -26], [12.6, -26]];
  many(g, new CylinderGeometry(0.05, 0.07, 1.1, 7), M.trunk, tree.map(([x, z]) => [x, 0.85, z])); many(g, new CylinderGeometry(0.5, 0.55, 0.18, 14), M.brick, tree.map(([x, z]) => [x, 0.38, z])); bushes(g, tree.map(([x, z], i) => [x, 1.65, z, 0.42 + (i % 3) * 0.06]), '#8aa63c');
  // Cooling plant: white boxes with four fans on top
  for (const [x, z] of [[17.15, -4.9], [4.8, 17.15], [-4.3, 17.15], [3.6, -17.15], [-4.7, -17.15], [-17.15, -4.6]]) { box(g, white, 1.25, 2.1, 1.25, x, 7.45, z); for (const a of [-0.31, 0.31]) for (const b of [-0.31, 0.31]) add(g, new CylinderGeometry(0.24, 0.24, 0.03, 16), M.dark, x + a, 9.57, z + b); }
}

function mosqueGate(to, [x, z], ry, arabic, english, number) {
  const g = new Group(); g.position.set(x, 0.6, z); g.rotation.y = ry; to.add(g);
  const M2 = made.gate ??= (() => {
    const eight = (c, x, y, r) => { for (const a of [0, Math.PI / 4]) { c.save(); c.translate(x, y); c.rotate(a); c.strokeRect(-r, -r, r * 2, r * 2); c.restore(); } };
    return {
      stone: skin(new MeshStandardMaterial({ roughness: 0.75, map: painted(512, 512, (c, w, h) => { c.fillStyle = '#b9a184'; c.fillRect(0, 0, w, h); for (let j = 0; j < 8; j++) for (let i = -1; i < 4; i++) { c.fillStyle = ['#e2cfb0', '#dcc7a6', '#e6d5b8', '#d8c3a3'][Math.floor(rnd() * 4)]; c.fillRect(i * 170.7 + (j % 2) * 85 + 1.5, j * 64 + 1.5, 168, 61); } for (let i = 0; i < 90; i++) { c.fillStyle = 'rgba(150,110,70,.07)'; c.fillRect(rnd() * w, rnd() * h, 30 + rnd() * 90, 2); } }, 0.36) }), 'stone'),
      iron: new MeshStandardMaterial({ transparent: true, side: DoubleSide, roughness: 0.5, alphaTest: 0.4, map: painted(512, 768, (c, w, h) => {
        // Twelve-pointed stars in four framed panels, and a fan in the head of the arch
        c.strokeStyle = '#23211f'; c.lineWidth = 11; c.strokeRect(6, 6, w - 12, h - 12); c.beginPath(); c.moveTo(0, 300); c.lineTo(w, 300); c.moveTo(0, 530); c.lineTo(w, 530); c.moveTo(w / 2, 300); c.lineTo(w / 2, h); c.lineWidth = 20; c.stroke();
        c.lineWidth = 8; for (const [x, y] of [[128, 415], [384, 415], [128, 650], [384, 650]]) { eight(c, x, y, 42); eight(c, x, y, 78); for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; c.beginPath(); c.moveTo(x + Math.cos(a) * 56, y + Math.sin(a) * 56); c.lineTo(x + Math.cos(a) * 118, y + Math.sin(a) * 112); c.stroke(); } }
        for (const r of [130, 175, 220]) { c.beginPath(); c.arc(w / 2, 300, r, Math.PI, 0); c.stroke(); } eight(c, w / 2, 150, 46); eight(c, w / 2, 150, 84);
      }) }),
      star: (() => { const q = new Shape(); for (let k = 0; k < 16; k++) { const a = k * Math.PI / 8, r = k % 2 ? 0.13 : 0.2; (k ? q.lineTo.bind(q) : q.moveTo.bind(q))(Math.cos(a) * r, Math.sin(a) * r); } q.closePath(); const p = new Path(); p.absarc(0, 0, 0.035, 0, 7, true); q.holes = [p]; return extrude(q, 0.05); })(),
      black: mat('#2b2624', { roughness: 0.4 }), rib: mat('#b98a1f', { metalness: 0.3, roughness: 0.4 }), marble: mat('#e9d5bb', { roughness: 0.4 }), red: mat('#8c4330', { roughness: 0.4 }), cap: mat('#b8582c', { roughness: 0.7 }), coping: mat('#5a322b'),
    };
  })();
  // Pointed arch in stepped bands of marble, red against cream like a chequer board
  const bands = (f, x, z, r, spring, w, n) => [[0, 0.09], [1, 0]].forEach(([b, out]) => {
    const q = r + b * w / 2;
    for (let i = 0; i < n; i++) { const a = Math.PI * (i + 0.5) / n, lift = 1 + 0.1 * (1 - Math.abs(Math.cos(a))), o = box(f, (i + b) % 2 ? M2.marble : M2.red, w / 2, Math.PI * (q + w / 4) / n * 1.06, 0.16, x + Math.cos(a) * (q + w / 4), 0, z - 0.06 + (1 - b) * -0.06); o.position.y = spring + Math.sin(a) * (q + w / 4) * lift; o.rotation.z = a; }
    const k = Math.max(3, Math.round(spring / 0.42)); for (const s of [-1, 1]) for (let i = 0; i < k; i++) box(f, (i + b + k) % 2 ? M2.marble : M2.red, w / 2, spring / k * 1.005, 0.16, x + s * (q + w / 4), i * spring / k, z - 0.06 + (1 - b) * -0.06);
  });
  const point = (x, r, spring) => { const p = new Path(); p.moveTo(x - r, 0.01); p.lineTo(x + r, 0.01); for (let i = 0; i <= 20; i++) { const a = i / 20 * Math.PI; p.lineTo(x + Math.cos(a) * r, spring + Math.sin(a) * r * (1 + 0.1 * (1 - Math.abs(Math.cos(a))))); } p.closePath(); return p; };
  const grille = (f, x, r, spring, z) => { const H = spring + r * 1.1, q = new Shape(point(x, r, spring).getPoints()), o = add(f, new ShapeGeometry(q, 1), M2.iron, 0, 0, z), u = o.geometry.attributes.uv, v = o.geometry.attributes.position; for (let i = 0; i < u.count; i++) u.setXY(i, (v.getX(i) - x + r) / (2 * r), v.getY(i) / H); };
  for (const [q, t] of [[2.5, 0], [-2.5, Math.PI]]) {
    const f = new Group(); f.position.z = q; f.rotation.y = t; g.add(f);
    wallC(f, 6.6, 6.3, 0.5, [point(0, 1.45, 2.75)], -0.5, M2.stone); bands(f, 0, 0.1, 1.45, 2.75, 0.84, 17); grille(f, 0, 1.45, 2.75, -0.3);
    for (const k of [-1, 1]) {
      // Side walls step down, then slope away, under a dark coping
      const line = [[3.3, 5.1], [4.75, 5.1], [4.75, 4.55], [7.6, 3.25]], w = new Shape(); w.moveTo(k * 3.3, 0); w.lineTo(k * 7.6, 0); [...line].reverse().forEach(([a, b]) => w.lineTo(k * a, b)); w.closePath(); w.holes = [point(k * 5.35, 0.78, 1.75)]; add(f, extrude(w, 0.4), M2.stone, 0, 0, -0.6);
      line.slice(1).forEach(([a, b], i) => { const [c, d] = line[i], l = Math.hypot(a - c, b - d), o = box(f, M2.coping, l + 0.1, 0.09, 0.5, k * (a + c) / 2, 0, -0.4); o.position.y = (b + d) / 2; o.rotation.z = k * Math.atan2(b - d, a - c); });
      if (number === 1 && t) { // on the court side each wing has a plain door under one striped arch, with a lamp on either hand
        for (let i = 0; i < 9; i++) { const a = Math.PI * (i + 0.5) / 9, o = box(f, i % 2 ? M2.marble : M2.red, 0.3, 0.33, 0.14, k * 5.35 + Math.cos(a) * 0.93, 0, -0.16); o.position.y = 1.75 + Math.sin(a) * 1.0; o.rotation.z = a; }
        box(f, M2.stone, 1.6, 2.7, 0.06, k * 5.35, 0, -0.62); box(f, M2.black, 0.95, 2.1, 0.06, k * 5.35, 0.05, -0.56); for (const e of [-1, 1]) box(f, M2.black, 0.2, 0.1, 0.12, k * 5.35 + e * 1.05, 2.95 - e * k * 0.12, -0.14); box(f, M2.red, 1.5, 0.15, 0.5, k * 5.35, 0, -0.05);
      } else { bands(f, k * 5.35, -0.1, 0.78, 1.75, 0.6, 13); grille(f, k * 5.35, 0.78, 1.75, -0.42); }
      for (let i = 0; i < 5; i++) add(f, M2.star, M2.black, k * 2.72, 1.5 + i * 0.5, 0);
      const disc = add(f, new CylinderGeometry(0.34, 0.34, 0.06, 32), M.deep, k * 2.5, 4.25, 0.02); disc.rotation.x = Math.PI / 2;
      if (number) flat(f, 0.6, 0.6, new MeshStandardMaterial({ transparent: true, depthWrite: false, map: painted(128, 128, c => { c.textAlign = 'center'; c.fillStyle = '#f4efe0'; const [a, b] = k < 0 ? ['GATE', number] : ['باب', '٠١٢٣٤٥٦'[number]]; c.font = '700 30px "Instrument Sans",sans-serif'; c.fillText(a, 64, k < 0 ? 48 : 104); c.fillStyle = '#e3b54e'; c.font = '700 58px "Instrument Sans",sans-serif'; c.fillText(b, 64, k < 0 ? 100 : 64); }) }), k * 2.5, 4.25, 0.06);
      // Knot finials beside the name
      for (const a of [0, 1.1, 2.2]) { const o = add(f, new TorusGeometry(0.15, 0.022, 6, 20), M2.black, k * 2.55, 5.85, 0.03); o.scale.x = 0.6; o.rotation.z = a; } box(f, M2.black, 0.5, 0.03, 0.03, k * 2.75, 5.84, 0.03);
    }
    flat(f, 4.1, 0.56, label(arabic, '700 118px "Geeza Pro","Noto Kufi Arabic",sans-serif', '#1d1a18', 1024, 170), 0, 5.95, 0.02); flat(f, 3.5, 0.34, label(english, '700 96px "Instrument Sans",sans-serif', '#1d1a18', 1024, 110), 0, 5.52, 0.02);
  }
  for (const k of [-1, 1]) box(g, M2.stone, 0.5, 6.3, 4.2, k * 3.05, 0, 0);
  for (let i = 0; i < 4; i++) box(g, M2.cap, 17 + i * 0.7, 0.15, 6.4 + i * 0.7, 0, -0.15 * i - 0.14, 0);
  // Terracotta cornice flaring out under the dome
  for (const [y, t, o] of [[6.3, 0.1, 0.12], [6.4, 0.14, 0.2], [6.54, 0.14, 0.32], [6.68, 0.14, 0.46], [6.82, 0.1, 0.54]]) box(g, M2.cap, 6.6 + o * 2, t, 5 + o * 2, 0, y, 0);
  const R = 2.4; dome(g, M.gold, R, 0, 6.9, 0, 0.98);
  for (let i = 0; i < 18; i++) { const o = add(g, new TorusGeometry(R, 0.035, 5, 18, Math.PI / 2), M2.rib, 0, 6.9, 0, i * Math.PI / 9); o.scale.y = 0.98; }
}

/* The palace's outer gates: white and green over a stone foot, with a gold dome. Proportions from two photographs of Kofar Sheikh Alimi, width from the satellite picture. */
function kofar(to, [x, z], ry, title) {
  const g = new Group(); g.position.set(x, 0, z); g.rotation.y = ry; to.add(g);
  const stone = mat('#ffffff', { map: painted(512, 256, (c, w, h) => { c.fillStyle = '#8d7361'; c.fillRect(0, 0, w, h); for (let j = 0; j < 22; j++) for (let i = -1; i < 12; i++) { c.fillStyle = ['#a9745a', '#b98d72', '#c9ad90', '#96705c', '#d3c0a6', '#a5826a'][Math.floor(rnd() * 6)]; c.fillRect(i * 46 + (j % 3) * 15 + 1, j * 11.7 + 1, 44, 10); } }, [1.6, 1.2]) }), aqua = mat('#9ed9e2'), green = mat('#13a07c'), red = mat('#9a4a38'), tan = mat('#a08a68');
  // Corners rise to a sharp point and step down; a stepped block stands in the middle of each side
  const crown = (f, L, y, at, back = 0) => { const s = new Shape(), q = [[0, 0], [0, 1.22], [0.16, 1.1], [0.75, 0.52], [0.75, 0.4], [0.95, 0.4], [0.95, 0.28], [L / 2 - 0.62, 0.28], [L / 2 - 0.62, 0.42], [L / 2 - 0.42, 0.42], [L / 2 - 0.42, 0.62], [L / 2, 0.62]]; q.forEach((v, i) => (i ? s.lineTo(...v) : s.moveTo(...v))); [...q].reverse().forEach(([a, b]) => s.lineTo(L - a, b)); s.closePath(); add(f, extrude(s, 0.28), M.white, at, y, -0.28 - back); };
  const round = (f, m, x, y, r = 0.33) => { const o = add(f, new CylinderGeometry(r, r, 0.07, 26), green, x, y, 0.04); o.rotation.x = Math.PI / 2; for (const a of [-1, 1]) { const b = add(f, new TorusGeometry(r * 0.2, 0.028, 6, 14), M.plainWhite, x, y, 0.09); b.scale.set(1, 3.1, 1); b.rotation.z = a * Math.PI / 4; } for (let i = 0; i < 2; i++) { const b = box(f, M.plainWhite, 0.03, r * 1.7, 0.02, 0, 0, 0); b.position.set(x, y, 0.09); b.rotation.z = i * Math.PI / 2; } };
  const foot = (f, w, h, d, x, z) => { const b = new BoxGeometry(w, h, d), p = b.attributes.position; for (let i = 0; i < p.count; i++) if (p.getY(i) < 0) { p.setX(i, p.getX(i) + Math.sign(p.getX(i)) * 0.28); p.setZ(i, p.getZ(i) + Math.sign(p.getZ(i)) * 0.28); } b.computeVertexNormals(); add(f, b, stone, x, h / 2, z); };
  // Solved from one photograph with its lens known, then tested on another: typically 3 cm out. The wings differ in length and stand a little forward.
  const W = 6, H = 7.25, D = 4.5, VH = 3.5, VD = 5.3, AHEAD = 0.2, MID = D / 2 + AHEAD - VD / 2, long = k => (k < 0 ? 4.33 : 4.7);
  for (const [q, r] of [[D / 2, 0], [-D / 2, Math.PI]]) {
    const f = new Group(); f.position.z = q; f.rotation.y = r; g.add(f);
    const side = (o, dir) => dir > 0 ? [[1.5 + o, 0], [1.22 + o, 2.4], [1 + o, 4.95]] : [[-1 - o, 4.95], [-1.22 - o, 2.4], [-1.5 - o, 0]], ring = (S, o) => { const p = new S(), a = side(o, 1), b = side(o, -1); p.moveTo(...a[0]); p.lineTo(...a[1]); p.lineTo(...a[2]); p.absarc(0, 4.95, 1 + o, 0, Math.PI, false); p.lineTo(...b[1]); p.lineTo(...b[2]); p.closePath(); return p; };
    wallC(f, W, H, 0.4, [ring(Path, 0)], -0.4, M.white, aqua); crown(f, W, H, -W / 2);
    const trim = ring(Shape, 0.2); trim.holes = [ring(Path, 0)]; add(f, extrude(trim, 0.16), M.white, 0, 0, 0); const line = ring(Shape, 0.32); line.holes = [ring(Path, 0.2)]; add(f, extrude(line, 0.1), green, 0, 0, 0);
    // The green line round the arch is cut like teeth
    const teeth = []; for (let i = 0; i <= 16; i++) { const a = i / 16 * Math.PI; teeth.push([Math.cos(a) * 1.37, 4.95 + Math.sin(a) * 1.37, a]); } for (let i = 1; i < 9; i++) for (const k of [-1, 1]) teeth.push([k * (1.37 + i * 0.025), 4.95 - i * 0.28, 0]);
    for (const [a, b, c] of teeth) { const o = box(f, green, 0.1, 0.14, 0.1, 0, 0, 0); o.position.set(a, b, 0.05); o.rotation.z = c; }
    { const key = new Shape(); [[-0.22, 6.05], [0.22, 6.05], [0.5, 6.82], [-0.5, 6.82]].forEach((v, i) => (i ? key.lineTo(...v) : key.moveTo(...v))); key.closePath(); add(f, extrude(key, 0.2), green, 0, 0, 0); const inner = new Shape(); [[-0.17, 5.85], [0.17, 5.85], [0.27, 6.45], [-0.27, 6.45]].forEach((v, i) => (i ? inner.lineTo(...v) : inner.moveTo(...v))); inner.closePath(); add(f, extrude(inner, 0.3), M.plainWhite, 0, 0, 0); const fan = new Shape(); [[-0.5, 6], [0.5, 6], [0.95, 6.66], [-0.95, 6.66]].forEach((v, i) => (i ? fan.lineTo(...v) : fan.moveTo(...v))); fan.closePath(); add(f, new ShapeGeometry(fan), aqua, 0, 0, 0.02); }
    box(f, aqua, W + 0.02, 0.6, 0.04, 0, 6.65, 0); box(f, green, W + 0.2, 0.12, 0.2, 0, H - 0.08, 0.02); for (const k of [-1, 1]) box(f, green, W / 2 - 0.85, 0.12, 0.2, k * (W / 4 + 0.475), 6.59, 0.02);
    flat(f, 2.5, 0.31, label(title, '700 100px "Instrument Sans",sans-serif', '#3b3a30', 1024, 127), 0, 6.95, 0.05); for (const k of [-1, 1]) round(f, green, k * 2.04, 5.87);
    // The balcony over the passage, with its rail
    { const b = new Group(); b.position.z = -0.25; f.add(b); box(b, aqua, 2.2, 1.2, 0.12, 0, 3.22, -0.07); round(b, green, 0, 3.82, 0.32); } many(f, new BoxGeometry(0.03, 0.42, 0.03), M.iron, row(13, i => [(i - 6) * 0.165, 4.63, -0.3])); box(f, M.iron, 2.1, 0.05, 0.05, 0, 4.84, -0.3);
    for (const k of [-1, 1]) {
      const w = new Group(), V = long(r ? -k : k), m = k * (1.24 - V / 2), win = k * (3.04 - V / 2); w.position.set(k * (W / 2 + V / 2), 0, r ? -(MID - VD / 2) - D / 2 : AHEAD); f.add(w);
      wallC(w, V, VH, 0.35, [roundDoor(m, 0.46, 1.95)], -0.35, M.white, M.brick); crown(w, V, VH, -V / 2); box(w, green, V + 0.16, 0.1, 0.16, 0, VH - 0.06, 0.02);
      for (const [a, b] of [[-V / 2, m - 0.66], [m + 0.66, V / 2]]) { foot(w, b - a, 2.25, 0.24, (a + b) / 2, 0.03); box(w, green, b - a + 0.1, 0.1, 0.4, (a + b) / 2, 2.25, 0.08); }
      const t = add(w, new TorusGeometry(0.58, 0.09, 6, 18, Math.PI), green, m, 1.95, 0.2); t.castShadow = false; for (let i = 0; i <= 8; i++) { const a = i / 8 * Math.PI, o = box(w, green, 0.1, 0.12, 0.14, 0, 0, 0); o.position.set(m + Math.cos(a) * 0.7, 1.95 + Math.sin(a) * 0.7, 0.2); o.rotation.z = a; } box(w, green, 0.24, 0.32, 0.2, m, 2.58, 0.16); for (const b of [-0.58, 0.58]) box(w, green, 0.16, 1.95, 0.34, m + b, 0, 0.08);
      // Iron door with its star grille, small tilted window, and the planters and steps at the foot
      { const bars = []; for (let i = 0; i < 4; i++) bars.push([m - 0.36 + i * 0.24, 1.15, -0.2, 0.03, 2.3, 0.03]); for (let i = 0; i < 9; i++) bars.push([m, 0.14 + i * 0.27, -0.2, 0.84, 0.03, 0.03]); many(w, new BoxGeometry(1, 1, 1), M.iron, bars); for (let i = 0; i < 4; i++) for (const b of [-0.21, 0.21]) { const o = add(w, new TorusGeometry(0.15, 0.018, 4, 8), M.iron, m + b, 0.35 + i * 0.5, -0.18); o.castShadow = false; } }
      box(w, M.plainWhite, 0.62, 0.72, 0.1, win, 1.57, 0.2); box(w, M.glass, 0.46, 0.56, 0.06, win, 1.65, 0.23); { const o = box(w, M.plainWhite, 0.5, 0.4, 0.03, win, 1.77, 0.36); o.rotation.x = -0.5; } for (const b of [-1.6, 1.6]) box(w, M.slot, 0.12, 0.2, 0.14, b, 2.75, 0.06);
      box(w, red, 1.2, 1, 1.1, m + k * 0.1 - k * 0.1, 0, 1.05); box(w, tan, 1.25, 0.06, 1.15, m, 1, 1.05); for (let i = 0; i < 4; i++) box(w, red, 0.42, 0.8 - i * 0.2, 1, m - k * (0.8 + i * 0.3), 0, 1.05); box(w, red, 2.2, 0.36, 0.7, k * (V / 2 - 1.15), 0, 0.85); box(w, tan, 2.3, 0.06, 0.8, k * (V / 2 - 1.15), 0.36, 0.85);
    }
  }
  for (const k of [-1, 1]) {
    const s = new Group(); s.position.set(k * W / 2, 0, 0); s.rotation.y = k * Math.PI / 2; g.add(s); box(s, M.white, D - 0.6, H, 0.4, 0, 0, -0.2); crown(s, D - 0.04, H, -D / 2 + 0.02, 0.02); box(s, aqua, D, 0.6, 0.04, 0, 6.65, 0); for (const y of [6.59, H - 0.08]) box(s, green, D + 0.16, 0.12, 0.2, 0, y, 0.02); round(s, green, 0, 5.7);
    const V = long(k), e = new Group(); e.position.set(k * (W / 2 + V), 0, MID); e.rotation.y = k * Math.PI / 2; g.add(e); box(e, M.white, VD - 0.4, VH, 0.35, 0, 0, -0.18); crown(e, VD - 0.04, VH, -VD / 2 + 0.02, 0.02); box(e, green, VD + 0.1, 0.1, 0.16, 0, VH - 0.06, 0.02); box(e, green, VD + 0.1, 0.1, 0.34, 0, 2.25, 0.06); box(e, red, VD - 0.5, 2.1, 0.2, 0, 0, 0.02); for (const b of [-0.6, 0.6]) { box(e, M.plainWhite, 0.4, 1.3, 0.1, b, 0.7, 0.12); box(e, M.glass, 0.26, 1.12, 0.06, b, 0.8, 0.16); }
    box(g, M.slab, V - 0.3, 0.15, VD - 0.4, k * (W / 2 + V / 2), VH - 0.1, MID); box(g, mat('#6d4436'), 0.1, 1.9, D - 0.8, k * 1.55, 0, 0); box(g, M.yellow, 0.08, 1.5, D - 0.8, k * 1.56, 1.9, 0);
    const leaf = new Group(); leaf.position.set(k * 1.48, 0, 0.6); leaf.rotation.y = k > 0 ? Math.PI / 2 - 0.2 : Math.PI / 2 + 0.2; g.add(leaf); many(leaf, new BoxGeometry(1, 1, 1), M.iron, [...row(8, i => [0.1 + i * 0.2, 1.3, 0, 0.04, 2.6, 0.04]), ...row(10, i => [0.8, 0.1 + i * 0.28, 0, 1.5, 0.04, 0.04])]);
  }
  box(g, M.slab, W - 0.4, 0.2, D - 0.4, 0, H - 0.2, 0); box(g, M.slab, 3.2, 0.14, D - 0.5, 0, 3.22, 0); add(g, new CylinderGeometry(1.05, 1.05, 0.9, 28), M.white, 0, H + 0.4, 0); dome(g, M.dome, 1.05, 0, H + 0.82, 0, 1);
}
// Kofar Shitta closes the far end of a walled lane. Its place was found by solving one photograph taken at the four pillars against the satellite picture;
// its shape was solved from two photographs together, one from each side: two leaning legs with the name up them, three shallow mouldings inside, an iron sunburst over a painted steel gate
function shitta(to) {
  const [x, z] = at(641, 953), g = new Group(); g.position.set(x, 0, z); g.rotation.y = Math.PI + 0.314; to.add(g);
  const line = [[0, 3.8], [1.4, 3.7], [2.7, 3.22], [5.25, 2.465], [6.84, 1.81], [7.93, 1.445], [8.3, 1.2]], half = [[4.2, 0], [4.28, 2.26], [4.93, 4.67], [4.6, 4.66], [4.4, 4.33], [4.08, 4.1], [3.7, 4.05], [3.32, 4.12], [3.1, 4.3], [2.95, 4.6], [1.19, 9.4], [1.12, 10.14], [0.91, 10.14], [0.74, 9.72], [0.58, 9.5]];
  // The leg's own edge, in metres from the middle at height y. Each moulding steps in from it, and each starts higher up the leg than the last.
  const edge = y => { const i = Math.max(line.findIndex(q => q[0] >= y), 1), [a, b] = [line[i - 1], line[i]]; return a[1] + (b[1] - a[1]) * (y - a[0]) / (b[0] - a[0]); };
  const run = (from, j) => { const ys = [from, ...row(27, i => 0.3 * (i + 1)).filter(y => y > from + 0.05 && y < 8.25), 8.3]; return ys.map(y => [edge(y) - 0.165 * j, y]); }, bow = (s, q, k, top) => { const [x, y] = q.at(-1); s.quadraticCurveTo(k * x * 0.62, top, 0, top); s.quadraticCurveTo(-k * x * 0.62, top, -k * x, y); };
  { const s = new Shape(), n = run(0, 0); half.forEach((v, i) => (i ? s.lineTo(...v) : s.moveTo(...v))); [...half].reverse().forEach(([a, b]) => s.lineTo(-a, b)); n.forEach(([a, b]) => s.lineTo(-a, b)); bow(s, n, -1, 9.12); [...n].reverse().slice(1).forEach(([a, b]) => s.lineTo(a, b)); s.closePath();
    // A rounded hole in each shoulder, narrowing to a point below
    for (const k of [-1, 1]) { const h = new Path(), P = [[3.9, 2.6], [4.02, 2.68], [4.17, 3.2], [4.19, 3.42], [4.05, 3.62], [3.86, 3.67], [3.66, 3.6], [3.57, 3.45], [3.6, 3.2], [3.8, 2.68]]; P.forEach(([a, b], i) => (i ? h.lineTo(k * a, b) : h.moveTo(k * a, b))); h.closePath(); s.holes.push(h); } add(g, extrude(s, 0.84), M.white, 0, 0, -0.42); }
  [[5.25, 0.68], [6.84, 0.52], [7.93, 0.36]].forEach(([from, d], i) => { const s = new Shape(), o = run(from, 0).map(([a, b]) => [a + 0.05, b]), n = run(from, i + 1); o.forEach(([a, b], k) => (k ? s.lineTo(a, b) : s.moveTo(a, b))); bow(s, o, 1, 9.17); [...o].reverse().slice(1).forEach(([a, b]) => s.lineTo(-a, b)); n.forEach(([a, b]) => s.lineTo(-a, b)); bow(s, n, -1, 9.12 - 0.19 * (i + 1)); [...n].reverse().slice(1).forEach(([a, b]) => s.lineTo(a, b)); s.closePath(); add(g, extrude(s, d), M.white, 0, 0, -d / 2); });
  for (const [t, k] of [['KOFAR', -1], ['SHITTA', 1]]) for (const face of [1, -1]) { const f = new Group(); f.rotation.y = face > 0 ? 0 : Math.PI; g.add(f); flat(f, 2.75, 0.56, label(t, '800 116px "Instrument Sans",sans-serif', '#12966f', 600, 122), k * 1.66, 7.75, 0.435).rotation.z = -k * 1.2; }
  for (const f of [0.43, -0.43]) { const o = add(g, new CylinderGeometry(0.035, 0.035, 0.02, 12), M.slot, 0, 9.3, f); o.rotation.x = Math.PI / 2; }
  // The steel foot: two leaves of rusting blue sheet, ribbed, with two crossed boxes in each; above it the bars fan out to a sloping frame
  const steel = mat('#ffffff', { roughness: 0.7, map: grain('#4f7f96', '120,60,40', 60, 0.3) }), rib = mat('#ffffff', { roughness: 0.75, map: grain('#426a80', '130,62,38', 70, 0.35) }), pale = mat('#ffffff', { roughness: 0.8, map: grain('#cfc8bd', '120,70,45', 30, 0.4) }), T = 2.7, bar = (a, b, c, d, r, m = pale, z = 0) => { const l = Math.hypot(c - a, d - b), o = add(g, new CylinderGeometry(r, r, l, 5), m, (a + c) / 2, (b + d) / 2, z); o.rotation.z = Math.atan2(a - c, d - b); };
  { const s = new Shape(); [[-3.75, 0.12], [3.75, 0.12], [3.7, 1.45], [3.2, T], [-3.2, T], [-3.7, 1.45]].forEach((v, i) => (i ? s.lineTo(...v) : s.moveTo(...v))); s.closePath(); add(g, extrude(s, 0.05), steel, 0, 0, -0.025); }
  for (const z of [0.05, -0.05]) {
    for (const [y, w] of [[2.62, 3.2], [2.38, 3.3], [2.12, 3.4], [0.2, 3.6]]) box(g, rib, w * 2, 0.07, 0.06, 0, y, z);
    for (const k of [-1, 1]) { for (let i = 0; i < 10; i++) box(g, rib, 0.04, 1.95, 0.05, k * (0.2 + i * 0.36), 0.2, z); for (const c of [0.75, 2.15, 3.2]) { box(g, rib, 0.5, 0.05, 0.06, k * c, 1.05, z); box(g, rib, 0.5, 0.05, 0.06, k * c, 1.5, z); for (let i = -1; i < 2; i++) { bar(k * c - 0.2 + i * 0.08, 1.07, k * c + 0.2 + i * 0.08, 1.5, 0.012, rib, z * 1.3); bar(k * c + 0.2 + i * 0.08, 1.07, k * c - 0.2 + i * 0.08, 1.5, 0.012, rib, z * 1.3); } bar(k * c, 1.05, k * c - 0.3, 0.22, 0.022, rib, z); bar(k * c, 1.05, k * c + 0.3, 0.22, 0.022, rib, z); } }
  }
  for (const k of [-0.05, 0.05]) box(g, pale, 0.06, 5.2, 0.07, k, 0, 0); { const tip = new Shape(); tip.moveTo(-0.14, 5.22); tip.lineTo(0.1, 5.22); tip.lineTo(0.04, 5.58); tip.closePath(); add(g, extrude(tip, 0.06), pale, 0, 0, -0.03); }
  for (const k of [-1, 1]) { bar(0, 5, k * 2.1, 4.98, 0.03); bar(k * 2.1, 4.98, k * 3.17, T, 0.03); for (let i = 1; i < 18; i++) bar(0.04 * k, T, k * 2.1 * i / 18, 4.99, 0.013); for (let i = 0; i < 19; i++) bar(0.04 * k, T, k * (2.1 + 1.07 * i / 19), 4.98 - 2.28 * i / 19, 0.013); for (let i = 0; i < 7; i++) add(g, new TorusGeometry(0.11, 0.01, 4, 14, 4.6), pale, k * (0.28 + i * 0.28), 5.11, 0); }
}
// The old mosque's plaque, its hand-cut strokes followed from a photograph and squared up: lines first, then the dots, in thousandths of the panel
const PLAQUE = ['789,-52 785,-4 627,20|694,-46 695,4|630,-72 630,26|605,-95 584,-84 583,-52 600,-37 584,-26 586,13 605,27|531,-116 533,20|502,-114 501,8 248,-35|419,-17 433,-49 452,-25 452,2|372,-77 373,-10|345,-82 346,-10|318,-71 317,10|248,-35 292,51 194,52|146,17 190,50 150,117|885,142 881,300|806,230 832,179 850,203 847,244 827,255 803,229 674,227|748,191 746,233|676,191 662,308|640,153 637,280|609,153 608,262 568,253|568,253 551,199 569,173 577,207 575,257 566,292 534,340|535,183 506,350|499,188 443,243|340,250 396,226 406,183 391,165 387,210 397,229|340,250 334,272 357,319|293,226 289,312 123,298|266,225 265,308|239,223 241,309|219,316 189,215 163,220 158,305|178,225 190,310|122,277 108,399|879,405 873,528|850,406 844,522|818,398 815,528 707,541 735,467 756,461 776,526|641,436 663,446 672,486 656,536 504,554|540,551 571,470 591,488 612,549|501,397 493,590|399,463 477,507 405,591|334,388 332,563|294,386 292,597 280,587 292,531|239,407 305,593 288,602 279,574|180,453 211,457 220,493 199,541 107,516|107,478 83,582|810,630 806,752 744,753 748,632 810,630|744,753 648,728 707,842 602,779|600,730 590,942|565,726 533,758 531,807 555,830 576,779 565,726|510,716 497,775 422,766|465,734 465,781|425,761 437,826 430,925 404,951 374,915|332,693 332,825|273,693 245,750 256,823 286,842 304,774 295,708 273,693|228,654 217,698 194,687|209,676 191,752 195,884|151,704 138,715|146,703 140,859', '693,-107 280,88 726,279 250,163 270,145 286,164 401,299 191,394 658,622 495,644 537,666 573,666 683,885'];
// The lane to Kofar Shitta and the old mosque beside it. The mosque's plaque gives the year 1351 of the Hijra, about 1932.
// Place and size: bearings from the same photograph as the gate's, and the satellite picture. The steps, steel doors, annexe and rubble wall: Theresa Adido's film of a palace visit.
// The film also shows that the mosque's door stands in the open, not behind a yard wall. The back, under the trees, has not been seen.
function lane(to) {
  const teal = mat('#22ab90', { roughness: 0.6 }), old = mat('#ffffff', { roughness: 0.9, map: grain('#eeeef0', '110,100,110', 40, 0.3) }), brick = (w, h, off = 0) => mat('#ffffff', { roughness: 0.9, map: painted(Math.round(w * 90), Math.round(h * 90), (c, W, H) => { c.fillStyle = '#eeeef0'; c.fillRect(0, 0, W, H); c.strokeStyle = '#14916e'; c.lineWidth = 6; for (let j = 0, y = H; y > 0; j++, y -= 33) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y + rnd() * 3 - 1.5); for (let x = (j % 2) * 34 + off; x < W; x += 68) { c.moveTo(x, y); c.lineTo(x + rnd() * 3 - 1.5, y - 33); } c.stroke(); } }) });
  // White walls with a green cap and a green foot
  let lap = 0; const white = (A, B, h, foot = 0.75, cap = true) => { const [g, L] = facing(to, A, B); h += 0.006 * lap++; box(g, old, L, h, 0.3, L / 2, 0, -0.15); if (cap) box(g, teal, L + 0.06, 0.09, 0.38, L / 2, h, -0.15); if (foot) box(g, teal, L, foot, 0.02, L / 2, 0, 0.01); return [g, L]; };
  const a = at(603, 893), b = at(622, 942), c = at(596.3, 895.4), d = at(628, 958.5), s1 = at(592.8, 898.6), e = at(574.8, 905.4), k1 = at(578.2, 913.8), q = at(612, 945), v = at(618, 962);
  // The white range west of the lane: a long wall to the lane, a short face to the square with a line of writing too blurred to read
  white(b, a, 2.75); white(a, c, 2.75); white(c, q, 2.75); { const s = outline([a, b, at(612, 946), c]); const o = add(to, extrude(s, 0.1), M.slab, 0, 2.6, 0); o.rotation.x = -Math.PI / 2; }
  { const [g, L] = facing(to, d, b); box(g, old, L, 2.6, 0.3, L / 2, 0, -0.15); flat(g, L, 2.6, brick(L, 2.6), L / 2, 1.3, 0.02); box(g, M.grey, L * 0.8, 0.06, 1.4, L / 2, 2.62, 0.3).rotation.x = 0.16; white(q, v, 2.6, 0); block(to, M.slab, M.slab, [[612, 945], [622, 942], [628, 958.5], [618, 962]].map(p => at(...p)), 2.5); }
  // The annexe beside the mosque: its corner stands forward, with a steel door on a step; a shutter closes the gap to the range
  const steel = mat('#8f8b91', { roughness: 0.5 }), ribs = (to, w, h, x, y, z) => { box(to, steel, w, h, 0.04, x, y, z); many(to, new CylinderGeometry(0.03, 0.03, w, 6).rotateZ(Math.PI / 2), steel, row(Math.floor(h / 0.17), i => [x, y + 0.1 + i * 0.17, z + 0.02])); box(to, M.slot, 0.03, h, 0.03, x, y, z + 0.06); };
  { const [g, L] = white(s1, e, 3.2, 0.55), [h, K] = white(e, k1, 3.2, 0.55), x = L - 4; box(g, teal, 1.35, 2.5, 0.06, x, 0, 0.03); ribs(g, 0.95, 2.05, x, 0.22, 0.06); box(g, M.slab, 2.2, 0.22, 0.7, x, 0, 0.36); box(h, M.slab, K - 0.3, 0.24, 0.5, K / 2, 0, 0.26);
    const roof = add(to, extrude(outline([at(593, 899.7), at(575.5, 906.2), at(578.2, 913.8), at(597.5, 907)]), 0.1), M.slab, 0, 3.05, 0); roof.rotation.x = -Math.PI / 2; const [t, G] = facing(to, at(597, 897.6), at(592.6, 899.4)); ribs(t, G, 2.5, G / 2, 0, 0); box(t, M.grey, G + 0.3, 0.05, 1.1, G / 2, 2.55, 0.4).rotation.x = 0.2; }
  // The wall west of the mosque: rough stones whitewashed, with green joints
  { const rubble = (w, h) => mat('#ffffff', { roughness: 0.95, map: painted(Math.round(w * 90), Math.round(h * 90), (c, W, H) => { c.fillStyle = '#14916e'; c.fillRect(0, 0, W, H); const q = 31, pt = (i, j) => [i * q + (j % 2) * q / 2 + (dice(i * 7.3 + j * 3.1) - 0.5) * 27, j * q * 0.9 + (dice(i * 2.9 + j * 5.7) - 0.5) * 24]; c.fillStyle = '#eceaea'; for (let j = -1; j * q * 0.9 < H + q; j++) for (let i = -1; i * q < W + q; i++) { const o = pt(i, j), n = j % 2 ? 1 : 0, ring = [[1, 0], [n, 1], [n - 1, 1], [-1, 0], [n - 1, -1], [n, -1]].map(([a, b]) => pt(i + a, j + b)), m = ring.map((v, k) => { const w2 = ring[(k + 1) % 6]; const x = (o[0] + v[0] + w2[0]) / 3, y = (o[1] + v[1] + w2[1]) / 3, d = Math.hypot(x - o[0], y - o[1]) || 1; return [x - (x - o[0]) / d * 3, y - (y - o[1]) / d * 3]; }); c.beginPath(); m.forEach((v, k) => (k ? c.lineTo(...v) : c.moveTo(...v))); c.closePath(); c.fill(); } }) });
    for (const [A, B] of [[at(569, 924.6), at(549.7, 932)], [at(549.7, 932), at(546, 966)]]) { const [g, L] = facing(to, A, B); box(g, old, L, 2, 0.35, L / 2, 0, -0.18); flat(g, L, 2, rubble(L, 2), L / 2, 1, 0.01); } }
  // The low wall across the lane, topped with thin whitewashed points
  { const A = at(638, 902), B = at(653, 948), [g, L] = facing(to, B, A); { const w = g; box(w, old, L, 2.1, 0.3, L / 2, 0, -0.15); const s = new Shape(); s.moveTo(0, 0); for (let x = 0; x < L - 0.3; x += 0.78) { s.lineTo(x + 0.02, 0.2); s.lineTo(x + 0.14, 0.62); s.lineTo(x + 0.27, 0.2); s.quadraticCurveTo(x + 0.5, 0.05, x + 0.78, 0.18); } s.lineTo(L, 0); s.closePath(); add(w, extrude(s, 0.1), old, 0, 2.1, -0.3); many(w, new CylinderGeometry(0.22, 0.22, 0.75, 10), M.grey, row(Math.floor(L / 1.55), i => [0.9 + i * 1.55, 2.2, 0.28])); } }
  // The old mosque: a square white room with green painted joints, stepped corners, rounded crests and a green dome
  const R = 1.8, S = 4.5, H = 4.7, [mx, mz] = at(575.5, 922.5), m = new Group(); m.position.set(mx, 0, mz); m.rotation.y = Math.PI + 0.36; to.add(m);
  box(m, old, S, H, S, 0, 0, 0); box(m, old, S + 0.16, 0.12, S + 0.16, 0, H - 0.05, 0); box(m, old, S + 0.04, 0.4, S + 0.04, 0, H, 0);
  for (let i = 0; i < 4; i++) { const f = new Group(); f.rotation.y = i * Math.PI / 2; m.add(f); if (i) flat(f, 2.32, H - 0.1, brick(2.32, H - 0.1), 0, (H - 0.1) / 2, S / 2 + 0.015); for (const k of [-1, 1]) { const w = S / 2 - 1.15; flat(f, w, H - 0.1, brick(w, H - 0.1, k * 9), k * (1.15 + w / 2), (H - 0.1) / 2, S / 2 + 0.015); const lean = new Shape(); lean.moveTo(0, 0); lean.lineTo(0.5, 0); lean.lineTo(0.12, H + 0.2); lean.lineTo(0, H + 0.2); lean.closePath(); const r = add(f, extrude(lean, 0.5), old, k * (S / 2 - 0.3) + 0.25, 0, S / 2 - 0.02); r.rotation.y = -Math.PI / 2; const t = flat(f, 0.5, H + 0.1, brick(0.5, H + 0.1), k * (S / 2 - 0.3), (H + 0.1) / 2, S / 2 + 0.305); t.rotation.x = -Math.atan(0.38 / (H + 0.2)); } const n = new Shape(); n.moveTo(-0.24, 0); n.lineTo(0.24, 0); n.lineTo(0.24, 0.25); n.quadraticCurveTo(0.16, 0.55, 0, 0.62); n.quadraticCurveTo(-0.16, 0.55, -0.24, 0.25); n.closePath(); for (const k of [-1, 1]) add(f, extrude(n, 0.25), old, k * (S / 2 - 0.32), H + 0.35, S / 2 - 0.25); }
  add(m, new CylinderGeometry(R, R, 0.5, 36), teal, 0, H + 0.55, 0); dome(m, teal, R, 0, H + 0.78, 0, 0.82);
  // Its door: a green surround with a stepped head, under the plaque
  { const D = new Shape(), k = 1.05, z = S / 2 + 0.02; D.moveTo(-k, 0); D.lineTo(-k, 2.75); D.lineTo(k, 2.75); D.lineTo(k, 0); D.closePath(); add(m, new ShapeGeometry(D), teal, 0, 0, z); const O = new Shape(); [[-0.62, 0.4], [-0.62, 2.12], [-0.5, 2.15], [-0.48, 2.27], [-0.34, 2.31], [-0.3, 2.45], [0.3, 2.45], [0.34, 2.31], [0.48, 2.27], [0.5, 2.15], [0.62, 2.12], [0.62, 0.4]].forEach((p, i) => (i ? O.lineTo(...p) : O.moveTo(...p))); O.closePath(); add(m, new ShapeGeometry(O), M.dark, 0, 0, z + 0.01); ribs(m, 1.22, 1.7, 0, 0.42, z + 0.01); ribs(m, 0.8, 0.2, 0, 2.11, z + 0.01); ribs(m, 0.6, 0.13, 0, 2.31, z + 0.01); [0.42, 0.28, 0.14].forEach((y, i) => box(m, M.slab, 2.3 + i * 0.12, y, 0.75 + i * 0.36, 0, 0, z + (0.75 + i * 0.36) / 2));
    box(m, old, 2.1, 1.6, 0.06, 0, 2.75, S / 2); flat(m, 1.75, 1.35, new MeshStandardMaterial({ roughness: 0.9, map: painted(700, 540, (c, W, H) => { c.fillStyle = '#eeeef0'; c.fillRect(0, 0, W, H); c.strokeStyle = '#14916e'; c.lineWidth = 9; c.beginPath(); c.moveTo(12, H - 12); c.lineTo(20, 110); c.lineTo(W * 0.5, 14); c.lineTo(W - 14, 60); c.lineTo(W - 20, H - 12); c.closePath(); c.stroke(); c.lineCap = c.lineJoin = 'round'; c.lineWidth = 11; const spot = t => { const [x, y] = t.split(',').map(Number); return [16 + x * (W - 32) / 1000, 110 + y * (H - 122) / 1000]; }; for (const k of PLAQUE[0].split('|')) { c.beginPath(); k.split(' ').forEach((t, i) => (i ? c.lineTo(...spot(t)) : c.moveTo(...spot(t)))); c.stroke(); } c.fillStyle = '#14916e'; for (const t of PLAQUE[1].split(' ')) { c.beginPath(); c.arc(...spot(t), 9, 0, 7); c.fill(); } }) }), 0, 3.5, S / 2 + 0.07); }
}
// Kofar Daudu Beere and the pink house behind it, across the lane from the open ground. Seen in one photograph; its place comes from the satellite picture.
function beere(to) {
  const H = 6.8, [g] = facing(to, at(566, 1056, H), at(535, 1094, H)), L = 12.6, D = 18.5, pink = mat('#ffffff', { map: grain('#c99f92', '110,70,60', 30, 0.1) }), rose = mat('#9c655b'), cream = mat('#d9bfa4'), knot = (f, x, y, r) => { for (const a of [-1, 1]) { const o = add(f, new TorusGeometry(r * 0.27, 0.07, 6, 24), M.plainWhite, x, y, 0.1); o.scale.set(1, 2.9, 0.5); o.rotation.z = a * Math.PI / 4; } const s = new Shape(); for (const [q, S] of [[1, s], [0.88, s.holes]]) { const p = S === s ? s : new Path(); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2, b = a + Math.PI / 2; if (!i) p.moveTo(Math.cos(a) * r * q, Math.sin(a) * r * q); p.quadraticCurveTo(Math.cos(a + Math.PI / 4) * r * 0.36 * q, Math.sin(a + Math.PI / 4) * r * 0.36 * q, Math.cos(b) * r * q, Math.sin(b) * r * q); } if (S !== s) S.push(p); } add(f, new ShapeGeometry(s), M.plainWhite, x, y, 0.09); };
  box(g, pink, L, 6.2, D, L / 2, 0, -D / 2); box(g, rose, L + 0.04, 1.4, D + 0.04, L / 2, 6.2, -D / 2); box(g, pink, L + 0.12, 0.12, D + 0.12, L / 2, 6.16, -D / 2); box(g, pink, L / 2, 0.1, 0.14, L * 0.3, 6.72, 0); box(g, pink, L * 0.39, 0.1, 0.14, L * 0.8, 6.98, 0);
  const horns = (f, n, c = n / 2) => { const s = new Shape(), q = [[0, 0], [0, 0.85], [0.25, 0.85], [0.3, 0.62], [0.52, 0.6], [0.95, 0], [c - 0.65, 0], [c - 0.25, 0.6], [c + 0.25, 0.6], [c + 0.65, 0], [n - 0.95, 0], [n - 0.52, 0.6], [n - 0.3, 0.62], [n - 0.25, 0.85], [n, 0.85], [n, 0], [n, -0.2], [0, -0.2]]; q.forEach((v, i) => (i ? s.lineTo(...v) : s.moveTo(...v))); s.closePath(); add(f, extrude(s, 0.25), rose, 0, 7.6, -0.25); }; horns(g, L, 7.83);
  const r = new Group(); r.position.x = L; r.rotation.y = Math.PI / 2; g.add(r); for (let i = 0; i < 3; i++) { const f = new Group(); f.position.x = i * D / 3; r.add(f); horns(f, D / 3); box(f, M.slot, D / 3 - 1.4, 2.6, 0.06, D / 6, 3.2, 0); many(f, new BoxGeometry(0.03, 0.9, 0.03), M.iron, row(14, k => [0.9 + k * 0.25, 3.7, 0.1])); box(f, pink, 0.5, 6, 0.5, 0.25, 0, 0.2); }
  // The arched balcony on the left, and the green panel with the emirate's knot
  box(g, rose, 3.5, 3.3, 0.08, 4.1, 2.9, 0); { const s = new Shape(); s.moveTo(-1.5, 0); s.lineTo(1.5, 0); s.lineTo(1.5, 0.6); s.quadraticCurveTo(1.3, 1.9, 0, 2.6); s.quadraticCurveTo(-1.3, 1.9, -1.5, 0.6); s.closePath(); add(g, new ShapeGeometry(s), M.slot, 4.1, 3.45, 0.06); for (const k of [-0.5, 0.15, 0.85]) { box(g, M.plainWhite, 0.5, 1.5, 0.03, 4.1 + k, 4.1, 0.06); box(g, M.glass, 0.4, 1.4, 0.03, 4.1 + k, 4.15, 0.08); } many(g, new BoxGeometry(0.03, 1.1, 0.03), M.iron, row(22, i => [2.65 + i * 0.138, 4, 0.14])); box(g, M.iron, 3, 0.05, 0.05, 4.1, 4.55, 0.14); }
  box(g, M.slot, 3.4, 2.4, 0.06, 4.1, 0.1, 0); box(g, mat('#0f5d4b'), 3.65, 2.44, 0.1, 9.95, 3.86, 0); knot(g, 9.95, 5.08, 1.08);
  flat(g, 4.6, 0.36, label('MUHAMMADU BEERE ABDULSALAM', '800 92px "Instrument Sans",sans-serif', '#d9dade', 1024, 80), 4.3, 6.42, 0.06);
  // The gate stands before the right half of the house
  const a = new Group(); a.position.set(10.07, 0, 3.9); a.scale.set(0.94, 0.91, 1); g.add(a); const s = new Shape(); s.moveTo(-2.6, 0); s.lineTo(-2.6, 3.9); s.lineTo(2.6, 3.9); s.lineTo(2.6, 0); s.lineTo(2.1, 0); s.lineTo(2.1, 2.5); s.quadraticCurveTo(0, 3.5, -2.1, 2.5); s.lineTo(-2.1, 0); s.closePath(); add(a, extrude(s, 0.5), cream, 0, 0, -0.25); const t = new Shape(); t.moveTo(-2.35, 2.2); t.lineTo(-2.35, 2.95); t.lineTo(-2.1, 2.85); t.quadraticCurveTo(0, 3.55, 2.1, 2.85); t.lineTo(2.35, 2.95); t.lineTo(2.35, 2.2); t.lineTo(2.1, 2.4); t.quadraticCurveTo(0, 3.25, -2.1, 2.4); t.closePath(); add(a, extrude(t, 0.66), rose, 0, 0, -0.33);
  box(a, cream, 5.5, 0.1, 0.7, 0, 3.9, 0); for (const k of [-2, 2]) { add(a, new CylinderGeometry(0.05, 0.08, 0.14, 8), M.plainWhite, k, 4.07, 0); add(a, new SphereGeometry(0.13, 12, 8), M.plainWhite, k, 4.25, 0); } flat(a, 3.9, 0.39, label('KOFAR DAUDU B\u1eb8\u1eb8R\u1eb8', '800 104px "Instrument Sans",sans-serif', '#2a2422', 1200, 120), 0, 3.62, 0.27);
}

/* ---------- Ground, planting, street furniture and town ---------- */
function palms(to, spots) {
  const leaf = new BufferGeometry(), p = [];
  for (let i = 0; i < 26; i++) { // curved fronds with a fold along the middle
    const a = i * 2.4, c = Math.cos(a), s = Math.sin(a), up = 1.5 - (i / 26) * 1.7, q = (r, y, w) => [c * r - s * w, y, s * r + c * w], at = t => [2.7 * t, up * t * 1.25 - 1.9 * t * t];
    for (let k = 0; k < 5; k++) { const [r0, y0] = at(k / 5), [r1, y1] = at((k + 1) / 5); p.push(...q(r0, y0, -0.03), ...q(r1, y1, 0), ...q(r0, y0, 0.03)); }
    // Narrow leaflets down both sides, hanging more towards the tip
    for (let k = 1; k < 19; k++) { const t = k / 19, [r, y] = at(t), [r1, y1] = at(Math.min(t + 0.05, 1)), w = 0.62 * Math.sin(Math.PI * (t * 0.8 + 0.14)); for (const e of [-1, 1]) p.push(...q(r, y, 0), ...q(r1, y1, 0), ...q(r + 0.26, y - 0.16 - t * 0.3, e * w)); }
  }
  leaf.setAttribute('position', new Float32BufferAttribute(p, 3)); leaf.computeVertexNormals();
  many(to, new CylinderGeometry(0.2, 0.3, 1, 12).translate(0, 0.5, 0), skin(mat('#94806a'), 'palm'), spots.map(([x, z, h]) => [x, 0, z, 1, h, 1]));
  many(to, leaf, mat('#5b7f3c', { side: DoubleSide }), spots.map(([x, z, h], i) => [x, h, z, 1, 1, 1, i]));
}
// Clipped bushes: a dark core under a shell of small leaves
function bushes(to, list, colour = '#5d8c34') {
  const p = [], n = 170; for (let i = 0; i < n; i++) { const y = 1 - 2 * (i + 0.5) / n, r = Math.sqrt(1 - y * y), a = i * 2.39996, v = [Math.cos(a) * r, y, Math.sin(a) * r], q = 0.9 + rnd() * 0.28, d = () => (rnd() - 0.5) * 0.34; const c = v.map(t => t * q); p.push(c[0] + d(), c[1] + d(), c[2] + d(), c[0] + d(), c[1] + d(), c[2] + d(), c[0] + d(), c[1] + d(), c[2] + d()); }
  const leaf = new BufferGeometry(); leaf.setAttribute('position', new Float32BufferAttribute(p, 3)); leaf.computeVertexNormals();
  many(to, new SphereGeometry(0.92, 9, 6), M.hedge, list); many(to, leaf, mat(colour, { side: DoubleSide }), list);
}
// Fan palms: pleated fans on long stalks, with a skirt of dead ones hanging round the stem
function fanPalms(to, spots) {
  const fan = dead => { const p = []; for (let i = 0; i < (dead ? 22 : 26); i++) { const a = i * 2.4, c = Math.cos(a), s = Math.sin(a), e = dead ? -1.32 - (i % 3) * 0.11 : 1.35 - i / 24 * 1.65, l = dead ? 0.55 + (i % 4) * 0.16 : 0.95 + (i % 4) * 0.08, R = dead ? 1.55 : 1.25, ce = Math.cos(e), se = Math.sin(e), tilt = dead ? 0.35 : 0.75;
      const q = (r, w, drop = 0) => [c * (ce * r) - s * w, se * r - drop, s * (ce * r) + c * w], n = 18; p.push(...q(0, -0.02), ...q(l, 0), ...q(0, 0.02));
      for (let k = 0; k < n; k++) { const t = (k / (n - 1) - 0.5) * (dead ? 0.95 : 3.7), d = 0.085, f = u => { const r = l + Math.cos(u) * 0.62 * R, w = Math.sin(u) * 0.62 * R; return [...q(r, w, (k % 2) * 0.04 * tilt)]; }, far = u => { const r = l + Math.cos(u) * R, w = Math.sin(u) * R; return q(r, w, 0.14 + Math.abs(u) * 0.05); }; p.push(...q(l, 0), ...f(t - d), ...f(t + d), ...f(t - d), ...far(t), ...f(t + d)); } }
    const g = new BufferGeometry(); g.setAttribute('position', new Float32BufferAttribute(p, 3)); g.computeVertexNormals(); return g; }, live = fan(false), old = fan(true);
  for (const [x, z, h, lean] of spots) { const g = new Group(); g.position.set(x, 0, z); g.rotation.z = -lean; to.add(g); add(g, new CylinderGeometry(0.14, 0.2, h, 12), skin(mat('#ab9278'), 'palm'), 0, h / 2, 0); add(g, new CylinderGeometry(0.34, 0.16, 0.9, 10), M.trunk, 0, h - 0.2, 0); add(g, live, mat('#5c8a45', { side: DoubleSide }), 0, h, 0); add(g, old, mat('#a9825a', { side: DoubleSide }), 0, h - 0.1, 0); }
}
function grass(to, patches) {
  const m = mat('#ffffff', { map: grain('#8c9c44', '190,140,95', 0, 0.12) }), blades = [];
  for (const poly of patches) { const q = poly.map(a => at(...a)); ground(to, m, q, 0.045); const xs = q.map(a => a[0]), zs = q.map(a => a[1]), n = 1500; for (let i = 0; i < n; i++) { const x = Math.min(...xs) + rnd() * (Math.max(...xs) - Math.min(...xs)), z = Math.min(...zs) + rnd() * (Math.max(...zs) - Math.min(...zs)); if (inside([x, z], q)) blades.push([x, 0.1, z, 0.7 + rnd(), 0.3 + rnd() * 0.8, 0.7 + rnd(), i]); } }
  const b = new BufferGeometry(), p = []; for (let i = 0; i < 9; i++) { const a = i * 2.4, c = Math.cos(a), s = Math.sin(a); p.push(c * 0.05 - s * 0.03, -0.12, s * 0.05 + c * 0.03, c * 0.05 + s * 0.03, -0.12, s * 0.05 - c * 0.03, c * 0.28, 0.16 + (i % 3) * 0.06, s * 0.28); } b.setAttribute('position', new Float32BufferAttribute(p, 3)); b.computeVertexNormals(); many(to, b, mat('#86a53a', { side: DoubleSide }), blades);
}
function trees(to, spots, flowering = 0) {
  const puffs = [], trunks = [], TUFTS = 28;
  for (const [x, z, r, h] of spots) { trunks.push([x, h / 2, z, r * 0.1 + 0.05, h, r * 0.1 + 0.05]); for (let i = 0; i < 16; i++) { const a = i * 2.4, d = r * Math.sqrt(i / 16) * 0.82, s = r * (0.3 + rnd() * 0.2); puffs.push([x + Math.cos(a) * d, h + r * (0.1 + rnd() * 0.45), z + Math.sin(a) * d, s, s * 0.8, s, a]); }
    for (let i = 0; i < TUFTS - 16; i++) { const a = i * 2.4 + 1 + x, k = dice(x * 3.1 + z + i), d = r * (0.5 + 0.55 * dice(z * 1.7 + i)), s = r * (0.13 + k * 0.13); puffs.push([x + Math.cos(a) * d, h + r * (0.05 + (1.08 - d / r) * (0.5 + k * 0.5)), z + Math.sin(a) * d, s, s * 0.75, s, a]); } }
  // Trunks swell at the foot and are not quite round; limbs rise from the fork into the crown
  const bark = skin(mat('#84694f'), 'bark'), stem = new CylinderGeometry(1, 1, 1, 14, 8), s = stem.attributes.position;
  for (let i = 0; i < s.count; i++) { const y = s.getY(i) + 0.5, a = Math.atan2(s.getZ(i), s.getX(i)), k = (0.86 + 0.55 * Math.exp(-y * 9) + 0.12 * y ** 4) * (1 + (0.05 + 0.1 * Math.exp(-y * 7)) * Math.sin(a * 5 + y * 2)); s.setX(i, s.getX(i) * k); s.setZ(i, s.getZ(i) * k); } stem.computeVertexNormals();
  many(to, stem, bark, trunks);
  for (let i = 0; i < 5; i++) { const l = 0.62 + (i % 2) * 0.16; many(to, new CylinderGeometry(0.022, 0.066, l, 8).translate(0, l / 2, 0).rotateZ(-0.62 - (i % 3) * 0.14).rotateY(i * 1.257), bark, spots.map(([x, z, r, h], j) => [x, h - r * 0.36, z, r, r, r, j * 1.9])); }
  const o = many(to, (() => { const g = new SphereGeometry(1, 11, 8), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const k = 0.86 + 0.28 * Math.abs(Math.sin(p.getX(i) * 9 + p.getY(i) * 7) * Math.cos(p.getZ(i) * 8)); p.setXYZ(i, p.getX(i) * k, p.getY(i) * k, p.getZ(i) * k); } g.computeVertexNormals(); return g; })(), mat('#ffffff'), puffs), c = new Color(); puffs.forEach((_, i) => o.setColorAt(i, c.set(['#47702f', '#557f38', '#3d6329', '#658a40'][i % 4])));
  // The small trees of the mosque court are frangipani, in white flower when they were photographed
  if (flowering) { const b = []; puffs.forEach(([x, y, z, q], i) => { if (spots[Math.floor(i / TUFTS)][2] < flowering) for (let k = 0; k < 30; k++) { const u = dice(i * 30 + k) * 1.5 - 0.5, t = dice(i * 30 + k + 0.5) * 6.28, v = Math.sqrt(1 - Math.min(u * u, 1)); b.push([x + Math.cos(t) * v * q * 1.04, y + u * q * 0.84, z + Math.sin(t) * v * q * 1.04, 0.03 + dice(i + k * 3.7) * 0.03]); } }); many(to, new SphereGeometry(1, 6, 4), mat('#f6efdc'), b).castShadow = false; }
  // Trees near the walk get a shell of leaves over those round crowns
  const close = puffs.map((p, i) => [p, i]).filter(([p]) => Math.hypot(p[0] - 95, p[2] - 80) < 195);
  if (!close.length) return;
  const l = many(to, leafShell(), M.leaves, close.map(([p]) => p)); l.userData.web = true; l.castShadow = false;
  // A second, looser shell of shoots outside the first, so the outline is ragged against the sky
  const l2 = many(to, leafShell(), M.leaves, close.map(([[x, y, z, a, b, d, t]]) => [x, y + b * 0.06, z, a * 1.16, b * 1.2, d * 1.16, t + 2])); l2.userData.web = true; l2.castShadow = false;
  close.forEach(([, i], k) => { l.setColorAt(k, c.set(['#55803a', '#618f45', '#4a7333', '#6f9a4c'][i % 4])); l2.setColorAt(k, c.set(['#7da650', '#8cb85f', '#6d9846', '#9bbf68'][i % 4])); });
}
// Small cards of leaves set round a ball, shaded as one soft crown
let shell;
function leafShell() {
  if (shell) return shell;
  const p = [], q = [], u = [], n = 54, v = new Vector3(), a = new Vector3(), b = new Vector3();
  for (let i = 0; i < n; i++) {
    const y = 1 - 2 * (i + 0.5) / n, r = Math.sqrt(1 - y * y), t = i * 2.39996; v.set(Math.cos(t) * r, y, Math.sin(t) * r);
    a.set(rnd() - 0.5, rnd() - 0.5, rnd() - 0.5).cross(v).normalize(); b.crossVectors(v, a).addScaledVector(v, 0.5 - rnd()).normalize();
    const k = 0.34 + rnd() * 0.16, d = 0.93 + rnd() * 0.14, at = (x, z) => [v.x * d + (a.x * x + b.x * z) * k, v.y * d + (a.y * x + b.y * z) * k, v.z * d + (a.z * x + b.z * z) * k];
    for (const [x, z] of [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]]) { p.push(...at(x, z)); q.push(v.x, v.y, v.z); u.push((x + 1) / 2, (z + 1) / 2); }
  }
  shell = new BufferGeometry(); for (const [k, d, e] of [['position', p, 3], ['normal', q, 3], ['uv', u, 2]]) shell.setAttribute(k, new Float32BufferAttribute(d, e));
  return shell;
}
const inside = ([x, z], poly) => { let c = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [a, b] = poly[i], [d, e] = poly[j]; if ((b > z) !== (e > z) && x < (d - a) * (z - b) / (e - b) + a) c = !c; } return c; };
const near = ([x, z], line, r) => line.some(([a, b], i) => { if (!i) return false; const [c, d] = line[i - 1], t = Math.min(1, Math.max(0, ((x - c) * (a - c) + (z - d) * (b - d)) / ((a - c) ** 2 + (b - d) ** 2))); return Math.hypot(x - c - t * (a - c), z - d - t * (b - d)) < r; });
const px = list => list.map(p => at(...p));
function strip(to, m, line, w, y) { const l = [], r = []; line.forEach(([x, z], i) => { const [a, b] = line[Math.max(i - 1, 0)], [c, d] = line[Math.min(i + 1, line.length - 1)], k = Math.hypot(c - a, d - b), u = -(d - b) / k * w / 2, v = (c - a) / k * w / 2; l.push([x + u, z + v]); r.unshift([x - u, z - v]); }); return ground(to, m, [...l, ...r], y); }

const PLOT = [[-130, 699], [0, 612], [335, 346], [345, 378], [372, 378], [395, 352], [612, 438], [606, 474], [595.5, 522], [584, 552], [578, 594], [552, 713], [470, 742], [330, 776], [150, 812], [50, 816], [-17, 822], [-150, 722]];
const FIELD = [[205, 852], [330, 826], [430, 806], [520, 775], [585, 850], [592, 900], [545, 985], [485, 1062], [380, 985], [240, 940], [160, 925]];
const ragged = (p, y = 0) => { const l = p.map(q => at(...q, y)), o = []; l.forEach(([a, b], i) => { const [c, d] = l[(i + 1) % l.length], L = Math.hypot(c - a, d - b), n = Math.max(1, Math.round(L / 1.1)); for (let k = 0; k < n; k++) { const t = k / n, j = k ? (dice(i * 31 + k) - 0.5) * 0.9 + Math.sin(k * 0.45 + i) * 0.55 : 0; o.push([a + (c - a) * t - (d - b) / L * j, b + (d - b) * t + (c - a) / L * j]); } }); return o; }; // earth wears and drifts, so its edge is never a straight line
const YARD = [[600, 470], [700, 480], [845, 690], [850, 900], [760, 920], [600, 925], [560, 780]];
const SQUARE = [[100, 846], [250, 832], [400, 806], [500, 768], [572, 712], [610, 612], [635, 510]];
const ROADS = [[[-260, 20], [0, 135], [250, 300], [370, 306], [560, 362], [860, 438], [1280, 690], [1600, 900]], [[-250, 735], [0, 527], [200, 379], [290, 316], [370, 304]], [[905, 450], [960, 330], [1060, 130], [1150, -60], [1190, -260]], [[-160, 800], [0, 850], [105, 960], [150, 1080], [155, 1500]], [[150, 985], [250, 965], [350, 1005], [480, 1082], [560, 1020], [640, 975], [660, 1080], [680, 1450]]];

// The palace stands on a low rise: the ground falls about 0.8 m from the gate to the basin, worked out from the drone picture
export const RISE = 0.79;
const COMPOUND = px([[654.5, 534], [625.5, 669], [609, 776], [617, 815], [646.4, 885.3], [655, 900], [840, 930], [848, 700], [700, 692], [684, 620], [684, 534]]);
function lift(x, z) {
  let d = Infinity, inside = false;
  COMPOUND.forEach(([a, b], i) => {
    const [c, e] = COMPOUND[(i + 1) % COMPOUND.length], u = c - a, v = e - b, t = Math.min(1, Math.max(0, ((x - a) * u + (z - b) * v) / (u * u + v * v)));
    d = Math.min(d, Math.hypot(x - a - u * t, z - b - v * t)); if (b > z !== e > z && x < a + (z - b) / v * u) inside = !inside;
  });
  const t = inside ? 1 : Math.min(1, Math.max(0, 1 - (d - 2) / 6.5)); return RISE * t * t * (3 - 2 * t);
}
function slope(to) {
  const xs = COMPOUND.map(p => p[0]), zs = COMPOUND.map(p => p[1]), x0 = Math.min(...xs) - 10, z0 = Math.min(...zs) - 10, n = Math.ceil((Math.max(...xs) + 10 - x0) / 1.2), m = Math.ceil((Math.max(...zs) + 10 - z0) / 1.2), v = [], uv = [], ix = [];
  for (let j = 0; j <= m; j++) for (let i = 0; i <= n; i++) { const x = x0 + i * 1.2, z = z0 + j * 1.2; const h = lift(x, z); v.push(x, h ? h + 0.015 : -0.04, z); uv.push(x, -z); } // the rim dips under the flat ground, so no gap shows
  const y = k => v[k * 3 + 1];
  for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const a = j * (n + 1) + i, b = a + 1, c = a + n + 1, d = c + 1; if (Math.max(y(a), y(b), y(c), y(d)) > 0) ix.push(a, c, b, b, c, d); }
  const g = new BufferGeometry(); g.setAttribute('position', new Float32BufferAttribute(v, 3)); g.setAttribute('uv', new Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals();
  add(to, g, M.forecourt).castShadow = false;
}
// The mosque's court, traced from the satellite picture: pink plots with pale lines nested inside, edged in cream and brown kerb stones
function plots(to) {
  const all = [[[700, 288], [768, 488], [515, 568], [486, 470]], [[753, 202], [895, 152], [930, 250], [783, 305]], [[793, 345], [950, 290], [990, 415], [835, 465]], [[938, 75], [1030, 45], [1082, 193], [965, 237]], [[1147, 12], [1270, 55], [1293, 110], [1175, 148]], [[868, 530], [1008, 490], [1040, 610], [903, 660]], [[912, 690], [1062, 640], [1086, 718], [945, 752]], [[1108, 635], [1218, 590], [1247, 668], [1140, 708]], [[1308, 512], [1397, 497], [1387, 630], [1345, 632]], [[568, 652], [790, 562], [863, 755], [640, 830]]]
    .map(p => p.map(([x, y]) => [(x - 1207) * 0.1543, (y - 358) * 0.1543]));
  // Three of them set again from a film taken straight above the mosque, in metres east and south of its middle
  const c = Math.cos(0.337), n = Math.sin(0.337), set = p => p.map(([e, s]) => [e * c + s * n, s * c - e * n]);
  all[3] = set([[-24.7, -57], [-9.6, -57], [-9.4, -34.7], [-28.8, -34.7]]); all[4] = set([[7, -60], [29, -46.7], [29.2, -34.9], [7, -34.9]]); all[8] = set([[24.4, 35], [16.9, 48.9], [9.3, 49.8], [9.3, 35]]);
  const line = [], kerb = [[], []];
  for (const p of all) {
    ground(to, M.pink, p, 0.11); const cx = p.reduce((t, q) => t + q[0], 0) / 4, cz = p.reduce((t, q) => t + q[1], 0) / 4;
    const ring = (k, w, put) => p.forEach((a, i) => { const b = p[(i + 1) % 4], f = q => [cx + (q[0] - cx) * k, cz + (q[1] - cz) * k], [A, B] = [f(a), f(b)], l = Math.hypot(B[0] - A[0], B[1] - A[1]); put(A, B, l, Math.atan2(A[1] - B[1], B[0] - A[0]), w); });
    for (const k of [0.86, 0.8, 0.58, 0.5]) ring(k, 0.16, (A, B, l, ry, w) => line.push([(A[0] + B[0]) / 2, 0.118, (A[1] + B[1]) / 2, l + w, 1, w, ry]));
    // An eight-pointed star in the middle
    const r = Math.min(...p.map(q => Math.hypot(q[0] - cx, q[1] - cz))) * 0.2; for (const o of [0, Math.PI / 4]) for (let i = 0; i < 4; i++) { const t = 0.337 + o + i * Math.PI / 2; line.push([cx + Math.sin(t) * r, 0.119, cz + Math.cos(t) * r, r * 2, 1, 0.14, t]); }
    ring(1, 0, (A, B, l, ry) => { const n = Math.round(l / 0.55); for (let i = 0; i < n; i++) { const t = (i + 0.5) / n; kerb[i % 2].push([A[0] + (B[0] - A[0]) * t, 0.17, A[1] + (B[1] - A[1]) * t, l / n, 1, 1, ry]); } });
  }
  many(to, new BoxGeometry(1, 0.012, 1), mat('#ead5c6'), line).castShadow = false;
  many(to, new BoxGeometry(1, 0.2, 0.2), mat('#e6d3a8'), kerb[0]); many(to, new BoxGeometry(1, 0.2, 0.2), mat('#70402f'), kerb[1]);
}
// The wall round the mosque, from street pictures: long stone panels, square pillars with a lantern and iron grilles between, two red courses low down, then a hedge and a railing on a brick-red plinth
function boundary(to, runs, clear) {
  const sand = new MeshStandardMaterial({ roughness: 0.85, map: painted(512, 512, (c, w, h) => { c.fillStyle = '#9c7a4c'; c.fillRect(0, 0, w, h); for (let j = 0; j < 8; j++) for (let i = -1; i < 5; i++) { c.fillStyle = ['#cba873', '#c5a16b', '#d0ae7a', '#c8a56f'][(i * 3 + j * 5 + 20) % 4]; c.fillRect(i * 128 + (j % 2) * 64 + 1.5, j * 64 + 1.5, 125, 61); } }) });
  const grille = new MeshStandardMaterial({ transparent: true, alphaTest: 0.4, side: DoubleSide, roughness: 0.5, map: painted(256, 256, (c, w) => { c.strokeStyle = '#6d6a66'; c.lineWidth = 12; c.strokeRect(6, 6, w - 12, w - 12); c.lineWidth = 9; const l = (...v) => { c.beginPath(); c.moveTo(v[0], v[1]); for (let i = 2; i < v.length; i += 2) c.lineTo(v[i], v[i + 1]); c.stroke(); }; l(128, 0, 128, 256); l(0, 128, 256, 128); l(0, 0, 256, 256); l(256, 0, 0, 256); l(128, 40, 216, 128, 128, 216, 40, 128, 128, 40); c.strokeRect(66, 66, 124, 124); c.lineWidth = 12; c.beginPath(); c.arc(128, 128, 14, 0, 7); c.stroke(); }) });
  const panel = [], cap = [], red = [], base = [], iron = [], pillar = [], slit = [], top = [], lamp = [], hedge = [], plinth = [], rail = [];
  for (const pts of runs) pts.forEach((b, i) => {
    if (!i) return; const a = pts[i - 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]), ry = Math.atan2(a[1] - b[1], b[0] - a[0]), c = Math.cos(ry), n = Math.sin(ry), units = Math.max(1, Math.round(l / 8.2)), U = l / units;
    // u runs along the wall, v into the court
    const put = (list, u, v, y, w, h, d) => { const x = a[0] + c * u + n * v, z = a[1] - n * u + c * v; if (clear(x, z)) list.push([x, y + h / 2, z, w, h, d, ry]); };
    for (let k = 0; k < units; k++) {
      const o = k * U, p = U - 0.7 - 3.1, v = 1.7;
      put(pillar, o + 0.35, v, 0, 0.7, 2.75, 0.6); put(slit, o + 0.35, v - 0.31, 0.75, 0.16, 1.8, 0.03); put(top, o + 0.35, v, 2.75, 0.86, 0.13, 0.76); put(lamp, o + 0.35, v, 2.88, 1, 1, 1);
      for (const [e, w] of [[1.475, 1.55], [U - 0.775, 1.55]]) { put(base, o + e, v, 0, w, 0.62, 0.3); put(red, o + e, v, 0.62, w, 0.5, 0.31); put(iron, o + e, v, 1.12, w, 1.42, 1); }
      put(panel, o + 2.25 + p / 2, v, 0, p, 2.62, 0.36); put(cap, o + 2.25 + p / 2, v, 2.62, p + 0.14, 0.12, 0.5); for (const y of [0.62, 0.95]) put(red, o + 2.25 + p / 2, v, y, p + 0.01, 0.17, 0.38);
      for (let q = 0; q < 3; q++) { const e = o + (q + 0.5) * U / 3, w = U / 3; put(hedge, e, 0.75, 0, w, 1.05, 0.85); put(plinth, e, 0, 0, w, 0.48, 0.3); for (const y of [0.6, 1.2]) put(rail, e, 0, y, w, 0.04, 0.04); const m = Math.round(w / 0.16); for (let j = 0; j < m; j++) put(rail, e + ((j + 0.5) / m - 0.5) * w, 0, 0.47, 0.022, 0.8, 0.022); }
    }
  });
  const one = new BoxGeometry(1, 1, 1), run = (m, list) => many(to, one, m, list);
  run(sand, [...panel, ...base, ...pillar]); run(mat('#8a4434'), red); run(M.brick, [...cap, ...top]); run(mat('#7d3f30'), slit); run(mat('#7d4034'), plinth); run(M.iron, rail); run(M.hedge, hedge);
  many(to, new PlaneGeometry(1, 1), grille, iron).castShadow = false;
  const at1 = (geo, y, m) => many(to, geo.translate(0, y - 0.5, 0), m, lamp);
  at1(new CylinderGeometry(0.17, 0.1, 0.42, 6), 0.42, mat('#4a433b', { roughness: 0.4 })); at1(new ConeGeometry(0.21, 0.3, 6), 0.78, M.dark); at1(new CylinderGeometry(0.03, 0.09, 0.22, 8), 0.11, M.dark); at1(new SphereGeometry(0.035, 8, 6), 0.96, M.dark);
}
// A wash house in the court: cut stone, tall narrow windows down both sides, and a porch of striped arches across one end
function washHouse(to, p, men, women) {
  const h = 4.9, q = p.map(a => at(...a, h)), l = Math.hypot(q[1][0] - q[0][0], q[1][1] - q[0][1]), k = 3 / l, mix = (a, b) => [b[0] + (a[0] - b[0]) * k, b[1] + (a[1] - b[1]) * k], e1 = mix(q[0], q[1]), e2 = mix(q[3], q[2]);
  block(to, ashlar(), M.slab, [q[0], e1, e2, q[3]], h - 0.06); block(to, M.cream, M.slab, q, 0.12, h - 0.12); ground(to, M.pink, q, 0.14);
  const arched = (A, B, list, spring) => { const [g, L] = facing(to, A, B), s = new Shape(); s.moveTo(0, 0); s.lineTo(L, 0); s.lineTo(L, h); s.lineTo(0, h); s.closePath(); s.holes = list(L).map(([x, r]) => roundDoor(x, r, spring)); add(g, extrude(s, 0.36), ashlar(), 0, 0, -0.36); for (const [x, r] of list(L)) striped(g, x, 0.02, r, spring, r > 0.9 ? 0.34 : 0.27, 7, 0, false, M.trim); return [g, L]; };
  const [g, L] = arched(q[2], q[1], women ? w => row(7, i => [w / 2 + (i - 3) * 1.95, 0.72]) : w => { const r = w / 5 * 0.345; return row(5, i => [(i + 0.5) * w / 5, r]); }, women ? 2 : 2.15);
  if (women) { box(g, mat('#9a8671'), L - 0.8, h - 0.4, 0.1, L / 2, 0.1, -2.94); box(g, M.slot, 1.1, 2.3, 0.1, L / 2, 0.14, -2.88); } // the shaded back of the porch, with its door behind the middle arch
  if (men || women) { flat(g, 4.2, 0.62, label(men ? 'مكان الوضوء للرجال' : 'مكان الوضوء للنساء', '700 112px "Geeza Pro","Noto Naskh Arabic",serif', '#2a211c', 1024, 160), L / 2, 4.28, 0.05); flat(g, 3.4, 0.5, label(men ? 'MEN ABLUTION' : 'WOMEN ABLUTION', '700 110px "Instrument Sans",sans-serif', '#2a211c', 1024, 150), L / 2, 3.72, 0.05); }
  arched(q[1], e1, w => [[w / 2, 1]], 2.35); arched(e2, q[2], w => [[w / 2, 1]], 2.35);
  const frame = mat('#8d6f55');
  for (const [A, B] of [[e1, q[0]], [q[3], e2]]) { const [f, W] = facing(to, A, B), n = Math.floor((W - 1) / 1.75); for (let i = 0; i < n; i++) { const x = W / 2 + (i - (n - 1) / 2) * 1.75; box(f, frame, 0.74, 2.2, 0.05, x, 1.95, 0); box(f, M.glass, 0.5, 2.05, 0.04, x, 2.02, 0.02); box(f, frame, 0.84, 0.12, 0.14, x, 4.12, 0.02); } }
  q.forEach((a, i) => { const b = q[(i + 1) % 4], w = Math.hypot(b[0] - a[0], b[1] - a[1]), ry = Math.atan2(a[1] - b[1], b[0] - a[0]); for (const [y, t, d] of [[0, 0.14, 0.36], [0.14, 0.16, 0.56], [0.3, 0.12, 0.74]]) box(to, M.brick, w + d, t, d, (a[0] + b[0]) / 2, h + y, (a[1] + b[1]) / 2, ry); });
}
// The women's hall. Its size is from the satellite picture; the order of its parts is from the architects' floor plans (Madandola, Kahera and Boussaa, 2026);
// the stone, the bands and the tall stair windows are from Adunni12's photograph of its south-east corner. The look of the other windows is a guess.
function womensHall(to) {
  const H = 7.5, [nw, ne, se, sw] = [[-56, 673], [10, 650], [49, 760], [-17, 783]].map(a => at(...a, H)), [g, L] = facing(to, se, ne), W = Math.hypot(sw[0] - se[0], sw[1] - se[1]), OUT = 1.3, IN = 2.2, PLAN = 868;
  const stone = colour => { const m = ashlar().clone(); m.color.set(colour); return skin(m, 'stone'); }, low = stone('#f1ddcf'), high = stone('#dcc5b0'), pale = stone('#fbf4ea'), grey = mat('#a79c8e'), frame = mat('#96583a', { roughness: 0.7 }), jamb = mat('#5d3826', { roughness: 0.7 });
  // x runs north from the stair corner, z out to the court
  const solid = (m, x0, x1, z0, z1, y0, y1) => { const q = new Shape(); q.moveTo(0, 0); q.lineTo(x1 - x0, 0); q.lineTo(x1 - x0, y1 - y0); q.lineTo(0, y1 - y0); q.closePath(); return add(g, extrude(q, z1 - z0), m, x0, y0, z0); };
  const u = p => L * (1 - (p - 1024) / PLAN), stair = u(1795), shelf = [u(1325), u(1142)], foot = 5.6;
  solid(low, IN, L, -W, -IN, 0, 3.6); solid(low, 0, stair, -foot, OUT, 0, 3.6); solid(low, ...shelf, -IN, OUT, 0, 3.6); solid(low, shelf[1], L, -IN, 0, 0, 3.6);
  for (const [m, y0, y1, e] of [[grey, 3.6, 4.05, 0.02], [high, 4.05, 6.95, 0], [pale, 6.95, H, 0.02]]) { solid(m, -e, L + e, -W - e, e, y0, y1); for (const [a, b] of [[0, stair], shelf]) solid(m, a - e, b + e, 0, OUT + e, y0, y1); }
  for (const [a, b, c, d] of [[0, L, -W, 0], [0, stair, 0, OUT], [...shelf, 0, OUT]]) box(g, M.tealRoof, b - a, 0.06, d - c, (a + b) / 2, H, (c + d) / 2);
  const rim = [[0, OUT], [stair, OUT], [stair, 0], [shelf[0], 0], [shelf[0], OUT], [shelf[1], OUT], [shelf[1], 0], [L, 0], [L, -W], [0, -W]];
  rim.forEach((a, i) => { const b = rim[(i + 1) % rim.length], w = Math.abs(b[0] - a[0]), d = Math.abs(b[1] - a[1]); for (const [y, t, k] of [[0, 0.16, 0.36], [0.16, 0.18, 0.62], [0.34, 0.14, 0.86]]) box(g, M.brick, w + k, t, d + k, (a[0] + b[0]) / 2, H + y, (a[1] + b[1]) / 2); });
  // Verandas under the upper floor, on square posts: ten on the court side, five at the south end
  solid(M.pink, 0, shelf[0], -W, 0, 0.02, 0.16); for (let i = 1; i <= 10; i++) box(g, M.cream, 0.36, 3.5, 0.36, stair + (shelf[0] - stair) * i / 11, 0.1, -0.2); for (let i = 0; i < 5; i++) box(g, M.cream, 0.36, 3.5, 0.36, 0.2, 0.1, -W + 0.2 + (W - foot) * i / 5);
  const one = (f, x, y, w, t, z = 0) => { box(f, frame, w + 0.36, t + 0.36, 0.1, x, y - 0.18, z + 0.02); box(f, frame, w + 0.62, 0.16, 0.2, x, y + t + 0.1, z + 0.05); box(f, M.glass, w, t, 0.06, x, y, z + 0.06); box(f, M.slot, 0.05, t, 0.05, x, y, z + 0.09); };
  const door = (f, x, z) => { box(f, jamb, 1.9, 2.5, 0.1, x, 0.1, z + 0.02); box(f, M.wood, 1.6, 2.35, 0.06, x, 0.1, z + 0.06); box(f, M.slot, 0.03, 2.35, 0.04, x, 0.1, z + 0.09); };
  for (let i = 0; i < 7; i++) { const x = stair + (shelf[0] - stair) * (i + 0.5) / 7; if (i === 3) door(g, x, -IN); else one(g, x, 1, 1.3, 1.6, -IN); if (i < 6) one(g, stair + (shelf[0] - stair) * (i + 0.5) / 6, 4.75, 1.3, 1.4); }
  // The stair windows: one tall slit to each floor
  for (const [y, t] of [[0.4, 3.05], [4.35, 2.4]]) { box(g, jamb, 0.74, t + 0.1, 0.08, stair / 2, y - 0.05, OUT); box(g, M.glass, 0.5, t, 0.06, stair / 2, y, OUT + 0.02); for (let i = 0; i <= 4; i++) box(g, M.greyRoof, 0.5, 0.05, 0.05, stair / 2, y + (t - 0.05) * i / 4, OUT + 0.04); }
  { const [f] = facing(to, sw, se); for (const v of [887, 832, 773, 715]) one(f, W * (918 - v) / 323, 4.75, 1.2, 1.4); door(f, W - foot - 1.4, -IN); }
  { const [f] = facing(to, ne, nw); for (const v of [715, 773, 832, 887]) one(f, W * (v - 595) / 323, 4.75, 1.2, 1.4); }
  { const [f, D] = facing(to, nw, sw), n = p => D * (p - 1024) / PLAN; for (const p of [1250, 1335, 1420, 1505, 1590, 1675]) one(f, n(p), 1, 1.3, 1.6); for (const p of [1169, 1253, 1337, 1421, 1505, 1589, 1672, 1757, 1851]) one(f, n(p), 4.75, 1.3, 1.4);
    for (const p of [1166, 1759]) { for (const k of [-1, 1]) box(f, low, 0.25, 3.2, 2.7, n(p) + k * 1.0, 0, 1.35); box(f, M.cream, 2.3, 0.22, 2.8, n(p), 3.2, 1.4); box(f, M.brick, 2.5, 0.18, 3, n(p), 3.42, 1.4); door(f, n(p), 0); for (let i = 0; i < 2; i++) box(f, M.pink, 1.75, 0.16, 0.35, n(p), i * 0.16, 2.85 - i * 0.35); } }
}
// The mosque's Administrative Block beside Sheikh Alimi Gate, from a film of 2026: two floors of brown windows, a patterned frieze, and a small guard house at its north end
function adminBlock(to) {
  const h = 7.2, [g, L] = facing(to, at(594, 468, h), at(568, 548, h)), frame = mat('#96583a', { roughness: 0.7 }), one = (x, y, w, t) => { box(g, frame, w + 0.36, t + 0.36, 0.1, x, y - 0.18, 0.02); box(g, frame, w + 0.62, 0.16, 0.2, x, y + t + 0.1, 0.05); box(g, M.glass, w, t, 0.06, x, y, 0.06); box(g, M.slot, 0.05, t, 0.05, x, y, 0.09); };
  for (const [u, w] of [[0.1, 1.5], [0.28, 1.5], [0.56, 1.05], [0.67, 1.05], [0.93, 1.05]]) { one(u * L, 4.5, w, 1.35); if (u < 0.9) one(u * L, 1.15, w, 1.35); }
  box(g, M.brick, L, 0.22, 0.1, L / 2, 3.55, 0.02);
  flat(g, L, 0.42, new MeshStandardMaterial({ roughness: 0.85, map: painted(64, 64, (c, w) => { c.fillStyle = '#e3c25f'; c.fillRect(0, 0, w, w); c.strokeStyle = '#f4ead0'; c.lineWidth = 9; c.beginPath(); c.moveTo(0, 12); c.lineTo(32, 48); c.lineTo(64, 12); c.stroke(); c.fillStyle = '#f4ead0'; c.fillRect(0, 54, w, 10); }, [Math.round(L / 0.42), 1]) }), L / 2, 6.98, 0.03);
  flat(g, 2.5, 0.28, label('مبنى الإدارة', '700 112px "Geeza Pro","Noto Naskh Arabic",serif', '#23201d', 1024, 150), L * 0.42, 6.5, 0.04); flat(g, 2.5, 0.22, label('ADMINISTRATIVE BLOCK', '800 84px "Instrument Sans",sans-serif', '#23201d', 1024, 110), L * 0.42, 6.22, 0.04);
  // Hedge behind a low iron fence and a red and cream kerb, open at the porch
  const end = L * 0.74, n = Math.round(end / 0.3); many(g, new BoxGeometry(0.04, 1, 0.04), M.dark, row(n, i => [i * end / n, 0.62, 2.5])); for (const y of [0.35, 1]) box(g, M.dark, end, 0.04, 0.04, end / 2, y, 2.5); for (let i = 0, c = Math.round(end / 0.9); i < c; i++) box(g, i % 2 ? M.cream : M.brick, end / c * 0.99, 0.2, 0.2, (i + 0.5) * end / c, 0.04, 2.68);
  bushes(g, row(Math.round(end / 0.9), i => [0.5 + i * 0.9, 0.45, 1.75, 0.5 + (i * 7 % 4) * 0.04]));
  // Porch on two posts over the door
  const x = L * 0.84; box(g, M.cream, 3, 0.4, 1.7, x, 3.05, 0.85); box(g, M.brick, 3.3, 0.2, 2, x, 3.45, 0.85); for (const e of [-1.2, 0.5, 1.2]) box(g, M.cream, 0.32, 3.05, 0.32, x + e, 0, 1.45); box(g, M.slot, 1.1, 2.3, 0.05, x + 0.3, 0.1, 0.03); box(g, M.pink, 3.4, 0.14, 2, x, 0, 1);
  { const b = new Group(); b.position.set(-3.4, 0, -2.2); g.add(b); const p = new Shape(); p.moveTo(-2, 0); p.lineTo(2, 0); p.lineTo(2, 3.5); p.lineTo(-2, 3.5); p.closePath(); add(b, extrude(p, 3.2), ashlar(), 0, 0, -1.6); for (const [o, y] of [[0.15, 3.45], [0.4, 3.6]]) box(b, M.brick, 4 + o * 2, 0.17, 3.2 + o * 2, 0, y, 0); add(b, new ShapeGeometry(new Shape(roundDoor(0.9, 0.5, 2.1).getPoints())), M.slot, 0, 0, 1.63); box(b, frame, 1.25, 1.6, 0.08, -0.8, 1.1, 1.62); box(b, M.glass, 0.95, 1.3, 0.06, -0.8, 1.25, 1.66); }
}
function setting(scene) {
  const g = ground(scene, M.ground, row(48, i => [Math.cos(i / 24 * Math.PI) * 780, Math.sin(i / 24 * Math.PI) * 780]).reverse(), -0.06); g.castShadow = false;
  ground(scene, M.forecourt, px(YARD), 0);
  ROADS.forEach((r, i) => strip(scene, M.road, px(r), i < 2 ? 15 : i < 4 ? 11 : 6, 0.02 + i * 0.002));
  for (const r of ROADS.slice(0, 2)) strip(scene, M.path, px(r), 0.9, 0.06);
  // The road between mosque and palace
  strip(scene, M.road, px(SQUARE), 11, 0.03); ground(scene, M.earth, ragged(FIELD), 0.035); ground(scene, M.forecourt, ragged([[556, 700], [628, 690], [606, 780], [640, 900], [585, 860], [520, 772]]), 0.028);
  // The mosque's plot: paving, lawns, boundary wall with its black and white kerb
  ground(scene, M.court, px(PLOT), 0.08);
  plots(scene);
  const gates = px([[484, 733], [571, 565], [367, 389], [166, 478], [158, 466], [24, 599], [14, 585], [8, 808], [367, 378], [364, 352]]), clear = (x, z) => gates.every(([a, b]) => Math.hypot(a - x, b - z) > 9.4);
  const verge = px([[-130, 697], [-9, 598], [324, 332]]), east = px([[398, 342], [616, 429]]);
  ground(scene, M.court, px([[0, 612], [335, 346], [328, 337], [-5, 603]]), 0.08); ground(scene, M.court, px([[395, 352], [612, 438], [615, 433], [397, 346]]), 0.08);
  for (const l of [verge, east]) strip(scene, M.concrete, l.map(([x, z]) => [x - (l === verge ? 1.4 : -0.6), z - 1.9]), 3, 0.05);
  boundary(scene, [verge, east, px([...PLOT.slice(6), PLOT[0]])], clear);
  const kerb = new CatmullRomCurve3(px([[612, 470], [590, 600], [558, 730], [480, 758], [330, 792], [160, 828]]).map(p => new Vector3(p[0], 0, p[1]))).getSpacedPoints(190), k = many(scene, new BoxGeometry(0.98, 0.2, 0.22), mat('#ffffff'), kerb.slice(1).map((p, i) => [(p.x + kerb[i].x) / 2, 0.12, (p.z + kerb[i].z) / 2, 1, 1, 1, Math.atan2(kerb[i].z - p.z, p.x - kerb[i].x)])), c = new Color();
  for (let i = 0; i < 190; i++) k.setColorAt(i, c.set(i % 2 ? '#22211f' : '#f0efec'));
  // Ablution houses, offices, fountain and the checkered awning
  washHouse(scene, [[205, 444], [262, 396], [284, 420], [228, 468]], true); washHouse(scene, [[60, 564], [122, 514], [140, 540], [82, 588]]); washHouse(scene, [[52, 822], [52, 788], [130, 788], [130, 822]], false, true); womensHall(scene);
  for (const [p, h] of [[[[568, 548], [594, 468], [606, 472], [584, 552]], 7.2], [[[-48, 651], [1, 625], [10, 650], [-48, 671]], 4.2]]) { const q = p.map(a => at(...a, h)); block(scene, ashlar(), h > 7.3 ? M.tealRoof : M.slab, q, h); q.forEach((a, i) => { const b = q[(i + 1) % q.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]), ry = Math.atan2(a[1] - b[1], b[0] - a[0]); box(scene, M.brick, L + 0.5, 0.35, 0.5, (a[0] + b[0]) / 2, h, (a[1] + b[1]) / 2, ry); }); }
  adminBlock(scene);
  for (const [a, b] of [[-40, 690], [-2, 672], [3, 700], [30, 740]]) { const [x, z] = at(a, b, 7.9); box(scene, M.plainWhite, 1, 0.75, 0.42, x, 7.5, z, 0.34); const o = add(scene, new CylinderGeometry(0.26, 0.26, 0.03, 16).rotateX(Math.PI / 2), M.dark, x - 0.08 + 0.07, 7.9, z + 0.22, 0.34); o.castShadow = false; } // cooling units on the women's hall
  // The generator house at the plot's west corner, and the three-sided room against Sheikh Alimi Gate
  for (const [q, h, lip] of [[[[-151.6, 48.5], [-135.7, 58.4], [-142.3, 68.7], [-157.6, 58.5]], 4, M.brick], [[[550, 588], [574, 594], [563, 628]].map(a => at(...a, 3.6)), 3.6, M.cream]]) { block(scene, ashlar(), M.slab, q, h); q.forEach((a, i) => { const b = q[(i + 1) % q.length]; box(scene, lip, Math.hypot(b[0] - a[0], b[1] - a[1]) + 0.2, 0.4, 0.35, (a[0] + b[0]) / 2, h - 0.05, (a[1] + b[1]) / 2, Math.atan2(a[1] - b[1], b[0] - a[0])); }); }
  // The big screen that stands behind the wall by Gate 6
  { const [g, L] = facing(scene, [-27, -54.5], [-33.3, -51.9]); box(g, M.slot, L, 4.2, 0.35, L / 2, 3.6, 0); box(g, mat('#1b1c20', { roughness: 0.45 }), L - 0.12, 4.08, 0.02, L / 2, 3.66, 0.19); for (const x of [0.8, L / 2, L - 0.8]) box(g, M.greyRoof, 0.25, 3.6, 0.25, x, 0, 0); }
  for (const [fx, fz, big] of [[...at(228, 645, 1.5), 1], [...at(57, 704, 1.5), 0.78]]) {
    // Curved granite steps between four piers, round an eight-sided slatted cone
    const g = new Group(); g.position.set(fx, 0, fz); g.scale.setScalar(big); g.rotation.y = 0.337; scene.add(g); const slats = mat('#ffffff', { map: painted(512, 32, (c, w, h) => { c.fillStyle = '#6e6a70'; c.fillRect(0, 0, w, h); c.fillStyle = '#4a474d'; for (let i = 0; i < 64; i++) c.fillRect(i * 8, 0, 1.6, h); }) });
    const turn = (m, r0, r1, h, y, n = 40) => add(g, new CylinderGeometry(r1, r0, h, n).rotateY(Math.PI / n), m, 0, y + h / 2, 0);
    turn(M.pink, 5, 5, 0.12, 0.02); turn(M.granite, 3.9, 3.9, 0.72, 0.1); turn(M.granite, 3.35, 3.35, 1.25, 0.1); turn(M.slot, 3.05, 3.05, 0.03, 1.33); turn(M.greyRoof, 2.35, 2.35, 0.42, 1.2, 8); turn(slats, 2.4, 1, 0.62, 1.62, 8); turn(M.greyRoof, 0.85, 0.85, 0.34, 2.24, 24);
    for (let i = 0; i < 4; i++) { const q = new Group(); q.rotation.y = Math.PI / 4 + i * Math.PI / 2; g.add(q); box(q, M.granite, 0.5, 1.5, 1.35, 0, 0.1, 3.55); }
  }
  // The awning: seven bays by four, less two by two at its south-west corner, in brown and cream cloth
  { const cell = (i, j) => at(98 + i * 15.57 + j * 8.75, 714 - i * 5.57 + j * 24.25, 3.5), on = (i, j) => i >= 0 && j >= 0 && i < 7 && j < 4 && !(i < 2 && j > 1), cap = new ConeGeometry(Math.SQRT1_2, 1, 4, 1, true).rotateY(Math.PI / 4), all = row(28, n => [n % 7, Math.floor(n / 7)]).filter(q => on(...q));
    for (const [k, m] of [[0, '#8c7068'], [1, '#e9e3d8']]) many(scene, cap, mat(m, { side: DoubleSide }), all.filter(([i, j]) => (i + j) % 2 === k).map(([i, j]) => { const [x, z] = cell(i + 0.5, j + 0.5); return [x, 3.85, z, 4.9, 0.9, 7.6, 0.345]; }));
    many(scene, new CylinderGeometry(0.06, 0.06, 3.4), M.slot, row(40, n => [n % 8, Math.floor(n / 8)]).filter(([i, j]) => on(i, j) || on(i - 1, j) || on(i, j - 1) || on(i - 1, j - 1)).map(q => { const [x, z] = cell(...q); return [x, 1.7, z]; })); }
  // The gates
  const face = 0.337; [[484, 741, face - 0.1, 'باب الشيخ ذو القرنين الغمبري', 'SHEIKH SULU GAMBARI GATE', 2], [571.1, 574.9, 1.309, 'باب الشيخ عالم', 'SHEIKH ALIMI GATE', 1], [367, 397, 0.05, 'باب الدكتور أبوبكر سركي', 'DR. ABUBAKAR SARAKI GATE', 6], [168, 487, 0.7, 'باب الشيخ آدم عبد الله الإلوري', 'SHEIKH ADAM ABDULLAHI AL-ILORY GATE', 5], [24, 608, 0.7, 'باب الشيخ محمد كمال الدين', 'SHEIKH MOHAMMAD KAMALDEEN GATE', 4], [8, 815, Math.PI / 2, '', '', 3]].forEach(([a, b, ...q]) => mosqueGate(scene, at(a, b, 7), ...q));
  kofar(scene, at(126, 862, 8.6), Math.PI / 2, 'KOFAR SHEIKH ALIMI'); kofar(scene, at(656, 508, 8), -0.28, 'KOFAR SHEIKH ABDULSALAMI'); shitta(scene); lane(scene); lanePast(scene);
  palms(scene, [[180, 498, 6], [240, 542, 6], [270, 522, 5.5], [288, 462, 6], [330, 500, 5], [350, 494, 5], [322, 562, 6.5], [350, 662, 6], [342, 692, 5.5], [332, 720, 5.5], [402, 694, 5], [420, 688, 5.5], [382, 745, 6], [490, 418, 6], [522, 488, 5], [520, 466, 5], [70, 754, 7], [160, 664, 5.5], [535, 672, 5], [505, 678, 4.5], [305, 618, 4.5]].map(([a, b, h]) => [...at(a, b, 4), h]));
  trees(scene, [[300, 392, 4, 4], [318, 400, 4.6, 4], [240, 496, 3.2, 2.6], [210, 486, 2, 2], [268, 576, 2.8, 2.6], [332, 458, 1.8, 2], [440, 420, 2.2, 2.2], [466, 406, 2.2, 2.2], [405, 388, 2.2, 2.2], [425, 722, 3.8, 3.2], [280, 718, 2.2, 2.2], [304, 680, 1.9, 2], [258, 664, 1.9, 2], [137, 608, 1.8, 2], [38, 650, 2.6, 2.4], [42, 672, 2.4, 2.4], [300, 764, 2, 2], [215, 608, 2, 1.6], [240, 692, 1.8, 1.8], [525, 672, 1.5, 1.8]].map(([a, b, r, h]) => [...at(a, b, 3), r, h]), 3);
  for (const [a, b, l, r] of [[208, 590, 14, 1.35], [152, 663, 12, -0.3], [105, 690, 11, -0.3], [248, 712, 12, 1.2], [268, 766, 5, 1.4], [265, 632, 5, -0.3], [308, 618, 7, -0.3], [385, 432, 13, 1.35]]) { const [x, z] = at(a, b, 1); const g = new Group(), n = Math.round(l / 1.1); g.position.set(x, 0, z); g.rotation.y = -r - 0.05; scene.add(g);
    const o = box(g, M.hedge, l, 1.1, 1.7, 0, 0.08, 0), u = o.geometry.attributes.uv; for (let i = 0; i < u.count; i++) u.setX(i, u.getX(i) * (i < 8 ? 0.6 : l / 2.4));
    const top = many(g, leafShell(), M.leaves, row(Math.round(l / 0.55) * 3, i => [(Math.floor(i / 3) + 0.5) * 0.55 - l / 2, 1.1, (i % 3 - 1) * 0.6, 0.42, 0.2, 0.42, i])); const tint = new Color(); for (let i = 0; i < top.count; i++) top.setColorAt(i, tint.set(['#5f9238', '#74a746', '#4f7f30', '#86b552'][i * 7 % 4])); top.userData.web = true; top.castShadow = false;
    for (const k of [0, 1]) many(g, new BoxGeometry(1, 0.2, 0.2), mat(k ? '#d9bf83' : '#633a2c'), row(n * 2, i => [((i % n) + 0.5) * l / n - l / 2, 0.16, i < n ? 1.1 : -1.1, l / n]).filter((_, i) => (i + (i >= n ? 1 : 0)) % 2 === k)); }
  // Solar street lights, as they stand along the road and the court
  const lamps = [[596, 655], [595, 769.5], [541, 770], [470, 780], [420, 796], [360, 808], [300, 818], [240, 826], [560, 860], [598, 880], [345, 636], [280, 640], [240, 640], [360, 480], [455, 700], [500, 690]].map(p => at(...p));
  many(scene, new CylinderGeometry(0.06, 0.09, 6.4, 8), M.greyRoof, lamps.map(([x, z]) => [x, 3.2 + lift(x, z), z])); many(scene, new BoxGeometry(1.5, 0.06, 0.95).rotateX(0.3), M.slot, lamps.map(([x, z], i) => [x, 6.5 + lift(x, z), z, 1, 1, 1, i])); many(scene, new BoxGeometry(0.2, 0.09, 0.8).translate(0, 0, 0.6), M.plainWhite, lamps.map(([x, z], i) => [x, 5.7 + lift(x, z), z, 1, 1, 1, i]));
  grass(scene, [[[500, 962], [512, 950], [525, 962], [538, 985], [522, 1005], [512, 1025], [488, 1058], [470, 1052], [440, 1030], [466, 1032], [488, 1030], [508, 1000], [498, 980]], [[465, 975], [488, 968], [496, 990], [486, 1014], [462, 1012], [452, 994]], [[200, 925], [240, 925], [282, 945], [330, 960], [342, 985], [325, 978], [280, 952], [240, 950], [205, 955]]]);
  trees(scene, [[...at(572, 948, 5), 6, 5], [...at(592, 958, 5), 6.4, 5.6], [...at(584, 975, 5), 4.8, 4.6]]);
  acrossTheField(scene); beere(scene); cars(scene); beyond(scene); town(scene); stables(scene); chalet(scene); yard(scene); tennis(scene);
}
// The red panelled wall, the twin water tank on its steel frame and the yellow house, as photographed from the pillars
function acrossTheField(to) {
  const line = px([[160, 958], [215, 955], [280, 957], [330, 984], [400, 1020], [488, 1064], [520, 1030], [552, 990]]), panels = [], piers = [];
  line.slice(1).forEach((b, i) => { const a = line[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]), ry = Math.atan2(a[1] - b[1], b[0] - a[0]), n = Math.round(L / 3.4); for (let k = 0; k < n; k++) { const at = t => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], [x, z] = at((k + 0.5) / n), [u, v] = at(k / n); panels.push([x, 1.1, z, L / n, 2.2, 0.2, ry]); piers.push([u, 1.15, v, 0.45, 2.3, 0.34, ry]); } });
  many(to, new BoxGeometry(1, 1, 1), mat('#ffffff', { map: grain('#d2bba4', '90,60,50', 40, 0.12) }), panels); many(to, new BoxGeometry(1, 1, 1), mat('#74303a'), piers); many(to, new BoxGeometry(1, 1, 1), mat('#8f4a4a'), panels.map(([x, , z, l, , , ry]) => [x, 2.24, z, l, 0.1, 0.3, ry]));
  many(to, new TorusGeometry(0.24, 0.012, 4, 12), mat('#4a3a34'), panels.flatMap(([x, , z, l, , , ry]) => row(6, i => { const t = ((i + 0.5) / 6 - 0.5) * l; return [x + Math.cos(ry) * t, 2.5, z - Math.sin(ry) * t, 1, 1, 1, ry + (i % 2 ? 1 : 2.1)]; })));
  const [x, z] = at(168, 945), t = new Group(), steel = mat('#8b8d90', { roughness: 0.6 }), legs = [], ties = []; t.position.set(x, 0, z); t.rotation.y = 0.5; to.add(t);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) legs.push([(i - 1.5) * 2.1, 4.6, (j - 1) * 2.2, 0.16, 9.2, 0.16]);
  for (const y of [2.6, 5.2, 7.6]) { for (let j = 0; j < 3; j++) ties.push([0, y, (j - 1) * 2.2, 6.4, 0.12, 0.1]); for (let i = 0; i < 4; i++) ties.push([(i - 1.5) * 2.1, y, 0, 0.1, 0.12, 4.5]); }
  many(t, new BoxGeometry(1, 1, 1), steel, [...legs, ...ties]); box(t, steel, 7.6, 0.25, 5.4, 0, 9.2, 0);
  for (const k of [-1, 1]) { const o = add(t, new CylinderGeometry(1.45, 1.45, 5, 28), mat('#a08d80'), k * 1.65, 10.95, 0); o.rotation.x = Math.PI / 2; }
  const g = new Group(), [a, b] = at(150, 916, 5); g.position.set(a, 0, b); g.rotation.y = -0.25; to.add(g);
  box(g, mat('#d9b24a'), 12, 5.4, 10, 0, 0, 0); for (const k of [-1, 1]) { const o = box(g, M.redRoof, 12.8, 0.12, 5.6, 0, 5.75, k * 2.6); o.rotation.x = k * 0.22; } for (const y of [1.2, 3.6]) for (const k of [-3, 0, 3]) { box(g, M.glass, 1, 1.1, 0.1, k, y, 5); box(g, M.glass, 0.1, 1.1, 1, 6, y, k); }
}
// Beyond the north gate: traders under umbrellas along the road, and Sobi Hill on the horizon
function beyond(to) {
  const line = px([[380, 296], [470, 320], [560, 344], [700, 378], [860, 420]]), curve = new CatmullRomCurve3(line.map(([x, z]) => new Vector3(x, 0, z))), pts = curve.getSpacedPoints(120), n = pts.length * 2, c = new Color();
  const spots = row(n, i => { const p = pts[i >> 1], k = i % 2 ? 0 : 2.3; return [p.x + (rnd() - 0.5) * 1.4, 2.15 + rnd() * 0.4, p.z - 5.2 - k + rnd() * 0.8, 1 + rnd() * 0.35, 0.55, 1 + rnd() * 0.35, rnd() * 3]; });
  const tops = many(to, new ConeGeometry(1.05, 1, 8), mat('#ffffff', { roughness: 0.8 }), spots); for (let i = 0; i < n; i++) tops.setColorAt(i, c.set(['#d9c9b4', '#b98a6a', '#8f97a8', '#c7a6a0', '#e6e1d6', '#4f78a3', '#3f8f78', '#a8533f', '#c9a24e'][Math.floor(rnd() * 9)]));
  many(to, new CylinderGeometry(0.025, 0.025, 2.2, 5), M.greyRoof, spots.map(([x, , z]) => [x, 1.1, z])); many(to, new BoxGeometry(1, 1, 1), M.beigeRoof, spots.filter((_, i) => i % 3).map(([x, , z, , , , a]) => [x, 0.4, z, 1.5, 0.8, 0.8, a]));
  const haze = M.haze = new MeshBasicMaterial({ color: '#a3afb4', fog: false, toneMapped: false }), hill = new Shape(); hill.moveTo(-95, -4); for (const [x, y] of [[-70, 2.5], [-48, 5], [-30, 8], [-14, 14], [0, 17], [12, 15.5], [22, 12], [42, 7], [66, 4], [110, 1.5], [150, -4]]) hill.lineTo(x, y); hill.closePath();
  const o = new Mesh(new ShapeGeometry(hill), haze); o.position.set(-10, 0, -760); to.add(o);
}
function cars(to) {
  const side = pts => { const q = new Shape(); pts.forEach((v, i) => (i ? q.lineTo(...v) : q.moveTo(...v))); q.closePath(); return q; }, soft = (q, d, r) => new ExtrudeGeometry(q, { depth: d - r * 2, bevelThickness: r, bevelSize: r, bevelSegments: 2 }).translate(0, 0, -d / 2 + r);
  const join = list => mergeGeometries(list.map(g => { const q = g.index ? g.toNonIndexed() : g; for (const k of Object.keys(q.attributes)) if (!['position', 'normal', 'uv'].includes(k)) q.deleteAttribute(k); q.clearGroups(); return q; })), cube = (w, h, d, x, y, z) => new BoxGeometry(w, h, d).translate(x, y, z);
  // Nose at +x. The body is cut away over the wheels; the cabin narrows towards the roof, and the panes lie on its sides.
  const shell = new Shape(); shell.moveTo(-2.08, 0.36); for (const x of [-1.32, 1.3]) { shell.lineTo(x - 0.4, 0.3); shell.absarc(x, 0.32, 0.4, Math.PI, 0, true); } shell.lineTo(2.1, 0.34); shell.quadraticCurveTo(2.2, 0.5, 2.12, 0.68); shell.quadraticCurveTo(1.7, 0.84, 1.05, 0.9); shell.lineTo(-1.5, 0.96); shell.quadraticCurveTo(-2.05, 0.97, -2.14, 0.84); shell.quadraticCurveTo(-2.2, 0.55, -2.08, 0.36);
  const base = [[-1.62, 0.93], [1.12, 0.89]], top = [[-0.95, 1.42], [0.3, 1.43]], Wb = 0.78, Wt = 0.58, quads = (list, push = 0) => { const v = [], uv = []; for (const q of list) { const [a, b, c, d] = q.map(p => new Vector3(...p)), n = new Vector3().crossVectors(b.clone().sub(a), c.clone().sub(a)).normalize().multiplyScalar(push); for (const p of [a, b, c, a, c, d]) { v.push(p.x + n.x, p.y + n.y, p.z + n.z); uv.push(0, 0); } } const g = new BufferGeometry(); g.setAttribute('position', new Float32BufferAttribute(v, 3)); g.setAttribute('uv', new Float32BufferAttribute(uv, 2)); g.computeVertexNormals(); return g; };
  const P = (u, v, k) => { const l = [base[0][0] + (base[1][0] - base[0][0]) * u, base[0][1] + (base[1][1] - base[0][1]) * u], t = [top[0][0] + (top[1][0] - top[0][0]) * u, top[0][1] + (top[1][1] - top[0][1]) * u]; return [l[0] + (t[0] - l[0]) * v, l[1] + (t[1] - l[1]) * v, k * (Wb + (Wt - Wb) * v)]; };
  const face = (u0, u1, v0, v1, k) => k > 0 ? [P(u0, v0, 1), P(u1, v0, 1), P(u1, v1, 1), P(u0, v1, 1)] : [P(u1, v0, -1), P(u0, v0, -1), P(u0, v1, -1), P(u1, v1, -1)], end = (u, a, b) => { const q = v => { const [x, y, z] = P(u, v, 1); return [[x, y, z * 0.9], [x, y, -z * 0.9]]; }, [A, B] = q(a), [C, D] = q(b); return u ? [A, B, D, C] : [B, A, C, D]; };
  const body = join([new ExtrudeGeometry(shell, { depth: 1.5, bevelThickness: 0.12, bevelSize: 0.05, bevelSegments: 3, curveSegments: 8 }).translate(0, 0, -0.75), quads([face(0, 1, 0, 1, 1), face(0, 1, 0, 1, -1), [P(1, 0, 1), P(1, 0, -1), P(1, 1, -1), P(1, 1, 1)], [P(0, 0, -1), P(0, 0, 1), P(0, 1, 1), P(0, 1, -1)]]), cube(1.3, 0.05, 1.18, -0.325, 1.43, 0), ...[-1, 1].map(k => cube(0.16, 0.12, 0.2, 0.82, 0.98, k * 0.94)), soft(side([[2.06, 0.27], [2.22, 0.3], [2.26, 0.5], [2.1, 0.54]]), 1.66, 0.03), soft(side([[-2.06, 0.28], [-2.2, 0.3], [-2.27, 0.52], [-2.1, 0.57]]), 1.66, 0.03)]);
  const glass = quads([...[-1, 1].flatMap(k => [face(0.13, 0.46, 0.1, 0.9, k), face(0.5, 0.86, 0.1, 0.9, k)]), end(1, 0.08, 0.92), end(0, 0.12, 0.9)], 0.012);
  const trim = join([quads([...[-1, 1].flatMap(k => [face(0.1, 0.48, 0.05, 0.95, k), face(0.485, 0.9, 0.05, 0.95, k)]), end(1, 0.03, 0.97), end(0, 0.06, 0.95)], 0.006), cube(0.02, 0.012, 1.34, -2.2, 0.82, 0), cube(0.012, 0.22, 0.012, -2.2, 0.71, 0.68), cube(0.012, 0.22, 0.012, -2.2, 0.71, -0.68), cube(0.05, 0.1, 1.1, 2.25, 0.4, 0), new CylinderGeometry(0.03, 0.03, 0.14, 8).rotateZ(Math.PI / 2).translate(-2.2, 0.27, 0.5), ...[-1, 1].flatMap(k => [cube(0.012, 0.5, 0.01, -0.38, 0.66, k * 0.872), cube(0.012, 0.5, 0.01, 0.72, 0.64, k * 0.872), cube(1.75, 0.07, 0.03, 0, 0.36, k * 0.87), cube(0.14, 0.025, 0.02, -0.22, 0.78, k * 0.875), cube(0.14, 0.025, 0.02, 0.86, 0.76, k * 0.875)]), cube(0.06, 0.12, 1.5, 2.14, 0.42, 0), cube(0.06, 0.12, 1.5, -2.13, 0.46, 0), cube(0.04, 0.13, 0.7, 2.15, 0.62, 0), ...[-1.32, 1.3].flatMap(x => [-1, 1].map(k => new CylinderGeometry(0.32, 0.32, 0.2, 22).rotateX(Math.PI / 2).translate(x, 0.32, k * 0.76)))]);
  const rims = join([-1.32, 1.3].flatMap(x => [-1, 1].flatMap(k => [new TorusGeometry(0.2, 0.025, 6, 20).translate(x, 0.32, k * 0.862), new CylinderGeometry(0.05, 0.05, 0.02, 10).rotateX(Math.PI / 2).translate(x, 0.32, k * 0.868), ...row(5, i => cube(0.36, 0.045, 0.015, 0, 0, 0).rotateZ(i * Math.PI / 5).translate(x, 0.32, k * 0.862))])));
  const wheel = new CylinderGeometry(0.31, 0.31, 1.76, 14).rotateX(Math.PI / 2);
  const spots = [];
  // Nose-in under the right wing, a few by the left one, rows on the open ground, some on the roads
  for (const [a, b, r] of [[616, 830, -0.36], [621, 839, -0.36], [626, 848, -0.36], [630, 857, -0.36], [634, 866, -0.36], [638, 875, -0.36], [606, 755, 0.18], [607, 744, 0.18]]) { const [x, z] = at(a, b); spots.push([x, z, r + 0.05]); }
  for (let i = 0; i < 6; i++) { spots.push([...at(268 + i * 12, 858 + i * 4), 1.25]); if (i < 5) spots.push([...at(162 + i * 15, 876 + (i % 2) * 8, 0), 1.4]); if (i < 3) spots.push([...at(525 + i * 5, 910 + i * 14), 0.6]); }
  for (const [a, b, r] of [[585, 880, 0.7], [570, 888, 0.7], [558, 896, 0.7], [165, 831, 0.1], [620, 560, 1.3]]) spots.push([...at(a, b), r]);
  for (let i = 0; i < 26; i++) { const q = ROADS[i % 3 === 2 ? 1 : 0], j = 1 + Math.floor(rnd() * (q.length - 2)), t = rnd(), [a, b] = at(...q[j]), [c, d] = at(...q[j + 1]), L = Math.hypot(c - a, d - b), k = rnd() > 0.5 ? 3.6 : -3.6; spots.push([a + (c - a) * t - (d - b) / L * k, b + (d - b) * t + (c - a) / L * k, Math.atan2(b - d, c - a)]); }
  // In the villa's yard: a silver and a black car, the long blue limousine, and four more by the Gwandu house
  const extra = [[1046, 1128, 0.95, 1, '#a9adab'], [1031, 1117, -2.19, 1.06, '#15181f'], [1003, 1096, -2.19, 1.36, '#1d4fa0'], [954, 1060, 1.05, 1, '#d9d9d4'], [961, 1067, 1.05, 1, '#6e2d27'], [971, 1073, 1.05, 1, '#4b5259'], [979, 1083, 1.05, 1, '#8f9496'], [751, 907.5, 0.12, 0.95, '#15171a']], first = spots.length;
  for (const [a, b, q, long] of extra) spots.push([...at(a, b), q, long]);
  const at3 = spots.map(([x, z, r, long = 1]) => [x, 0.02 + lift(x, z), z, long, 1, 1, r]), paint = mat('#ffffff', { roughness: 0.28, metalness: 0.15 }), o = many(to, body, paint, at3), c = new Color();
  spots.forEach((_, i) => { c.set(extra[i - first]?.[4] ?? ['#1d2022', '#b39a6c', '#8f9496', '#e9e9e6', '#2b3036', '#a6acb0', '#3d3a3c', '#e9e9e6'][i] ?? ['#e9e9e6', '#4b5259', '#b8a27a', '#a6acb0', '#2b3036', '#7a2a26', '#35506d', '#d9d9d4'][Math.floor(rnd() * 8)]); o.setColorAt(i, c); });
  // The white minibus by the gate
  const bus = new Group(), [bx, bz] = at(612.5, 820.5); bus.position.set(bx, lift(bx, bz), bz); bus.rotation.y = -0.31; to.add(bus);
  add(bus, soft(side([[-2.3, 0.4], [2.2, 0.4], [2.28, 0.95], [2, 1.15], [1.45, 1.9], [1.1, 1.98], [-2.2, 1.98], [-2.32, 1.1]]), 1.7, 0.08), M.plainWhite);
  for (const k of [-1, 1]) for (const [a, w] of [[0.75, 0.75], [-0.25, 1], [-1.45, 1.1]]) box(bus, M.glass, w, 0.5, 0.03, a, 1.25, k * 0.855); box(bus, M.glass, 0.03, 0.5, 1.35, -2.3, 1.3, 0); const shield = box(bus, M.glass, 0.03, 0.78, 1.4, 1.76, 1.16, 0); shield.rotation.z = 0.63;
  for (const k of [-0.7, 0.7]) { box(bus, mat('#b3261e'), 0.05, 0.3, 0.14, -2.36, 0.85, k); box(bus, mat('#f2efe2'), 0.05, 0.16, 0.3, 2.29, 0.8, k * 0.9); } for (const d of [-1.45, 1.4]) { add(bus, wheel, M.dark, d, 0.34, 0); for (const k of [-1, 1]) { const o = add(bus, new CylinderGeometry(0.19, 0.19, 0.02, 18), M.greyRoof, d, 0.34, k * 0.885); o.rotation.x = Math.PI / 2; } }
  for (const [x, w] of [[-2.36, 0.12], [2.3, 0.12]]) box(bus, M.dark, w, 0.2, 1.72, x, 0.36, 0); for (const k of [-1, 1]) { box(bus, M.slot, 4.2, 0.05, 0.02, 0, 0.92, k * 0.856); for (const x of [0.32, 1.17]) box(bus, M.slot, 0.015, 1.1, 0.02, x, 0.5, k * 0.856); } box(bus, M.slot, 0.02, 1.35, 0.015, -2.33, 0.5, 0); box(bus, M.plainWhite, 0.02, 0.13, 0.46, -2.43, 0.4, 0);
  for (const [e, color] of [[-2.165, '#8f1a16'], [2.13, '#f2efe2']]) many(to, soft(side([[-0.05, -0.075], [0.045, -0.07], [0.05, 0.06], [-0.04, 0.075]]), 0.36, 0.02), mat(color, { roughness: 0.15 }), spots.flatMap(([x, z, r, long = 1]) => [-0.62, 0.62].map(k => [x + Math.cos(r) * e * long + Math.sin(r) * k, 0.7 + lift(x, z), z - Math.sin(r) * e * long + Math.cos(r) * k, 1, 1, 1, r])));
  many(to, glass, mat('#1c262b', { roughness: 0.06, metalness: 0.35 }), at3); many(to, trim, M.dark, at3); many(to, join([cube(0.02, 0.13, 0.46, -2.285, 0.44, 0), cube(0.02, 0.12, 0.46, 2.285, 0.42, 0)]), M.plainWhite, at3); many(to, rims, mat('#c3c6c8', { roughness: 0.35, metalness: 0.5 }), at3);
}
// Every roof and tree stands where the satellite picture shows it, with its own size, turn and colour
const LOW = 240; // a wide roof beside Kofar Daudu Beere that a photograph shows to be one storey
function town(to) {
  const walls = [], roofs = [], tone = [], c = new Color(), own = px([[-120, 690], [0, 608], [150, 640], [150, 806], [-17, 816], [-140, 722]]);
  for (let i = 0; i < ROOFS.length; i += 6) {
    const [x, z, w, d, a, k] = ROOFS.slice(i, i + 6), W = w / 10, D = d / 10, pink = COLORS[k] === '#e79078', big = pink || (W * D > 110 && COLORS[k] > '#a'), h = x === LOW ? 3.2 : big ? 5.6 + rnd() : 2.8 + rnd() * 0.9, ry = a * Math.PI / 180;
    const tall = D * (0.13 + rnd() * 0.05); if (inside([x / 10, z / 10], own)) continue; // the mosque's own buildings are drawn by hand
    walls.push([x / 10, h / 2 - 0.2, z / 10, W - 0.7, h + 0.4, D - 0.7, ry]); roofs.push([x / 10, h, z / 10, W + 1, tall, D + 1, ry]); tone.push(COLORS[k]);
  }
  // A low hipped roof, one metre square before scaling
  const hip = new BufferGeometry(), v = [[-0.5, 0, -0.5], [0.5, 0, -0.5], [0.5, 0, 0.5], [-0.5, 0, 0.5], [-0.4, 1, 0], [0.4, 1, 0]]; hip.setAttribute('position', new Float32BufferAttribute([[3, 2, 5], [3, 5, 4], [1, 0, 4], [1, 4, 5], [2, 1, 5], [0, 3, 4]].flat().flatMap(i => v[i]), 3)); hip.computeVertexNormals();
  const w = many(to, new BoxGeometry(1, 1, 1), skin(mat('#ffffff'), 'plaster'), walls), h = many(to, hip, skin(mat('#ffffff', { roughness: 0.75 }), 'roof'), roofs);
  const plaster = ['#cdb79a', '#bfa283', '#dccdb4', '#b39375', '#c9b48e', '#a98c74']; walls.forEach((_, i) => w.setColorAt(i, c.set(plaster[Math.floor(rnd() * 6)]))); tone.forEach((t, i) => h.setColorAt(i, c.set(t)));
  w.castShadow = h.castShadow = false;
  const spots = []; for (let i = 0; i < TREES.length; i += 3) { const q = TREES[i + 2] / 10; spots.push([TREES[i] / 10, TREES[i + 1] / 10, q, 2 + q * 0.75]); } trees(to, spots);
}
// The light of each chapter, from afternoon to sunset:
// [sun from x, height, z, colour, strength], [sky: top, middle, horizon], [cloud: lit, shaded], [soft light: above, below, strength]
const MOODS = [
  [[-0.52, 0.73, 0.5, '#fff0d8', 3], ['#2a67b0', '#82b2dd', '#d3dbdf'], ['#ffffff', '#b4c2d0'], ['#dfeaf5', '#b98f6c', 1.05]],
  [[-0.66, 0.6, 0.46, '#ffe7c4', 3.1], ['#2b62a6', '#8bb1d2', '#ded9cd'], ['#fffaf0', '#b1bac6'], ['#dde5ee', '#bd906a', 1.05]],
  [[-0.76, 0.4, 0.52, '#ffd3a0', 3.2], ['#335e9a', '#a5b4c2', '#eed3ad'], ['#fff0d6', '#b3aab2'], ['#d9d9e2', '#c08f66', 1.1]],
  [[-0.76, 0.25, 0.6, '#ffb873', 3.3], ['#3a5c96', '#c2a7a2', '#f6c48a'], ['#ffe2b8', '#ab8890'], ['#dccfcf', '#c99468', 1.45]],
].map(([a, b, c, d]) => ({ from: new Vector3(a[0], a[1], a[2]).normalize(), sun: new Color(a[3]), power: a[4], sky: b.map(x => new Color(x)), cloud: c.map(x => new Color(x)), over: new Color(d[0]), under: new Color(d[1]), soft: d[2] }));
function sky() {
  const c = () => ({ value: new Color() });
  const m = new Mesh(new SphereGeometry(800, 40, 24), new ShaderMaterial({
    side: BackSide, depthWrite: false, fog: false,
    uniforms: { top: c(), mid: c(), low: c(), lit: c(), shade: c(), glow: c(), sun: { value: new Vector3() }, time: { value: 0 } },
    vertexShader: 'varying vec3 d; void main() { d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: `precision highp float; varying vec3 d; uniform vec3 top, mid, low, lit, shade, glow, sun; uniform float time;
      float h(vec2 p) { p = fract(p * vec2(.1031, .1130)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.y * 37.); }
      float n(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
      float fbm(vec2 p) { float a = .5, v = 0.; for (int i = 0; i < 6; i++) { v += a * n(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p; a *= .5; } return v; }
      void main() {
        vec3 v = normalize(d); float y = max(v.y, 0.), s = max(dot(v, sun), 0.);
        vec3 col = mix(mix(low, mid, smoothstep(0., .28, y)), top, smoothstep(.16, .85, y));
        col += glow * (pow(s, 7.) * .22 + pow(s, 60.) * .3 + smoothstep(.9994, .9998, s) * 2.);
        vec2 p = v.xz / (y + .16) * 1.15 + vec2(time * .008, 3.);
        float a = fbm(p), b = fbm(p + sun.xz * .22), c = smoothstep(.5, .74, a) * smoothstep(.015, .2, y);
        col = mix(col, mix(shade, lit, clamp(.62 + (a - b) * 3.4, 0., 1.)) + glow * pow(s, 10.) * .25, c * .88);
        gl_FragColor = vec4(col, 1.);
        #include <colorspace_fragment>
      }`,
  })); m.renderOrder = -1; m.frustumCulled = false; m.castShadow = false; return m;
}
// Sets the light: 0 is the first mood, 1.5 is halfway between the second and the third
function light({ sun, soft, dome, scene }, mood) {
  const a = Math.min(Math.floor(mood), MOODS.length - 1), t = mood - a, A = MOODS[a], B = MOODS[a + 1] ?? A, u = dome.material.uniforms, mix = (to, x, y) => to.lerpColors(x, y, t);
  const from = u.sun.value.copy(A.from).lerp(B.from, t).normalize(); sun.position.copy(sun.target.position).addScaledVector(from, 175);
  mix(sun.color, A.sun, B.sun); sun.intensity = MathUtils.lerp(A.power, B.power, t); soft.intensity = MathUtils.lerp(A.soft, B.soft, t); mix(soft.color, A.over, B.over); mix(soft.groundColor, A.under, B.under);
  ['top', 'mid', 'low'].forEach((k, i) => mix(u[k].value, A.sky[i], B.sky[i])); mix(u.lit.value, A.cloud[0], B.cloud[0]); mix(u.shade.value, A.cloud[1], B.cloud[1]); u.glow.value.copy(sun.color); scene.fog.color.copy(u.low.value); M.haze.color.copy(u.low.value).multiplyScalar(0.62).lerp(u.top.value, 0.12);
}

export function build(onArt = () => {}, shadow = 4096) {
  const loader = new TextureLoader(), scans = {};
  scan = file => scans[file] ??= (() => { const t = loader.load(`media/model/skin/${file}.webp`, onArt); t.wrapS = t.wrapT = RepeatWrapping; t.anisotropy = 8; return t; })();
  seed = 7; mats(); for (const k in made) made[k].name = k;
  const scene = new Scene(), art = file => { const t = loader.load('media/model/' + file, onArt); t.colorSpace = SRGBColorSpace; t.anisotropy = 8; return new MeshStandardMaterial({ map: t, transparent: true, roughness: 0.7, depthWrite: false }); };
  const dome = sky(), soft = new HemisphereLight(), sun = new DirectionalLight(); sun.castShadow = true;
  scene.fog = new Fog('#cfd8dd', 190, 640); scene.add(dome, soft, sun, sun.target);
  Object.assign(sun.shadow.camera, { left: -135, right: 135, top: 105, bottom: -105, near: 10, far: 400 }); sun.target.position.set(20, 0, 45);
  sun.shadow.mapSize.set(shadow, shadow); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.06;
    setting(scene);
  const m = mosque(art); m.rotation.y = 0.337; scene.add(m); seed = 871137739; // so a change to the mosque never reshuffles the town window.__seed = seed;
  const up = new Group(); up.position.y = RISE; scene.add(up); slope(scene);
  northBlock(up);
  const left = wing(up, at(629.2, 673, 7.4), at(611.2, 773, 7.4), 6.8, { n: 17, low: row(8, i => [3.1 + i * 3.27, 3.27]), hall: 'SHEHU ABDULSALAM HALL' });
  const right = wing(up, at(618.4, 814.3, 7.4), at(646.4, 885.3, 7.4), 6, { n: 13, low: [[0.1, 1.75], ...row(6, i => [1.85 + i * 3.42, 3.42])], grille: true, open: 5, sign: label('SHEHU SHITTA CHAMBERS', '800 100px "Instrument Sans",sans-serif', '#a5835f', 1400, 120) });
  pitched(left.g, M.blueRoof, left.L - 0.5, 6.1, left.L / 2, 6.77, -3.4); pitched(right.g, M.blueRoof, right.L - 0.5, 5.3, right.L / 2, 6.77, -3);
  { const e = new Group(); e.position.set(right.L, 0, 0); e.rotation.y = Math.PI / 2; right.g.add(e); battlements(e, 6, 7.2, -0.2); const hole = o => { const s = new Shape(); s.moveTo(2.9 - o, 3.3 - o); s.lineTo(5.3 + o, 3.3 - o); s.lineTo(5.3 + o, 5); s.quadraticCurveTo(5.25 + o, 5.45 + o * 0.6, 4.1, 5.85 + o); s.quadraticCurveTo(2.95 - o, 5.45 + o * 0.6, 2.9 - o, 5); s.closePath(); return s; }; add(e, extrude(hole(0.1), 0.05), M.green, 0, 0, 0.01); add(e, new ShapeGeometry(hole(0)), M.blue, 0, 0, 0.07); box(e, M.slot, 0.8, 0.5, 0.03, 4.2, 4.85, 0.07); box(e, M.green, 0.16, 2.4, 0.2, 2.6, 2.9, 0.05); box(e, M.green, 2.9, 0.4, 0.1, 4.1, 2.9, 0.02); }
  { const ochre = mat('#ffffff', { map: grain('#dcb75c', '110,80,40', 60, 0.12) }), H = 6.9; for (const [A, B] of [[[666, 887], [709, 890]], [[660, 862], [666, 887]]]) { const [g, L] = facing(up, at(...A, H), at(...B, H)); box(g, ochre, L, H, 0.35, L / 2, 0, -0.18); scallops(g, L, H, -0.3, 1.05, ochre, 0.3, 0.12); if (L > 9) for (const x of [0.2, L / 2, L - 0.2]) box(g, ochre, 0.4, H + 0.55, 0.5, x, 0, -0.1); } }
  gatehouse(up, art); pillars(scene); court(up, art);
  scene.userData.light = { sun, soft, dome, scene }; light(scene.userData.light, 0);
  return merge(scene);
}
// Thousands of small fixed pieces become one mesh for each material, which spares phones the drawing calls
function merge(scene) {
  scene.updateMatrixWorld(true);
  const lots = new Map(), old = [];
  scene.traverse(o => {
    if (!o.isMesh || o.isInstancedMesh || o.material.transparent || o.material.isMeshBasicMaterial || o.material.isShaderMaterial) return;
    old.push(o);
    const g = (o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone()).applyMatrix4(o.matrixWorld), n = g.attributes.position.count;
    if (!g.attributes.uv) g.setAttribute('uv', new Float32BufferAttribute(new Float32Array(n * 2), 2));
    for (const { start, count, materialIndex } of Array.isArray(o.material) ? g.groups : [{ start: 0, count: n }]) {
      const m = materialIndex === undefined ? o.material : o.material[materialIndex], part = new BufferGeometry();
      for (const [k, size] of [['position', 3], ['normal', 3], ['uv', 2]]) part.setAttribute(k, new Float32BufferAttribute(g.attributes[k].array.slice(start * size, (start + count) * size), size));
      const key = m.uuid + o.castShadow; if (!lots.has(key)) lots.set(key, { m, cast: o.castShadow, parts: [] }); lots.get(key).parts.push(part);
    }
  });
  for (const o of old) o.removeFromParent();
  for (const { m, cast, parts } of lots.values()) add(scene, mergeGeometries(parts), m).castShadow = cast;
  return scene;
}

/* ---------- The walk ---------- */
const FAR = 60; // beyond this the camera circles the place; nearer, it stands still and looks round
const heading = v => [Math.atan2(v.x, v.z), Math.asin(MathUtils.clamp(v.y / v.length(), -1, 1))];
const toward = ([yaw, pitch]) => new Vector3(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch));
const smooth = (a, b, t) => MathUtils.smoothstep(t, a, b);

/** The path from one view to the next: where the camera goes, and which way it looks on the way. */
export function leg(p0, q0, p1, q1, via) {
  const far = Math.hypot(p1.x - p0.x, p1.z - p0.z);
  // With no marked way between two stops, rise above the roofs and come down again
  const over = via ?? (far < 7 ? [] : [[0.12, 0.75], [0.5, 1], [0.88, 0.75]].map(([t, k]) => [p0.x + (p1.x - p0.x) * t, Math.max(p0.y, p1.y) + (14 + Math.min(far * 0.2, 26)) * k, p0.z + (p1.z - p0.z) * t]));
  const path = new CatmullRomCurve3([p0, ...over.map(p => new Vector3(...p)), p1], false, 'centripetal'); path.arcLengthDivisions = 400;
  const length = path.getLength(), N = 96, a = heading(q0.clone().sub(p0)), b = heading(q1.clone().sub(p1)), yaw = [], pitch = [], along = length > 14 ? 1 : 0, v = new Vector3();
  for (let i = 0; i <= N; i++) {
    const t = i / N; path.getTangentAt(t, v);
    const flat = Math.hypot(v.x, v.z), c = flat < 0.25 ? b : [Math.atan2(v.x, v.z), MathUtils.clamp(Math.asin(v.y / v.length()) * 0.6 - smooth(6, 30, path.getPointAt(t).y) * 0.3, -0.6, 0.2)];
    const out = smooth(0, 0.3, t), into = smooth(along ? 0.45 : 0, along ? 0.92 : 1, t);
    const turn = (x, y, k) => x + MathUtils.euclideanModulo(y - x + Math.PI, Math.PI * 2) * k - Math.PI * k;
    let y = along ? turn(a[0], c[0], out) : a[0]; y = turn(y, b[0], into);
    let z = along ? a[1] + (c[1] - a[1]) * out : a[1]; z += (b[1] - z) * into;
    const last = yaw.at(-1) ?? a[0]; yaw.push(last + MathUtils.euclideanModulo(y - last + Math.PI, Math.PI * 2) - Math.PI); pitch.push(z);
  }
  // Round off sharp turns of the head, keeping both ends
  for (let k = 0; k < 320; k++) for (const l of [yaw, pitch]) for (let i = 1; i < N; i++) l[i] = (l[i - 1] + l[i] * 2 + l[i + 1]) / 4;
  return { length, at(e) { const f = Math.min(e, 1) * N, i = Math.min(Math.floor(f), N - 1), t = f - i; return { p: path.getPointAt(Math.min(e, 1)), d: toward([yaw[i] + (yaw[i + 1] - yaw[i]) * t, pitch[i] + (pitch[i + 1] - pitch[i]) * t]) }; } };
}

/** Starts the model in `host`. Returns { go, hold, turn, zoom, stop }. */
export function start(host, { calm = false, onTouch = () => {} } = {}) {
  const small = Math.min(screen.width, screen.height) < 700, renderer = new WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, small ? 1.5 : 1.75));
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = PCFShadowMap;
  // Shadows are drawn again only when the sun moves
  renderer.shadowMap.autoUpdate = false; renderer.shadowMap.needsUpdate = true;
  renderer.toneMapping = ACESFilmicToneMapping; renderer.toneMappingExposure = 1.02;
  let draw = () => {};
  const scene = build(() => draw(), small ? 2048 : 4096), lights = scene.userData.light, camera = new PerspectiveCamera(45, 1, 0.3, 1700);
  // Gold and glass reflect the sky
  const pmrem = new PMREMGenerator(renderer), alone = new Scene(); alone.add(new Mesh(lights.dome.geometry, lights.dome.material)); let env = null;
  const reflect = () => { const t = pmrem.fromScene(alone, 0, 1, 1700); scene.environment = t.texture; scene.environmentIntensity = 0.4; env?.dispose(); env = t; };
  const controls = new OrbitControls(camera, renderer.domElement), spin = new Vector3(0, 1, 0);
  Object.assign(controls, { enableDamping: !calm, dampingFactor: 0.07, enablePan: false, zoomSpeed: 0.7 });
  // The page must still scroll: the wheel zooms only with Ctrl or Cmd held, and one finger up or down scrolls.
  renderer.domElement.addEventListener('wheel', e => { if (!e.ctrlKey && !e.metaKey) e.stopImmediatePropagation(); else if (!circling) { e.preventDefault(); e.stopImmediatePropagation(); zoom(Math.exp(e.deltaY * 0.002)); } }, { capture: true, passive: false });
  renderer.domElement.style.touchAction = 'pan-y';
  host.append(renderer.domElement);

  let flight = null, shown = true, frame = 0, drift = false, circling = true, mood = 0, lens = 1, push = null, before = 0;
  const wide = () => (camera.aspect < 1 ? 62 : 45);
  const focus = () => { camera.fov = wide() * lens; camera.updateProjectionMatrix(); };
  const size = () => { const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return; renderer.setSize(w, h, false); camera.aspect = w / h;
    camera.setViewOffset(w, h, 0, h * (w < h ? 0.13 : 0.05), w, h); // the words cover the foot of the picture, so lift the view
    focus(); draw(); };
  draw = () => { if (!frame) frame = requestAnimationFrame(tick); };
  // Hands the camera back to the visitor, circling a far place or standing at a near one
  function settle(d, far) {
    circling = far > FAR;
    controls.minDistance = circling ? 12 : 0.01; controls.maxDistance = circling ? 210 : 1; controls.enableZoom = circling; controls.rotateSpeed = circling ? 0.55 : -0.32;
    controls.minPolarAngle = circling ? 0.15 : Math.PI * 0.32; controls.maxPolarAngle = circling ? Math.PI * 0.49 : Math.PI * 0.72;
    controls.target.copy(camera.position).addScaledVector(d, circling ? far : 0.1); controls.update();
  }
  const look = d => camera.lookAt(camera.position.clone().add(d));
  function place(m) { mood = m; light(lights, m); renderer.shadowMap.needsUpdate = true; }
  // The shadow follows the walk to the villa and the stables, which lie beyond its first reach
  const cover = p => { const x = p.x > 130 ? 195 : 20, z = p.x > 130 ? 135 : 45; if (lights.sun.target.position.x === x) return false; lights.sun.target.position.set(x, 0, z); return true; };
  function tick(now) {
    frame = 0;
    if (!shown) return;
    const dt = MathUtils.clamp(now - before, 0, 200); // a frame can be stamped just before a flight began
    before = now;
    let busy = false;
    if (flight) {
      const f = flight; f.run = (f.run ?? 0) + dt;
      const t = Math.min(f.run / f.ms, 1), e = t * t * t * (t * (t * 6 - 15) + 10), { p, d } = f.path.at(e);
      camera.position.copy(p); look(d); lens = MathUtils.lerp(f.lens, 1, e); focus();
      const moved = f.path.length > 90 ? t > 0.5 && cover(f.p1) : t > 0.2 && cover(f.p1);
      if (f.mood !== f.from || moved) { const m = MathUtils.lerp(f.from, f.mood, e); if (!small || t === 1 || moved) place(m); else { mood = m; light(lights, m); } }
      if (t === 1) { flight = null; if (f.mood !== f.from) reflect(); settle(d, f.far); drift = f.drifting; f.done?.(); }
      busy = true;
    } else if (push) {
      push.run += dt; const t = Math.min(push.run / push.ms, 1); lens = 1 - 0.1 * t * (2 - t); focus(); busy = t < 1; if (!busy) push = null;
    }
    let moved = false;
    if (!flight) { controls.autoRotate = drift && circling; controls.autoRotateSpeed = 0.22; moved = controls.update(); }
    lights.dome.material.uniforms.time.value += dt / 1000;
    lights.dome.position.copy(camera.position);
    renderer.render(scene, camera);
    if (busy || moved || drift || flight) draw();
  }
  controls.addEventListener('start', () => { if (flight) { const d = camera.getWorldDirection(new Vector3()), m = flight.mood; flight = null; if (m !== mood) { place(mood); reflect(); } settle(d, 10); } drift = false; push = null; onTouch(); draw(); });
  controls.addEventListener('change', draw);
  const ro = new ResizeObserver(size); ro.observe(host);
  const io = new IntersectionObserver(([e]) => { shown = e.isIntersecting; if (shown) draw(); }); io.observe(host);
  const wake = () => { if (!document.hidden) draw(); }; document.addEventListener('visibilitychange', wake);
  reflect();

  function zoom(by) {
    drift = false; push = null; if (flight) return;
    if (circling) { const v = camera.position.clone().sub(controls.target); v.setLength(Math.min(210, Math.max(12, v.length() * by))); camera.position.copy(controls.target).add(v); } else { lens = Math.min(1.3, Math.max(0.35, lens * by)); focus(); }
    draw();
  }
  return {
    /** Goes to a view. `via` marks the way there, `from` starts somewhere else, `slow` stretches the time, `done` runs on arrival. */
    go([px, py, pz, tx, ty, tz], { via, from, light: m = 0, still = false, drifting = false, slow = 1, done } = {}) {
      const p1 = new Vector3(px, py, pz), q1 = new Vector3(tx, ty, tz), far = p1.distanceTo(q1);
      drift = false; push = null; flight = null; before = performance.now();
      if (from) { camera.position.set(...from.slice(0, 3)); look(new Vector3(...from.slice(3)).sub(camera.position)); }
      if (calm || still) {
        lens = 1; focus(); camera.position.copy(p1); const d = q1.clone().sub(p1).normalize(); look(d); settle(d, far);
        const moved = cover(p1); if (m !== mood || moved) { place(m); reflect(); } drift = drifting && !calm; draw(); done?.(); return;
      }
      const path = leg(camera.position.clone(), camera.position.clone().add(camera.getWorldDirection(new Vector3())), p1, q1, via);
      flight = { path, p1, far, from: mood, mood: m, lens, drifting, done, ms: Math.min(1700 + path.length * 42, 7600) * slow };
      draw();
    },
    /** A slow push towards the view while a stop is read. */
    hold(ms) { if (!calm && !flight && !circling) { push = { run: 0, ms }; before = performance.now(); draw(); } },
    turn(angle) { drift = false; push = null; if (flight) return; const v = camera.position.clone().sub(controls.target).applyAxisAngle(spin, angle); if (circling) camera.position.copy(controls.target).add(v); else controls.target.copy(camera.position).sub(v); draw(); },
    zoom,
    stop() { cancelAnimationFrame(frame); ro.disconnect(); io.disconnect(); document.removeEventListener('visibilitychange', wake); controls.dispose(); env?.dispose(); pmrem.dispose(); renderer.dispose(); renderer.domElement.remove(); },
  };
}
