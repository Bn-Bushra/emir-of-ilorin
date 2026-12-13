// The palace and Central Mosque as a 3D model, shaped by eye from photographs. Not a survey.
// Bundled into public/js/palace3d.js (see README). One unit is roughly one metre.
import {
  ACESFilmicToneMapping, AmbientLight, BoxGeometry, BufferGeometry, CanvasTexture, CircleGeometry, Color, ConeGeometry, CylinderGeometry,
  DirectionalLight, DoubleSide, ExtrudeGeometry, Float32BufferAttribute, Fog, Group, HemisphereLight, InstancedMesh, Mesh, MeshBasicMaterial,
  MeshStandardMaterial, Object3D, PCFShadowMap, Path, PerspectiveCamera, PlaneGeometry, Scene, Shape, SphereGeometry, SRGBColorSpace,
  TorusGeometry, Vector3, WebGLRenderer,
} from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

const mat = (color, o = {}) => new MeshStandardMaterial({ color, roughness: 0.85, ...o });
const M = {
  white: mat('#f1f2ee'), green: mat('#128a6c'), shade: mat('#3f5f62'), gold: mat('#e0a32e', { metalness: 0.2, roughness: 0.32, emissive: '#7a4a00', emissiveIntensity: 0.28 }),
  cream: mat('#e6cfa8'), panel: mat('#cf9a68'), brick: mat('#a9482c'), grey: mat('#6d6468', { roughness: 0.6 }), copper: mat('#d98450', { roughness: 0.5 }),
  dark: mat('#2a211d'), road: mat('#8d8680'), earth: mat('#c4703f'), paving: mat('#dcbb98'), leaf: mat('#4c7a35'), hedge: mat('#3f6b2c'),
  trunk: mat('#7b5b3e'), wall: mat('#e8d9b8'), yellow: mat('#e3cf8d'), plain: mat('#c08a66'),
};

// Deterministic, so the city looks the same on every visit
let seed = 7;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

const add = (to, geo, m, x = 0, y = 0, z = 0, ry = 0) => {
  const o = new Mesh(geo, m);
  o.position.set(x, y, z); o.rotation.y = ry; o.castShadow = o.receiveShadow = true;
  to.add(o);
  return o;
};
const box = (to, m, w, h, d, x, y, z, ry) => add(to, new BoxGeometry(w, h, d), m, x, y + h / 2, z, ry);
const dome = (to, m, r, x, y, z, squash = 1) => { const o = add(to, new SphereGeometry(r, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2), m, x, y, z); o.scale.y = squash; return o; };
const many = (to, geo, m, spots) => {
  const o = new InstancedMesh(geo, m, spots.length), d = new Object3D();
  spots.forEach(([x, y, z, sx = 1, sy = sx, sz = sx, ry = 0], i) => { d.position.set(x, y, z); d.scale.set(sx, sy, sz); d.rotation.y = ry; d.updateMatrix(); o.setMatrixAt(i, d.matrix); });
  o.castShadow = o.receiveShadow = true;
  to.add(o);
  return o;
};

// An opening with the palace's pointed arch, as a closed outline
function arch(T, cx, y0, w, h, point = 0.28) {
  const s = new T(), l = cx - w / 2, r = cx + w / 2, spring = y0 + h * (1 - point * 1.5), top = y0 + h;
  s.moveTo(l, y0); s.lineTo(r, y0); s.lineTo(r, spring);
  const c = spring + (top - spring) * 0.62;
  s.quadraticCurveTo(r, c, cx, top);
  s.quadraticCurveTo(l, c, l, spring);
  s.closePath();
  return s;
}
function pierced(w, h, depth, holes) {
  const s = new Shape();
  s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(w / 2, h); s.lineTo(-w / 2, h); s.closePath();
  s.holes = holes.map(a => arch(Path, ...a));
  return new ExtrudeGeometry(s, { depth, bevelEnabled: false, curveSegments: 5 });
}
function lettering(text, font, color, w = 1024, h = 256) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d');
  g.font = font; g.fillStyle = color; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, w / 2, h / 2, w * 0.96);
  const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; t.anisotropy = 4;
  return new MeshBasicMaterial({ map: t, transparent: true, side: DoubleSide, depthWrite: false });
}
const sign = (to, m, w, h, x, y, z, ry = 0) => { const o = add(to, new PlaneGeometry(w, h), m, x, y, z, ry); o.castShadow = o.receiveShadow = false; return o; };

const merlon = (() => {
  const s = new Shape();
  s.moveTo(-0.5, 0); s.lineTo(0.5, 0); s.lineTo(0.5, 0.7); s.lineTo(0, 1.3); s.lineTo(-0.5, 0.7); s.closePath();
  return new ExtrudeGeometry(s, { depth: 0.4, bevelEnabled: false });
})();
const battlements = (to, x0, x1, y, z) => many(to, merlon, M.white, Array.from({ length: Math.floor((x1 - x0) / 1.35) }, (_, i) => [x0 + 0.65 + i * 1.35, y, z]));

/* ---------- The palace: front at z = 0, facing +z ---------- */
function palace() {
  const g = new Group();
  const wing = side => {
    const w = new Group(), L = 48, n = 12, bay = L / n, at = i => -L / 2 + bay * (i + 0.5);
    const lower = [], upper = [];
    for (let i = 0; i < n; i++) { lower.push([at(i), 0.02, bay * 0.8, 3.6]); upper.push([at(i), 5.5, bay * 0.74, 3.3]); }
    add(w, pierced(L, 10, 0.6, [...lower, ...upper]), M.white, 0, 0, 0);
    // Green sills and columns stand just proud of the wall
    box(w, M.green, L, 0.85, 0.35, 0, 4.75, 0.62);
    for (let i = 0; i <= n; i++) box(w, M.green, 0.34, 2.3, 0.3, -L / 2 + i * bay, 5.6, 0.62);
    box(w, M.shade, L, 10, 0.4, 0, 0, -5);
    box(w, M.white, L, 0.5, 5, 0, 4.5, -2.4);
    box(w, M.white, L, 0.5, 5.6, 0, 9.6, -2.4);
    many(w, new BoxGeometry(0.06, 0.9, 0.06), M.white, Array.from({ length: 110 }, (_, i) => [-L / 2 + 0.3 + i * (L / 110), 6.05, 0.5]));
    battlements(w, -L / 2, L / 2, 10, 0.1);
    w.position.x = side * (9 + L / 2);
    g.add(w);
  };
  wing(-1); wing(1);

  // The gatehouse
  const W = 18, f = [[0, 0.02, 5.8, 6.4], [-6.3, 0.02, 2.7, 5], [6.3, 0.02, 2.7, 5]];
  for (const x of [-5.4, -1.8, 1.8, 5.4]) f.push([x, 9.2, 3, 3.9]);
  add(g, pierced(W, 15, 0.7, f), M.white, 0, 0, 2);
  add(g, pierced(W, 15, 0.6, f.slice(0, 3)), M.white, 0, 0, -6);
  for (const s of [-1, 1]) box(g, M.white, 0.6, 15, 8, s * 8.7, 0, -2);
  box(g, M.green, 15, 0.8, 0.4, 0, 8.6, 2.75);
  for (const x of [-7.1, -3.6, 0, 3.6, 7.1]) box(g, M.green, 0.4, 2.6, 0.35, x, 9.3, 2.75);
  box(g, M.white, W - 0.6, 0.5, 8, 0, 8.4, -2); box(g, M.white, W, 0.5, 8.6, 0, 14.5, -2);
  for (const s of [-1, 1]) box(g, M.green, 0.5, 5.6, 7, s * 3.6, 0, -2);
  battlements(g, -9, 9, 15, 2.1);
  sign(g, lettering('سلام قولا من رب رحيم', '700 150px "Noto Naskh Arabic","Geeza Pro","Traditional Arabic",serif', '#8a6a35'), 13, 3.2, 0, 7.55, 2.85);

  // Tower, roundel, dome and flag
  box(g, M.white, 8.6, 1, 6.4, 0, 15, -1.6); box(g, M.white, 7.2, 7, 5.6, 0, 16, -1.6);
  for (const x of [-3, -2.2, 2.2, 3]) box(g, M.green, 0.22, 5, 0.2, x, 16.5, 1.25);
  const disc = add(g, new CylinderGeometry(1.35, 1.35, 0.25, 32), M.gold, 0, 19, 1.3); disc.rotation.x = Math.PI / 2;
  sign(g, lettering('ILORIN', '700 170px "Instrument Sans",sans-serif', '#8a6a35'), 4.4, 1.1, 0, 21.6, 1.35);
  box(g, M.white, 8, 0.6, 6.4, 0, 23, -1.6);
  dome(g, M.gold, 2.8, 0, 23.6, -1.6, 0.95);
  add(g, new CylinderGeometry(0.07, 0.07, 6), M.white, 0, 29, -1.6);
  for (const [i, c] of ['#0b7d4b', '#ffffff', '#0b7d4b'].entries()) sign(g, new MeshBasicMaterial({ color: c, side: DoubleSide }), 0.8, 1.5, 0.45 + i * 0.8, 31.1, -1.6);

  // Behind the gate: a court, the Abdulkadir Hall and the stables
  box(g, M.paving, 60, 0.12, 40, 0, 0, -28);
  const hall = new Group();
  add(hall, pierced(30, 7, 0.6, [-12, -7.2, 7.2, 12].map(x => [x, 1.4, 2.4, 2.8]).concat([[0, 0.02, 3, 4.2]])), M.white, 0, 0, 0);
  box(hall, M.shade, 29, 6.6, 0.4, 0, 0, -0.8); box(hall, M.white, 30, 7, 12, 0, 0, -7);
  for (let i = 0; i < 6; i++) box(hall, M.white, 4.4, 0.5, 1.6, -12.5 + i * 5, 5.7, 0.7);
  sign(hall, lettering('SHEHU ABDULKADIR HALL', '700 84px "Instrument Sans",sans-serif', '#9a7431'), 13, 3.2, 0, 4.95, 0.75);
  battlements(hall, -15, 15, 7, 0.2); box(hall, M.green, 3.4, 0.2, 0.2, 0, 4.2, 0.65);
  hall.position.set(0, 0, -38); g.add(hall);
  const stables = new Group();
  for (let i = 0; i < 5; i++) { box(stables, M.plain, 0.3, 3.4, 5, -10 + i * 4.6, 0, 0); if (i < 4) box(stables, M.trunk, 4.2, 1.2, 0.2, -7.7 + i * 4.6, 0, 2.4); }
  box(stables, M.plain, 19, 3.4, 0.3, -0.9, 0, -2.5);
  const roof = box(stables, M.brick, 20, 0.25, 6.4, -0.9, 3.5, 0); roof.rotation.x = 0.08;
  for (const x of [-7.6, 1.6]) horse(stables, x, 0.2);
  stables.position.set(38, 0, -30); stables.rotation.y = -0.5; g.add(stables);

  // The green basin in front of the gate
  const basin = new Group(); box(basin, M.green, 9, 1.2, 0.4, 0, 0, 2); box(basin, M.green, 9, 1.2, 0.4, 0, 0, -2); box(basin, M.green, 0.4, 1.2, 4, 4.4, 0, 0); box(basin, M.green, 0.4, 1.2, 4, -4.4, 0, 0);
  basin.position.set(-9, 0, 13); g.add(basin);
  return g;
}
function horse(to, x, z) {
  const h = new Group(), c = mat('#5b2f1b', { roughness: 0.5 });
  box(h, c, 0.6, 0.7, 1.7, 0, 1, 0);
  for (const [a, b] of [[-0.2, 0.7], [0.2, 0.7], [-0.2, -0.7], [0.2, -0.7]]) box(h, c, 0.16, 1.05, 0.18, a, 0, b);
  const n = box(h, c, 0.32, 1.1, 0.4, 0, 1.5, 0.95); n.rotation.x = 0.5;
  box(h, c, 0.3, 0.34, 0.8, 0, 2.2, 1.5); box(h, M.dark, 0.1, 0.9, 0.14, 0, 0.8, -0.92);
  h.position.set(x, 0, z); to.add(h);
}

/* ---------- The Central Mosque: centred on the origin ---------- */
const finial = (to, x, y, z, s = 1) => {
  add(to, new CylinderGeometry(0.12 * s, 0.2 * s, 2.6 * s, 8), M.gold, x, y + 1.2 * s, z);
  for (const k of [0.6, 1.3, 1.9]) add(to, new SphereGeometry(0.36 * s * (1.2 - k * 0.3), 10, 8), M.gold, x, y + k * s, z);
  const c = add(to, new TorusGeometry(0.45 * s, 0.1 * s, 8, 18, Math.PI * 1.5), M.gold, x, y + 3 * s, z); c.rotation.z = Math.PI * 0.75;
};
function minaret(to, x, z) {
  const g = new Group(), oct = (m, r0, r1, h, y) => add(g, new CylinderGeometry(r1, r0, h, 8), m, 0, y + h / 2, 0);
  box(g, M.cream, 5, 5, 5, 0, 0, 0); box(g, M.brick, 5.4, 0.6, 5.4, 0, 5, 0);
  oct(M.cream, 2.2, 1.9, 4, 5.6);
  const gallery = (y, r) => { oct(M.brick, r * 1.05, r * 1.35, 1, y); oct(M.cream, r * 1.35, r * 1.5, 1.2, y + 1); oct(M.brick, r * 1.6, r * 1.6, 0.35, y + 2.2); oct(M.cream, r * 1.5, r * 1.5, 0.9, y + 2.5); };
  oct(M.cream, 1.9, 1.75, 17, 9.6); gallery(26, 1.75);
  oct(M.cream, 1.55, 1.45, 12, 29.4); gallery(41, 1.45);
  oct(M.cream, 1.15, 1.1, 4, 44.4); oct(M.brick, 1.35, 1.35, 0.4, 48.2);
  add(g, new ConeGeometry(1.25, 8, 16), M.gold, 0, 52.5, 0);
  for (const [y, h, r] of [[18, 12, 1.83], [35.5, 8, 1.5]]) for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + Math.PI / 8 * 0; box(g, M.grey, 0.35, h, 0.35, Math.sin(a) * r, y - h / 2, Math.cos(a) * r); }
  g.position.set(x, 0, z); to.add(g);
}
function mosque() {
  const g = new Group(), S = 46;
  box(g, M.paving, S + 8, 0.5, S + 8, 0, 0, 0);
  box(g, M.cream, S - 6, 8.5, S - 6, 0, 0.5, 0); box(g, M.brick, S - 5, 0.6, S - 5, 0, 9, 0);
  box(g, M.cream, 33, 3, 33, 0, 9.6, 0); box(g, M.brick, 34, 0.5, 34, 0, 12.6, 0);
  // Four faces: portico, side arcades, a row of small domes
  for (let k = 0; k < 4; k++) {
    const f = new Group();
    const arcade = [], back = S / 2 - 2.9;
    for (const s of [-1, 1]) for (let i = 0; i < 3; i++) arcade.push([s * (11.4 + i * 2.8), 0.6, 2, 5]);
    add(f, pierced(S - 6, 8.4, 0.5, arcade), M.cream, 0, 0.5, back);
    for (const s of [-1, 1]) box(f, M.dark, 8.6, 6, 0.1, s * 14.2, 0.6, back - 0.02);
    const doors = [-6, -3, 0, 3, 6].map(x => [x, 0.4, 2.3, 5.4]);
    box(f, M.cream, 19, 11.6, 5, 0, 0.5, back + 1.4);
    add(f, pierced(19, 11.6, 0.7, doors), M.panel, 0, 0.5, back + 3.9);
    box(f, M.dark, 15, 5.6, 0.1, 0, 0.5, back + 3.95);
    for (const [x, , w, h] of doors) { const r = add(f, new TorusGeometry(w / 2 + 0.12, 0.17, 6, 18, Math.PI), M.brick, x, 0.9 + h * 0.62, back + 4.62); r.scale.y = 1.35; }
    box(f, M.cream, 17.6, 1.6, 0.2, 0, 8.7, back + 4.6); box(f, M.brick, 20.4, 0.7, 7, 0, 12.1, back + 2);
    dome(f, M.gold, 3.5, 0, 12.8, back + 0.9, 1.02); finial(f, 0, 16.2, back + 0.9, 0.55);
    for (const s of [-1, 1]) for (let i = 0; i < 3; i++) dome(f, M.copper, 1.5, s * (12 + i * 3.1), 9.6, back - 2.2, 0.85);
    for (const s of [-1, 1]) for (let i = 0; i < 2; i++) dome(f, M.copper, 1.7, s * (11 + i * 3.9), 13, back - 7, 0.85);
    // Grey half-domes leaning on the centre
    dome(f, M.grey, 9.2, 0, 13, 8.2, 0.82);
    for (const s of [-1, 1]) dome(f, M.grey, 3.6, s * 11.4, 13, 11.4, 0.85);
    f.rotation.y = k * Math.PI / 2; g.add(f);
  }
  for (const x of [-1, 1]) for (const z of [-1, 1]) {
    box(g, M.cream, 8, 10.5, 8, x * 18.5, 0.5, z * 18.5); box(g, M.brick, 8.6, 0.5, 8.6, x * 18.5, 11, z * 18.5);
    dome(g, M.gold, 3, x * 17.6, 11.5, z * 17.6, 1.02); finial(g, x * 17.6, 14.4, z * 17.6, 0.5);
    minaret(g, x * 24, z * 24);
  }
  box(g, M.cream, 17, 8, 17, 0, 13, 0); box(g, M.brick, 18.6, 0.7, 18.6, 0, 21, 0);
  for (const x of [-1, 1]) for (const z of [-1, 1]) dome(g, M.grey, 1.7, x * 7.4, 21.7, z * 7.4, 1);
  add(g, new CylinderGeometry(7.3, 7.6, 1.2, 40), M.grey, 0, 22.2, 0);
  const main = add(g, new SphereGeometry(7.4, 44, 24, 0, Math.PI * 2, 0, Math.PI * 0.56), M.gold, 0, 24.1, 0); main.scale.y = 1.06;
  finial(g, 0, 31.8, 0, 1.1);
  return g;
}
// A mosque gate: striped arch, side windows, small gold dome
function gate() {
  const g = new Group();
  add(g, pierced(8, 9, 0.6, [[0, 0.02, 3.6, 6]]), M.cream, 0, 0, 1.6);
  add(g, pierced(8, 9, 0.6, [[0, 0.02, 3.6, 6]]), M.cream, 0, 0, -2.2);
  for (const s of [-1, 1]) {
    box(g, M.cream, 2, 9, 3.4, s * 3, 0, 0);
    add(g, pierced(5, 5.6, 0.6, [[0, 1, 2.1, 3.4]]), M.cream, s * 6.5, 0, 1.4); box(g, M.dark, 2.1, 3.2, 0.1, s * 6.5, 1.1, 1.5);
  }
  for (let i = 0; i < 11; i++) { const a = Math.PI * (i + 0.5) / 11; const b = box(g, i % 2 ? M.white : M.brick, 0.9, 0.72, 0.16, Math.cos(a) * 2.25, 0, 2.28); b.position.y = 3.5 + Math.sin(a) * 2.5; b.rotation.z = a; }
  for (const s of [-1, 1]) for (let i = 0; i < 4; i++) box(g, i % 2 ? M.white : M.brick, 0.9, 0.8, 0.16, s * 2.25, 0.1 + i * 0.8, 2.28);
  box(g, M.brick, 9, 0.7, 5.6, 0, 9, 0); dome(g, M.gold, 2.9, 0, 9.7, 0, 1);
  return g;
}
// The old white town gate on the road
function townGate() {
  const g = new Group();
  add(g, pierced(12, 12, 4, [[0, 0.02, 5, 8]]), M.white, 0, 0, -2);
  for (const s of [-1, 1]) { add(g, pierced(7, 7, 3, [[0, 0.02, 2.6, 4.4]]), M.white, s * 9.5, 0, -1.5); for (const z of [-1.7, 1.7]) box(g, M.green, 7, 0.4, 0.2, s * 9.5, 6, z); }
  for (const z of [-2.1, 2.1]) box(g, M.green, 12, 0.5, 0.25, 0, 10, z);
  battlements(g, -6, 6, 12, 1.4); battlements(g, -6, 6, 12, -1.8); battlements(g, -13, -6, 7, 0.9); battlements(g, 6, 13, 7, 0.9);
  box(g, M.white, 5, 1.4, 4, 0, 12, 0); dome(g, M.gold, 1.9, 0, 13.4, 0, 1);
  return g;
}

function palms(to, spots) {
  const leaf = new BufferGeometry(), p = [];
  for (let i = 0; i < 11; i++) {
    const a = i / 11 * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), q = (r, y, w) => [c * r - s * w, y, s * r + c * w];
    const A = q(0, 0, 0), B = q(1.6, 0.8, 0.42), C = q(1.6, 0.8, -0.42), D = q(3.3, -0.7, 0);
    p.push(...A, ...B, ...C, ...B, ...D, ...C);
  }
  leaf.setAttribute('position', new Float32BufferAttribute(p, 3)); leaf.computeVertexNormals();
  many(to, new CylinderGeometry(0.22, 0.36, 1, 7).translate(0, 0.5, 0), M.trunk, spots.map(([x, z, h]) => [x, 0, z, 1, h, 1]));
  many(to, leaf, mat('#56803a', { side: DoubleSide }), spots.map(([x, z, h], i) => [x, h, z, 1.15, 1.15, 1.15, i]));
}

function town(to) {
  const walls = [], roofs = [], free = (x, z) => x < -86 || x > 100 || z < -120 || (z > 104 && (x < 4 || x > 36));
  for (let gx = -300; gx <= 300; gx += 15) for (let gz = -300; gz <= 220; gz += 15) {
    const x = gx + rnd() * 6, z = gz + rnd() * 6;
    if (!free(x, z) || rnd() < 0.12) continue;
    const w = 7 + rnd() * 5, d = 7 + rnd() * 5, h = 3 + rnd() * 2.4, ry = (rnd() - 0.5) * 0.3;
    walls.push([x, h / 2, z, w, h, d, ry]); roofs.push([x, h + 1.1, z, w * 0.78, 2.2, d * 0.78, ry + Math.PI / 4]);
  }
  const w = many(to, new BoxGeometry(1, 1, 1), mat('#ffffff'), walls), r = many(to, new ConeGeometry(1, 1, 4), mat('#ffffff'), roofs.map(([x, y, z, a, b, c, ry]) => [x, y, z, a, b, c, ry]));
  const wc = ['#d9c3a0', '#cdb08c', '#e4d6bd', '#c9a37d'], rc = ['#a8532f', '#8f4a2e', '#b9623a', '#9c5b42', '#8a7466'], c = new Color();
  walls.forEach((_, i) => { w.setColorAt(i, c.set(wc[Math.floor(rnd() * wc.length)])); r.setColorAt(i, c.set(rc[Math.floor(rnd() * rc.length)])); });
  w.castShadow = r.castShadow = false;
}

export function build() {
  const scene = new Scene();
  const sky = document.createElement('canvas'); sky.width = 2; sky.height = 256;
  const g = sky.getContext('2d'), k = g.createLinearGradient(0, 0, 0, 256);
  k.addColorStop(0, '#5f94c4'); k.addColorStop(0.55, '#c3d3da'); k.addColorStop(1, '#f2dcc0'); g.fillStyle = k; g.fillRect(0, 0, 2, 256);
  scene.background = new CanvasTexture(sky); scene.background.colorSpace = SRGBColorSpace;
  scene.fog = new Fog('#e3d6c6', 190, 430);
  scene.add(new HemisphereLight('#dcebf7', '#b5825c', 1.5), new AmbientLight('#ffffff', 0.25));
  const sun = new DirectionalLight('#ffe2b8', 3.1); sun.position.set(70, 95, 90); sun.castShadow = true;
  Object.assign(sun.shadow.camera, { left: -120, right: 120, top: 110, bottom: -110, near: 10, far: 330 });
  sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.12; scene.add(sun);

  const flat = (m, w, d, x, y, z) => { const o = add(scene, new PlaneGeometry(w, d), m, x, y, z); o.rotation.x = -Math.PI / 2; o.castShadow = false; return o; };
  const ground = add(scene, new CircleGeometry(520, 48), M.plain, 0, -0.05, 0); ground.rotation.x = -Math.PI / 2; ground.castShadow = false;
  flat(M.paving, 82, 142, -38, 0.02, 24); flat(M.road, 14, 220, 18, 0.03, 46); flat(M.road, 112, 12, 40, 0.035, -50); flat(M.earth, 66, 120, 62, 0.025, 20);

  const p = palace(); p.position.set(30, 0, -62); scene.add(p);
  const m = mosque(); m.position.set(-42, 0, -2); scene.add(m);
  // The mosque wall and hedge along the road, with two gates
  for (const [z0, z1] of [[-46, -12], [8, 32], [52, 84]]) { box(scene, M.cream, 0.6, 2, z1 - z0, 4, 0, (z0 + z1) / 2); box(scene, M.hedge, 1.5, 1.3, z1 - z0, 6.2, 0, (z0 + z1) / 2); }
  const g2 = gate(); g2.position.set(3, 0, -2); g2.rotation.y = Math.PI / 2; scene.add(g2);
  const g1 = gate(); g1.position.set(3, 0, 42); g1.rotation.y = Math.PI / 2; scene.add(g1);
  const t = townGate(); t.position.set(18, 0, 92); scene.add(t);
  // Awnings and planting in the mosque court
  for (let i = 0; i < 4; i++) box(scene, i % 2 ? M.white : mat('#b98a8a'), 8, 0.25, 22, -30 + i * 8, 4, 62);
  many(scene, new CylinderGeometry(0.12, 0.12, 4), M.grey, [-34, -26, -18, -10, -2].flatMap(x => [51.5, 72.5].map(z => [x, 2, z])));
  box(scene, M.cream, 14, 5, 18, -66, 0, 74); box(scene, M.green, 15, 0.4, 19, -66, 5, 74);
  for (const x of [-62, -42, -22]) box(scene, M.hedge, 1.6, 1.1, 12, x, 0, 40);
  palms(scene, [[-72, 36, 8], [-54, 40, 7], [-30, 40, 8], [-14, 34, 7.5], [-8, 48, 7], [-76, 58, 8], [-46, 76, 7], [-10, -32, 6.5], [-76, -30, 8], [-4, -34, 7], [92, -30, 7], [96, 8, 8], [94, 44, 7.5]]);
  const round = [[-64, 46], [-50, 48], [-16, 46], [-70, 50], [88, -54], [98, -60], [101, -20], [100, 30], [99, 60], [-36, 47], [74, -108], [-30, -104], [-8, -100]];
  many(scene, new CylinderGeometry(0.2, 0.3, 2.4), M.trunk, round.map(([x, z]) => [x, 1.2, z]));
  many(scene, new SphereGeometry(1, 10, 8), M.leaf, round.map(([x, z], i) => [x, 3.6 + (i % 3) * 0.4, z, 2.5 + (i % 3) * 0.5, 2, 2.5 + (i % 2) * 0.5]));
  // Cars under the palace arcade and along the square: a body and a cabin each
  const cars = [];
  for (let i = 0; i < 17; i++) { const x = -18 + i * 6; if (x < 17 || x > 43) cars.push([x, -55.5, 0]); }
  for (let i = 0; i < 9; i++) cars.push([88, -28 + i * 7, Math.PI / 2]);
  const body = many(scene, new BoxGeometry(1.9, 0.75, 4.3), mat('#ffffff', { roughness: 0.4 }), cars.map(([x, z, a]) => [x, 0.75, z, 1, 1, 1, a]));
  many(scene, new CylinderGeometry(1.1, 1.45, 0.65, 4, 1).rotateY(Math.PI / 4).scale(0.85, 1, 1.15), M.dark, cars.map(([x, z, a]) => [x, 1.42, z, 1, 1, 1, a]));
  for (let i = 0; i < cars.length; i++) body.setColorAt(i, new Color(['#ecece8', '#4a4f55', '#a3a9ad', '#7a2320', '#2c4a69'][Math.floor(rnd() * 5)]));
  town(scene);
  return scene;
}

/** Starts the model in `host`. Returns { go(view, still), stop() }. */
export function start(host, { calm = false, onTouch = () => {} } = {}) {
  const renderer = new WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = PCFShadowMap;
  renderer.toneMapping = ACESFilmicToneMapping; renderer.toneMappingExposure = 1.12;
  const scene = build(), camera = new PerspectiveCamera(45, 1, 0.5, 900);
  const controls = new OrbitControls(camera, renderer.domElement);
  Object.assign(controls, { enableDamping: !calm, dampingFactor: 0.07, minDistance: 9, maxDistance: 210, maxPolarAngle: Math.PI * 0.49, enablePan: false, rotateSpeed: 0.55, zoomSpeed: 0.7 });
  // The page must still scroll: the wheel zooms only with Ctrl or Cmd held, and one finger up or down scrolls.
  renderer.domElement.addEventListener('wheel', e => { if (!e.ctrlKey && !e.metaKey) e.stopImmediatePropagation(); }, { capture: true });
  renderer.domElement.style.touchAction = 'pan-y';
  host.append(renderer.domElement);

  let flight = null, shown = true, frame = 0, drift = !calm;
  const size = () => { const w = host.clientWidth, h = host.clientHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.fov = w < h ? 62 : 45; camera.updateProjectionMatrix(); draw(); };
  const draw = () => { if (!frame) frame = requestAnimationFrame(tick); };
  function tick(now) {
    frame = 0;
    if (!shown) return;
    let busy = false;
    if (flight) {
      flight.t0 ??= now;
      const t = Math.min((now - flight.t0) / flight.ms, 1), e = t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;
      camera.position.lerpVectors(flight.p0, flight.p1, e); camera.position.y += Math.sin(Math.PI * e) * flight.lift;
      controls.target.lerpVectors(flight.q0, flight.q1, e);
      if (t === 1) flight = null;
      busy = true;
    }
    controls.autoRotate = drift && !flight; controls.autoRotateSpeed = 0.22;
    const moved = controls.update();
    renderer.render(scene, camera);
    if (busy || moved || drift) draw();
  }
  controls.addEventListener('start', () => { flight = null; drift = false; onTouch(); draw(); });
  controls.addEventListener('change', draw);
  const ro = new ResizeObserver(size); ro.observe(host);
  const io = new IntersectionObserver(([e]) => { shown = e.isIntersecting; if (shown) draw(); }); io.observe(host);
  addEventListener('visibilitychange', () => { if (!document.hidden) draw(); });

  return {
    go([px, py, pz, tx, ty, tz], { still = false, drifting = false } = {}) {
      const p1 = new Vector3(px, py, pz), q1 = new Vector3(tx, ty, tz);
      drift = drifting && !calm;
      if (calm || still) { camera.position.copy(p1); controls.target.copy(q1); flight = null; } else {
        const far = camera.position.distanceTo(p1);
        flight = { p0: camera.position.clone(), q0: controls.target.clone(), p1, q1, ms: Math.min(1200 + far * 14, 3400), lift: Math.min(far * 0.12, 16) };
      }
      draw();
    },
    turn(angle) { const v = camera.position.clone().sub(controls.target).applyAxisAngle(new Vector3(0, 1, 0), angle); camera.position.copy(controls.target).add(v); drift = false; flight = null; draw(); },
    zoom(by) { const v = camera.position.clone().sub(controls.target); v.setLength(Math.min(210, Math.max(9, v.length() * by))); camera.position.copy(controls.target).add(v); drift = false; flight = null; draw(); },
    stop() { cancelAnimationFrame(frame); ro.disconnect(); io.disconnect(); renderer.dispose(); renderer.domElement.remove(); },
  };
}
