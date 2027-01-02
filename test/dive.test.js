const test = require('node:test'), assert = require('node:assert'), D = require('../dive.js'), m = D.model;
test('the model start is physically sound', () => {
  assert.ok(m.entry - m.off > .25 && m.entry - m.off < .45); assert.ok(m.far > 3 && m.far < 4.2); assert.ok(m.e.g.body >= 30 && m.e.g.body <= 45);
  // in the air only gravity acts
  const a = m.at(.8), b = m.at(1); assert.ok(Math.abs(a.v[0] - b.v[0]) < .05); assert.ok(Math.abs((a.v[1] - b.v[1]) / .2 - 9.81) < .3);
  // no jumps from one frame to the next, and limbs keep their length
  for (let i = 1; i < m.R.length; i++) for (const k of ['tip', 'hip', 'a', 'k', 'head']) assert.ok(D.dist(m.R[i].P[k], m.R[i - 1].P[k]) < .2, k + m.R[i].t);
  for (const r of m.R) { assert.ok(Math.abs(D.dist(r.P.hip, r.P.k) - D.L.thigh) < .01); assert.ok(Math.abs(D.dist(r.P.k, r.P.a) - D.L.shank) < .03, String(r.t)); }
});
test('measuring the model on a picture gives the model back, from either side', () => {
  for (const s of [1, -1]) { const px = q => [500 + s * q[0] * 120, 400 - q[1] * 120], P = m.e.P, p = Object.fromEntries(D.PT.map(k => [k, px(P[k])]));
    const o = D.measure({ p, edge: px([0, D.BLOCK]), hip0: px(m.at(m.off).P.hip), t0: 1, t1: 1 + (m.entry - m.off) * 4, slow: 4, height: D.H * 100 });
    assert.ok(Math.abs(o.body - m.e.g.body) <= 1); assert.ok(Math.abs(o.hip - m.e.g.hip) <= 1); assert.ok(Math.abs(o.far - m.far) < .1); assert.ok(Math.abs(o.air - (m.entry - m.off)) < .02); assert.ok(o.v > 3.5 && o.v < 5.5); assert.ok(D.ok({ ...o, date: '2027-01-02' })); assert.equal(D.fix(o), 'ok'); }
});
test('advice picks the angle first, then the most bent joint', () => {
  const g = { body: 37, hip: 175, knee: 175, shoulder: 175, elbow: 175 }; assert.equal(D.fix({ ...g, body: 52, hip: 120 }), 'steep'); assert.equal(D.fix({ ...g, body: 20 }), 'flat'); assert.equal(D.fix({ ...g, hip: 150, shoulder: 140 }), 'shoulder'); assert.equal(D.fix(g), 'ok');
  assert.equal(D.ok({ date: 'x' }), false); assert.equal(D.ok(null), false);
});
