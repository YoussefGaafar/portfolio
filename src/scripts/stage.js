import * as T from 'three';
import { letterG, letterY } from '../data/emblem.js';
import { makeEmblem } from './emblem3d.js';
import { $, $$, still, clamp, mix, ease, m, travel, load, opening, onFrame } from './ui.js';


export async function start() {
  // Set up in small steps, handing the thread back in between so scrolling and taps never wait.
  const pause = () => new Promise((r) => (window.scheduler?.postTask ? scheduler.postTask(r, { priority: 'user-visible' }) : setTimeout(r, 0)));
  const small = innerWidth < 800, canvas = $('#stage'), gl = new T.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
  gl.toneMapping = T.ACESFilmicToneMapping; gl.toneMappingExposure = 1.15;
  let dpr = Math.min(devicePixelRatio || 1, small ? 1.75 : 1.75), W = 0, H = 0;
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(28, 1, 0.5, 90);
  await pause();
  // Soft studio reflections
  const room = new T.Scene(), panel = (c, i, w, h, x, y, z) => { const p = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(i), side: T.DoubleSide })); p.position.set(x, y, z); p.lookAt(0, 0, 0); room.add(p); };
  room.background = new T.Color('#08090b'); panel('#fff3e6', 7, 5, 5, -6, 6, 6); panel('#8cc8ff', 5, 3, 9, 8, 1, -5); panel('#8cc8ff', 3, 3, 8, -8, 0, -6); panel('#ffffff', 1.6, 8, 2, 0, -5, 7);
  scene.environment = new T.PMREMGenerator(gl).fromScene(room, 0.035).texture;
  await pause();
  const key = new T.DirectionalLight('#fff0df', 2.2); key.position.set(-5, 10, 9); scene.add(key);
  const rim = new T.DirectionalLight('#8cc8ff', 2.4); rim.position.set(6, 4, -8); scene.add(rim);


  const SZ = 8, U = { uTime: { value: 0 }, uTo: { value: 1 }, uPx: { value: 1 }, uShow: { value: 1 }, uSpin: { value: 0 }, uFrom: { value: new T.Color('#e8b64c').convertLinearToSRGB() }, uTint: { value: new T.Color('#e8b64c').convertLinearToSRGB() } };
  // Particles: they build my initials first, then a drawing for each thing I do.
  const N = small ? 14000 : 30000, rnd = new Float32Array(N), from = new Float32Array(N * 3), to = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) rnd[i] = Math.random();
  await pause();
  const R = Math.random, j3 = (s) => (R() - 0.5) * s, rect = (x, y, w, h, z) => [x + R() * w, y + R() * h, z + j3(0.04)], edge = (x, y, w, h, z) => { let t = R() * (w + h) * 2; if (t < w) return [x + t, y, z + j3(0.12)]; t -= w; if (t < w) return [x + t, y + h, z + j3(0.12)]; t -= w; return t < h ? [x, y + t, z + j3(0.12)] : [x + w, y + t - h, z + j3(0.12)]; };
  // The emblem as points: mostly along its edges, so the particles draw it before the metal appears.
  const MARK = { k: 0.74, y: -0.4, z: 0.32 }, inside = (poly, x, y) => { let r = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [a, b] = poly[i], [c, d] = poly[j]; if ((b > y) !== (d > y) && x < (c - a) * (y - b) / (d - b) + a) r = !r; } return r; };
  const initials = () => { const poly = R() < 0.66 ? letterG : letterY; if (R() < 0.6) { const i = (R() * poly.length) | 0, [a, b] = poly[i], [c, d] = poly[(i + 1) % poly.length], k = R(); return [mix(a, c, k), mix(b, d, k), R() < 0.7 ? MARK.z : -MARK.z]; } for (;;) { const x = j3(5.8), y = -0.4 + j3(6.2); if (inside(poly, x, y)) return [x, y, MARK.z]; } };
  const SHAPES = {
    initials: { c: '#e8b64c', f: () => { const [x, y, z] = initials(); return [x * MARK.k, y * MARK.k + MARK.y, z]; } },
    swarm: { c: '#e8b64c', f: (i) => { const a = i / N * 90 + R(), r = 4 + R() * 9, h = j3(9); return [Math.cos(a) * r, h, Math.sin(a) * r - 1]; } },
    layers: { c: '#e8b64c', f: () => { const k = (R() * 3) | 0, t = R(), q = 2.3; const [x, z] = t < 0.5 ? edge(-q, -q, q * 2, q * 2, 0) : [j3(q * 2), j3(q * 2)]; const c = Math.SQRT1_2; return [(x - z) * c, 1.6 - k * 1.6 + j3(0.06) + (x + z) * c * 0.34, (x + z) * c * 0.9]; } },
    boxes: { c: '#dfeaf6', f: () => { const [cx, cy] = [[-1.35, -1.25], [1.35, -1.25], [0, 1.3]][(R() * 3) | 0], a = (R() * 3) | 0, s = 1.12, e = R() < 0.6; const p = [j3(2 * s), j3(2 * s), j3(2 * s)]; p[a] = R() < 0.5 ? s : -s; if (e) p[(a + 1) % 3] = R() < 0.5 ? s : -s; const c = Math.cos(0.6), n = Math.sin(0.6); return [cx * 1.12 + p[0] * c + p[2] * n, cy + p[1] + (p[2] * c - p[0] * n) * -0.22, p[2] * c - p[0] * n]; } },
    shield: { c: '#8cc8ff', f: () => { const half = (y) => y > 0.6 ? 2 + (y - 0.6) * 0.06 : 2 * Math.sqrt(Math.max(0, 1 - ((0.6 - y) / 3.2) ** 2)); const t = R(); if (t < 0.4) { if (R() < 0.33) return [(R() < 0.5 ? 1 : -1) * 2.05 + j3(0.14), 0.6 + R() * 1.8, j3(0.2)]; const a = R() * Math.PI; return [Math.cos(a) * 2 + j3(0.14), 0.6 - Math.sin(a) * 3.2 + j3(0.14), j3(0.2)]; } if (t < 0.5) return [j3(4.2), 2.4 + j3(0.1), j3(0.2)]; if (t < 0.78) { const k = R(), w = j3(0.42); return k < 0.33 ? [-1 + k * 3 * 0.75 + w * 0.7, -0.05 - k * 3 * 0.75 + w * 0.7, 0.45 + j3(0.2)] : [-0.25 + (k - 0.33) * 1.49 * 1.35 - w * 0.6, -0.8 + (k - 0.33) * 1.49 * 1.75 + w * 0.6, 0.45 + j3(0.2)]; } const y = 2.4 - R() * 4.9; return [j3(2 * half(y)), y, -0.1]; } },
    screen: { c: '#8cc8ff', f: () => { const t = R(); if (t < 0.3) return edge(-3, -2.1, 6, 4.2, 0); if (t < 0.38) return [-3 + R() * 6, 1.45, j3(0.06)]; if (t < 0.42) { const k = (R() * 3) | 0, a = R() * 6.28, r = Math.sqrt(R()) * 0.11; return [-2.65 + k * 0.36 + Math.cos(a) * r, 1.78 + Math.sin(a) * r, 0.05]; } if (t < 0.6) return rect(-2.6, -0.35, 2.7, 1.4, 0.35); if (t < 0.84) { const k = (R() * 4) | 0; return rect(0.55, 0.85 - k * 0.42, [2, 1.6, 1.9, 1.2, 1.7][k], 0.14, 0.2); } const k = (R() * 3) | 0; return rect(-2.6 + k * 1.8, -1.7, 1.5, 0.9, 0.5); } },
    data: { c: '#dfeaf6', f: () => { const k = (R() * 3) | 0, y = 1.35 - k * 1.45, a = R() * 6.283, t = R(); if (t < 0.45) return [Math.cos(a) * 2, y - R() * 1.05, Math.sin(a) * 2]; if (t < 0.75) { const q = R() < 0.6 ? 0 : 1.05; return [Math.cos(a) * 2, y - q, Math.sin(a) * 2]; } const r = Math.sqrt(R()) * 2; return [Math.cos(a) * r, y, Math.sin(a) * r]; } },
    card: { c: '#e8b64c', f: () => { const t = R(); if (t < 0.28) return edge(-2.9, -1.75, 5.8, 3.5, 0); if (t < 0.44) return rect(-2.9, 0.75, 5.8, 0.55, 0.02); if (t < 0.56) return rect(-2.4, -0.3, 0.85, 0.65, 0.14); if (t < 0.76) { const k = (R() * 16) | 0; return rect(-2.4 + k * 0.27 + ((k / 4) | 0) * 0.16, -0.95, 0.16, 0.26, 0.08); } if (t < 0.84) { const a = R() * 6.28, k = R() < 0.5 ? 0 : 0.42; return [1.85 + k + Math.cos(a) * 0.36, -1.15 + Math.sin(a) * 0.36, 0.08]; } return rect(-2.9, -1.75, 5.8, 3.5, -0.03); } } };
  const fill = async (s) => { if (s.p) return; const p = new Float32Array(N * 3); for (let i = 0; i < N; i++) { p.set(s.f(i), i * 3); if (i % 3000 === 2999) await pause(); } s.p = p; };
  await fill(SHAPES.swarm); await fill(SHAPES.initials); 
  from.set(SHAPES.swarm.p); to.set(SHAPES.swarm.p);
  const pg = new T.BufferGeometry(); for (const [n, a, k] of [['position', from, 3], ['r', rnd, 1], ['b', to, 3]]) pg.setAttribute(n, new T.BufferAttribute(a, k)); pg.boundingSphere = new T.Sphere(new T.Vector3(), 1e4);
  const dust = new T.Points(pg, new T.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false, vertexShader: `uniform float uTime,uTo,uPx,uSpin,uShow;uniform vec3 uFrom,uTint;attribute float r;attribute vec3 b;varying vec4 c;
void main(){float m=smoothstep(r*.45,r*.45+.55,uTo);vec3 q=mix(position,b,m)+sin(m*3.1416)*vec3(sin(r*40.),cos(r*57.),sin(r*91.))*1.1;float s=sin(uSpin),o=cos(uSpin);q=vec3(q.x*o+q.z*s,q.y,q.z*o-q.x*s);q+=vec3(sin(uTime*.9+r*50.),cos(uTime*.8+r*70.),sin(uTime+r*90.))*.025;
vec4 v=modelViewMatrix*vec4(q,1.);gl_Position=projectionMatrix*v;gl_PointSize=uPx*(.032+r*.03)/-v.z;c=vec4(mix(uFrom,uTint,m)*(.7+r*.5),uShow);}`, fragmentShader: 'varying vec4 c;void main(){float d=length(gl_PointCoord-.5);if(d>.5||c.a<.01)discard;gl_FragColor=vec4(c.rgb,c.a*smoothstep(.5,.3,d));}' })); dust.frustumCulled = false; scene.add(dust);
  let shape = 'swarm', since = 0, solid = 0; const rows3 = $$('#do dl>div'), keys3 = $$('#do dt button'), dots = $$('#do .dots button'), ORDER = ['layers', 'screen', 'data', 'boxes', 'shield', 'card'];
  const mark = (n) => ORDER.forEach((o, i) => { for (const e of [rows3[i], dots[i]]) e.classList.toggle('on', o === n); keys3[i].setAttribute('aria-pressed', o === n); });
  // A new drawing always starts from where every particle is right now, so interrupting one never makes it jump.
  const tintNow = new T.Color(), smooth = (a, b, x) => ease(clamp((x - a) / (b - a), 0, 1));
  const morph = (n) => { if (n === shape || !SHAPES[n].p) return; const go = U.uTo.value;
    for (let i = 0; i < N; i++) { const r = rnd[i], k = smooth(r * 0.45, r * 0.45 + 0.55, go), arc = Math.sin(k * 3.1416) * 1.1, j = i * 3; from[j] = mix(from[j], to[j], k) + arc * Math.sin(r * 40); from[j + 1] = mix(from[j + 1], to[j + 1], k) + arc * Math.cos(r * 57); from[j + 2] = mix(from[j + 2], to[j + 2], k) + arc * Math.sin(r * 91); }
    to.set(SHAPES[n].p); pg.attributes.position.needsUpdate = pg.attributes.b.needsUpdate = true; U.uFrom.value.lerp(U.uTint.value, go); U.uTint.value.copy(tintNow.set(SHAPES[n].c).convertLinearToSRGB()); U.uTo.value = 0; shape = n; since = 0; mark(n); };
  const snap = (n) => { if (!SHAPES[n].p) return; from.set(SHAPES[n].p); to.set(SHAPES[n].p); pg.attributes.position.needsUpdate = pg.attributes.b.needsUpdate = true; U.uTint.value.copy(tintNow.set(SHAPES[n].c).convertLinearToSRGB()); U.uFrom.value.copy(U.uTint.value); U.uTo.value = 1; shape = n; since = 0; solid = n === 'initials' ? 1 : 0; mark(n); };
  // Hovering only counts once the pointer settles on an item, so passing over the list changes nothing.
  // On phones the list is a row of cards: the card in view decides the drawing above it.
  const strip = $('#do dl'), deck = { at: 0, goal: -1, touched: false, show: (i) => { deck.goal = deck.at = i; strip.scrollTo({ left: rows3[i].offsetLeft - strip.offsetLeft - (strip.clientWidth - rows3[i].offsetWidth) / 2, behavior: still.matches ? 'auto' : 'smooth' }); } };
  strip.addEventListener('scroll', () => { const mid = strip.scrollLeft + strip.clientWidth / 2 + strip.offsetLeft, i = rows3.reduce((b, e, k) => (Math.abs(e.offsetLeft + e.offsetWidth / 2 - mid) < Math.abs(rows3[b].offsetLeft + rows3[b].offsetWidth / 2 - mid) ? k : b), 0); if (deck.goal >= 0) { if (i === deck.goal) deck.goal = -1; return; } if (i !== deck.at) { deck.at = i; held = 0; } }, { passive: true });
  for (const v of ['pointerdown', 'touchstart']) strip.addEventListener(v, () => { deck.touched = true; deck.goal = -1; }, { passive: true });
  // Pressing a card (or its dot) brings it to the middle and keeps its drawing. Pointing at one only previews it.
  let wish = null, chosen = null, held = 0; const choose = (i) => { wish = chosen = ORDER[i]; held = 1; deck.touched = true; if (upright.matches) deck.show(i); };
  rows3.forEach((e, i) => { e.addEventListener('pointerenter', (v) => { if (v.pointerType !== 'touch') { wish = ORDER[i]; held = 0; } }); e.addEventListener('pointerleave', (v) => { if (v.pointerType !== 'touch') wish = chosen; }); keys3[i].addEventListener('click', () => choose(i)); dots[i].addEventListener('click', () => choose(i)); });
  await pause();

  // The emblem takes over from the particles once they have drawn it.
  const { badge, metal } = makeEmblem(gl); badge.visible = false; scene.add(badge); const shine = new T.PointLight('#fff1d6', 0, 14, 1.2); shine.position.set(0, 1, 5); scene.add(shine);
  await pause();
  const quake = new T.Mesh(new T.RingGeometry(0.94, 1, 96), new T.MeshBasicMaterial({ color: '#ffcf70', transparent: true, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide })); quake.position.set(0, -2.7, 0); quake.rotation.x = -1.25; quake.visible = false; scene.add(quake);
  badge.scale.set(MARK.k, MARK.k, 1); badge.position.y = MARK.y;
  await pause();

  const upright = matchMedia('(max-width: 560px), (max-width: 1100px) and (orientation: portrait)'); // phones and upright tablets stack picture over text

  // Where the camera stands in each section. sx, sy slide the subject across the screen.
  const SEC = ['top', 'about', 'do'].map((id) => document.getElementById(id));
  // Everything else sits side by side. Sizes come from the space that is really free.
  const HEAD = 78; let S, mids = [];
  const layout = () => {
    const n = upright.matches, col = SEC.map((e) => $('.col', e)), top = (i) => SEC[i].offsetTop + col[i].offsetTop, pad = (e) => parseFloat(getComputedStyle(e).paddingTop), V = 0.4986, fit = (px) => SZ / V * H / px, mid = (a, b) => (a + b) / 2 / H - 0.5;
    const cut = [0, 0.47, 0.45]; mids = SEC.map((e, i) => i === 0 ? 0 : n && i === 2 ? e.offsetTop : n ? top(i) + pad(col[i]) - innerHeight * cut[i] : e.offsetTop + e.offsetHeight / 2 - innerHeight / 2);
    const [a, b] = $$('h1 span'), foot = $('.foot'), low = n ? foot.offsetTop + 12 : H, room = low - a.parentNode.offsetTop - b.offsetTop - b.offsetHeight * 0.84, size = n ? Math.min(room / 0.985, W * 1.3) : Math.min(H * 0.83, (b.offsetLeft - a.offsetLeft - a.offsetWidth) / 0.555);
    const free = innerHeight * cut[1] - HEAD - 6, head = $('#do h2'), roof = head.offsetTop + head.offsetHeight, space = $('#do dl').offsetTop - roof, shapeH = space - Math.max(36, space * 0.13), /* always a clear gap above the card */ far = n ? Math.max(6.4 * H / (V * W * 0.76), 5.8 * H / (V * shapeH * 0.94)) : Math.max(21, 6.4 * H / (V * W * 0.37));
    return [
      { p: [0, 0, fit(size)], l: [0, 0, 0], sx: 0, sy: (low - size / 2) / H - 0.5 },
      { p: [n ? 0 : 1.6, 0, fit(n ? free * 1.12 : Math.min(H * 0.94, W * 0.6))], l: [0, 0, 0], sx: n ? 0 : -0.25, sy: n ? mid(HEAD, HEAD + free * 1.12) : 0.05 },
      { p: [0, 0.9, far], l: [0, 0, 0], sx: n ? 0 : -0.29, sy: n ? mid(roof + 8, roof + 8 + shapeH) : 0 } ]; };
  const measure = () => { const w = innerWidth, h = canvas.clientHeight; if (w !== W || h !== H || gl.getPixelRatio() !== dpr) { W = w; H = h; gl.setPixelRatio(dpr); gl.setSize(W, H, false); U.uPx.value = H * dpr / 0.4986; } S = layout(); };
  measure(); new ResizeObserver(measure).observe($('#story'));
  const at = { v: null }, P = new T.Vector3(), L = new T.Vector3(), flatten = (s) => [...s.p, ...s.l, s.sx, s.sy];
  // Phones and upright tablets: the emblem belongs to the story above and the drawing belongs to "What I do". They swap while
  // both are out of sight, and the drawing then rides along with its own section, so text never cuts through it.
  const SWAP = 0.85, doAt = (y) => ($('#do').offsetTop - y) / H, atHome = (y) => (upright.matches ? doAt(y) > SWAP : y < mix(mids[1], mids[2], 0.4)); let wasHome = null;
  let t = 0, yaw = 0, pit = 0, slow = 0, spin = 0, still0 = 0, lastY = 0, arriving = !still.matches && scrollY < innerHeight * 0.6, burst = false, born = still.matches ? 9 : -1;
  opening.then(() => { if (born < 0) born = 0; });
  const step = (dt) => {
    const y = scrollY; still0 = Math.abs(y - lastY) < 1 ? still0 + dt : 0; lastY = y;
    const n = upright.matches, q = n ? doAt(y) : 0, home = atHome(y), aim = n ? null : { top: 'initials', about: 'initials', do: 'layers' }[travel.to]; if (aim && shape !== aim && y > $('#story').offsetHeight - H * 0.4) snap(aim); if (travel.to && (travel.age += dt) > 0.5 && still0 > 0.2) travel.to = null;
    if (y > $('#story').offsetHeight + 50) return;
    t += still.matches ? 0 : dt; if (born >= 0) born += dt;
    let i = 0; while (i < 1 && y > mids[i + 1]) i++; const raw = clamp((y - mids[i]) / (mids[i + 1] - mids[i]), 0, 1), here = i + raw, u = n && i === 1 ? +!home : ease(raw), a = flatten(S[i]), b = flatten(S[i + 1]), k = still.matches || !at.v || (n && home !== wasHome) || (n && !home) ? 1 : 1 - Math.exp(-dt * 7);
    at.v = a.map((v, j) => mix(at.v ? at.v[j] : mix(v, b[j], u), mix(v, b[j], u), k)); const v = [...at.v]; if (n && !home) v[7] += Math.max(0, q);
    if (n && home !== wasHome && !arriving && born >= 0) snap(home ? 'initials' : ORDER[deck.at]); wasHome = home;
    const place = (p, l, sx, sy) => { cam.position.copy(P.set(...p)); cam.lookAt(L.set(...l)); cam.aspect = W / H; cam.setViewOffset(W, H, -sx * W, -sy * H, W, H); cam.updateProjectionMatrix(); cam.updateMatrixWorld(); };
    // The initials gather at the start; further down, the drawings take turns. Both follow the real scroll position.
    U.uTime.value = t; U.uTo.value = still.matches ? 1 : Math.min(1, U.uTo.value + dt * (home && born < 2 ? 0.95 : 1.6)); since += dt; held += dt;
    if (arriving) { /* the landing below is in charge */ } else if (aim) morph(aim); else if (travel.to && !n) { /* passing through: change nothing */ } else if (home) { if (born >= 0.05) morph('initials'); } else if (ORDER.indexOf(shape) < 0) morph('layers'); else if (upright.matches && deck.at >= 0) { if (held > 0.12) morph(ORDER[deck.at]); if (since > 4.4 && !deck.touched && !still.matches && here > 1.9) { since = 0; deck.show((deck.at + 1) % ORDER.length); } } else if (wish) { if (held > 0.14) morph(wish); } else if (since > 3.6 && !still.matches) morph(ORDER[(ORDER.indexOf(shape) + 1) % ORDER.length]);
    const kk = still.matches ? 1 : 1 - Math.exp(-dt * 5); yaw = mix(yaw, m.nx * 0.24 + (m.seen ? 0 : Math.sin(t * 0.7) * 0.13), kk); pit = mix(pit, m.ny * 0.12, kk);
    spin = born < 0 ? t * 0.5 : mix(spin, home ? yaw * 1.9 + Math.sin(t * 0.7) * 0.22 : Math.sin(t * 0.5) * 0.42 + m.nx * 0.2, kk); U.uSpin.value = spin;
    // Metal and particles trade places: the badge solidifies once drawn and breaks up again on the way down.
    solid = still.matches ? +(shape === 'initials') : clamp(solid + dt * (shape === 'initials' && U.uTo.value > 0.8 ? 2.2 : -3.6), 0, 1); const firm = ease(solid), seen = !n || still.matches && home ? 1 : home ? clamp((q - SWAP) / 0.12, 0, 1) : travel.to && travel.to !== 'do' ? 0 : ease(clamp((0.62 - q) / 0.34, 0, 1)); U.uShow.value = (1 - firm) * seen; badge.visible = firm * seen > 0; badge.rotation.set(pit * 0.9 * firm, spin, 0); metal.forEach((o) => { o.opacity = firm * seen; }); shine.intensity = firm * seen * 26; shine.position.set(m.nx * 4, 1.4 - m.ny * 3, 4.6);
    dust.visible = U.uShow.value > 0; let shake = 0;
    // First arrival: the emblem that left the loading screen falls back out of the sky, hits the ground and throws up sparks.
    if (arriving) { const FALL = 0.6, f = clamp(born / FALL, 0, 1), b = Math.max(0, born - FALL), squash = b > 0 ? Math.exp(-b * 7) * Math.cos(b * 22) * 0.2 : -0.14 * f; badge.visible = born >= 0; metal.forEach((q) => { q.opacity = 1; }); solid = 1; shine.intensity = 26 + Math.exp(-b * 5) * (b > 0 ? 90 : 0);
      badge.position.y = MARK.y + (1 - f * f) * 11 + (b > 0 ? Math.exp(-b * 4.6) * Math.abs(Math.sin(b * 8.4)) * 0.7 : 0); badge.scale.set(MARK.k * (1 + squash * 0.7), MARK.k * (1 - squash), 1); badge.rotation.set((1 - f) * -0.5, (1 - ease(clamp(born / 1.15, 0, 1))) * -1.3 + spin * clamp(born - 0.5, 0, 1), 0);
      if (b > 0 && !burst) { burst = true; from.set(SHAPES.initials.p); to.set(SHAPES.swarm.p); pg.attributes.position.needsUpdate = pg.attributes.b.needsUpdate = true; U.uTo.value = 0; shape = 'initials'; }
      U.uShow.value = burst ? (1 - clamp(b / 1.15, 0, 1)) ** 1.4 : 0; dust.visible = burst; quake.visible = b > 0 && b < 0.8; quake.scale.setScalar(1 + b * 11); quake.material.opacity = Math.max(0, 0.55 - b * 0.75); shake = b > 0 ? Math.exp(-b * 8) * Math.sin(b * 55) * 0.012 : 0;
      if (b > 1.25) { arriving = quake.visible = false; snap('initials'); badge.scale.set(MARK.k, MARK.k, 1); badge.position.y = MARK.y; } }
    place(v.slice(0, 3), v.slice(3, 6), v[6], v[7] + shake); gl.render(scene, cam);
    slow = dt > 0.024 ? slow + 1 : Math.max(0, slow - 1); if (slow > 50 && dpr > 1) { dpr = Math.max(1, dpr - 0.25); slow = 0; measure(); }
  };
  // Opened further down the page: the drawing for that spot is simply there, already formed.
  if (!arriving) { const first = atHome(scrollY) ? 'initials' : ORDER[deck.at]; await fill(SHAPES[first]); snap(first); }
  if (gl.compileAsync) await gl.compileAsync(scene, cam);
  await pause(); step(0.016); canvas.classList.add('on'); onFrame(step); load.tick(); for (const s of Object.values(SHAPES)) await fill(s);
}
