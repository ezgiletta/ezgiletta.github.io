/* Avo, a walking avocado seed. */
(() => {
if (customElements.get('avo-sprout')) return;

const ART = `
<style>
:host{display:block;position:relative;height:calc(var(--avo-size,90px)*1.6 + 3.5rem);pointer-events:none;overflow-x:clip}
:host(:focus-visible){outline:2px solid currentColor;outline-offset:2px}
svg{position:absolute;left:0;bottom:0;width:var(--avo-size,90px);height:calc(var(--avo-size,90px)*1.6);overflow:visible;display:block}
.speech{position:absolute;box-sizing:border-box;width:max-content;max-width:min(13rem,calc((100% - var(--avo-size,90px) - 1rem)/2));padding:.4rem .65rem;border:1px solid #a6c5cc;border-radius:.75rem;background:#fff;color:#233c42;font:500 13px/1.3 sans-serif;text-align:center;overflow-wrap:anywhere;z-index:1}
.speech::after{content:"";position:absolute;top:50%;width:8px;height:8px;background:#fff;border:solid #a6c5cc;border-width:0 0 1px 1px;transform:translateY(-50%) rotate(45deg)}
.speech[data-side="right"]::after{left:-5px}
.speech[data-side="left"]::after{right:-5px;transform:translateY(-50%) rotate(225deg)}
.pet{will-change:transform}
.seed{pointer-events:auto;cursor:pointer}
.can{pointer-events:auto;cursor:pointer}
[hidden]{display:none}
</style>
<div class="speech" role="status" aria-live="polite" hidden></div>
<svg class="yard" viewBox="0 0 160 256" aria-hidden="true"><g class="can" style="display:none"><title>Water Avoki</title>
 <rect x="-28" y="-34" width="56" height="36" fill="transparent"/>
 <path d="M12-19C26-24 27-4 13-5" fill="none" stroke="#07527b" stroke-width="4.6" stroke-linecap="round"/><path d="M12-19C26-24 27-4 13-5" fill="none" stroke="#42b6e8" stroke-width="2.2" stroke-linecap="round"/>
 <path d="M-6-20C-4-33 10-33 11-21" fill="none" stroke="#07527b" stroke-width="4.2"/><path d="M-6-20C-4-33 10-33 11-21" fill="none" stroke="#42b6e8" stroke-width="1.9"/>
 <path d="M-8-3L-9-10L-21-22L-24-19L-13-4Z" fill="#269bd2" stroke="#07527b" stroke-width="1.3" stroke-linejoin="round"/>
 <path d="M-19.500-26L-27.500-18L-25-16.500L-17.500-24Z" fill="#87d9f7" stroke="#07527b" stroke-width="1.3" stroke-linejoin="round"/>
 <path d="M-9-21H13L15-1.500Q3 1.500-11-1.500Z" fill="#42b6e8" stroke="#07527b" stroke-width="1.4" stroke-linejoin="round"/>
 <path d="M8-20.300H12.400L14.200-2Q11-1 7-.7Z" fill="#07527b" opacity=".3"/><path d="M-5.500-17L-6.500-6" stroke="#e0f6ff" stroke-width="2" stroke-linecap="round" opacity=".75"/>
 <path d="M3-7C-1-10 0-15 3.500-15.500C7-15 8-10 3-7Z" fill="#e0f6ff" stroke="#07527b" stroke-width=".8"/>
</g></svg>
<svg class="pet" viewBox="0 0 160 256" aria-hidden="true">
<defs>
 <radialGradient id="nut" cx=".64" cy=".3" r=".8"><stop stop-color="#e9a470"/><stop offset=".38" stop-color="#c97745"/><stop offset=".72" stop-color="#a04f2b"/><stop offset="1" stop-color="#6b2d1a"/></radialGradient>
 <linearGradient id="coty" x2="1" y2=".3"><stop stop-color="#b9b854"/><stop offset=".45" stop-color="#f0ec9f"/><stop offset="1" stop-color="#cfca68"/></linearGradient>
 <linearGradient id="skin" x2=".7" y2="1"><stop stop-color="#e3b27a"/><stop offset="1" stop-color="#b57a47"/></linearGradient>
 <linearGradient id="la" x1="0" y1="1" x2=".6" y2="0"><stop stop-color="#4f9130"/><stop offset="1" stop-color="#a3d24e"/></linearGradient>
 <linearGradient id="lb" x1="0" y1="0" x2=".3" y2="1"><stop stop-color="#5c9f33"/><stop offset="1" stop-color="#2f6b26"/></linearGradient>
 <linearGradient id="ba" x1="0" y1="1" x2=".6" y2="0"><stop stop-color="#a9a23c"/><stop offset="1" stop-color="#e59a55"/></linearGradient>
 <linearGradient id="bb" x2=".3" y2="1"><stop stop-color="#c9743c"/><stop offset="1" stop-color="#8d7a2c"/></linearGradient>
 <radialGradient id="blush"><stop stop-color="#ff8f6b" stop-opacity=".75"/><stop offset="1" stop-color="#ff8f6b" stop-opacity="0"/></radialGradient>
 <radialGradient id="shade"><stop stop-color="#3b2a1a" stop-opacity=".34"/><stop offset="1" stop-color="#3b2a1a" stop-opacity="0"/></radialGradient>
 <radialGradient id="eye" cx=".45" cy=".7" r=".7"><stop stop-color="#5b3423"/><stop offset=".6" stop-color="#24120c"/></radialGradient>
 <clipPath id="ground"><rect x="-400" y="-600" width="960" height="850"/></clipPath>
 <clipPath id="shell"><path d="M-3-101C-33-97-51-64-51-39C-51-12-29 0-1 0C28 0 50-13 50-39C50-65 31-97 5-102Q1-97-3-101Z"/></clipPath>
</defs>
<ellipse class="shadow" cx="80" cy="249" rx="44" ry="6" fill="url(#shade)"/>
<g clip-path="url(#ground)">
 <g class="legB"><path class="o"/><path class="f"/><g class="foot"></g></g>
 <g class="legF"><path class="o"/><path class="f"/><g class="foot"></g></g>
 <g class="body">
  <g class="shoot"></g>
  <path d="M-43-48q-13-3-12 8q2 6 11 2M42-48q13-3 12 8q-2 6-11 2" fill="#d89a6b" stroke="#8d5c3c" stroke-width="1.5" stroke-linecap="round"/>
  <g class="seed">
   <path d="M-3-101C-33-97-51-64-51-39C-51-12-29 0-1 0C28 0 50-13 50-39C50-65 31-97 5-102Q1-97-3-101Z" fill="url(#nut)" stroke="#592413" stroke-width="1.8" stroke-linejoin="round"/>
   <g clip-path="url(#shell)">
    <path d="M-60-60C-46-20-18-7 12-9C32-10 46-22 54-40V10H-60Z" fill="#5a2114" opacity=".34"/>
    <path d="M-60-40C-44-12-16-1 14-3C32-4 46-12 54-26V10H-60Z" fill="#45170f" opacity=".32"/>
    <path d="M20-96C40-84 50-60 47-40" fill="none" stroke="#ffd9a8" stroke-width="5" opacity=".28" stroke-linecap="round"/>
    <g fill="none" stroke="#f3b581" stroke-linecap="round" opacity=".42"><path d="M12-88q8 5 13 13M30-26q8-5 12-13M2-16q8 3 17 1M39-60q3 8 2 15"/></g>
    <g fill="none" stroke="#6e2d18" stroke-linecap="round" opacity=".42"><path d="M6-80q7 7 9 15M24-14q7-3 12-8M-34-22q6 8 14 12M-41-34q2 6 5 10M8-23q5 1 9 0M36-72q4 6 6 13"/></g>
    <g fill="#632715" opacity=".45"><circle cx="20" cy="-72" r="1.1"/><circle cx="36" cy="-32" r="1"/><circle cx="-30" cy="-30" r="1.2"/><circle cx="2" cy="-26" r=".9"/><circle cx="29" cy="-80" r=".9"/><circle cx="-12" cy="-10" r="1"/></g>
   </g>
   <path d="M-1-101C-16-84-23-60-18-15C-11-34-13-46-10-60C-7-76 0-88 6-101Z" fill="#4a190f"/>
   <path d="M0-103C-13-84-19-62-17-31C-10-52-10-60-6-72C-3-83 3-92 6-101Q4-107 0-103Z" fill="url(#coty)"/>
   <path d="M1-99C-9-83-14-66-15-49" stroke="#fffbd0" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".8"/>
   <path d="M-52-28C-46-31-45-37-40-38C-36-39-38-45-33-46C-28-46-30-54-25-56C-21-58-24-67-19-71C-17-76-14-84-9-93C-33-86-50-62-52-28Z" fill="#451a0f" opacity=".32" transform="translate(2.5 3)"/>
   <path class="flap" d="M-54-28C-47-31-46-37-41-38C-37-39-39-45-34-46C-29-46-31-54-26-56C-22-58-25-67-20-71C-17-76-14-84-8-95C-33-87-49-62-54-28Z" fill="url(#skin)" stroke="#8a5229" stroke-width="1"/>
   <path d="M-46-42Q-38-68-20-82M-40-46Q-34-60-27-68" fill="none" stroke="#f4d3a1" stroke-width="1.1" stroke-linecap="round" opacity=".75"/>
   <path d="M43-73C39-67 44-64 42-60C45-57 43-53 47-50C48-47 47-44 51-41C55-52 50-64 43-73Z" fill="url(#skin)" stroke="#8a5229" stroke-width="1"/>
   <path d="M24-86Q35-79 38-68" stroke="#fff1d8" stroke-width="4.5" fill="none" stroke-linecap="round" opacity=".5"/>
   <g class="face">
    <ellipse cx="-3" cy="-33" rx="9" ry="5.5" fill="url(#blush)"/><ellipse cx="36" cy="-36" rx="8" ry="5.5" fill="url(#blush)"/>
    <g class="brows" fill="none" stroke="#4a190f" stroke-width="2" stroke-linecap="round"><path class="bl" d="M-3.5 0Q0-2 3.5 0"/><path class="br" d="M-3.5 0Q0-2 3.5 0"/></g>
    <g class="eyes"></g>
    <g class="mouths" stroke="#421509" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none">
     <path data-m="smile" d="M-5.5-1Q0 5.5 5.5-1.5"/>
     <g data-m="grin"><path d="M-8-3Q0 0 8-3.5Q7 8 .5 8Q-6 8-8-3Z" fill="#5c1512"/><path d="M-4 5Q0 1.5 4.5 4.8Q3 7.3 .5 7.3Q-2.5 7.3-4 5Z" fill="#f0776a" stroke="none"/></g>
     <ellipse data-m="o" cy="1.5" rx="3.6" ry="4.6" fill="#5c1512"/>
     <path data-m="wobble" d="M-7 2q3.5-5 7 0t7-.5"/>
     <path data-m="flat" d="M-5 1H5"/>
    </g>
   </g>
  </g>
 </g>
</g>
</svg>
<svg class="soil" viewBox="0 0 160 256" aria-hidden="true">
 <g class="mound">
 <path d="M-2 254C4 243 14 243 22 237C29 230 40 234 49 227C58 221 68 226 78 222C90 219 97 226 108 226C118 226 124 235 134 237C145 240 156 243 162 254Z" fill="#5b3a27" stroke="#3d2417" stroke-width="1.6" stroke-linejoin="round"/>
 <path d="M24 239C33 233 41 237 50 230C60 224 68 229 79 225C91 222 97 229 107 229C116 229 122 236 131 239C112 236 104 240 90 235C76 232 66 239 52 238C42 236 34 241 24 239Z" fill="#85583a"/>
 <g fill="#3d2417"><circle cx="34" cy="246" r="2.4"/><circle cx="62" cy="244" r="1.8"/><circle cx="101" cy="247" r="2.6"/><circle cx="123" cy="244" r="1.7"/><circle cx="80" cy="249" r="1.6"/></g>
 <g fill="#a97850"><circle cx="46" cy="243" r="1.6"/><circle cx="112" cy="241" r="1.8"/><circle cx="75" cy="241" r="1.4"/><circle cx="138" cy="248" r="1.5"/></g>
 <g fill="#f3e9d6" stroke="#b9a68b" stroke-width=".6"><circle cx="54" cy="249" r="2.3"/><circle cx="92" cy="242" r="2"/><circle cx="20" cy="248" r="1.8"/><circle cx="129" cy="249" r="2.1"/></g>
 </g><g class="bits"></g>
</svg>`;

const NS = 'http://www.w3.org/2000/svg';
const el = (tag, at, parent) => { const e = document.createElementNS(NS, tag); for (const k in at) e.setAttribute(k, at[k]); parent && parent.append(e); return e; };
const {sin, cos, PI, abs, min, max, random, hypot} = Math;
const R = PI / 180, clamp = (v, a, b) => min(b, max(a, v)), mix = (a, b, t) => a + (b - a) * t;
const ease = t => t * t * (3 - 2 * t), f1 = n => n.toFixed(1);
const back = t => 1 + 2.7 * (t - 1) ** 3 + 1.7 * (t - 1) ** 2;
const curve = p => { // smooth line through points
  let d = `${f1(p[0][0])} ${f1(p[0][1])}`;
  for (let i = 1; i < p.length - 1; i++) d += `Q${f1(p[i][0])} ${f1(p[i][1])} ${f1((p[i][0] + p[i+1][0]) / 2)} ${f1((p[i][1] + p[i+1][1]) / 2)}`;
  const e = p[p.length - 1]; return d + `L${f1(e[0])} ${f1(e[1])}`;
};
class Spring { // overshooting follow-through
  constructor(k, c, x = 0) { this.k = k; this.c = c; this.x = x; this.v = 0; }
  go(target, dt, push = 0) { this.v += (this.k * (target - this.x) - this.c * this.v + push) * dt; this.x += this.v * dt; return this.x; }
}
const EYES = [[-3, -46], [32, -49]], HIP = 22;
const LEAVES = [ // side, angle, length, width, droop, closed angle, height on the stem
  {s: -1, a: -150, n: 66, w: 15, c: -42, z: -96, at: 48},
  {s: 1, a: -30, n: 58, w: 14, c: 66, z: -84, at: 39},
  {s: 1, a: -62, n: 27, w: 6, c: 18, z: -88, bud: 1}, // always at the tip
  {s: 1, a: -38, n: 50, w: 12.5, c: 56, z: -84, at: 61}, // these three arrive later
  {s: -1, a: -141, n: 47, w: 12, c: -46, z: -96, at: 73},
  {s: 1, a: -40, n: 38, w: 10, c: 48, z: -84, at: 85}
];
const MORE = 3, STEP = 12; // extra growth spurts, height gained by each

customElements.define('avo-sprout', class extends HTMLElement {
  constructor() {
    super();
    const r = this.attachShadow({mode: 'open'}); r.innerHTML = ART;
    const q = s => r.querySelector(s);
    this.q = {pet: q('.pet'), body: q('.body'), face: q('.face'), shadow: q('.shadow'), bits: q('.bits'), mound: q('.mound'), can: q('.can'), seed: q('.seed'), speech: q('.speech'),
      bl: q('.bl'), br: q('.br'), mouths: q('.mouths'), legs: ['.legB', '.legF'].map(s => ({o: q(s + ' .o'), f: q(s + ' .f'), foot: q(s + ' .foot')}))};
    this.q.legs.forEach((l, i) => {
      for (const [p, w, c] of [[l.o, 10.5, '#8d5c2c'], [l.f, 7.5, i ? '#ffe9bb' : '#e2bd82']]) { p.setAttribute('fill', 'none'); p.setAttribute('stroke', c); p.setAttribute('stroke-width', w); p.setAttribute('stroke-linecap', 'round'); }
      el('path', {d: 'M-5.5-4C-6 2-4 4 1 4H10C16 4 16-3 11-4C7-5 5-4 4-7Z', fill: i ? '#ffe9bb' : '#e2bd82', stroke: '#8d5c2c', 'stroke-width': 1.5, 'stroke-linejoin': 'round'}, l.foot);
      el('path', {d: 'M-4-8V-3.5Q0-1 3.5-4.5V-8Z', fill: i ? '#ffe9bb' : '#e2bd82'}, l.foot);
      el('path', {d: 'M-3 3.2Q-1 1 1 2.5Q4 .5 6 2.2Q9 0 11 1.5Q13 1 13.3 2.5Q12 3.6 10 3.5H0Z', fill: '#5b3a27'}, l.foot);
    });
    const sh = q('.shoot');
    this.leafEls = LEAVES.map(l => { const g = el('g', {}, sh); const s = l.bud ? '#8a5a24' : '#2c5a1f';
      return {g, hi: el('path', {fill: l.bud ? 'url(#ba)' : 'url(#la)', stroke: s, 'stroke-width': 1.2, 'stroke-linejoin': 'round'}, g), lo: el('path', {fill: l.bud ? 'url(#bb)' : 'url(#lb)', stroke: s, 'stroke-width': 1.2, 'stroke-linejoin': 'round'}, g),
        gl: el('path', {fill: 'none', stroke: '#efffc0', 'stroke-width': l.bud ? 1 : 2.4, 'stroke-linecap': 'round', opacity: .4}, g),
        ve: el('path', {fill: 'none', stroke: l.bud ? '#f3cf8d' : '#d8ec97', 'stroke-width': .8, 'stroke-linecap': 'round', opacity: .75}, g), mid: el('path', {fill: 'none', stroke: l.bud ? '#f3cf8d' : '#d8ec97', 'stroke-width': 1.5, 'stroke-linecap': 'round'}, g)}; });
    this.stem = el('path', {fill: '#7a9c36', stroke: '#46621d', 'stroke-width': 1.2, 'stroke-linejoin': 'round'}, sh);
    this.stemHi = el('path', {fill: 'none', stroke: '#c9dd7c', 'stroke-width': 1.5, 'stroke-linecap': 'round', opacity: .85}, sh);
    const eyes = q('.eyes');
    this.eyeEls = EYES.map(([x, y], i) => { const g = el('g', {transform: `translate(${x} ${y})`}, eyes), open = el('g', {}, g);
      el('ellipse', {rx: 6, ry: 7.2, fill: 'url(#eye)', stroke: '#1c0c07', 'stroke-width': .8}, open);
      const hl = el('g', {fill: '#fff'}, open); el('circle', {cx: 1.8, cy: -2.7, r: 2.3}, hl); el('circle', {cx: -2, cy: 2.6, r: 1.1, opacity: .85}, hl);
      const line = d => el('path', {d, fill: 'none', stroke: '#2a100a', 'stroke-width': 2.3, 'stroke-linecap': 'round', 'stroke-linejoin': 'round'}, g);
      return {open, hl, happy: line('M-5.5 2Q0-6.5 5.5 2'), squint: line(i ? 'M4.5-4L-4 0L4.5 4' : 'M-4.5-4L4 0L-4.5 4'),
        sleep: line('M-5.5-.5Q0 5 5.5-.5'), dizzy: line('M0 0C2-2 3 2 0 2.5C-4 2.5-4-3.5 0-4C6-4 6 5 0 5.5C-3 5.6-5 4-5.5 2')}; });
    this.q.seed.addEventListener('click', () => this.play('jump'));
    this.q.can.addEventListener('click', () => this.canAt || this.play('water'));
    this.addEventListener('keydown', e => {
      if ((e.key === 'Enter' || e.key === ' ') && !this.still) {
        e.preventDefault();
        this.play('jump');
      }
    });
    this.reset();
  }
  reset() {
    Object.assign(this, {x: 0, y: 0, vy: 0, way: 1, speed: 0, pace: 0, phase: 0, bury: 0, stem01: 1, open: [1, 1, 1, 0, 0, 0], extra: 0, tall: 0, has: [1, 1, 1, 0, 0, 0], fallen: [], mid: [], season: 0, seat: 0, sit: 0, drowse: 0, droop: 0, peek: false, awake: 0, canAt: null, canTilt: 0, canOn: false, flap: 0, wave: 0, shake: 0, lift: false, tilt: 0,
      eyes: 'open', mouth: 'smile', lid: 1, look: null, brow: 0, browTilt: 0, soil: .5, soilWiggle: 0, clock: 0, blinkIn: 2, parts: [], px: 0, pv: 0, slide: 0, script: null, nextSpeech: 0, speechUntil: 0, wateredByVisitor: false});
    this.sq = new Spring(260, 13); this.rot = new Spring(150, 15); this.turn = new Spring(170, 20, 1); this.bend = new Spring(70, 5.5);
    this.can = [new Spring(45, 12), new Spring(45, 12), new Spring(90, 14)];
    this.gx = new Spring(90, 16); this.gy = new Spring(90, 16);
    this.ls = LEAVES.map((l, i) => new Spring(60 + i * 22, 5 + i));
  }
  connectedCallback() {
    this.waterControl = this.closest('.mascot-lane')?.querySelector('.mascot-water');
    this.onWater = () => this.play('water');
    this.waterControl?.addEventListener('click', this.onWater);
    this.measure(); this.ro = new ResizeObserver(() => { this.measure(); if (this.still) this.draw(); }); this.ro.observe(this);
    this.motion = matchMedia('(prefers-reduced-motion: reduce)');
    this.onMotionChange = () => this.configureMotion();
    this.motion.addEventListener('change', this.onMotionChange);
    this.configureMotion();
  }
  configureMotion() {
    cancelAnimationFrame(this.raf); this.raf = 0; this.io?.disconnect(); this.io = null;
    removeEventListener('pointermove', this.onMove); this.q.bits.replaceChildren();
    this.reset(); this.grown = false; this.q.speech.hidden = true;
    this.still = this.motion.matches;
    if (this.waterControl) {
      this.waterControl.disabled = true;
      this.waterControl.title = this.still ? 'Available when reduced motion is turned off' : 'Available after Avoki grows';
    }
    this.setAttribute('aria-disabled', this.still ? 'true' : 'false');
    this.setAttribute('tabindex', this.still ? '-1' : '0');
    if (this.still) { this.grown = true; return this.draw(); }
    this.onMove = e => this.mouse = [e.clientX, e.clientY];
    addEventListener('pointermove', this.onMove, {passive: true});
    if (this.hasAttribute('grown') && !this.grown) { this.grown = true; this.soil = 0; if (this.waterControl) this.waterControl.disabled = false; } // skip the soil intro
    this.script ||= this.life(); this.tick(0);
    let last = 0; const loop = t => { this.raf = requestAnimationFrame(loop); const dt = min((t - last) / 1000, .034); last = t; if (dt > 0) this.tick(dt); };
    this.io = new IntersectionObserver(([e]) => { cancelAnimationFrame(this.raf); if (e.isIntersecting) { last = performance.now(); this.raf = requestAnimationFrame(loop); } });
    this.io.observe(this);
  }
  disconnectedCallback() { cancelAnimationFrame(this.raf); this.ro?.disconnect(); this.io?.disconnect(); this.motion?.removeEventListener('change', this.onMotionChange); this.waterControl?.removeEventListener('click', this.onWater); removeEventListener('pointermove', this.onMove); }
  measure() {
    this.u = (this.q.pet.clientWidth || 90) / 160; this.room = max(0, this.clientWidth / this.u - 160);
    if (!this.q.speech.hidden) this.measureSpeech();
  }
  measureSpeech() { this.speechWidth = this.q.speech.offsetWidth; this.speechHeight = this.q.speech.offsetHeight; }
  say(text, force = false) {
    if (this.still || (!force && this.clock < this.nextSpeech)) return;
    this.q.speech.textContent = text; this.q.speech.hidden = false; this.measureSpeech();
    this.speechUntil = this.clock + 5; this.nextSpeech = this.clock + 25;
  }
  play(name) {
    if (this.still || !this.grown || !this['do_' + name]) return;
    const sleeping = this.eyes === 'sleep';
    this.calm(); this.bury = 0; this.soil = .5; this.y = max(0, this.y);
    this.wateredByVisitor = name === 'water';
    if (sleeping) this.say('Huh? I was sleeping!', true);
    else if (name === 'jump') this.say('Hey, that tickles!', true);
    this.script = this.life(name);
  }

  get night() { const t = this.getAttribute('time'), h = new Date().getHours(); return t ? t == 'night' : h >= 21 || h < 7; }

  /* ---------- behaviour: small scripts, one yield per frame ---------- */
  *for(s, fn) { let t = 0; while (t < s) { t += yield; fn && fn(min(1, t / s)); } }
  calm() { this.seat = this.drowse = this.canTilt = 0; this.peek = false; this.canAt = null; this.extra = this.tall; this.open = [...this.has]; Object.assign(this, {pace: 0, flap: 0, wave: 0, shake: 0, lift: false, tilt: 0, eyes: 'open', mouth: 'smile', look: null, brow: 0, browTilt: 0, slide: 0}); }
  hop(v) { this.vy = v; this.y = max(this.y, .1); this.sq.v += 3; }
  *land() { while (this.y > 0) yield; }
  *life(first) {
    if (!this.grown) {
      yield* this.do_grow();
      yield* this.for(5);
      this.say("Interested in Ezgi's research? Email her to connect.", true);
    }
    if (first) { yield* this['do_' + first](); this.calm(); }
    this.awake = this.clock + 9; // stays up a little before going (back) to sleep
    const gags = ['wave', 'trip', 'sleep', 'shed']; let bag = [];
    const remarks = ["Explore Ezgi's papers under Publications.", "Interested in Ezgi's research? Email her to connect."];
    for (;;) {
      if (this.night && this.clock > this.awake) { yield* this.do_sleep(); this.calm(); }
      yield* this.walk(2.6 + random() * 2.6);
      if (!bag.length) bag = [...gags].sort(() => random() - .5);
      const g = bag.pop();
      yield* this['do_' + g](); this.calm();
      if (random() < .35) this.say(remarks[random() * remarks.length | 0]);
      yield* this.for(.25);
    }
  }
  *walk(s, pace = 58) {
    if (this.room < 30) { yield* this.for(s); return; }
    this.pace = pace;
    for (let t = 0; t < s;) {
      t += yield;
      if ((this.way > 0 && this.x >= this.room) || (this.way < 0 && this.x <= 0)) {
        this.x = clamp(this.x, 0, this.room); this.pace = this.speed = 0;
        this.calm(); this.way *= -1; this.hop(75); yield* this.land(); this.pace = pace;
      }
    }
    this.pace = 0; yield* this.for(.3);
  }
  *do_grow() {
    Object.assign(this, {bury: 138, stem01: 0, open: [0, 0, 0, 0, 0, 0], soil: 1, lid: 0, mouth: 'flat', x: 0});
    yield* this.for(.6, t => this.soilWiggle = sin(t * PI * 6) * 2);
    this.soilWiggle = 0;
    yield* this.for(1, t => { this.stem01 = ease(t); this.open[0] = this.open[1] = ease(t); });
    yield* this.for(1, t => this.bury = mix(138, 30, ease(t)));
    this.lid = 1;
    for (let i = 0; i < 2; i++) {
      yield* this.for(.18, t => this.lid = abs(2 * t - 1));
      yield* this.for(.12);
    }
    this.look = [-1, -.2]; yield* this.for(.5); this.look = [1, -.2]; yield* this.for(.5); this.look = [0, -1]; this.brow = 3; yield* this.for(.4);
    this.eyes = 'squint'; this.brow = -1; // pushing hard
    yield* this.for(.7, t => { this.shake = t; this.sq.x = .1 * t; });
    this.shake = 0; this.sq.v = 4; this.eyes = 'open'; this.look = [0, -1]; this.brow = 4;
    this.eyes = 'happy'; yield* this.for(.45); this.eyes = 'squint'; this.brow = 0;
    yield* this.for(.3, t => { this.bury = mix(30, 46, t); this.sq.x = .16 * t; });
    this.eyes = 'open'; this.mouth = 'grin'; this.look = null; this.burst(16); this.hop(330);
    const b = this.bury; yield* this.for(.16, t => { this.bury = b * (1 - t); });
    this.bury = 0; this.grown = true;
    if (this.waterControl) { this.waterControl.disabled = false; this.waterControl.title = ''; }
    yield* this.for(.2, t => this.soil = mix(1, .5, t)); yield* this.land(); this.puff(); this.calm();
    this.seat = 1; this.mouth = 'o'; yield* this.for(.6);
    this.seat = 0; this.mouth = 'smile'; this.eyes = 'happy'; yield* this.for(.5); this.calm();
    this.say("Hi, I'm Avoki! You can water me.", true);
  }
  *do_sprout(forceMessage = false) { // grows a bit taller and opens a new leaf
    const leaf = this.has.indexOf(0), n = this.tall, up = leaf >= 0 && n < MORE && leaf == 3 + n ? 1 : 0; // otherwise regrows a lost leaf
    if (leaf < 0) return yield* this.do_shed();
    this.look = [0, -1]; this.brow = 3; yield* this.for(.6); this.eyes = 'squint'; this.mouth = 'flat'; this.brow = 0;
    yield* this.for(.6, t => { this.shake = t; this.sq.x = .1 * t; });
    this.shake = 0; this.sq.v = -4; this.eyes = 'open'; this.mouth = 'o'; this.look = [0, -1]; this.brow = 4;
    this.tall = n + up; this.has[leaf] = 1; yield* this.for(.6, t => this.extra = n + up * back(t)); this.extra = this.tall;
    this.look = [LEAVES[leaf].s * .8, -.9]; this.sq.v += 1.5; yield* this.for(.6, t => this.open[leaf] = back(t)); this.open[leaf] = 1;
    this.say('Look, a new leaf!', forceMessage);
    this.mouth = 'grin'; yield* this.for(.5); this.eyes = 'happy'; yield* this.for(.8);
  }
  *do_shed() { // an old leaf lets go and drifts down
    const on = [0, 1, 3, 4, 5].filter(i => this.has[i]); if (on.length < 2) return yield* this.do_sprout();
    const i = on[random() * on.length | 0], s = LEAVES[i].s;
    this.look = [s, -1]; this.brow = 3; yield* this.for(.5, t => this.ls[i].v += sin(t * 60) * 60);
    this.has[i] = this.open[i] = 0; const f = this.dropLeaf(i); this.mouth = 'o'; this.bend.v -= s * 60;
    this.say('Bye, little leaf.');
    while (!f.down) { const g = clamp((f.y - 70) / 170, 0, 1); this.look = [clamp((f.x - 80 - this.x) * this.way / 60, -1, 1), mix(-1, 1, g)]; yield; }
    this.mouth = 'flat'; this.brow = 0; this.browTilt = 14; yield* this.for(.9);
    this.look = [0, 0]; this.browTilt = 0; this.mouth = 'smile'; this.eyes = 'happy'; this.hop(80); yield* this.for(.7);
  }
  *do_water() {
    this.pace = 0; if (this.way < 0) { this.way = 1; this.hop(70); }
    this.look = [1, -.8]; this.brow = 3; this.canAt = [138, 50]; yield* this.for(.9);
    this.canTilt = -40; this.mouth = 'grin'; yield* this.for(.3); this.brow = 0; let n = 0;
    yield* this.for(2, t => { if (t > .25) this.eyes = 'happy'; this.tilt = 4 * sin(t * 14);
      if (++n % 2) { const a = this.can[2].x * R, tx = -37.5, ty = -24.5; this.bit(this.can[0].x + tx * cos(a) - ty * sin(a), this.can[1].x - 10 + tx * sin(a) + ty * cos(a), -34 - random() * 46, 20 + random() * 40, 1.3 + random() * 1.3, n % 4 ? '#6db8e8' : '#a5d8f5', 1, .34 + random() * .16); }
      if (n % 7 == 0) this.ls[random() * 6 | 0].v += 130; });
    this.canTilt = 0; this.tilt = 0; this.canAt = null;
    const visitorWatered = this.wateredByVisitor; this.wateredByVisitor = false;
    if (visitorWatered) this.say('Ahh, thank you!', true);
    yield* this.for(.3); this.eyes = 'squint'; // shakes himself dry
    for (let i = 0; i < 12; i++) this.bit(80 + this.x + (random() - .5) * 80, 120 + random() * 60, (random() - .5) * 220, -60 - random() * 110, 1.2 + random(), '#6db8e8', 1, .6);
    yield* this.for(.45, t => { this.shake = 1.4 * (1 - t); this.ls.forEach((l, i) => l.v += sin(t * 40 + i) * 50); });
    this.shake = 0; this.eyes = 'open';
    if (visitorWatered && this.has.includes(0)) yield* this.for(4);
    yield* this.has.includes(0) ? this.do_sprout(visitorWatered) : this.do_wave();
  }
  *do_sleep() { // sits down and dozes; opens one eye when the pointer comes close
    if (this.x > 1) {
      this.way = -1; this.pace = 58;
      while (this.x > 1) yield;
      this.pace = this.speed = this.x = 0;
    }
    this.way = 1; this.soil = 1;
    yield* this.for(.7, t => this.bury = 30 * ease(t));
    this.mouth = 'o'; this.look = [.3, -.6]; yield* this.for(.9, t => { this.lid = 1 - .85 * ease(t); this.sq.x = -.07 * sin(t * PI); }); // yawn
    this.mouth = 'flat'; this.lid = .4; this.drowse = .6; this.look = [0, .8]; yield* this.for(.6);
    this.seat = 1; this.drowse = 1; yield* this.for(.7); this.lid = 1; this.eyes = 'sleep'; this.mouth = 'smile';
    const forced = !this.night; let t = 0, z = 1, peek = 0, seen = this.seen;
    while (forced ? t < 9 : this.night) {
      const dt = yield; t += dt; this.sq.x = .025 * sin(t * 1.9); this.tilt = 3 + 2 * sin(t * .95);
      if ((z -= dt) < 0) { z = 1.5; this.zed(); }
      if (this.seen != seen) { seen = this.seen; if (this.dist < 130 && peek < -1.5) peek = 1.4; }
      peek -= dt; this.peek = peek > 0; this.look = this.peek ? null : [0, .4];
    }
    this.eyes = 'open'; this.look = [0, -1]; this.seat = this.drowse = this.tilt = 0; this.mouth = 'o'; // good morning
    yield* this.for(.7, t => { this.bury = 30 * (1 - ease(t)); this.soil = mix(1, .5, t); });
    yield* this.for(1, t => { this.sq.x = -.12 * sin(t * PI); this.lid = .3 + .7 * t; this.flap = .5 * sin(t * PI); }); this.flap = 0;
    this.mouth = 'grin'; this.hop(110); yield* this.for(.7);
  }
  *do_wave() {
    this.look = [0, 0]; this.brow = 3; yield* this.for(.35); this.mouth = 'grin'; this.hop(90); this.wave = 1; this.tilt = -5;
    yield* this.for(.9); this.eyes = 'happy'; yield* this.for(.7);
  }
  *do_trip() {
    this.pace = 0; this.mouth = 'o'; this.brow = 4;
    this.hop(80); yield* this.land();
    this.eyes = 'dizzy';
    yield* this.for(.8, t => { this.tilt = 360 * ease(t); this.rot.x = this.tilt; this.rot.v = 0; });
    this.tilt = this.rot.x = 0;
    this.mouth = 'wobble'; yield* this.for(.5);
    this.eyes = 'happy'; this.mouth = 'smile'; yield* this.for(.4);
  }
  *do_sneeze() {
    this.mouth = 'o'; this.brow = 3; this.look = [0, -1];
    for (const k of [1, 2]) { this.tilt = -7 * k; this.lid = 1 - .3 * k; yield* this.for(.42, t => this.sq.x = -.07 * k * ease(t)); this.tilt = -3 * k; yield* this.for(.2); }
    this.lid = 1; this.tilt = 13; this.rot.v = 200; this.sq.v = 7; this.eyes = 'squint'; this.mouth = 'grin'; this.bend.v -= 500; this.ls.forEach(s => s.v += 500);
    this.hop(100); this.slide = -120; this.puff(1); yield* this.for(.35); this.tilt = 0; yield* this.land();
    this.eyes = 'open'; this.mouth = 'wobble'; this.look = [0, 0]; this.browTilt = 14; yield* this.for(.8); this.eyes = 'happy'; this.mouth = 'smile'; this.browTilt = 0; yield* this.for(.45);
  }
  *do_fly() { // flaps his leaves, hovers, lands softly
    this.look = [0, -1]; this.brow = 4; yield* this.for(.5); this.mouth = 'flat';
    yield* this.for(.5, t => { this.flap = t; this.sq.x = .08 * t; }); this.sq.v = 3; this.lift = true; this.mouth = 'grin'; this.look = [1, .4];
    yield* this.for(1.8, t => { this.y = 34 * ease(min(1, t * 1.8)) + 3 * sin(t * 19); this.vy = 0; this.tilt = 5 * sin(t * 13); });
    this.tilt = 0; this.look = [0, 0]; const h = this.y; yield* this.for(.8, t => { this.y = max(.01, h * (1 - ease(t))); this.vy = 0; this.flap = 1 - .6 * t; });
    this.lift = false; this.y = 0; this.flap = 0; this.sq.v = 2; this.eyes = 'happy'; yield* this.for(.8);
  }
  *do_jump() { // poked
    this.heart(); this.mouth = 'grin'; this.brow = 5; this.look = [0, 0]; this.hop(260); yield* this.land(); this.puff(); this.mouth = 'wobble';
    yield* this.for(.25); this.look = null; yield* this.walk(1.3, 135); this.mouth = 'smile';
  }
  /* ---------- crumbs and dust ---------- */
  burst(n) { for (let i = 0; i < n; i++) this.bit(80 + (random() - .5) * 90, 232, (random() - .5) * 230, -120 - random() * 200, 1.5 + random() * 2.6, ['#5b3a27', '#85583a', '#3d2417', '#f3e9d6'][i % 4], 1); }
  puff(front) { for (let i = 0; i < 6; i++) { const s = front ? this.way : i % 2 ? 1 : -1; this.bit(80 + this.x + s * (front ? 48 : 26), front ? 205 : 247, s * (30 + random() * 70), front ? (random() - .6) * 60 : -12 - random() * 22, 3 + random() * 3, front ? '#dff0f2' : '#d9c9ad', 0); } }
  zed() { this.parts.push({z: 1, x: 80 + this.x + this.way * 60, y: 168, age: 0, life: 3, side: this.way, e: el('path', {d: 'M-4-4H4L-4 4H4', fill: 'none', stroke: '#7d8fb3', 'stroke-width': 2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round'}, this.q.bits)}); }
  heart() { this.parts.push({heart: 1, x: 80 + this.x + this.way * 38, y: this.by - 95, age: 0, life: 1.4, e: el('path', {d: 'M0 5C-18-5-8-16 0-8C8-16 18-5 0 5Z', fill: '#e989a2'}, this.q.bits)}); }
  bit(x, y, vx, vy, r, fill, heavy, life) { this.parts.push({x, y, vx, vy, r, heavy, life: life || (heavy ? 1.3 : .55), age: 0, e: el('circle', {r, fill}, this.q.bits)}); }

  dropLeaf(i) {
    const [cx, cy] = this.mid[i], face = this.turn.x < 0 ? -1 : 1, l = LEAVES[i], e = el('g', {}, this.q.bits), turn = el('g', {transform: `scale(${face} 1) translate(${f1(-cx)} ${f1(-cy)})`}, e);
    for (const c of this.leafEls[i].g.children) turn.append(c.cloneNode());
    const a = l.a + l.c * .5, flat = (Math.round(a / 180) * 180 - a) * face, f = {e, x0: 80 + this.x + face * cx, y: this.by + cy, face, flat, t: 0}; f.x = f.x0;
    this.fallen.push(f); this.moveLeaf(f, 0); return f;
  }
  moveLeaf(f, dt) {
    f.t += dt; const t = f.t;
    if (!f.down) { f.y += (18 + 40 * min(1, t) + 22 * abs(cos(t * 2.3))) * dt; f.x = f.x0 + f.face * 24 * sin(t * 2.3) * min(1, t * 1.5); if (f.y >= 246) { f.y = 246; f.down = t; } }
    const k = ease(clamp((f.y - 205) / 41, 0, 1)), rest = f.down ? t - f.down : 0;
    f.e.setAttribute('transform', `translate(${f1(f.x)} ${f1(f.y)}) scale(1 ${mix(1, .5, k).toFixed(2)}) rotate(${f1(mix(30 * sin(t * 2.3 + .6) * min(1, t * 2), f.flat, k))})`);
    f.e.setAttribute('opacity', clamp((9 - rest) / 1.5, 0, 1).toFixed(2));
    return rest < 9 || (f.e.remove(), false);
  }

  /* ---------- physics ---------- */
  tick(dt) {
    this.clock += dt; this.script?.next(dt);
    if (!this.q.speech.hidden && this.clock >= this.speechUntil) this.q.speech.hidden = true;
    this.speed += (this.pace - this.speed) * min(1, dt * 9);
    this.slide *= 1 - min(1, dt * 3);
    const ox = this.x; this.x += (this.speed + this.slide) * this.way * dt; if (this.grown) this.x = clamp(this.x, 0, this.room);
    const move = max(0, abs(this.x - ox) * (this.slide ? 0 : 1)); this.phase = (this.phase + move / 60) % 1;
    if (this.speed < 8) this.phase = mix(this.phase, this.phase < .5 ? .25 : .75, min(1, dt * 9));
    const wasUp = this.y > 0, ovy = this.vy;
    if (wasUp && !this.lift) { this.vy -= 1000 * dt; this.y += this.vy * dt; if (this.y <= 0) { this.y = 0; this.sq.v += min(9, -this.vy / 34); this.vy = 0; } }
    this.sit += (this.seat - this.sit) * min(1, dt * 7); this.droop += (this.drowse - this.droop) * min(1, dt * 2);
    const goal = this.canAt ? [min(this.x + this.canAt[0], this.room + 110), this.canAt[1]] : [this.room + 134, 249];
    if (!this.canOn) { this.canOn = true; this.can[0].x = goal[0]; this.can[1].x = goal[1]; }
    this.can[0].go(goal[0], dt); this.can[1].go(goal[1], dt); this.can[2].go(this.canTilt, dt); if (!this.canAt) this.can[1].x = min(249, this.can[1].x);
    const vx = dt ? (this.x - ox) / dt * this.way : 0, ax = dt ? clamp((vx - this.pv) / dt, -900, 900) : 0; this.pv = vx;
    const ay = dt ? clamp((this.vy - ovy) / dt, -1000, 3000) : 0, w = min(1, this.speed / 50);
    this.sq.go(0, dt); this.sq.x = clamp(this.sq.x, -.26, .3); this.turn.go(this.way, dt);
    const orv = this.rot.v; this.rot.go(this.tilt + w * (4 + 4.5 * sin(this.phase * 2 * PI)), dt);
    const jerk = dt ? clamp((this.rot.v - orv) / dt, -4000, 4000) : 0;
    this.bend.go(sin(this.clock * 1.3) * 2.5 + this.droop * 12, dt, -ax * .55 - jerk * .3 + sin(this.phase * 4 * PI) * 90 * w); this.bend.x = clamp(this.bend.x, -38, 38);
    this.ls.forEach((s, i) => { s.go(sin(this.clock * 1.7 + i * 2) * 2.5, dt, -clamp(this.vy, -300, 300) * 5.5 - ay * .35 - this.sq.v * 90 + cos(this.phase * 4 * PI) * 230 * w); s.x = clamp(s.x, -48, 55); });
    // gaze: the script's target, otherwise the visitor's pointer when it is near
    let g = this.look;
    if (this.mouse && !(this.clock % .1 > dt)) { const b = this.q.pet.getBoundingClientRect(), dx = this.mouse[0] - b.left - b.width / 2, dy = this.mouse[1] - b.top - b.height * .7, d = hypot(dx, dy) || 1; this.dist = d; this.seen = this.mouse; this.near = d < 420 ? [dx / d * min(1, d / 60) * this.way, dy / d * min(1, d / 60)] : null; }
    g ||= this.near || [w * .8, .1]; this.gx.go(g[0], dt); this.gy.go(g[1], dt);
    if ((this.blinkIn -= dt) < 0) this.blinkIn = random() < .2 ? .28 : 1.8 + random() * 3;
    this.fallen = this.fallen.filter(f => this.moveLeaf(f, dt));
    this.parts = this.parts.filter(p => { p.age += dt; if (p.age > p.life) return p.e.remove(), false;
      if (p.heart) { const k = p.age / p.life; p.e.setAttribute('transform', `translate(${f1(p.x)} ${f1(p.y - k * 35)}) scale(${f1(.6 + k * .3)})`); p.e.setAttribute('opacity', f1(min(1, (1 - k) * 3))); return true; }
      if (p.z) { const k = p.age / p.life; p.e.setAttribute('transform', `translate(${f1(p.x + p.side * (k * 22 + 5 * sin(p.age * 3)))} ${f1(p.y - k * 62)}) scale(${(.5 + k * .7).toFixed(2)})`); p.e.setAttribute('opacity', min(1, k * 5, (1 - k) * 3).toFixed(2)); return true; } p.vy += (p.heavy ? 700 : 0) * dt; p.x += p.vx * dt; p.y += p.vy * dt; if (p.heavy && p.y > 249) { p.y = 249; p.vy *= -.3; p.vx *= .5; }
      const k = p.age / p.life; p.e.setAttribute('cx', f1(p.x)); p.e.setAttribute('cy', f1(p.y)); p.e.setAttribute('r', f1(p.heavy ? p.r : p.r * (1 + k))); p.e.setAttribute('opacity', f1(p.heavy ? min(1, (1 - k) * 4) : .8 * (1 - k))); return true; });
    this.draw();
  }

  /* ---------- drawing ---------- */
  draw() {
    const q = this.q, w = min(1, this.speed / 50), rot = this.rot.x * R, sq = this.sq.x, lie = clamp(sin(rot), 0, 1);
    const jx = this.shake * sin(this.clock * 70) * 1.8, bob = w * 3.5 * abs(sin(this.phase * 2 * PI));
    const by = 250 - (HIP * (1 - .75 * this.sit) * cos(rot) * (1 - lie) + 49 * lie) + sq * 14 - bob - this.y + this.bury, face = abs(this.turn.x) < .12 ? .12 * (this.turn.x < 0 ? -1 : 1) : this.turn.x;
    this.by = by;
    if (!q.speech.hidden) {
      const center = (this.x + 80) * this.u, gap = 58 * this.u;
      const rightFits = center + gap + this.speechWidth <= this.clientWidth;
      const leftFits = center - gap - this.speechWidth >= 0;
      const right = rightFits && !(this.canAt && leftFits);
      q.speech.dataset.side = right ? 'right' : 'left';
      q.speech.style.left = `${clamp(right ? center + gap : center - gap - this.speechWidth, 0, max(0, this.clientWidth - this.speechWidth))}px`;
      q.speech.style.top = `${clamp(this.clientHeight - (301 - by) * this.u - this.speechHeight / 2, 0, max(0, this.clientHeight - this.speechHeight))}px`;
    }
    q.pet.style.transform = `translateX(${(this.x * this.u).toFixed(2)}px)`;
    q.body.setAttribute('transform', `translate(${f1(80 + jx - lie * 30 * this.way)} ${f1(by)}) scale(${face.toFixed(3)} 1) rotate(${f1(this.rot.x)}) scale(${(1 + sq * .75).toFixed(3)} ${(1 - sq).toFixed(3)})`);
    const sh = clamp(1 - this.y / 110, .35, 1) * (this.bury ? 0 : 1); q.shadow.setAttribute('transform', `translate(${80 * (1 - sh) + lie * 22 * this.way} 0) scale(${sh} 1)`); q.shadow.setAttribute('opacity', sh);
    q.mound.setAttribute('transform', `translate(${f1(this.soilWiggle)} ${254 * (1 - this.soil)}) scale(1 ${this.soil})`);
    const [cx, cy, ct] = this.can.map(c => c.x); q.can.style.display = this.grown && !this.still && !this.hasAttribute('no-can') ? '' : 'none';
    q.can.setAttribute('transform', `translate(${f1(cx)} ${f1(cy)}) rotate(${f1(ct)} 0 -10) scale(1.5)`);
    // legs
    q.legs.forEach((l, i) => {
      const p = (this.phase + i * .5) % 1, hx = 80 + jx + face * (i ? 11 : -10), hy = by - 5 * (1 - lie);
      let fx, fy, fr = 0;
      if (this.y > 3) { fx = hx + face * (i ? 5 : -5) + sin(this.clock * (this.lift ? 16 : 24) + i * PI) * 4; fy = hy + 25; fr = 22; }
      else { const st = p < .5, k = st ? p * 2 : (p - .5) * 2, sw = st ? mix(15, -15, k) : mix(-15, 15, ease(k)); fx = hx + face * sw * w; fy = min(246, 246 - (st ? 0 : sin(k * PI) * 11 * w)); fr = st ? 0 : mix(28, -20, k) * w; if (this.bury) fy = hy + 24; }
      if (this.sit > .01) { fx = mix(fx, hx + face * (i ? 21 : -21), this.sit); fr = mix(fr, i ? -35 : 25, this.sit); }
      let sx = hx, sy = hy; const m = ease(clamp((lie - .4) / .4, 0, 1)); // lying down: legs stick out behind and paddle
      if (m) { const k = sin(this.clock * 9 + i * 2.5) * 3, bx = 80 - lie * 30 * this.way; fx = mix(fx, bx - this.way * (24 + k), m); fy = mix(fy, by - 9 - i * 15 + k, m); fr = mix(fr, 82, m); sx = mix(hx, bx + this.way * 8, m); sy = mix(hy, by - 6 - i * 15, m); }
      const d = `M${f1(sx)} ${f1(sy)}Q${f1((sx + fx) / 2 + face * 5 * (1 - m))} ${f1((sy + fy) / 2)} ${f1(fx + this.way * 5 * m)} ${f1(fy - 5 * (1 - m))}`;
      l.o.setAttribute('d', d); l.f.setAttribute('d', d);
      l.foot.setAttribute('transform', `translate(${f1(fx)} ${f1(fy)}) scale(${face < 0 ? -1 : 1} 1) rotate(${f1(fr)})`);
    });
    this.drawShoot(); this.drawFace();
  }
  drawShoot() {
    const L = 50 * this.stem01 + STEP * this.extra, b = this.bend.x * R, N = 12, pts = [], S = []; let x = 1, y = -90, a = -PI / 2 - .1;
    for (let i = 0; i <= N; i++) { pts.push([x, y, a]); a += b / N * 1.5 + (i < N / 2 ? .037 : -.03); x += cos(a) * (L + 6) / N; y += sin(a) * (L + 6) / N; }
    const side = s => pts.map(([x, y, a], i) => { const t = mix(4.2, 2, i / N) * min(1, .4 + this.stem01); return [x - sin(a) * t * s, y + cos(a) * t * s]; });
    this.stem.setAttribute('d', 'M' + curve(side(1)) + 'L' + curve(side(-1).reverse()) + 'Z');
    this.stemHi.setAttribute('d', 'M' + curve(side(.35).slice(1)));
    const wl = [1, 3, 5, 0, 4].find(i => this.has[i]);
    LEAVES.forEach((l, i) => {
      const E = this.leafEls[i], o = this.open[i]; E.g.toggleAttribute('hidden', o < .02); E.g.style.display = o < .02 ? 'none' : ''; if (o < .02) return;
      const f = l.bud ? N : clamp(l.at / (L + 6), 0, 1) * N, k0 = min(N - 1, f | 0), p = [0, 1].map(d => mix(pts[k0][d], pts[k0 + 1][d], f - k0)), s = l.s, beat = this.flap * sin(this.clock * 42) * 38 - this.flap * 8, wv = i == wl ? s * this.wave * (-34 + 24 * sin(this.clock * 15)) : 0;
      const sw = (this.ls[i].x + this.droop * 52) * (l.bud ? .5 : 1) , ang = (mix(l.z, l.a, clamp(o, 0, 1.15)) - s * sw * .45 * -1 + s * beat + wv) * R + b * .9, cu = (l.c + s * sw * .8 + s * beat * .7 + (i == wl ? s * this.wave * -30 : 0)) * R, len = l.n * mix(.25, 1, o), wd = l.w * mix(.2, 1, o);
      const M = 14, c = [], hi = [], lo = []; let cx = p[0], cy = p[1];
      for (let k = 0; k <= M; k++) { const t = k / M, th = ang + cu * t * t * .6 + cu * t * .5; c.push([cx, cy, th]);
        const u = clamp((t - .13) / .87, 0, 1), ww = wd * 1.95 * u ** .62 * (1 - u) ** .8 * (1 - .12 * u), ny = cos(th) * s, nx = -sin(th) * s;
        hi.push([cx - nx * (ww * .95 + .5), cy - ny * (ww * .95 + .5)]); lo.push([cx + nx * (ww * .72 + .5), cy + ny * (ww * .72 + .5)]); cx += cos(th) * len / M; cy += sin(th) * len / M; }
      this.mid[i] = c[M / 2 + 1];
      const mid = curve(c), rev = curve([...c].reverse());
      E.hi.setAttribute('d', 'M' + curve(hi) + 'L' + rev + 'Z'); E.lo.setAttribute('d', 'M' + curve(lo) + 'L' + rev + 'Z'); E.mid.setAttribute('d', 'M' + mid);
      let v = ''; if (!l.bud) for (const k of [4, 6, 8, 10]) for (const e of [hi, lo]) { const t = e[k + 2], m = c[k]; v += `M${f1(m[0])} ${f1(m[1])}Q${f1(mix(m[0], e[k + 1][0], .6))} ${f1(mix(m[1], e[k + 1][1], .6))} ${f1(mix(c[k + 2][0], t[0], .8))} ${f1(mix(c[k + 2][1], t[1], .8))}`; }
      E.ve.setAttribute('d', v); E.gl.setAttribute('d', 'M' + curve(hi.slice(4, 10).map((h, j) => [mix(c[j + 4][0], h[0], .62), mix(c[j + 4][1], h[1], .62)])));
    });
  }
  drawFace() {
    const gx = clamp(this.gx.x, -1.2, 1.2), gy = clamp(this.gy.x, -1.2, 1.2), blink = this.blinkIn < .14 && this.eyes == 'open' ? abs(this.blinkIn - .07) / .07 : 1, lid = max(.07, this.lid * blink);
    this.q.face.setAttribute('transform', `translate(${f1(gx * 3)} ${f1(gy * 2.5)})`);
    for (const [i, E] of this.eyeEls.entries()) { const now = this.peek && i ? 'open' : this.eyes; for (const m of ['open', 'happy', 'squint', 'sleep', 'dizzy']) E[m].style.display = m == now ? '' : 'none';
      E.open.setAttribute('transform', `translate(${f1(gx * 1.5)} ${f1(gy * 1.5)}) scale(${1 + this.brow * .025} ${(lid * (1 + this.brow * .03)).toFixed(2)})`); E.hl.setAttribute('transform', `translate(${f1(gx * 1.2)} ${f1(gy * 1.2)})`);
      if (this.eyes == 'dizzy') E.dizzy.setAttribute('transform', `rotate(${f1(this.clock * 420 % 360)})`); }
    [this.q.bl, this.q.br].forEach((b, i) => b.setAttribute('transform', `translate(${EYES[i][0]} ${f1(EYES[i][1] - 11.5 - this.brow)}) rotate(${f1((i ? 1 : -1) * this.browTilt)})`));
    this.q.mouths.setAttribute('transform', 'translate(14.5 -35)');
    for (const m of this.q.mouths.children) m.style.display = m.dataset.m == this.mouth ? '' : 'none';
  }
});
})();
