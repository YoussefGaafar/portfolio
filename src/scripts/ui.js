export const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const still = matchMedia('(prefers-reduced-motion: reduce)'), clamp = (x, a, b) => Math.min(b, Math.max(a, x)), mix = (a, b, t) => a + (b - a) * t, ease = (t) => t * t * (3 - 2 * t);

// Tech stack: a light follows the pointer across the tiles, and each tile says what I use it for.
const stack = $('.stack'), tiles = $$('.tile', stack), use = $('#use'), hint = use.textContent; let picked = null;
const pick = (e) => {
  if (picked === e) return;
  picked = e; tiles.forEach((o) => o.classList.toggle('on', o === e)); use.className = e ? (e.classList.contains('gold') ? 'set gold' : 'set') : '';
  if (!e) { use.textContent = hint; return; }
  const name = document.createElement('b'), what = document.createElement('span'); name.textContent = e.textContent.trim(); what.textContent = e.dataset.use; use.replaceChildren(name, what);
};
tiles.forEach((e) => { for (const v of ['pointerenter', 'focus', 'click']) e.addEventListener(v, () => pick(e)); e.addEventListener('blur', () => pick(null)); });
stack.addEventListener('pointerleave', (e) => { if (e.pointerType !== 'touch') pick(null); });
stack.addEventListener('pointermove', (e) => { if (e.pointerType === 'touch') return; for (const t of tiles) { const r = t.getBoundingClientRect(); t.style.setProperty('--x', `${e.clientX - r.left}px`); t.style.setProperty('--y', `${e.clientY - r.top}px`); } }, { passive: true });
new IntersectionObserver(([e], o) => { if (e.isIntersecting) { stack.classList.add('in'); o.disconnect(); } }, { rootMargin: '0px 0px -18% 0px' }).observe(stack);

// Text arrives as it is reached.
const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px' });
$$('#about .col>*, #do h2, dl>div, #tech h2, .ask>*, .ways li').forEach((e) => { e.classList.add('rv'); e.style.setProperty('--d', (([...e.parentNode.children].indexOf(e) % 6) * 0.07) + 's'); io.observe(e); });

// Pointer ring
export const m = { x: innerWidth / 2, y: innerHeight * 0.4, nx: 0, ny: 0, rx: 0, ry: 0, seen: false };
addEventListener('pointermove', (e) => { if (e.pointerType === 'touch') return; if (!m.seen) { m.rx = e.clientX; m.ry = e.clientY; } m.seen = true; m.x = e.clientX; m.y = e.clientY; m.nx = e.clientX / innerWidth * 2 - 1; m.ny = e.clientY / innerHeight * 2 - 1; $('#ring').style.opacity = 1; $('#ring').classList.toggle('big', !!e.target.closest?.('a,button')); }, { passive: true });
document.documentElement.addEventListener('pointerleave', () => { $('#ring').style.opacity = 0; });

let scene3d = null; export const onFrame = (f) => { scene3d = f; };
let last = 0, raf = 0;

// Calmer scrolling with a wheel or trackpad: a little over half the distance, eased. Touch, keyboard and links are left alone.
const PACE = 0.55, glide = { to: null, y: 0 };
const mouse = matchMedia('(hover: hover) and (pointer: fine)');
addEventListener('wheel', (e) => { if (!mouse.matches || still.matches || e.ctrlKey || e.metaKey || e.shiftKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return; e.preventDefault(); if (glide.to === null) glide.to = glide.y = scrollY; glide.to = clamp(glide.to + clamp(e.deltaY * (e.deltaMode === 1 ? 32 : 1), -160, 160) * PACE, 0, document.documentElement.scrollHeight - innerHeight); }, { passive: false });
// A menu link tells the 3D part where the page is heading, so it does not play every scene on the way.
export const travel = { to: null, age: 0 };
addEventListener('click', (e) => { glide.to = null; const link = e.target.closest?.('a[href^="#"]'); if (link) { travel.to = link.hash.slice(1); travel.age = 0; } });
const drift = (dt) => { if (glide.to === null) return; if (Math.abs(scrollY - glide.y) > 3) { glide.to = null; return; } glide.y = mix(glide.y, glide.to, 1 - Math.exp(-dt * 8)); const end = Math.abs(glide.to - glide.y) < 0.5; if (end) glide.y = glide.to; scrollTo({ top: glide.y, behavior: 'instant' }); if (end) glide.to = null; };
function frame(now) {
  raf = requestAnimationFrame(frame);
  const dt = Math.min(0.05, (now - last) / 1000 || 0.016); last = now; drift(dt);
  if (m.seen) { const k = 1 - Math.exp(-dt * 16); m.rx = mix(m.rx, m.x, k); m.ry = mix(m.ry, m.y, k); $('#ring').style.transform = `translate(${m.rx}px,${m.ry}px)`; }
  scene3d?.(dt);
}
raf = requestAnimationFrame(frame);
document.addEventListener('visibilitychange', () => { cancelAnimationFrame(raf); if (!document.hidden) { last = 0; raf = requestAnimationFrame(frame); } });


// Intro: framework names spin past while the page really loads, then the curtain lifts.
const later = (f) => (window.requestIdleCallback ? window.requestIdleCallback(f) : setTimeout(f, 200));
$$('h1 span').forEach((e) => e.replaceChildren(...[...e.textContent].map((c) => { const i = document.createElement('i'); i.textContent = c; return i; })));
export const load = { done: 0, of: 3, tick() { this.done++; } };
export const quick = document.documentElement.classList.contains('quick');
addEventListener('pagehide', () => { try { sessionStorage.setItem('y', scrollY); } catch {} });
let opened = null; export const opening = new Promise((r) => { opened = r; });
const letters = () => $$('h1 i').forEach((e, i) => e.animate([{ transform: 'translateY(115%) rotate(9deg)' }, { transform: 'none' }], { duration: 1000, delay: 130 + i * 42, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' }));
const intro = $('#intro');
(function play() {
  if (still.matches || quick) { opened(); intro.remove(); return; }
  const reel = $('.reel div'), num = $('.n', intro), bar = $('.bar', intro), crest = $('.crest', intro), words = reel.children.length, t0 = performance.now(), LEN = 1250; let shown = 0, over = false;
  const roll = reel.animate([{ transform: 'translateY(0)' }, { transform: `translateY(-${(words - 1) / words * 100}%)` }], { duration: LEN, easing: 'cubic-bezier(.62,.02,.12,1)', fill: 'both' });
  // The names give way to the emblem. It slams in, crouches, then shoots into the sky and pulls the curtain up with it.
  const lift = () => { if (over) return; over = true; roll.finish(); num.textContent = 100; bar.style.transform = 'scaleX(1)'; const GO = 1150;
    $('.reel').animate([{ transform: 'none', opacity: 1 }, { transform: 'scale(.6)', opacity: 0 }], { duration: 240, easing: 'cubic-bezier(.7,0,.84,0)', fill: 'forwards' });
    crest.animate([{ opacity: 0, transform: 'scale(3.4)', offset: 0, easing: 'cubic-bezier(.5,0,.9,.6)' }, { opacity: 1, transform: 'scale(.92)', offset: 0.2, easing: 'ease-out' }, { transform: 'scale(1.03)', offset: 0.28 }, { transform: 'none', offset: 0.34 }, { opacity: 1, transform: 'none', offset: 0.53, easing: 'cubic-bezier(.3,0,.3,1)' }, { opacity: 1, transform: 'translateY(9vh) scale(1.2,.74)', offset: 0.66, easing: 'cubic-bezier(.5,0,.9,.4)' }, { opacity: 1, transform: 'translateY(-125vh) scale(.7,1.7)', offset: 1 }], { duration: 1700, delay: 90, fill: 'both' });
    $$('u', crest).forEach((e, i) => e.animate([{ opacity: 0.9, transform: 'scale(.5)' }, { opacity: 0, transform: 'scale(3.2)' }], { duration: 760, delay: 420 + i * 130, easing: 'cubic-bezier(.1,.7,.3,1)', fill: 'both' }));
    $('s', crest).animate([{ opacity: 0, transform: 'scaleY(0)' }, { opacity: 0.95, transform: 'scaleY(1)', offset: 0.45 }, { opacity: 0, transform: 'scaleY(1.2)' }], { duration: 560, delay: GO + 60, easing: 'ease-in', fill: 'both' });
    for (let i = 0; i < 26; i++) { const e = document.createElement('q'), a = i / 26 * 6.283 + Math.random() * 0.2, r = 24 + Math.random() * 30, up = i % 2; crest.append(e);
      e.animate(up ? [{ opacity: 0, transform: `translate(${Math.cos(a) * 9}vmin,0)` }, { opacity: 1, offset: 0.2 }, { opacity: 0, transform: `translate(${Math.cos(a) * 15}vmin,${40 + Math.random() * 30}vh) scaleY(7)` }] : [{ opacity: 1, transform: 'translate(0,0)' }, { opacity: 0, transform: `translate(${Math.cos(a) * r}vmin,${Math.sin(a) * r}vmin) scale(.3)` }], { duration: up ? 560 : 800, delay: up ? GO + 30 + Math.random() * 120 : 430, easing: up ? 'ease-in' : 'cubic-bezier(.1,.7,.3,1)', fill: 'both' }); }
    [num, bar].forEach((e) => e.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 250, fill: 'forwards' }));
    $$(':scope>i', intro).forEach((e, i) => e.animate([{ transform: 'scaleY(1)' }, { transform: 'scaleY(0)' }], { duration: 700, delay: GO + 130 + Math.abs(i - 2.5) * 75, easing: 'cubic-bezier(.76,0,.24,1)', fill: 'both' }));
    setTimeout(() => { opened(); letters(); }, GO + 330); setTimeout(() => intro.remove(), GO + 1300); };
  const count = () => { if (over) return; const t = performance.now() - t0, goal = Math.min(100, t / LEN * 100, 30 + load.done / load.of * 70); shown = Math.max(shown, goal); num.textContent = Math.round(shown); bar.style.transform = `scaleX(${shown / 100})`; if (shown >= 99.5 || t > 3500) lift(); else requestAnimationFrame(count); };
  requestAnimationFrame(count);
  for (const e of ['pointerdown', 'keydown', 'wheel', 'touchmove']) addEventListener(e, lift, { once: true, passive: true });
})();

// The menu on phones and tablets. A native dialog, so focus and the Escape key just work.
const hq = $('#hq'), leave = () => { if (!hq.open || hq.classList.contains('out')) return; hq.classList.add('out'); setTimeout(() => { hq.classList.remove('out'); hq.close(); }, still.matches ? 0 : 260); };
$('.burger').addEventListener('click', () => { const rooms = $$('.floors a', hq), here = rooms.findLast((a) => $(a.hash).getBoundingClientRect().top < innerHeight * 0.5); rooms.forEach((a) => a.classList.toggle('here', a === here)); hq.showModal(); document.documentElement.classList.add('locked'); }); hq.addEventListener('close', () => document.documentElement.classList.remove('locked')); hq.addEventListener('cancel', (e) => { e.preventDefault(); leave(); });
hq.addEventListener('click', (e) => { if (e.target === hq || e.target.closest('.shut')) leave(); else if (e.target.closest('.floors a')) hq.close(); });

// Footer: this year and the visitor's own time.
const clock = $('#clock');
const tell = () => { const now = new Date(); $('#year').textContent = now.getFullYear(); clock.textContent = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit' }).format(now); };
tell(); setInterval(tell, 15000);

// The 3D parts load only after the page itself is up; the map waits until it is nearly in view.
// Without 3D every section falls back to plain text, the two maps included.
const flat = (e) => { console.error(e); for (const el of [document.documentElement, ...$$('.mapped')]) el.classList.add('flat'); load.done = load.of; };
document.fonts.ready.then(() => load.tick());
const startStage = () => import('./stage.js').then((s) => { load.tick(); return s.start(); }).catch(flat);
if (!quick) addEventListener('load', () => later(startStage));
const whenNear = (id, get) => { const io2 = new IntersectionObserver(([e]) => { if (!e.isIntersecting) return; io2.disconnect(); if ($(id).classList.contains('flat')) return; get().then((part) => part.start()).catch((err) => { console.error(err); $(id).classList.add('flat'); }); }, { rootMargin: '120% 0px' }); io2.observe($(id)); };
const maps = { '#career': () => import('./career.js'), '#work': () => import('./world.js') };
const rest = (skip) => { for (const id in maps) if (id !== skip) whenNear(id, maps[id]); whenNear('#contact', () => import('./place.js')); };
if (quick) requestAnimationFrame(() => {
  // The section on screen goes first; everything else waits until it is there.
  const here = Object.keys(maps).find((id) => { const r = $(id).getBoundingClientRect(); return r.top < innerHeight * 0.6 && r.bottom > innerHeight * 0.4; });
  if (here) { whenNear(here, maps[here]); setTimeout(startStage, 1200); } else startStage();
  setTimeout(() => rest(here), 1200);
});
else opening.then(() => setTimeout(rest, 1900));
