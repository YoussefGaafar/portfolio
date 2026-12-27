import * as T from 'three';

// A small 3D map with places to visit. Used by "Career" and "Some of my work": each brings its own models, this file
// brings the light, the building blocks, the fitting and the camera. Picking a place flies straight to it; dragging turns the scene.
export async function diorama({ id, content, floor = -2.8 }) {
  const section = document.getElementById(id), canvas = section.querySelector('canvas'), panels = [...section.querySelectorAll('.panel')], chips = [...section.querySelectorAll('.chips button')];
  const still = matchMedia('(prefers-reduced-motion: reduce)'), upright = matchMedia('(max-width: 560px), (max-width: 1100px) and (orientation: portrait)');
  const pause = () => new Promise((r) => (window.scheduler?.postTask ? scheduler.postTask(r, { priority: 'background' }) : setTimeout(r, 0)));
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), ease = (t) => t * t * (3 - 2 * t), PI = Math.PI;
  const C = { base: '#2b2f38', deep: '#1a1d23', deeper: '#121419', steel: '#4a505c', ink: '#15171c', ivory: '#ece8df', gold: '#e8a935', blue: '#7dbdf7', slate: '#5b6472', mist: '#aeb6c2' };

  const small = innerWidth < 800, gl = new T.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
  gl.toneMapping = T.ACESFilmicToneMapping; gl.toneMappingExposure = 1.12;
  gl.shadowMap.enabled = true; gl.shadowMap.type = T.PCFSoftShadowMap;
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(30, 1, 0.5, 160);
  await pause();

  // Light: warm key, cool rim, soft studio reflections.
  const room = new T.Scene(); room.background = new T.Color('#0b0c0f');
  for (const [c, i, w, h, x, y, z] of [['#fff3e6', 6, 6, 5, -6, 7, 6], ['#8cc8ff', 5, 3, 9, 8, 2, -5], ['#ffffff', 2, 8, 3, 0, 8, -4]]) { const p = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(i), side: T.DoubleSide })); p.position.set(x, y, z); p.lookAt(0, 0, 0); room.add(p); }
  scene.environment = new T.PMREMGenerator(gl).fromScene(room, 0.04).texture;
  scene.add(new T.HemisphereLight('#dfe9f7', '#2a2622', 0.9));
  const sun = new T.DirectionalLight('#fff0dc', 2.6); sun.position.set(-9, 16, 10); sun.castShadow = true; sun.shadow.mapSize.setScalar(small ? 1024 : 2048);
  Object.assign(sun.shadow.camera, { left: -14, right: 14, top: 14, bottom: -14, near: 1, far: 45 }); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.03; scene.add(sun);
  const rim = new T.DirectionalLight('#8cc8ff', 1.5); rim.position.set(12, 7, -12); scene.add(rim);
  await pause();

  const mats = {}, ticks = [];
  const mat = (c, glow = 0, o) => mats[c + glow + (o ? JSON.stringify(o) : '')] ||= new T.MeshStandardMaterial({ color: c, roughness: 0.55, envMapIntensity: 0.55, emissive: glow ? c : '#000000', emissiveIntensity: glow, ...o });
  const METAL = { metalness: 0.75, roughness: 0.3, envMapIntensity: 1 };
  const add = (parent, geo, m, x = 0, y = 0, z = 0) => { const k = new T.Mesh(geo, typeof m === 'string' ? mat(m) : m); k.position.set(x, y, z); k.castShadow = k.receiveShadow = true; parent.add(k); return k; };
  const slab = (w, h, d, r) => { // a box with soft edges
    const s = new T.Shape(), a = w / 2, b = d / 2, bv = Math.min(0.06, h / 4, w / 7, d / 7); r = Math.max(bv * 1.6, Math.min(r, a * 0.9, b * 0.9));
    s.moveTo(-a + r, -b); s.lineTo(a - r, -b); s.quadraticCurveTo(a, -b, a, -b + r); s.lineTo(a, b - r); s.quadraticCurveTo(a, b, a - r, b); s.lineTo(-a + r, b); s.quadraticCurveTo(-a, b, -a, b - r); s.lineTo(-a, -b + r); s.quadraticCurveTo(-a, -b, -a + r, -b);
    const g = new T.ExtrudeGeometry(s, { depth: h - bv * 2, bevelEnabled: true, bevelSize: bv, bevelThickness: bv, bevelOffset: -bv, bevelSegments: 2, curveSegments: r > 1 ? 14 : 4 });
    g.translate(0, 0, -h / 2 + bv); g.rotateX(-PI / 2); return g; };
  const box = (p, w, h, d, m, x, y, z) => add(p, slab(w, h, d, 0.1), m, x, y, z);
  const cyl = (r, h, n = 40, r2 = r) => new T.CylinderGeometry(r2, r, h, n);
  const group = (parent, x = 0, y = 0, z = 0, ry = 0) => { const g = new T.Group(); g.position.set(x, y, z); g.rotation.y = ry; parent.add(g); return g; };
  const live = (o) => { o.userData.live = true; return o; };
  // Everything that never moves inside a group becomes one mesh per material, so the map stays cheap to draw.
  const bake = (g) => { g.updateMatrixWorld(true); const inv = g.matrixWorld.clone().invert(), sets = new Map(), old = [];
    const walk = (o) => { if (o !== g && o.userData.live) return; if (o.isMesh && !o.isInstancedMesh) { (sets.get(o.material) || sets.set(o.material, []).get(o.material)).push(o); old.push(o); } o.children.forEach(walk); }; walk(g);
    for (const [m, list] of sets) { const parts = list.map((o) => { const q = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone(); return q.applyMatrix4(inv.clone().multiply(o.matrixWorld)); }), n = parts.reduce((a, q) => a + q.attributes.position.count, 0), out = new T.BufferGeometry();
      for (const k of ['position', 'normal']) { const a = new Float32Array(n * 3); let at = 0; for (const q of parts) { a.set(q.attributes[k].array, at); at += q.attributes[k].array.length; } out.setAttribute(k, new T.BufferAttribute(a, 3)); }
      add(g, out, m).userData.live = true; }
    for (const o of old) { o.geometry.dispose(); const kids = o.children.filter((c) => c.userData.live); kids.forEach((c) => { g.attach(c); }); o.removeFromParent(); } };

  const UP = new T.Vector3(0, 1, 0);
  const GOLD = mat(C.gold, 0, METAL), STEEL = mat(C.steel, 0, METAL);
  const { rest, parts, discs = [], spots, pins = [], relayout } = await content({ T, gl, scene, C, METAL, GOLD, STEEL, mat, add, slab, box, cyl, group, live, bake, ticks, pause, small, upright, still, clamp, ease, PI, section });
  // look: what the camera looks at. from: the direction it stands in.
  const aimAll = () => (typeof spots === 'function' ? spots() : spots).map((s) => ({ look: new T.Vector3(...s.look), from: new T.Vector3(...s.from).normalize() })); let SPOTS = aimAll();

  const NEAR = SPOTS.map((_, i) => parts.map((_, j) => (i === 0 || i === j + 1 ? 1 : 0))), WHOLE = SPOTS.map((_, i) => (i === 0 ? 1 : 0)), TRIP = 0.85;
  let W = 0, H = 0, now = 0, trip = 1, yaw = 0, turn = 0, pitch = 0, drag = null, moved = 0, mx = 0, my = 0, sx = 0, sy = 0, t = 2.2, last = 0, raf = 0;
  const pose = (i) => ({ look: SPOTS[i].look.clone(), from: SPOTS[i].from.clone(), dist: 0, ox: 0, oy: 0, all: WHOLE[i], near: [...NEAR[i]] }), here = pose(0); let start = pose(0);
  // Real corners of every model, so each one can be fitted into the space the text leaves free.
  const probe = new T.PerspectiveCamera(30, 1, 0.5, 200), q3 = new T.Vector3(), cloudOf = (roots) => { const list = []; scene.updateMatrixWorld(true); for (const g of roots) g.traverse((o) => { if (!o.isMesh || o.isInstancedMesh || o.userData.ghost) return; const a = o.geometry.attributes.position, hop = Math.max(1, Math.floor(a.count / 160)); for (let i = 0; i < a.count; i += hop) list.push(new T.Vector3().fromBufferAttribute(a, i).applyMatrix4(o.matrixWorld)); }); return list; };
  let clouds = []; const survey = () => { clouds = [cloudOf([rest, ...parts]).filter((v) => v.y > floor), ...parts.map((g) => cloudOf([g]))]; pins.forEach((p, i) => { for (const h of [0, 0.9]) { const v = p.at().add(new T.Vector3(0, h, 0)); clouds[0].push(v); clouds[i + 1].push(v); } }); }; survey();
  const fitSpot = (i) => { const n = upright.matches, p = panels[i], pad = panels[0].offsetLeft, left = n ? 10 : p.dataset.over !== undefined ? pad * 0.6 : p.offsetLeft + p.offsetWidth + 24, area = n ? { x: 8, y: 6, w: W - 16, h: H - 12 } : { x: left, y: 84, w: W - left - pad * 0.6, h: H - 158 }; const s = SPOTS[i];
    const see = (d) => { probe.aspect = W / H; probe.position.copy(s.look).addScaledVector(s.from, d); probe.lookAt(s.look); probe.updateProjectionMatrix(); probe.updateMatrixWorld(); let l = 9, r = -9, b = 9, t2 = -9; for (const v of clouds[i]) { q3.copy(v).project(probe); l = Math.min(l, q3.x); r = Math.max(r, q3.x); b = Math.min(b, q3.y); t2 = Math.max(t2, q3.y); } return { w: (r - l) / 2 * W, h: (t2 - b) / 2 * H, x: ((l + r) / 2 + 1) / 2 * W, y: (1 - (b + t2) / 2) / 2 * H }; };
    let a = 5, z = 150; for (let k = 0; k < 20; k++) { const d = (a + z) / 2, v = see(d); if (v.w > area.w * 0.94 || v.h > area.h * 0.96) a = d; else z = d; } const v = see(z); s.fit = { d: z, ox: v.x - (area.x + area.w / 2), oy: v.y - (area.y + area.h / 2) }; };
  const measure = () => { const w = canvas.clientWidth, h = canvas.clientHeight; if (w !== W || h !== H) { W = w; H = h; gl.setPixelRatio(Math.min(devicePixelRatio || 1, small ? 1.75 : 1.6)); gl.setSize(W, H, false); } SPOTS.forEach((_, i) => fitSpot(i)); };
  // Every trip starts from wherever the camera is now, so any two places are one direct flight apart.
  const go = (i) => { if (i === now) return; start = { look: here.look.clone(), from: here.from.clone(), dist: here.dist, ox: here.ox, oy: here.oy, all: here.all, near: [...here.near] }; now = i; trip = still.matches ? 1 : 0; turn = 0; pitch = 0; yaw = ((yaw + PI) % (PI * 2) + PI * 2) % (PI * 2) - PI;
    panels.forEach((e, k) => e.classList.toggle('on', k === i)); chips.forEach((e, k) => e.setAttribute('aria-current', k === i)); };
  chips.forEach((e, i) => e.addEventListener('click', () => go(i)));
  const ray = new T.Raycaster(), pick = (e) => { const r = canvas.getBoundingClientRect(); ray.setFromCamera(new T.Vector2((e.clientX - r.left) / W * 2 - 1, 1 - (e.clientY - r.top) / H * 2), cam); const hits = parts.map((g, i) => [ray.intersectObject(g, true).find((h) => !h.object.isPoints)?.distance ?? Infinity, i + 1]).sort((a, b) => a[0] - b[0]); return hits[0][0] < Infinity ? hits[0][1] : 0; };
  canvas.addEventListener('pointerdown', (e) => { drag = [e.clientX, e.clientY]; moved = 0; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener('pointermove', (e) => { mx = e.clientX / W - 0.5; my = e.clientY / H - 0.5; if (!drag) return; moved += Math.abs(e.clientX - drag[0]) + Math.abs(e.clientY - drag[1]); turn -= (e.clientX - drag[0]) * 0.007; if (e.pointerType !== 'touch') pitch = clamp(pitch + (e.clientY - drag[1]) * 0.003, -0.35, 0.6); drag = [e.clientX, e.clientY]; });
  canvas.addEventListener('pointerup', (e) => { if (now === 0 && moved < 6) { const i = pick(e); if (i) go(i); } });
  for (const e of ['pointerup', 'pointercancel']) canvas.addEventListener(e, () => { drag = null; });
  const A = new T.Vector3(), D = new T.Vector3(), SIDE = new T.Vector3();
  const draw = (dt) => {
    const calm = still.matches, k = calm ? 1 : 1 - Math.exp(-dt * 6), solid = (q) => Math.max(0.001, q); if (!calm) t += dt; ticks.forEach((f) => f(t));
    trip = Math.min(1, trip + dt / TRIP); const u = 1 - (1 - trip) ** 3, goal = SPOTS[now], lerp = (a, b) => a + (b - a) * u;
    yaw += (turn - yaw) * (calm ? 1 : 1 - Math.exp(-dt * 9)); sx += ((calm ? 0 : mx) - sx) * k; sy += ((calm ? 0 : my) - sy) * k;
    here.look.copy(start.look).lerp(goal.look, u); here.from.copy(start.from).lerp(goal.from, u).normalize(); const f0 = start.dist ? start : { dist: SPOTS[0].fit.d, ox: SPOTS[0].fit.ox, oy: SPOTS[0].fit.oy }; here.dist = lerp(f0.dist, goal.fit.d); here.ox = lerp(f0.ox, goal.fit.ox); here.oy = lerp(f0.oy, goal.fit.oy); const swap = (a, b) => (b < a ? a * Math.max(0, 1 - trip * 4.5) : lerp(a, b)); here.all = swap(start.all, WHOLE[now]); here.near = start.near.map((v, j) => swap(v, NEAR[now][j]));
    const all = here.all; rest.visible = all > 0.01; rest.scale.setScalar(solid(all)); parts.forEach((g, j) => { const q = here.near[j]; g.visible = q > 0.01; g.scale.setScalar(solid(q)); if (discs[j]) { discs[j].visible = all < 0.99; discs[j].scale.setScalar(solid(1 - all)); } });
    const d = here.dist; A.copy(here.look); D.copy(here.from);
    D.applyAxisAngle(UP, yaw + sx * 0.22 + (calm ? 0 : Math.sin(t * 0.3) * 0.07)); SIDE.crossVectors(UP, D).normalize(); D.applyAxisAngle(SIDE, -clamp(pitch + sy * 0.12, -0.35, 0.6)); D.y = Math.max(0.06, D.y);
    cam.position.copy(A).addScaledVector(D, d); cam.aspect = W / H; cam.lookAt(A);
    cam.setViewOffset(W, H, here.ox, here.oy, W, H); cam.updateProjectionMatrix(); gl.render(scene, cam);
    pins.forEach((p, i) => { q3.copy(p.at()).project(cam); const x = (q3.x + 1) / 2 * W, y = (1 - q3.y) / 2 * H, on = now === 0 || now === i + 1; p.el.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-100%)`; p.el.style.opacity = on && q3.z < 1 ? 1 : 0; }); };
  measure(); let shape = W / H; const reshape = () => { shape = canvas.clientWidth / canvas.clientHeight; relayout?.(); SPOTS = aimAll(); survey(); measure(); start.dist = 0; trip = 1; };
  new ResizeObserver(() => { if (!canvas.clientHeight) return; if (relayout && upright.matches && Math.abs(canvas.clientWidth / canvas.clientHeight / shape - 1) > 0.03) reshape(); else measure(); }).observe(canvas); upright.addEventListener('change', reshape);
  await gl.compileAsync?.(scene, cam); draw(0.016); canvas.classList.add('on');
  const loopFrame = (time) => { raf = requestAnimationFrame(loopFrame); draw(Math.min(0.05, (time - last) / 1000 || 0.016)); last = time; };
  new IntersectionObserver(([e]) => { cancelAnimationFrame(raf); if (e.isIntersecting) { last = performance.now(); raf = requestAnimationFrame(loopFrame); } }).observe(section);
}
