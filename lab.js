/* Numbers from sport science, worked out from the swimmer's own log. Lab: plain functions, tested in Node. */
const Lab = (() => {
const mean = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : null, num = x => x !== '' && x != null && Number.isFinite(+x);
/* session load = effort (0 to 10) x minutes; Wallace et al. 2009 checked it in swimmers */
const rows = (logs, ses) => Object.keys(logs).filter(k => /^\d{4}-\d\d-\d\d$/.test(k) && logs[k].done).sort().map(date => { const l = logs[date], s = l.snap || ses(date) || {}, k = +l.part > 0 && +l.part < 1 ? +l.part : 1, min = (s.secs || 0) / 60 * k, rpe = +l.rpe || 0; return { date, dist: Math.round((s.dist || 0) * k), min, rpe, load: rpe && min ? Math.round(rpe * min) : null, z: s.z || {} }; });
/* one week from its seven dates. Monotony: average daily load over its spread (Foster); strain: load x monotony */
const week = (R, days) => { const r = R.filter(x => days.includes(x.date)), rated = r.filter(x => x.load != null), load = rated.reduce((a, x) => a + x.load, 0), full = r.length >= 3 && rated.length === r.length;
  let mono = null; if (full) { const d = days.map(k => rated.filter(x => x.date === k).reduce((a, x) => a + x.load, 0)), m = mean(d), sd = Math.sqrt(mean(d.map(x => (x - m) ** 2))); if (sd > 0) mono = m / sd; }
  return { n: r.length, rated: rated.length, dist: r.reduce((a, x) => a + x.dist, 0), load, mono, strain: mono == null ? null : Math.round(load * mono) }; };
/* share of distance: easy Z1-2, threshold Z3, hard Z4-5, and the usual name of the shape */
const split = Z => { const s = k => k.reduce((a, z) => a + (+Z[z] || 0), 0), e = s(['Z1', 'Z2']), t = s(['Z3']), h = s(['Z4', 'Z5']), a = e + t + h; if (!a) return null;
  return { easy: e / a, thr: t / a, hard: h / a, shape: e >= t && t >= h ? 'Pyramidal' : e > h && h > t ? 'Polarized' : 'Threshold' }; };
const sumZ = L => L.reduce((o, x) => { for (const z in x.z || {}) o[z] = (o[z] || 0) + x.z[z]; return o; }, {});
/* free and back count both arms, so one cycle is two strokes. Index = speed x length per cycle */
const stroke = (t, st) => { const c = /free|back/.test(st) ? t.n / 2 : t.n, v = t.d / t.t, len = t.d / c; return { date: t.date, v, len, rate: c / t.t * 60, idx: v * len }; };
/* two CSS tests differ for real only beyond the 0.04 m/s test error (Dekerle group, 2023) */
const css = tests => { const T = tests.filter(t => t.css > 0).sort((a, b) => a.date < b.date ? -1 : 1).map(t => ({ date: t.date, css: t.css, v: 100 / t.css })); const a = T.at(-2), b = T.at(-1), dv = a ? b.v - a.v : null; return { T, dv, real: dv != null && Math.abs(dv) > .04 }; };
/* last 7 days against the 21 before them */
const drift = V => { const a = V.slice(-7).filter(num).map(Number), b = V.slice(-28, -7).filter(num).map(Number); return { now: a.length >= 3 ? mean(a) : null, base: b.length >= 7 ? mean(b) : null }; };
const okStrk = t => t && typeof t === 'object' && /^\d{4}-\d\d-\d\d$/.test(t.date) && [25, 50].includes(+t.d) && +t.t >= 8 && +t.t <= 180 && +t.n >= 4 && +t.n <= 90;
return { rows, week, split, sumZ, stroke, css, drift, okStrk, mean };
})();
if (typeof module !== 'undefined') module.exports = Lab;
