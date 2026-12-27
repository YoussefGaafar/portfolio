import { zones } from '../data/zones.js';

// Names the visitor's country next to the clock. It comes from the browser's own time zone, so nothing is looked up online.
export function start() {
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone, code = Object.keys(zones).find((c) => zones[c].split(' ').includes(zone));
  if (code) document.querySelector('#place').textContent = `${new Intl.DisplayNames(['en'], { type: 'region' }).of(code)}, `;
}
