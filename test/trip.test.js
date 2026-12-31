const test = require('node:test'), assert = require('node:assert'), T = require('../trip.js');
const w = (n, need = 2, off = false) => ({ n, need, off });
test('distance counts done sessions only, half for half a session', () => {
  assert.equal(T.dist({ done: true, snap: { dist: 3000 } }), 3000); assert.equal(T.dist({ done: true, part: .5 }, 3000), 1500);
  assert.equal(T.dist({ done: false, snap: { dist: 3000 } }), 0); assert.equal(T.dist(undefined, 3000), 0);
});
test('the route moves on at each channel and starts again after the last', () => {
  assert.equal(T.at(0).i, 0); assert.equal(T.at(14400).i, 1); assert.ok(Math.abs(T.at(20000).k - 5.6) < 1e-9);
  assert.ok(Math.abs(T.ALL - 198.7) < 1e-9); const b = T.at(200000); assert.equal(b.lap, 1); assert.equal(b.i, 0);
});
test('a run of weeks skips sick weeks and is not broken by the week still running', () => {
  assert.equal(T.run([w(2), w(0), w(2), w(3), w(0)]), 2); assert.equal(T.run([w(2), w(0, 2, true), w(2), w(2)]), 3);
  assert.equal(T.run([w(0)]), 0); assert.equal(T.longest([w(2), w(2), w(2), w(0), w(2)]), 3);
});
test('medals need the full amount', () => { const M = T.medals({ n: 10, far: 2.9 }); assert.deepEqual(M.filter(x => x.got).map(x => x.name), ['First swim', '10 swims', '2 km in one session']); });
