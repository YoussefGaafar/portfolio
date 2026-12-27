import { diorama } from './diorama.js';

// "Some of my work": four projects on one island.
export const start = () => diorama({ id: 'work', content: async ({ T, scene, C, METAL, GOLD, STEEL, mat, add, slab, box, cyl, group, live, bake, ticks, pause, clamp, ease, PI }) => {
  // The island, its track and what travels on it
  const rest = group(scene), M = new T.Matrix4(), Q = new T.Quaternion(), UP = new T.Vector3(0, 1, 0), ONE = new T.Vector3(1, 1, 1);
  add(rest, slab(21, 0.9, 15, 2.2), C.base, 0, -0.45); add(rest, slab(20, 1.1, 14, 2.2), C.deep, 0, -1.35); add(rest, slab(16, 1, 10.6, 2), C.deeper, 0, -2.25);
  const pts = Array.from({ length: 64 }, (_, i) => { const a = i / 64 * PI * 2, c = Math.cos(a), s = Math.sin(a); return new T.Vector3(Math.sign(c) * Math.abs(c) ** 0.42 * 9.2, 0.1, Math.sign(s) * Math.abs(s) ** 0.42 * 6.2); });
  const loop = new T.CatmullRomCurve3(pts, true);
  for (const off of [0.32, -0.32]) { const rail = pts.map((q) => { const k = 1 + off / Math.hypot(q.x, q.z); return new T.Vector3(q.x * k, 0.12, q.z * k); }); add(rest, new T.TubeGeometry(new T.CatmullRomCurve3(rail, true), 220, 0.06, 6, true), GOLD); }
  const ties = new T.InstancedMesh(new T.BoxGeometry(0.16, 0.06, 1), mat(C.ink), 90);
  for (let i = 0; i < 90; i++) { const q = loop.getPointAt(i / 90), n = loop.getTangentAt(i / 90); Q.setFromAxisAngle(UP, Math.atan2(-n.z, n.x)); ties.setMatrixAt(i, M.compose(new T.Vector3(q.x, 0.04, q.z), Q, ONE)); }
  ties.receiveShadow = true; rest.add(ties);
  const carts = Array.from({ length: 9 }, (_, i) => { const g = live(group(rest)); box(g, 0.95, 0.24, 0.72, C.ivory, 0, 0.32, 0);
    if (i % 3 === 0) { box(g, 0.62, 0.16, 0.5, C.gold, 0, 0.53, 0); box(g, 0.56, 0.16, 0.46, C.blue, 0.03, 0.69, 0); box(g, 0.6, 0.16, 0.48, C.slate, -0.02, 0.85, 0); }
    if (i % 3 === 1) { const c = add(g, cyl(0.36, 0.12), GOLD, 0, 0.8, 0); c.rotation.x = PI / 2; }
    if (i % 3 === 2) { box(g, 0.6, 0.72, 0.08, C.ivory, 0, 0.8, 0); for (const s of [1, -1]) [0.2, 0.02, -0.16].forEach((y, k) => box(g, k ? 0.4 : 0.26, 0.08, 0.04, k ? C.mist : C.blue, k ? 0 : -0.07, 0.8 + y, 0.05 * s)); }
    bake(g); return g; });
  ticks.push((t) => carts.forEach((g, i) => { const u = (i / 9 + t * 0.012) % 1, q = loop.getPointAt(u), n = loop.getTangentAt(u); g.position.set(q.x, 0, q.z); g.rotation.y = Math.atan2(-n.z, n.x); }));
  const rack = group(rest, -0.6, 0, -3.9), LED = [0, 1, 2].map((i) => mat('#8fe3b0', 1 + i * 0.01));
  [-1.05, 0, 1.05].forEach((x, a) => { box(rack, 0.95, 2.6, 1.1, C.ink, x, 1.3, 0); for (const s of [1, -1]) for (let i = 0; i < 6; i++) { box(rack, 0.76, 0.26, 0.08, C.steel, x, 0.42 + i * 0.37, 0.55 * s); add(rack, new T.SphereGeometry(0.05, 8, 6), LED[(a + i * 2) % 3], x + 0.24, 0.42 + i * 0.37, 0.61 * s); } });
  ticks.push((t) => LED.forEach((m, i) => { m.emissiveIntensity = Math.sin(t * (2.2 + i) + i * 2) > 0 ? 1.8 : 0.15; }));
  [[-8, 3.6], [-7, 4.3], [-2.4, 4.4], [3.2, 4.8], [8.2, 0.2], [-8.2, -3.9], [-3, -4.7], [2, -5], [8.1, -4.4]].forEach(([x, z], i) => { const g = group(rest, x, 0, z), s = 0.8 + (i % 3) * 0.2; add(g, cyl(0.09, 0.6, 10), C.slate, 0, 0.3, 0); add(g, new T.IcosahedronGeometry(0.55 * s, 2), '#3d5d5a', 0, 0.95, 0); add(g, new T.IcosahedronGeometry(0.36 * s, 2), '#54807a', 0.18, 1.35, 0.1); });
  bake(rest); await pause();

  // Manar Fikir: a bookshop, finished on every side, with an open book standing on its roof
  const shop = group(scene, -5.2, 0, -0.4, 0.12), GLASS = mat('#ffd58a', 0.7);
  box(shop, 5, 3, 3.4, C.ivory, 0, 1.5, 0); box(shop, 5.3, 0.3, 3.7, C.gold, 0, 3.1, 0);
  box(shop, 2.5, 1.5, 0.12, GLASS, -0.9, 1.35, 1.72); box(shop, 1.1, 2, 0.14, C.ink, 1.45, 1, 1.72); add(shop, new T.SphereGeometry(0.07, 16, 12), GOLD, 1.1, 1, 1.84);
  for (const s of [-1, 1]) for (const z of [-0.8, 0.8]) box(shop, 0.12, 1.2, 0.95, GLASS, 2.52 * s, 1.6, z);
  for (const x of [-1.5, 0, 1.5]) box(shop, 0.95, 1.2, 0.12, GLASS, x, 1.6, -1.72);
  for (let i = 0; i < 8; i++) box(shop, 0.61, 0.1, 1.05, i % 2 ? C.ivory : C.gold, -2.15 + i * 0.615, 2.5, 2.1).rotation.x = 0.42;
  [C.blue, C.gold, C.slate, C.ink, C.blue, C.gold].forEach((c, i) => box(shop, 0.26, 0.8 + (i % 3) * 0.12, 0.14, c, -1.75 + i * 0.34, 1.02 + (i % 3) * 0.06, 1.86));
  [[C.blue, 1.5], [C.gold, 1.35], [C.slate, 1.45]].forEach(([c, w], i) => { const b = box(shop, w, 0.3, 1, c, 3.5, 0.16 + i * 0.32, 1.6); b.rotation.y = i * 0.25; box(b, w - 0.12, 0.2, 0.98, C.ivory, 0.08, 0, 0.03); });
  const book = group(shop, 0, 4.25, 0.2); book.rotation.x = 0.42;
  for (const s of [-1, 1]) { add(shop, cyl(0.07, 1.15, 14), STEEL, 0.9 * s, 3.78, 0.15); const c = box(book, 1.8, 0.12, 2.3, C.gold, s * 0.88, 0, 0), q = box(book, 1.62, 0.2, 2.1, C.ivory, s * 0.84, 0.15, 0); c.rotation.z = q.rotation.z = s * 0.2; for (let i = 0; i < 5; i++) box(q, i === 4 ? 0.7 : 1.15, 0.02, 0.09, C.mist, 0, 0.11, -0.7 + i * 0.32); }
  const page = live(group(book, 0, 0.2, 0)); box(page, 1.55, 0.03, 2, '#ffffff', 0.8, 0, 0);
  ticks.push((t) => { const e = Math.min(1, ((t * 0.32) % 1) * 1.7); page.rotation.z = 0.24 + (1 - Math.cos(e * PI)) / 2 * (PI - 0.48); });
  bake(shop); await pause();

  // Siraj: a card is tapped, the tick appears and the receipt prints
  const pay = group(scene, 0.6, 0, 2.3, -0.1), body = group(pay, 0, 0.3, 0); body.rotation.x = -0.5;
  box(pay, 3, 0.34, 2.8, C.deep, 0, 0.17, 0.1); const prop = box(pay, 1.2, 1.7, 0.3, C.steel, 0, 0.95, -0.95); prop.rotation.x = 0.1;
  box(body, 2, 3.1, 0.7, C.slate, 0, 1.65, 0); box(body, 1.6, 0.95, 0.1, mat('#dff0ff', 0.55), 0, 2.5, 0.37);
  for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) box(body, 0.42, 0.28, 0.12, r === 3 ? [C.ink, C.gold, C.blue][c] : C.ivory, -0.54 + c * 0.54, 1.72 - r * 0.4, 0.4);
  const tick = live(group(body, 0, 2.5, 0.46)); box(tick, 0.14, 0.3, 0.06, C.ink, -0.17, -0.06, 0).rotation.z = 0.78; box(tick, 0.14, 0.56, 0.06, C.ink, 0.1, 0.04, 0).rotation.z = -0.7;
  const slip = live(box(body, 1.2, 1.5, 0.05, '#ffffff', 0, 3.3, -0.1)); [0.45, 0.2, -0.05].forEach((y, i) => box(slip, i ? 0.8 : 0.5, 0.07, 0.03, C.mist, 0, y, 0.03));
  const card = live(group(pay)); box(card, 2.1, 1.3, 0.09, C.gold, 0, 0, 0); box(card, 0.38, 0.3, 0.04, C.ivory, -0.65, 0.12, 0.05); box(card, 1.5, 0.1, 0.03, C.ink, -0.1, -0.25, 0.05); box(card, 0.8, 0.09, 0.03, C.ink, -0.45, -0.44, 0.05); box(card, 2.08, 0.26, 0.03, C.ink, 0, 0.3, -0.05);
  ticks.push((t) => { const k = (t * 0.2) % 1, e = ease(k < 0.25 ? k / 0.25 : k < 0.45 ? 1 : k < 0.65 ? 1 - (k - 0.45) / 0.2 : 0), paid = k > 0.3 && k < 0.96; card.position.set(2.75 - e, 2.7 + Math.sin(t * 1.6) * 0.08 - e * 0.3, 0.9 + e * 0.4); card.rotation.set(-0.3, -0.55 + e * 0.35, 0.18 - e * 0.18); tick.scale.setScalar(paid ? Math.min(1, (k - 0.3) * 14) : 0.001); slip.position.y = 2.6 + (paid ? Math.min(1, (k - 0.34) * 4) : 0) * 1.05; });
  for (let i = 0; i < 5; i++) add(pay, cyl(0.42, 0.15), GOLD, -2 + (i % 2) * 0.05, 0.08 + i * 0.155, 1.2);
  bake(pay); await pause();

  // Tujar: the chambers, and a form that builds itself from a template
  const city = group(scene, 4.8, 0, -2.5, -0.08), lit = new T.InstancedMesh(new T.BoxGeometry(0.26, 0.34, 0.06), mat('#ffd27a', 0.9), 420); let n = 0;
  [[-2.2, 3.6, 0.5, C.slate], [-0.5, 5.6, -0.5, C.ivory], [1.3, 4.3, 0.2, C.steel], [2.9, 2.9, 0.7, C.gold]].forEach(([x, h, z, c], k) => { box(city, 1.5, h, 1.5, c, x, h / 2, z); box(city, 1.1, 0.24, 1.1, C.ink, x, h + 0.1, z); if (k === 1) { add(city, cyl(0.05, 1.5, 10), STEEL, x, h + 0.9, z); add(city, new T.SphereGeometry(0.13, 16, 12), mat(C.blue, 1.6), x, h + 1.7, z); }
    for (let side = 0; side < 4; side++) { const a = side * PI / 2; Q.setFromAxisAngle(UP, a); for (let r = 0; r < Math.floor((h - 0.5) / 0.6); r++) for (let i = 0; i < 3; i++) { if ((r * 7 + i * 3 + k + side) % 5 === 0) continue; const p = new T.Vector3(-0.43 + i * 0.43, 0, 0.77).applyQuaternion(Q); lit.setMatrixAt(n++, M.compose(p.add(new T.Vector3(x, 0.6 + r * 0.6, z)), Q, ONE)); } } });
  lit.count = n; city.add(lit);
  const form = group(city, -0.3, 0, 3.2, 0.5); box(form, 2.3, 2.9, 0.12, C.ivory, 0, 2.2, 0); for (const s of [-1, 1]) { add(form, cyl(0.06, 1, 12), STEEL, 0.8 * s, 0.4, 0); add(form, cyl(0.2, 0.08, 24), STEEL, 0.8 * s, 0.04, 0); }
  const rows = [[C.blue, 1.2, 0.26, 1.05], [C.mist, 1.8, 0.34, 0.55], [C.mist, 1.8, 0.34, 0.08], [C.mist, 1.8, 0.34, -0.39], [C.gold, 0.95, 0.38, -0.98]].map(([c, w, h, y]) => { const m = live(box(form, w, h, 0.1, c, w < 1.5 ? -(1.8 - w) / 2 : 0, 2.2 + y, 0.1)); m.home = m.position.clone(); return m; });
  ticks.push((t) => { const k = (t * 0.16) % 1; rows.forEach((m, i) => { const e = (1 - (1 - clamp((k - 0.06 - i * 0.09) * 7)) ** 3) * (1 - clamp((k - 0.9) * 10)); m.position.set(m.home.x + (1 - e) * (i % 2 ? 1.2 : -1.2), m.home.y, m.home.z + (1 - e) * 1.1); m.scale.setScalar(Math.max(0.001, e)); }); });
  bake(city); await pause();

  // ScanMate: one rigid rig. Rail, carriage, mast, head and camera share a single pivot, so nothing can drift apart at any angle.
  const lab = group(scene, 6.4, 0, 3.4), RAIL = 1.62;
  add(lab, cyl(1.95, 0.12, 72), C.deep, 0, 0.06, 0); add(lab, cyl(1.12, 0.3, 64), C.ivory, 0, 0.27, 0); add(lab, new T.TorusGeometry(RAIL, 0.05, 12, 96), GOLD, 0, 0.17, 0).rotation.x = PI / 2;
  const profile = new T.SplineCurve([[0.02, 0], [0.45, 0], [0.62, 0.35], [0.66, 0.7], [0.4, 1.2], [0.28, 1.45], [0.42, 1.7]].map(([a, b]) => new T.Vector2(a, b))).getPoints(48);
  add(lab, new T.LatheGeometry(profile, 56), mat(C.slate, 0, { side: T.DoubleSide, roughness: 0.38 }), 0, 0.42, 0);
  bake(lab);
  const cloud = new T.LatheGeometry(profile.filter((_, i) => i > 3 && i % 2 === 0).map((p) => new T.Vector2(p.x + 0.035, p.y)), 56), seen = new Float32Array(cloud.attributes.position.count * 3); cloud.setAttribute('color', new T.BufferAttribute(seen, 3)); cloud.deleteAttribute('normal');
  const dots = new T.Points(cloud, new T.PointsMaterial({ size: 0.042, toneMapped: false, vertexColors: true, transparent: true, blending: T.AdditiveBlending, depthWrite: false })); dots.position.y = 0.42; lab.add(dots);
  const rig = live(group(lab)), carriage = group(rig, 0, 0, RAIL), DARK = mat(C.ink, 0, { roughness: 0.35, metalness: 0.4 });
  box(carriage, 0.5, 0.14, 0.34, DARK, 0, 0.27, 0); for (const x of [-0.17, 0.17]) for (const z of [-0.1, 0.1]) { const w = add(carriage, cyl(0.055, 0.05, 20), STEEL, x, 0.19, z); w.rotation.x = PI / 2; }
  add(carriage, cyl(0.1, 0.1, 24, 0.075), STEEL, 0, 0.38, 0); add(carriage, cyl(0.045, 1.35, 20), STEEL, 0, 1.02, 0); add(carriage, cyl(0.07, 0.1, 24), GOLD, 0, 1.25, 0);
  const head = group(carriage, 0, 1.72, 0); add(head, new T.SphereGeometry(0.085, 24, 16), DARK, 0, 0, 0); head.rotation.x = -0.34; // the ball joint tilts the camera to the middle of the vase
  box(head, 0.36, 0.05, 0.26, STEEL, 0, 0.1, 0); box(head, 0.62, 0.4, 0.26, GOLD, 0, 0.32, 0); box(head, 0.14, 0.42, 0.32, DARK, 0.27, 0.32, 0); box(head, 0.24, 0.13, 0.2, GOLD, -0.02, 0.56, 0); box(head, 0.4, 0.26, 0.03, mat('#bfe0ff', 0.45), -0.06, 0.31, 0.14); add(head, cyl(0.045, 0.04, 20), STEEL, 0.25, 0.55, 0);
  for (const [r, d, z, m] of [[0.17, 0.1, -0.17, DARK], [0.15, 0.12, -0.27, STEEL], [0.165, 0.05, -0.34, DARK]]) add(head, cyl(r, d, 36), m, -0.04, 0.32, z).rotation.x = PI / 2;
  const glass = add(head, new T.SphereGeometry(0.125, 28, 14, 0, PI * 2, 0, PI / 2), mat('#1d3f66', 0.25, { roughness: 0.08, metalness: 0.2, envMapIntensity: 1.6 }), -0.04, 0.32, -0.345); glass.scale.y = 0.35; glass.rotation.x = -PI / 2;
  bake(rig);
  const beam = add(rig, new T.ConeGeometry(0.62, 1, 40, 1, true), new T.MeshBasicMaterial({ color: '#8cc8ff', transparent: true, opacity: 0.09, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide })); beam.castShadow = beam.receiveShadow = false; beam.userData.ghost = true;
  { rig.updateMatrixWorld(true); const eye = rig.worldToLocal(glass.parent ? glass.getWorldPosition(new T.Vector3()) : new T.Vector3(-0.04, 0, 0)); if (!glass.parent) { head.updateMatrixWorld(true); eye.copy(rig.worldToLocal(head.localToWorld(new T.Vector3(-0.04, 0.32, -0.38)))); } const aim = new T.Vector3(0, 1.15, 0), way = aim.clone().sub(eye), len = way.length(); const reach = 0.62; beam.scale.set(reach, len * reach, reach); beam.position.copy(eye).addScaledVector(way, reach / 2); beam.quaternion.setFromUnitVectors(UP, way.normalize().negate()); }
  const at = cloud.attributes.position, gold3 = new T.Color(C.gold), blue3 = new T.Color('#bfe0ff');
  ticks.push((t) => { const a = t * 0.55; rig.rotation.y = a; for (let i = 0; i < at.count; i++) { const gap = (((a - Math.atan2(at.getX(i), at.getZ(i))) % (PI * 2)) + PI * 2) % (PI * 2), k = 0.16 + 0.95 * Math.exp(-gap * 0.75), f = Math.exp(-gap * 3); seen[i * 3] = (gold3.r + (blue3.r - gold3.r) * f) * k; seen[i * 3 + 1] = (gold3.g + (blue3.g - gold3.g) * f) * k; seen[i * 3 + 2] = (gold3.b + (blue3.b - gold3.b) * f) * k; } cloud.attributes.color.needsUpdate = true; });
  await pause();

  // Each project also has its own plinth, used when the rest of the map steps back.
  const parts = [shop, pay, city, lab], discs = [[4.7, 0.5, 0.3], [3.3, 0.2, 0.3], [4.6, 0.3, 0.7], [2.5, 0, 0]].map(([r, x, z], i) => { const g = group(parts[i]); add(g, cyl(r, 0.5, 96), C.base, x, -0.27, z); add(g, cyl(r * 0.86, 0.6, 96), C.deep, x, -0.8, z); add(g, new T.TorusGeometry(r, 0.03, 8, 128), GOLD, x, -0.03, z).rotation.x = PI / 2; return g; });
  return { rest, parts, discs, spots: [{ look: [0, -0.2, 0], from: [13.6, 15, 25.5] }, { look: [-4.8, 1.95, -0.1], from: [4.4, 4.6, 17.6] }, { look: [0.8, 1.6, 2.5], from: [4.6, 4.6, 13.4] }, { look: [5.1, 2.9, -1.9], from: [7.8, 6.4, 16] }, { look: [6.4, 0.95, 3.4], from: [2.8, 3, 8] }] };
} });
