import { diorama } from './diorama.js';
import { makeEmblem } from './emblem3d.js';

// "Career": five islands climbing from the first internship to today, where the emblem hovers over the current job.
export const start = () => diorama({ id: 'career', floor: -99, content: async ({ T, gl, scene, C, GOLD, STEEL, mat, add, box, cyl, group, live, bake, ticks, pause, upright, clamp, PI, section }) => {
  const WIDE = [[-9.6, 0, 2.2], [-4.9, 1.1, -1.4], [0, 2.1, 1.8], [4.9, 3.3, -1.2], [10.2, 4.8, 1]], TALL = [[-4.7, 0, 2.6], [4.3, 0.7, 2], [-0.9, 4.5, 0], [4.9, 7.4, -1.4], [-3.9, 9.4, -2.4]];
  // Upright screens: the path winds across the full width, and stretches to fill the free space: taller on tall screens, wider on short ones.
  const board = section.querySelector('.map'), places = () => { if (!upright.matches) return WIDE; const ratio = board.clientHeight / board.clientWidth, up = clamp(ratio, 0.95, 1.5), out = clamp(1.12 / ratio, 1, 1.38); return TALL.map(([x, y, z]) => [x * out, y * up, z]); };
  const SIZE = [2.1, 2.25, 2, 2.4, 2.8], rest = group(scene), isles = SIZE.map(() => group(scene)), top = [2.5, 3.5, 2.6, 2.9, 5.5];
  const rock = mat(C.deeper, 0, { flatShading: true, roughness: 0.9 }), RIM = mat(C.steel, 0, { metalness: 0.7, roughness: 0.35 });
  isles.forEach((g, i) => { const r = SIZE[i]; add(g, cyl(r, 0.36, 64), C.base, 0, -0.18, 0); add(g, new T.CylinderGeometry(r * 0.94, r * 0.5, 0.9, 11), rock, 0, -0.8, 0); add(g, new T.CylinderGeometry(r * 0.5, r * 0.1, 1.1, 9), rock, 0.06, -1.78, 0); add(g, new T.TorusGeometry(r, 0.035, 8, 96), i === 4 ? GOLD : RIM, 0, -0.01, 0).rotation.x = PI / 2; });
  const tree = (g, x, z, s = 1) => { add(g, cyl(0.07 * s, 0.5 * s, 8), C.slate, x, 0.25 * s, z); add(g, new T.IcosahedronGeometry(0.42 * s, 2), '#3d5d5a', x, 0.78 * s, z); add(g, new T.IcosahedronGeometry(0.27 * s, 2), '#54807a', x + 0.13, 1.08 * s, z + 0.08); };
  await pause();

  // 2022, testing: a delivery truck next to the checklist that proves it works
  const a = isles[0]; box(a, 1.5, 0.95, 0.9, C.ivory, -0.35, 0.85, 0.35); box(a, 0.62, 0.72, 0.86, C.blue, 0.78, 0.73, 0.35); box(a, 0.06, 0.32, 0.66, C.ink, 1.08, 0.86, 0.35); box(a, 2.3, 0.14, 0.8, C.ink, 0, 0.33, 0.35);
  for (const x of [-0.72, 0.72]) for (const z of [-0.06, 0.76]) { const w = add(a, cyl(0.22, 0.16, 24), C.ink, x, 0.22, z); w.rotation.x = PI / 2; add(a, cyl(0.09, 0.18, 16), STEEL, x, 0.22, z).rotation.x = PI / 2; }
  const list = group(a, 0.05, 0, -0.95); box(list, 1.5, 1.8, 0.1, C.ivory, 0, 1.15, 0); box(list, 0.5, 0.16, 0.16, C.steel, 0, 2.04, 0.02); for (const s of [-0.55, 0.55]) add(list, cyl(0.045, 0.4, 10), STEEL, s, 0.16, 0);
  const ticksOn = [0, 1, 2].map((i) => { const y = 1.62 - i * 0.44; box(list, 0.78, 0.1, 0.05, C.mist, 0.22, y, 0.07); const t = live(group(list, -0.45, y, 0.08)); box(t, 0.07, 0.15, 0.05, C.gold, -0.07, -0.02, 0).rotation.z = 0.8; box(t, 0.07, 0.29, 0.05, C.gold, 0.06, 0.03, 0).rotation.z = -0.7; return t; });
  ticks.push((t) => ticksOn.forEach((k, i) => k.scale.setScalar(Math.max(0.001, clamp(((t * 0.35) % 1) * 5 - 0.4 - i * 0.8) * clamp((1 - ((t * 0.35) % 1)) * 12))))); tree(a, -1.5, -0.6, 0.9);

  // 2023, university: columns, steps and a graduation cap
  const b = isles[1]; for (const [w, h, d, y] of [[2.9, 0.16, 2, 0.08], [2.65, 0.16, 1.8, 0.24], [2.4, 1.2, 1.25, 0.92]]) box(b, w, h, d, C.ivory, 0, y, y > 0.5 ? -0.2 : 0); box(b, 2.7, 0.18, 1.8, C.ivory, 0, 1.62, 0);
  for (const x of [-1.05, -0.35, 0.35, 1.05]) add(b, cyl(0.12, 1.24, 20, 0.105), C.ivory, x, 0.93, 0.66); box(b, 0.5, 0.86, 0.06, C.ink, 0, 0.75, 0.45);
  const gable = new T.Shape([[-1.35, 0], [1.35, 0], [0, 0.62]].map(([x, y]) => new T.Vector2(x, y))), roof = new T.ExtrudeGeometry(gable, { depth: 1.7, bevelEnabled: false }); roof.translate(0, 0, -0.85); add(b, roof, C.slate, 0, 1.7, 0);
  const cap = live(group(b, 0, 2.86, 0)); box(cap, 1.15, 0.07, 1.15, C.ink, 0, 0.16, 0).rotation.y = PI / 4; add(cap, cyl(0.33, 0.26, 28, 0.36), C.ink, 0, 0, 0); add(cap, new T.SphereGeometry(0.05, 12, 8), GOLD, 0, 0.22, 0); box(cap, 0.03, 0.03, 0.62, GOLD, 0, 0.21, 0.3); add(cap, cyl(0.045, 0.34, 10), GOLD, 0, 0.05, 0.62); bake(cap);
  ticks.push((t) => { cap.position.y = 2.86 + Math.sin(t * 1.4) * 0.09; cap.rotation.y = t * 0.5; }); tree(b, 1.7, 0.7, 0.8); tree(b, -1.72, 0.55, 0.7); await pause();

  // 2023, performance reviews: a live chart in place of spreadsheets
  const c = isles[2]; box(c, 2.4, 1.5, 0.12, C.ink, 0, 1.15, -0.6); box(c, 2.2, 1.3, 0.06, C.deep, 0, 1.15, -0.53); add(c, cyl(0.07, 0.5, 12), STEEL, 0, 0.24, -0.6); box(c, 0.9, 0.08, 0.5, STEEL, 0, 0.04, -0.6);
  const bars = [0.5, 0.72, 0.6, 0.95].map((h, i) => { const k = live(box(c, 0.3, 1, 0.08, i === 3 ? GOLD : mat(C.blue, 0.25), -0.72 + i * 0.48, 1, -0.46)); k.userData.h = h; return k; });
  ticks.push((t) => bars.forEach((k, i) => { const h = k.userData.h * (0.82 + 0.18 * Math.sin(t * 1.6 + i * 1.3)); k.scale.y = h; k.position.y = 0.62 + h / 2; })); for (let i = 0; i < 4; i++) box(c, 0.95 - i * 0.04, 0.07, 0.68, i % 2 ? C.mist : C.ivory, -0.72, 0.05 + i * 0.08, 0.75).rotation.y = i * 0.12; add(c, cyl(0.2, 0.26, 24), C.slate, 0.85, 0.13, 0.8); tree(c, 1.4, 0.1, 0.7);

  // 2024, Angular: forms built from templates, and a wall of shared components
  const d = isles[3]; const form = group(d, -0.75, 0, -0.45, 0.28); box(form, 1.55, 2, 0.1, C.ivory, 0, 1.3, 0); for (const s of [-0.55, 0.55]) add(form, cyl(0.045, 0.5, 10), STEEL, s, 0.2, 0);
  const lines = [[C.blue, 0.75, 0.17, 0.72], [C.mist, 1.22, 0.22, 0.38], [C.mist, 1.22, 0.22, 0.06], [C.mist, 1.22, 0.22, -0.26], [C.gold, 0.62, 0.25, -0.66]].map(([col, w, h, y]) => { const k = live(box(form, w, h, 0.08, col, w < 1 ? -(1.22 - w) / 2 : 0, 1.3 + y, 0.08)); k.userData.x = k.position.x; return k; });
  ticks.push((t) => { const u = (t * 0.17) % 1; lines.forEach((k, i) => { const e = (1 - (1 - clamp((u - 0.05 - i * 0.08) * 7)) ** 3) * (1 - clamp((u - 0.92) * 12)); k.scale.setScalar(Math.max(0.001, e)); k.position.x = k.userData.x + (1 - e) * (i % 2 ? 0.8 : -0.8); }); });
  const blocks = Array.from({ length: 25 }, (_, i) => live(box(d, 0.25, 0.25, 0.25, [C.blue, C.slate, C.ivory, C.gold, C.steel][(i * 7 + ((i / 5) | 0)) % 5], 0.42 + (i % 5) * 0.31, 0.16, -0.35 + ((i / 5) | 0) * 0.31)));
  ticks.push((t) => blocks.forEach((k, i) => { k.position.y = 0.16 + Math.max(0, Math.sin(t * 1.8 - (i % 5) * 0.5 - ((i / 5) | 0) * 0.5)) * 0.3; })); tree(d, -1.75, 0.8, 0.8); await pause();

  // Now: the whole stack, screen and servers, with the emblem above it
  const e = isles[4]; add(e, cyl(1.75, 0.22, 64), C.deep, 0, 0.11, 0); add(e, new T.TorusGeometry(1.75, 0.03, 8, 96), GOLD, 0, 0.22, 0).rotation.x = PI / 2;
  box(e, 1.7, 1.1, 0.1, C.ink, 0.42, 1.12, 0.1); box(e, 1.54, 0.94, 0.05, mat('#14263a', 0.5), 0.42, 1.12, 0.16); box(e, 0.12, 0.4, 0.1, STEEL, 0.42, 0.42, 0.05); box(e, 0.75, 0.06, 0.45, STEEL, 0.42, 0.25, 0.1); for (const [x, y, w, col] of [[0.05, 1.42, 0.62, C.gold], [0.2, 1.24, 0.92, C.blue], [0.08, 1.06, 0.68, C.mist], [0.28, 0.88, 1.06, C.blue]]) box(e, w, 0.07, 0.04, mat(col, 0.45), x, y, 0.2);
  for (const x of [-1.12, -0.68]) { box(e, 0.38, 1.35, 0.6, C.ink, x, 0.9, -0.05); for (let i = 0; i < 5; i++) { box(e, 0.3, 0.13, 0.05, C.steel, x, 0.46 + i * 0.22, 0.26); add(e, new T.SphereGeometry(0.025, 8, 6), mat('#8fe3b0', 1.4), x + 0.1, 0.46 + i * 0.22, 0.3); } }
  const { badge, metal } = makeEmblem(gl); metal.forEach((q) => { q.transparent = false; }); badge.scale.setScalar(0.33); live(badge); e.add(badge);
  const beam = live(add(e, new T.CylinderGeometry(1.25, 0.75, 3.4, 40, 1, true), new T.MeshBasicMaterial({ color: '#e8b64c', transparent: true, opacity: 0.07, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide }), 0, 2, 0)); beam.castShadow = beam.receiveShadow = false; beam.userData.ghost = true;
  ticks.push((t) => { badge.position.y = 3.5 + Math.sin(t * 1.2) * 0.1; badge.rotation.y = Math.sin(t * 0.55) * 0.38; }); isles.forEach(bake); await pause();

  // A trail of light hops from island to island, always towards today
  const HOPS = 15, trail = new T.InstancedMesh(new T.SphereGeometry(0.075, 12, 8), new T.MeshBasicMaterial({ color: '#ffffff' }), HOPS * 4), path = [], M = new T.Matrix4(), Q = new T.Quaternion(), S = new T.Vector3(), dim = new T.Color('#4a4436'), hot = new T.Color('#ffd27a'), mixed = new T.Color(); trail.frustumCulled = false; rest.add(trail);
  const relayout = () => { const at = places(); isles.forEach((g, i) => { g.position.set(...at[i]); g.userData.y = at[i][1]; }); path.length = 0; for (let i = 0; i < 4; i++) { const p = new T.Vector3(...at[i]), q = new T.Vector3(...at[i + 1]), way = q.clone().sub(p).setY(0).normalize(); p.addScaledVector(way, SIZE[i] + 0.15); q.addScaledVector(way, -SIZE[i + 1] - 0.15); const mid = p.clone().lerp(q, 0.5); mid.y = Math.max(p.y, q.y) + 0.9; const curve = new T.QuadraticBezierCurve3(p, mid, q); for (let j = 0; j < HOPS; j++) path.push(curve.getPoint(j / (HOPS - 1))); } }; relayout();
  ticks.push((t) => { const head = (t * 0.2) % 1.15 * path.length; path.forEach((p, i) => { const gap = head - i, glow = gap > 0 ? Math.exp(-gap * 0.22) : 0; trail.setMatrixAt(i, M.compose(p, Q, S.setScalar(0.7 + glow * 1.3))); trail.setColorAt(i, mixed.copy(dim).lerp(hot, glow)); }); trail.instanceMatrix.needsUpdate = trail.instanceColor.needsUpdate = true; isles.forEach((g, i) => { g.position.y = g.userData.y + Math.sin(t * 0.8 + i * 1.3) * 0.07; }); });
  const pins = [...section.querySelectorAll('.pin3')].map((el, i) => ({ el, at: () => isles[i].position.clone().setY(isles[i].position.y + top[i]) }));
  const spots = () => { const tall = upright.matches, at = places(); return [{ look: tall ? [0, at[4][1] / 2, 0] : [0.4, 2.6, 0], from: tall ? [0.1, 0.45, 1] : [-0.08, 0.42, 1] }, ...at.map(([x, y, z], i) => ({ look: [x, y + 0.9, z], from: [[0.35, 0.42, 1], [-0.3, 0.4, 1], [0.25, 0.4, 1], [-0.12, 0.45, 1], [0.12, 0.28, 1]][i] }))]; };
  return { rest, parts: isles, spots, pins, relayout };
} });
