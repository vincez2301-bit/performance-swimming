/* Chạy: node --test
   Số mẫu trong mục 8 của bản bàn giao, không phải số của người dùng. */
const test = require('node:test'), assert = require('node:assert/strict');
const S = require('../engine.js');
const mau = o => ({ id: 'mau', stroke: 'free', event: 100, pb: '1:08.5', target: '1:05', t200: '2:32', t400: '5:22', level: 2, age: 28, minutes: 75, days: [0, 1, 3, 5], weeks: 12, start: '2026-12-28', faults: ['catch', 'rot'], gear: ['fins', 'buoy'], gym: 'gym', gymDays: 2, pain: false, focus: 'bal', pool: '25', height: 172, span: 176, weight: 66, pulls: 6, sc25: 23, pb50: '30.2', results: [], ...o });

test('số đối chiếu mục 8', () => {
  const p = mau(), q = S.plan(p);
  assert.deepEqual(q.m.err, []);
  assert.equal(q.m.css, 85);
  assert.equal(q.m.gain.toFixed(1), '5.1');
  const v = S.verdict(p, q.m);
  assert.equal(v[0], 'Tham vọng');
  assert.match(v[1], /1:06\.4/);
  assert.equal(q.A.lim, 'endur');
  assert.deepEqual(q.A.count.slice(0, 2), [17, 22]);
  assert.deepEqual(q.weeks.map(w => w.dist), [12550, 11720, 13850, 7640, 14600, 12770, 14500, 7590, 11670, 11770, 7510, 4490]);
  assert.equal(q.weeks[0].rp, 35);
  assert.equal(q.weeks[9].rp, 33.25);
  const x = q.weeks[5].sessions.find(s => s.type === 'RP').blocks.find(b => /^Bài chính/.test(b.k)).items[0];
  assert.deepEqual([x.n, x.d, x.tgt.toFixed(1), x.int], [16, 25, '17.0', 40]);
});
