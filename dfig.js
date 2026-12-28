/* Moving diagrams for the drills: one flat figure, seen from the side or from above.
   Angles are in degrees on screen: 0 forward (right), 90 down, 180 back, 270 up. */
const DFig = (() => {
const R = Math.PI / 180, sin = Math.sin, TAU = Math.PI * 2;
/* keyframes: [time 0..1, ...values], eased between frames */
const kf = (K, p) => { p = (p % 1 + 1) % 1; let i = K.length - 1; while (i > 0 && K[i][0] > p) i--; const a = K[i], b = K[i + 1] || a, u = b === a ? 0 : (p - a[0]) / (b[0] - a[0]), e = u * u * (3 - 2 * u); return a.slice(1).map((x, j) => x + (b[j + 1] - x) * e); };
/* arm: upper arm, forearm, hand */
const FREE = [[0, 0, 0, 6], [.12, 8, 14, 22], [.27, 32, 82, 90], [.42, 84, 104, 104], [.57, 160, 166, 172], [.7, 222, 118, 108], [.84, 298, 48, 52], [.94, 350, 14, 20], [1, 360, 0, 6]];
const BACK = [[0, 0, 0, 0], [.15, 34, 20, 24], [.32, 88, 62, 70], [.5, 178, 182, 184], [.62, 196, 196, 196], [.8, 276, 276, 276], [1, 360, 360, 360]];
const FLY = [[0, 0, 0, 6], [.16, 12, 18, 24], [.32, 40, 88, 94], [.46, 96, 112, 110], [.6, 172, 176, 180], [.76, 262, 262, 256], [.9, 340, 340, 336], [1, 360, 360, 366]];
const BR = [[0, 0, 0, 0], [.4, 0, 0, 0], [.55, 24, 62, 70], [.68, 62, 6, -10], [.8, 14, -6, -4], [.9, 0, 0, 0], [1, 0, 0, 0]];
/* breaststroke leg: thigh, shin, foot */
const BL = [[0, 180, 180, 180], [.6, 180, 182, 186], [.78, 142, 222, 268], [.86, 156, 206, 240], [.97, 180, 180, 182], [1, 180, 180, 180]];
/* the knee only bends one way: the shin never drops below the line of the thigh */
const flut = (p, n, amp = 1, base = 180) => { const a = p * TAU * n, f = o => { const t = base - 4 * amp + 9 * amp * sin(a + o), k = t + 8 * amp * (1 + sin(a + o - 1.5)); return [t, k, k + 4 + 9 * amp * sin(a + o - 2.2)]; }; return { l: f(0), m: f(Math.PI) }; };
/* underwater kick: hands steady, the wave grows toward the feet */
const dol = (p, n, amp = 1, base = 180) => { const a = p * TAU * n, t = base - 9 * amp + 11 * amp * sin(a), k = t + 17 * amp * (1 + sin(a - 1.7)), l = [t, k, k + 4 + 14 * amp * sin(a - 2.5)]; return { l, m: l, dy: 3.5 * amp * sin(a + 2.8), t: 5 * amp * sin(a + 1.2) }; };
const ST = [0, 0, 0], HIP = [180, 180, 180], S = 52, pr = o => ({ x: 146, y: S + 9, t: 0, h: 0, a: ST, b: HIP, ...o });
const hold = (K, from, to) => p => p < from ? K[0].slice(1) : p > to ? K[K.length - 1].slice(1) : kf(K, (p - from) / (to - from) * .9999);
const once = (K, from, to) => hold(K, from, to);
const turnA = [[0, 104, 61, 0, 180, 182, 186, 0, 0, 0], [.1, 124, 61, 0, 178, 182, 186, 40, 88, 92], [.24, 160, 61, 0, 182, 184, 188, 180, 180, 180], [.36, 200, 60, 80, 176, 236, 250, 176, 178, 178], [.48, 236, 60, 176, 326, 394, 450, 180, 180, 180], [.56, 238, 62, 180, 330, 390, 450, 180, 180, 180], [.66, 200, 70, 180, 360, 360, 366, 180, 180, 180], [.86, 126, 70, 180, 358, 362, 368, 180, 180, 180], [1, 90, 64, 180, 360, 360, 364, 180, 180, 180]];

/* f(p) gives the pose at time p; s = seconds a loop; hl = what to watch; roll = small view from the front */
const D = {
  scull: { s: 3, top: 1, hl: 'a', f: p => { const w = 24 * sin(p * TAU * 2); return { a: [-16, 12 + w, 12 + w], ...flut(p, 4, .35) }; } },
  fist: { s: 3.4, hl: 'A', fist: 1, f: p => pr({ a: kf(FREE, p), b: kf(FREE, p + .5), ...flut(p, 3) }) },
  dog: { s: 3.8, hl: 'A', f: p => { const K = [[0, 0, 0, 6], [.15, 8, 26, 40], [.32, 40, 88, 92], [.5, 100, 108, 108], [.62, 128, 60, 40], [.8, 60, 8, 4], [1, 0, 0, 6]]; return pr({ a: kf(K, p), b: kf(K, p + .5), ...flut(p, 3) }); } },
  hinge: { s: 5, hl: 'A', f: p => pr({ a: hold([[0, 0, 0, 6], [.18, 4, 4, 10], [.34, 26, 84, 90], [.48, 26, 84, 90], [.68, 160, 166, 172], [.8, 222, 118, 108], [.9, 298, 48, 52], [1, 360, 0, 6]], .06, .96)(p), b: ST, ...flut(p, 5) }) },
  catchup: { s: 5, hl: 'A', f: p => pr({ a: p < .5 ? kf(FREE, p * 2 * .9999) : ST, b: p < .5 ? ST : kf(FREE, (p - .5) * 2 * .9999), ...flut(p, 5) }) },
  side: { s: 4, hl: 'a', roll: () => 78, f: p => pr({ a: ST, b: HIP, ...flut(p, 5) }) },
  six: { s: 7, hl: 'r', roll: p => kf([[0, 72], [.36, 72], [.5, -72], [.86, -72], [1, 72]], p)[0], f: p => { const go = [[0, 0, 0, 6], [.4, 60, 100, 100], [1, 180, 180, 180]], back = [[0, 180, 180, 180], [.35, 222, 118, 108], [.7, 310, 46, 50], [1, 360, 360, 366]]; return pr(p < .5 ? { a: once(go, .36, .5)(p), b: once(back, .36, .5)(p), ...flut(p, 9) } : { b: once(go, .86, 1)(p), a: once(back, .86, 1)(p), ...flut(p, 9) }); } },
  onearm: { s: 3.2, hl: 'A', roll: p => 46 * sin(p * TAU + .6), f: p => pr({ a: kf(FREE, p), b: HIP, ...flut(p, 3) }) },
  finger: { s: 3.8, hl: 'A', f: p => pr({ a: kf([[0, 0, 0, 6], [.12, 8, 14, 22], [.27, 32, 82, 90], [.42, 84, 104, 104], [.55, 160, 166, 172], [.68, 222, 100, 96], [.82, 288, 62, 70], [.94, 348, 16, 20], [1, 360, 0, 6]], p), b: kf(FREE, p + .5), ...flut(p, 3) }) },
  dolfree: { s: 3, hl: 'l', f: p => { const d = dol(p + .1, 2, .8); return pr({ a: kf(FREE, p), b: kf(FREE, p + .5), l: d.l, m: d.m, t: d.t, y: S + 9 + d.dy }); } },
  vkick: { s: 2.4, up: 1, hl: 'l', f: p => ({ x: 160, y: 92, t: 270, h: 270, a: [74, -62, -64], b: [84, -52, -54], ...flut(p, 4, 1.25, 90) }) },
  bthree: { s: 6, hl: 'h', roll: p => kf([[0, -26], [.12, 26], [.25, -26], [.4, 74], [.52, 60], [.64, -26], [.8, 26], [1, -26]], p)[0], f: p => pr({ a: kf(FREE, p * 2), b: kf(FREE, p * 2 + .5), ...flut(p, 6) }) },

  cup: { s: 4.5, sup: 1, cup: 1, hl: 'r', roll: p => 34 * sin(p * TAU), f: p => pr({ a: HIP, b: HIP, ...flut(p, 5, .9) }) },
  twelve: { s: 7, sup: 1, hl: 'r', roll: p => kf([[0, 72], [.38, 72], [.5, -72], [.88, -72], [1, 72]], p)[0], f: p => { const go = [[0, 0, 0, 0], [.5, 88, 62, 70], [1, 180, 180, 180]], back = [[0, 180, 180, 180], [.5, 276, 276, 276], [1, 360, 360, 360]]; return pr(p < .5 ? { a: once(go, .38, .5)(p), b: once(back, .38, .5)(p), ...flut(p, 10) } : { b: once(go, .88, 1)(p), a: once(back, .88, 1)(p), ...flut(p, 10) }); } },
  twostep: { s: 6, sup: 1, hl: 'A', f: p => pr({ a: kf([[0, 180, 180, 180], [.16, 270, 270, 270], [.42, 270, 270, 270], [.56, 200, 200, 200], [.64, 200, 200, 200], [.84, 360, 360, 360], [.92, 448, 424, 430], [1, 540, 540, 540]], p), b: HIP, ...flut(p, 6, .9) }) },
  elev: { s: 3.6, top: 1, sup: 1, hl: 'a', clock: 1, f: p => { const K = [[0, -24, -24, -24], [.3, -72, -30, -30], [.5, -172, -178, -180], [.55, -180, -180, -180], [.8, -205, -335, -340], [1, -384, -384, -384]]; return { a: kf([[0, 24, 24, 24], [.18, 60, 16, 14], [.36, 118, 96, 100], [.5, 172, 184, 184], [1, 172, 184, 184]], p), b: kf([[0, 24, 24, 24], [.18, 60, 16, 14], [.36, 118, 96, 100], [.5, 172, 184, 184], [1, 172, 184, 184]], p + .5), alt: 1, ...flut(p, 3, .35) }; } },
  backone: { s: 3.4, sup: 1, hl: 'A', roll: p => 42 * sin(p * TAU + .4), f: p => pr({ a: kf(BACK, p), b: HIP, ...flut(p, 3, .9) }) },
  backkick: { s: 2.6, sup: 1, hl: 'l', f: p => pr({ a: ST, b: ST, ...flut(p, 4) }) },

  wiper: { s: 3, top: 1, hl: 'a', f: p => { const w = 44 * (.5 - .5 * Math.cos(p * TAU)); return { a: [38, 4 + w, 4 + w], ...flut(p, 1, .1) }; } },
  glide: { s: 5, hl: 'h', f: p => { const u = kf([[0, 0], [.55, 0], [.72, 1], [.82, 1], [.96, 0], [1, 0]], p)[0]; return pr({ t: -24 * u, h: -10 * u, y: S + 10 + 5 * u, a: [48 * u, -16 * u, -10 * u], b: [48 * u, -16 * u, -10 * u], l: [180 - 18 * u, 180 + 18 * u, 180 + 30 * u], m: [180 - 18 * u, 180 + 18 * u, 180 + 30 * u] }); } },
  brback: { s: 3, sup: 1, hl: 'l', f: p => { const q = kf([[0, 180, 180, 180], [.3, 180, 180, 180], [.55, 172, 104, 80], [.68, 178, 128, 100], [.88, 180, 180, 180], [1, 180, 180, 180]], p); return pr({ a: HIP, b: HIP, l: q, m: q }); } },
  brfist: { s: 3.2, top: 1, fist: 1, hl: 'a', f: p => ({ a: kf([[0, -4, -2, 0], [.2, -4, -2, 0], [.42, 26, 28, 28], [.58, 44, -14, -20], [.7, 40, -58, -50], [.85, 2, -10, -8], [1, -4, -2, 0]], p), l: kf([[0, 180, 180, 180], [.55, 180, 180, 180], [.74, 158, 196, 160], [.85, 160, 172, 150], [.96, 180, 180, 180], [1, 180, 180, 180]], p), sym: 1 }) },
  twokick: { s: 6, hl: 'l', f: p => { const a = once(BR.map(k => [Math.max(0, (k[0] - .4) / .6), ...k.slice(1)]).slice(1), 0, .34)(p), l = p < .5 ? hold(BL, -.1, .4)(p) : hold(BL, .4, .9)(p), u = Math.max(0, sin(Math.min(1, p / .3) * Math.PI)); return pr({ a, b: a, l, m: l, t: -20 * u, y: S + 11 + 5 * u }); } },
  pullout: { s: 6.5, hl: 'A', f: p => { const a = kf([[0, 0, 0, 0], [.2, 0, 0, 0], [.3, 40, 84, 90], [.44, 178, 180, 182], [.58, 178, 180, 182], [.7, 130, 20, 10], [.82, 0, 0, 0], [1, 0, 0, 0]], p), k = kf([[0, 180, 180, 180], [.22, 180, 180, 180], [.28, 172, 200, 208], [.36, 186, 172, 168], [.44, 180, 180, 180], [.62, 180, 182, 186], [.74, 146, 218, 262], [.8, 158, 204, 236], [.9, 180, 180, 180], [1, 180, 180, 180]], p); return pr({ x: 146, y: kf([[0, S + 40], [.5, S + 38], [1, S + 11]], p)[0], a, b: a, l: k, m: k, t: kf([[0, 0], [.6, -3], [.85, -6], [1, 0]], p)[0] }); } },

  bodyfly: { s: 2.4, hl: 'l', f: p => { const d = dol(p, 2, 1); return pr({ a: HIP, b: HIP, l: d.l, m: d.m, t: d.t * 1.6, y: S + 11 + d.dy }); } },
  onefly: { s: 3, hl: 'A', f: p => { const d = dol(p + .12, 2, .9); return pr({ a: kf(FLY, p), b: ST, l: d.l, m: d.m, t: d.t, y: S + 11 + d.dy }); } },
  rlb: { s: 9, hl: 'A', f: p => { const d = dol(p * 6 + .12, 2, .9), q = p * 6 % 1, k = p * 3 | 0, m = kf(FLY, q); return pr({ a: k !== 1 ? m : ST, b: k ? m : ST, l: d.l, m: d.m, t: d.t, y: S + 11 + d.dy, both: k === 2, far: k === 1 }); } },
  fourk: { s: 5, hl: 'l', f: p => { const d = dol(p, 5, .9), a = p < .62 ? ST : kf(FLY, (p - .62) / .38 * .9999); return pr({ a, b: a, l: d.l, m: d.m, t: d.t, y: S + 11 + d.dy }); } },
  skip: { s: 4, hl: 'A', f: p => { const d = dol(p < .35 ? 0 : (p - .35) / .65, 2, p < .35 ? .25 : .9), a = p < .35 ? ST : kf(FLY, (p - .35) / .65 * .9999); return pr({ x: 146 + (p < .35 ? 14 * sin(p / .35 * Math.PI) : 0), a, b: a, l: d.l, m: d.m, t: d.t, y: S + 11 + d.dy }); } },
  varfly: { s: 6, top: 1, hl: 'a', f: p => { const w = kf([[0, 16], [.26, 16], [.34, 7], [.6, 7], [.68, -7], [.93, -7], [1, 16]], p)[0]; return { a: [w, w * .7, w * .4], ...flut(p, 3, .15) }; } },

  stream: { s: 4, hl: 'a', wall: 'l', f: p => { const q = kf([[0, 62, 180, 118], [.12, 62, 180, 118], [.26, 118, 180, 180], [.85, 196, 180, 180], [1, 196, 180, 180]], p), u = Math.max(0, 1 - p / .24); return pr({ x: q[0], y: 86 - 16 * p, a: ST, b: ST, l: [180 - 70 * u, 180 + 34 * u, 180 - 90 * u], m: [180 - 70 * u, 180 + 34 * u, 180 - 90 * u] }); } },
  uw: { s: 2.4, hl: 'l', f: p => { const d = dol(p, 2, 1.15); return pr({ a: ST, b: ST, l: d.l, m: d.m, t: d.t * .7, y: 92 + d.dy }); } },
  turn: { s: 4.4, hl: 'l', wall: 'r', f: p => { const q = kf(turnA, p); return { x: q[0], y: q[1] + (p > .5 ? 8 : 0), t: q[2], h: q[2], l: [q[3], q[4], q[5]], m: [q[3], q[4], q[5]], a: [q[6], q[7], q[8]], b: [q[6], q[7], q[8]] }; } }
};

/* ---------- drawing ---------- */
const P = (x, y, a, r) => [x + Math.cos(a * R) * r, y + sin(a * R) * r], n1 = v => v.toFixed(1);
/* a limb: rounded, thicker at the first end */
const limb = (x, y, a, len, r1, r2) => { const [u, v] = P(x, y, a, len), c = Math.cos((a + 90) * R), s = sin((a + 90) * R); return `M${n1(x + c * r1)} ${n1(y + s * r1)}A${r1} ${r1} 0 0 1 ${n1(x - c * r1)} ${n1(y - s * r1)}L${n1(u - c * r2)} ${n1(v - s * r2)}A${r2} ${r2} 0 0 1 ${n1(u + c * r2)} ${n1(v + s * r2)}Z`; };
const arm = (x, y, A, fist) => { const [x1, y1] = P(x, y, A[0], 27), [x2, y2] = P(x1, y1, A[1], 25); return limb(x, y, A[0], 27, 5, 3.7) + limb(x1, y1, A[1], 25, 3.8, 2.4) + (fist ? limb(x2, y2, A[2], 4, 3.6, 3.6) : limb(x2, y2, A[2], 11, 2.7, 1.5)); };
const leg = (x, y, A) => { const [x1, y1] = P(x, y, A[0], 41), [x2, y2] = P(x1, y1, A[1], 38); return limb(x, y, A[0], 41, 7.6, 4.8) + limb(x1, y1, A[1], 38, 4.9, 2.8) + limb(x2, y2, A[2], 15, 3, 1.5); };
const trunk = (x, y, t, sup) => { const u = [Math.cos(t * R), sin(t * R)], q = sup ? -1 : 1, pt = (a, b) => `${n1(x + u[0] * a - u[1] * b * q)} ${n1(y + u[1] * a + u[0] * b * q)}`; return `M${pt(-6, -5)}C${pt(4, -10)} ${pt(12, -6.500)} ${pt(22, -7)}S${pt(44, -9)} ${pt(53, -5)}C${pt(58, -2)} ${pt(58, 3)} ${pt(53, 6)}C${pt(44, 11)} ${pt(34, 10)} ${pt(24, 7.500)}S${pt(4, 9)} ${pt(-6, 6)}C${pt(-10, 3)} ${pt(-10, -3)} ${pt(-6, -5)}Z`; };
const wave = 'M-80 52' + 'q5-1.600 10 0t10 0'.repeat(24);
const el = (c, d = '') => `<path class="${c}" d="${d}"/>`;
const html = id => { const d = D[id]; if (!d) return ''; const y0 = d.up ? 22 : 52;
  return `<figure class="df" data-df="${id}" aria-hidden="true"><svg viewBox="${d.up ? '-32 2 384 205' : d.wall ? '0 -8 320 171' : '30 -6 262 140'}">${d.top ? `<rect class="wt" x="-20" y="-20" width="360" height="190"/>` : `<g transform="translate(0 ${y0 - 52})"><path class="wt" d="${wave}V240H-80Z"/><path class="wl" d="${wave}"/></g>`}${d.wall ? `<rect class="wa" x="${d.wall === 'r' ? 306 : 0}" y="40" width="14" height="150"/>` : ''}${el('far')}${el('far2')}${el('nk')}${el('bd')}${el('hd')}${el('nr')}${el('nr2')}${el('cp')}${d.clock ? '<g class="ck"><text x="284" y="40">1</text><text x="279" y="98">11</text><path d="M226 64 276 42M226 64l50 22"/></g>' : ''}${d.roll ? '<g class="rl" transform="translate(262 104)"><circle r="27"/><path class="ax"/><path class="bd"/><path class="hd"/></g>' : ''}</svg></figure>`; };
const paint = (f, p) => { const d = D[f.dataset.df], g = d.f(p), q = f._q ||= Object.fromEntries(['far', 'far2', 'nk', 'bd', 'hd', 'nr', 'nr2', 'cp'].map(k => [k, f.querySelector('svg>.' + k)])), set = (k, v) => q[k].setAttribute('d', v), hl = d.hl || '', on = (k, v) => q[k].classList.toggle('hot', v);
  if (d.top) { const x = 142, y = 64, sx = x + 50, mir = A => A.map(v => -v), a2 = g.alt ? g.b : g.a;
    set('bd', `M${x - 8} ${y - 9}C${x + 8} ${y - 12} ${x + 20} ${y - 10} ${x + 34} ${y - 14}S${sx + 4} ${y - 19} ${sx + 5} ${y - 11}C${sx + 6} ${y - 6} ${sx + 10} ${y - 5} ${sx + 14} ${y - 4}V${y + 4}C${sx + 10} ${y + 5} ${sx + 6} ${y + 6} ${sx + 5} ${y + 11}C${sx + 4} ${y + 19} ${x + 46} ${y + 17} ${x + 34} ${y + 14}S${x + 8} ${y + 12} ${x - 8} ${y + 9}Z`);
    set('hd', `M${sx + 9} ${y}a10 8 0 1 0 20 0a10 8 0 1 0-20 0`); set('nr', arm(sx, y + 14, g.a, d.fist)); set('nr2', arm(sx, y - 14, mir(a2), d.fist)); set('far', leg(x - 4, y + 6, g.l)); set('far2', leg(x - 4, y - 6, g.sym ? mir(g.l) : g.m)); on('nr', true); on('nr2', true); f.classList.add('top'); return; }
  if (d.sup && f.dataset.df !== 'brback') { g.l = g.l.map(v => 360 - v); g.m = g.m.map(v => 360 - v); }
  const [sx, sy] = P(g.x, g.y, g.t, 49), hx = P(sx, sy, g.t + (g.h - g.t) * .5, 16.5), ha = g.h, s = d.sup ? -1 : 1;
  set('far', arm(sx, sy, g.b, d.fist)); set('far2', leg(g.x, g.y, g.m)); set('bd', trunk(g.x, g.y, g.t, d.sup)); set('nk', limb(sx, sy, g.t + (g.h - g.t) * .5, 12, 5, 4.6)); set('nr', leg(g.x, g.y, g.l)); set('nr2', arm(sx, sy, g.a, d.fist));
  const c = Math.cos(ha * R), e = sin(ha * R), h = (a, b) => `${n1(hx[0] + c * a - e * b * s)} ${n1(hx[1] + e * a + c * b * s)}`; set('hd', `M${h(-9, 0)}C${h(-9, -9)} ${h(10, -9)} ${h(10, 0)}C${h(10, 4)} ${h(8, 5)} ${h(6, 7)}C${h(4, 9)} ${h(-9, 9)} ${h(-9, 0)}Z`);
  on('nr2', /[aA]/.test(hl) && !g.far); on('far', hl === 'a' && d.hl !== 'A' && d.roll == null || !!g.both || !!g.far); on('nr', hl === 'l'); on('hd', hl === 'h');
  if (d.cup) set('cp', `M${n1(hx[0] - 5)} ${n1(hx[1] - 20)}h11l-2 12h-7z`);
  if (d.roll) { const r = d.roll(p), G = f._r ||= f.querySelectorAll('.rl path'), cs = Math.cos(r * R), sn = sin(r * R), k = (a, b) => `${n1(a * cs - b * sn)} ${n1(a * sn + b * cs)}`; G[0].setAttribute('d', `M-27 -6q6.750-3 13.500 0t13.500 0 13.500 0 13.500 0`); G[1].setAttribute('d', `M${k(-18, 0)}C${k(-18, -9)} ${k(18, -9)} ${k(18, 0)}C${k(18, 9)} ${k(-18, 9)} ${k(-18, 0)}Z`); const y = hl === 'h' ? r * .02 : 0; G[2].setAttribute('d', `M-7 ${-y}a7 8 0 1 0 14 0a7 8 0 1 0-14 0`); }
};
/* only the figures on screen move */
const live = new Set(), still = typeof matchMedia === 'function' ? matchMedia('(prefers-reduced-motion:reduce)') : { matches: true }; let raf = 0, last = 0;
const loop = t => { raf = live.size && !still.matches ? requestAnimationFrame(loop) : 0; if (t - last < 30) return; last = t; live.forEach(f => f.isConnected ? paint(f, t / 1000 / D[f.dataset.df].s % 1) : live.delete(f)); };
const io = typeof IntersectionObserver === 'function' ? new IntersectionObserver(L => { L.forEach(e => e.isIntersecting ? live.add(e.target) : live.delete(e.target)); if (!raf && live.size && !still.matches) raf = requestAnimationFrame(loop); }) : null;
const start = root => root.querySelectorAll('.df').forEach(f => { if (f._on) return; f._on = 1; paint(f, .3); io?.observe(f); });
return { html, start, paint, ids: Object.keys(D) };
})();
if (typeof module === 'object') module.exports = DFig;
