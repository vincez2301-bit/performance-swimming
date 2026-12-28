const test = require('node:test'), assert = require('node:assert'), L = require('../lab.js');
const near = (a, b, e = .01) => assert.ok(Math.abs(a - b) < e, `${a} is not ${b}`), D = ['2026-12-21', '2026-12-22', '2026-12-23', '2026-12-24', '2026-12-25', '2026-12-26', '2026-12-27'];
const log = (rpe, min, done = true) => ({ done, rpe, snap: { dist: 3000, secs: min * 60, z: { Z1: 1500, Z3: 1000, Z5: 500 } } });
test('load is effort times minutes, and monotony needs every swim rated', () => {
  const l = { [D[0]]: log(5, 60), [D[2]]: log(8, 50), [D[4]]: log(3, 60), [D[5]]: log(9, 60, false) }, w = L.week(L.rows(l, () => null), D);
  assert.equal(w.load, 300 + 400 + 180); assert.equal(w.n, 3); assert.equal(w.dist, 9000);
  const m = 880 / 7, sd = Math.sqrt([300, 0, 400, 0, 180, 0, 0].reduce((a, x) => a + (x - m) ** 2, 0) / 7); near(w.mono, m / sd); near(w.strain, 880 * m / sd, 1);
  l[D[2]].rpe = ''; const v = L.week(L.rows(l, () => null), D); assert.equal(v.mono, null); assert.equal(v.load, 480); assert.equal(v.rated, 2);
  assert.equal(L.week([], D).load, 0);
});
test('intensity shapes', () => { const f = (Z1, Z3, Z5) => L.split({ Z1, Z3, Z5 }).shape; assert.equal(f(70, 20, 10), 'Pyramidal'); assert.equal(f(75, 5, 20), 'Polarized'); assert.equal(f(30, 60, 10), 'Threshold'); assert.equal(L.split({}), null); near(L.split({ Z1: 1, Z2: 2, Z4: 1 }).easy, .75); });
test('stroke numbers per cycle; speed equals rate times length', () => { const f = L.stroke({ date: D[0], d: 25, t: 20, n: 20 }, 'free'), b = L.stroke({ date: D[0], d: 25, t: 20, n: 10 }, 'breast'); near(f.len, 2.5); near(f.rate, 30); near(f.v, f.rate / 60 * f.len); near(f.idx, 3.125); near(b.len, f.len); });
test('CSS change counts only beyond the test error', () => { assert.equal(L.css([{ date: D[0], css: 85 }, { date: D[6], css: 84 }]).real, false); assert.equal(L.css([{ date: D[6], css: 80 }, { date: D[0], css: 85 }]).real, true); assert.ok(L.css([{ date: D[6], css: 80 }, { date: D[0], css: 85 }]).dv > 0); assert.equal(L.css([]).dv, null); });
test('recovery compares 7 days with the 21 before', () => { const d = L.drift([...Array(21).fill(8), ...Array(7).fill(6)]); assert.equal(d.now, 6); assert.equal(d.base, 8); assert.equal(L.drift([1, 2]).now, null); assert.equal(L.drift([...Array(21).fill(null), 7, 7, 7]).base, null); });
test('only sane stroke tests are kept', () => { assert.ok(L.okStrk({ date: D[0], d: 25, t: 18.2, n: 19 })); assert.ok(!L.okStrk({ date: D[0], d: 30, t: 18, n: 19 })); assert.ok(!L.okStrk({ date: 'x', d: 25, t: 18, n: 19 })); });
