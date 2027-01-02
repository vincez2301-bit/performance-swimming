/* The start, as numbers. Pure functions, no interface code; tested in test/dive.test.js.
   Metres and seconds. x = 0 at the front edge of the block, y = 0 at the water, y up. Angles in degrees.
   The model swimmer is simulated: joints are posed by hand, the centre of mass then flies as a thrown body does. */
const Dive = (() => {
const D = Math.PI / 180, H = 1.84, BLOCK = .7;
const L = { foot: .2, shank: .45, thigh: .45, trunk: .53, ua: .33, fa: .27, hand: .18, head: .25 };
/* share of body mass and where it sits along each part */
const M = [['trunk', .5, .5], ['head', .08, .9], ['thighs', .2, .5], ['shanks', .09, .5], ['feet', .03, .5], ['uas', .055, .45], ['fas', .045, .6]];
const TO = .7, FEET = [0, BLOCK + .03];
const add = (p, a, l) => [p[0] + Math.cos(a * D) * l, p[1] + Math.sin(a * D) * l], mix = (a, b, f) => a + (b - a) * f, mid = (p, q, f) => [mix(p[0], q[0], f), mix(p[1], q[1], f)];
const ang = (p, q) => Math.atan2(q[1] - p[1], q[0] - p[0]) / D, dist = (p, q) => Math.hypot(q[0] - p[0], q[1] - p[1]);
/* smooth curve through [time, value] points */
const curve = K => { const n = K.length, s = K.map((k, i) => i && i < n - 1 ? (() => { const a = (k[1] - K[i - 1][1]) / (k[0] - K[i - 1][0]), b = (K[i + 1][1] - k[1]) / (K[i + 1][0] - k[0]); return a * b <= 0 ? 0 : 2 * a * b / (a + b); })() : 0);
  return t => { if (t <= K[0][0]) return K[0][1]; if (t >= K[n - 1][0]) return K[n - 1][1]; let i = 0; while (t > K[i + 1][0]) i++; const h = K[i + 1][0] - K[i][0], u = (t - K[i][0]) / h, v = u * u, w = v * u; return (2 * w - 3 * v + 1) * K[i][1] + (w - 2 * v + u) * h * s[i] + (3 * v - 2 * w) * K[i + 1][1] + (w - v) * h * s[i + 1]; }; };
/* knee position for a leg of two parts between hip and ankle, knee to the front */
const knee = (hip, ank) => { const a = L.thigh, b = L.shank, d = Math.min(dist(hip, ank), a + b - 1e-4), c = Math.acos((a * a + d * d - b * b) / (2 * a * d)) / D; return add(hip, ang(hip, ank) + c, a); };
const C = {
  trunk: curve([[0, -31], [.16, -30], [.42, 4], [.6, 22], [TO, 20], [.84, -6], [.98, -30], [1.1, -37], [1.3, -24], [1.6, -3], [1.9, 0]]),
  ua: curve([[0, -116], [.16, -117], [.36, -78], [.56, -12], [TO, 16], [.84, -6], [.98, -33], [1.1, -37], [1.3, -22], [1.6, -2], [1.9, 0]]),
  fa: curve([[0, -122], [.16, -124], [.36, -48], [.56, 4], [TO, 20], [.84, -6], [.98, -34], [1.1, -37], [1.3, -21], [1.6, -1], [1.9, 0]]),
  head: curve([[0, -62], [.16, -56], [.42, -14], [.6, 6], [TO, 2], [.84, -24], [.98, -44], [1.1, -45], [1.3, -30], [1.6, -8], [1.9, -5]]),
  /* legs in the air and in the water: ankle to hip */
  leg: curve([[TO, 30], [.84, 6], [.98, -27], [1.1, -38], [1.3, -30], [1.6, -5], [1.9, 0]]),
  bend: curve([[TO, 3], [.82, 14], [.98, 4], [1.1, 3], [1.9, 3]]),
  hx: curve([[0, 0], [1, 1]]), hy: curve([[0, 1.56], [.2, 1.55], [.48, 1.42], [TO, 1.29]]),
  rear: curve([[0, 0], [.46, 0], [TO, 1]]) };
const body = (t, hip) => { const tr = C.trunk(t), sh = add(hip, tr, L.trunk), el = add(sh, C.ua(t), L.ua), wr = add(el, C.fa(t), L.fa), tip = add(wr, C.fa(t) + 1, L.hand), head = add(sh, C.head(t), L.head); let k, a, toe, k2, a2, toe2;
  if (t <= TO) { const heel = curve([[0, 20], [.4, 32], [TO, 68]])(t), r = C.rear(t); toe = FEET; a = add(toe, 180 - heel, L.foot); if (dist(hip, a) > .899) a = mid(hip, a, .899 / dist(hip, a)); k = knee(hip, a);
    const p2 = [-.5, BLOCK + .24]; k2 = knee(hip, p2); const la = ang(hip, a) - 6; a2 = [mix(p2[0], add(hip, la, .84)[0], r), mix(p2[1], add(hip, la, .84)[1], r)]; if (dist(hip, a2) > .898) a2 = mid(hip, a2, .898 / dist(hip, a2)); k2 = knee(hip, a2); toe2 = add(a2, mix(-38, ang(k2, a2) - 4, r), L.foot); }
  else { const g = C.leg(t) + 180, b = C.bend(t), e = Math.max(0, 1 - (t - TO) / .28); k = add(hip, g + b * .6, L.thigh); a = add(k, g - b * .8, L.shank); toe = add(a, g - b * .8 + 3, L.foot); k2 = add(hip, g + b * .6 - 8 * e, L.thigh); a2 = add(k2, g - b * .8 - 12 * e, L.shank); toe2 = add(a2, g - 6 * e, L.foot); }
  return { hip, sh, el, wr, tip, head, k, a, toe, k2, a2, toe2 }; };
const com = P => { const seg = { trunk: [P.hip, P.sh], head: [P.sh, P.head], uas: [P.sh, P.el], fas: [P.el, P.wr], thighs: [P.hip, mid(P.k, P.k2, .5)], shanks: [mid(P.k, P.k2, .5), mid(P.a, P.a2, .5)], feet: [mid(P.a, P.a2, .5), mid(P.toe, P.toe2, .5)] }; let x = 0, y = 0, m = 0; for (const [n, w, f] of M) { const q = mid(...seg[n], f); x += q[0] * w; y += q[1] * w; m += w; } return [x / m, y / m]; };
const hipOn = t => [-.12 + 1.03 * Math.pow(Math.min(1, t / TO), 3.15), C.hy(t)];
/* body angle: the line from the ankles to the fingertips against the water */
const inner = (a, b, c) => { let d = Math.abs(ang(b, a) - ang(b, c)) % 360; return d > 180 ? 360 - d : d; };
const angles = P => ({ body: -ang(P.a, P.tip), hip: inner(P.sh, P.hip, P.k), knee: inner(P.hip, P.k, P.a), shoulder: inner(P.hip, P.sh, P.el), elbow: inner(P.sh, P.el, P.wr) });
/* the whole start, one row every 10 ms */
const DT = .01, END = 1.7;
const model = (() => { const R = []; let c, v = [0, 0], entry = null, n = 0;
  for (let i = 0; i <= END / DT; i++) { const t = +(i * DT).toFixed(3); let P;
    if (t <= TO + 1e-9) { P = body(t, hipOn(t)); const q = com(P); if (i) v = [(q[0] - c[0]) / DT, (q[1] - c[1]) / DT]; c = q; }
    else { if (entry == null) { v = [v[0], v[1] - 9.81 * DT]; } else { const u = t - entry, s = mix(Math.hypot(...v), 2.5, u > .1 ? .03 : .018), g = C.leg(t) * (u < .1 ? 1.15 : .9); const f = Math.min(1, u / .2); v = [mix(v[0], s * Math.cos(g * D), f), mix(v[1], s * Math.sin(g * D), f)]; }
      c = [c[0] + v[0] * DT, c[1] + v[1] * DT]; const o = body(t, [0, 0]), q = com(o); P = body(t, [c[0] - q[0], c[1] - q[1]]); if (entry == null && P.tip[1] <= 0) entry = t; }
    R.push({ t, P, c: [...c], v: [...v], g: angles(P) }); }
  /* the first rows use a backward difference; smooth the speed a little for the chart */
  const sm = R.map((r, i) => { const w = R.slice(Math.max(0, i - 3), i + 4); return [0, 1].map(k => w.reduce((a, x) => a + x.v[k], 0) / w.length); }); R.forEach((r, i) => r.v = sm[i]);
  const e = R.find(r => r.t === entry); return { R, off: TO, entry, far: e.P.tip[0], at: t => R[Math.max(0, Math.min(R.length - 1, Math.round(t / DT)))], e }; })();
const PHASE = [['Ready', 0], ['Push', .16], ['Flight', TO], ['Entry', model.entry], ['Underwater', +(model.entry + .22).toFixed(2)]];
/* a swimmer measured on a video frame. Points are in picture pixels, y down. The scale comes from body height:
   ankle to knee to hip to shoulder is taken as 0.777 of it, as in the model. The camera must stand still, side on and level. */
const PT = ['tip', 'el', 'sh', 'hip', 'k', 'a'], BODY = (L.shank + L.thigh + L.trunk) / H;
const measure = ({ p, edge, hip0, t0, t1, slow = 1, height }) => { const dir = p.tip[0] >= p.a[0] ? 1 : -1, q = {}, len = dist(p.a, p.k) + dist(p.k, p.hip) + dist(p.hip, p.sh), m = BODY * height / 100 / len; if (!(len > 0)) return null;
  for (const k of PT) q[k] = [(p[k][0] - p.tip[0]) * dir * m, -(p[k][1] - p.tip[1]) * m]; q.wr = q.tip; const r = n => Math.round(n), g = angles(q), o = { body: r(g.body), hip: r(g.hip), knee: r(g.knee), shoulder: r(g.shoulder), elbow: r(g.elbow), P: PT.map(k => q[k].map(v => +v.toFixed(3))) };
  const air = (t1 - t0) / slow, far = edge ? (p.tip[0] - edge[0]) * dir * m : NaN, v = hip0 ? (p.hip[0] - hip0[0]) * dir * m / air : NaN;
  if (air >= .08 && air <= 1) { o.air = +air.toFixed(2); if (v > 1 && v < 8) o.v = +v.toFixed(1); } if (far > .5 && far < 6) o.far = +far.toFixed(1); return o; };
/* what counts as good. Body angle: 30 to 45 degrees is the range U.S. Masters Swimming gives; the joint limits are this site's own */
const GOOD = { body: [30, 45], hip: [165, 181], knee: [165, 181], shoulder: [165, 181], elbow: [165, 181] };
const fix = o => o.body > 45 ? 'steep' : o.body < 30 ? 'flat' : ['hip', 'shoulder', 'knee', 'elbow'].filter(k => o[k] < GOOD[k][0]).sort((a, b) => o[a] - o[b])[0] || 'ok';
const ok = x => !!x && typeof x === 'object' && /^\d{4}-\d\d-\d\d$/.test(x.date) && Object.keys(GOOD).every(k => Number.isFinite(x[k]) && Math.abs(x[k]) <= 180) && ['air', 'v', 'far'].every(k => x[k] == null || Number.isFinite(x[k])) && Array.isArray(x.P) && x.P.length === 6 && x.P.every(q => Array.isArray(q) && q.length === 2 && q.every(Number.isFinite));
return { PT, GOOD, measure, fix, ok, H, BLOCK, L, model, PHASE, END, ang, dist, inner, angles, add, mid };
})();
if (typeof module !== 'undefined') module.exports = Dive;
