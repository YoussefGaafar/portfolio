import * as T from 'three';
import { shield, letterG, letterY } from '../data/emblem.js';

// The YG emblem in polished gold on black enamel, with its own light box so the gold stays gold from the front.
export function makeEmblem(gl) {
  const badge = new T.Group(), metal = [], outline = (points, inset = 1) => new T.Shape(points.map(([x, y]) => new T.Vector2(x * inset, (y + 0.4) * inset - 0.4)));
  const press = (points, depth, z, m, inset) => { const g = new T.ExtrudeGeometry(outline(points, inset), { depth, bevelEnabled: true, bevelSize: 0.07, bevelThickness: 0.1, bevelOffset: -0.07, bevelSegments: 5 }); g.translate(0, 0, z); m.transparent = true; metal.push(m); badge.add(new T.Mesh(g, m)); };
  press(shield, 0.12, -0.42, new T.MeshPhysicalMaterial({ color: '#0c0d11', roughness: 0.28, metalness: 0.2, clearcoat: 1, clearcoatRoughness: 0.12, envMapIntensity: 0.9 }), 0.985);
  press(letterG, 0.42, -0.2, new T.MeshPhysicalMaterial({ color: '#e2a93a', metalness: 1, roughness: 0.24, envMapIntensity: 1.5, clearcoat: 0.5, clearcoatRoughness: 0.2 }));
  press(letterY, 0.5, -0.16, new T.MeshPhysicalMaterial({ color: '#f3cd7c', metalness: 1, roughness: 0.2, envMapIntensity: 1.6, clearcoat: 0.5, clearcoatRoughness: 0.2 }));
  const studio = new T.Scene(); studio.background = new T.Color('#3b2b14'); for (const [c, i, w, h, x, y, z] of [['#ffe9c4', 1.5, 12, 5, 0, 5, 9], ['#ffd89a', 0.75, 14, 6, 0, -3, 10], ['#fff3e0', 5, 3, 8, -9, 3, 3], ['#8cc8ff', 3, 2, 8, 10, 1, 1]]) { const q = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(i), side: T.DoubleSide })); q.position.set(x, y, z); q.lookAt(0, 0, 0); studio.add(q); }
  const lit = new T.PMREMGenerator(gl).fromScene(studio, 0.035).texture; metal.slice(1).forEach((q) => { q.envMap = lit; });
  return { badge, metal };
}
