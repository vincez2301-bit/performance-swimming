const test = require('node:test'), assert = require('node:assert'), T = require('../dash.js'), Lang = require('../vi.js');
test('food targets follow weight and time in the water', () => {
  assert.deepEqual(T.need(70, 0), { t: [3, 5], c: [210, 350], p: [98, 140] });
  assert.deepEqual(T.need('70', 60).c, [350, 490]); assert.deepEqual(T.need(70, 95).c, [420, 700]); assert.equal(T.need('', 60), null);
});
test('sleep across midnight and typed amounts', () => {
  assert.equal(T.span('23:15', '06:45'), 7.5); assert.equal(T.span('00:30', '07:00'), 6.5);
  assert.equal(T.money('1.250.000', 'VND'), 1250000); assert.equal(T.money('1,250,000', 'VND'), 1250000); assert.equal(T.money('1,250.50', 'USD'), 1250.5); assert.equal(T.money('12,5', 'EUR'), 12.5); assert.equal(T.money('abc', 'VND'), 0);
});
test('bad entries are dropped and older sleep notes are kept', () => {
  const x = T.clean({ days: { '2026-12-01': { sl: 99, q: 3, f: [{ k: 'rice', c: 42, p: 4 }, { k: 'toString', c: 1, p: 1 }, { n: 'x', c: -1, p: 0 }] }, bad: { sl: 7 } }, cost: [{ d: '2026-12-01', a: 5, c: 'pool' }, { d: 'x', a: 5, c: 'pool' }, { d: '2026-12-01', a: 5, c: 'constructor' }], set: { sleep: 8, cur: 'XXX' } }, { '2026-12-02': { sleep: '7.5' }, '2026-12-03': { sleep: '' } });
  assert.deepEqual(x.days, { '2026-12-01': { q: 3, f: [{ k: 'rice', c: 42, p: 4 }] }, '2026-12-02': { sl: 7.5 } });
  assert.equal(x.cost.length, 1); assert.deepEqual(x.set, { sleep: 8, budget: '', cur: 'VND' });
  assert.deepEqual(T.clean({}, {}), { days: {}, cost: [], set: T.SET() });
});
test('foods and categories have Vietnamese names', () => { for (const s of [...Object.values(T.FOODS).map(f => f[0]), ...Object.values(T.CATS)]) assert.ok(Lang.tr(s), s); });

test('food is judged in words, and serving size survives a reload', () => {
  assert.deepEqual([0, 50, 80, 100, 300].map(v => T.level(v, 100)), [0, 1, 2, 3, 3]);
  const f = [{ k: 'pho', c: 84, p: 33.6, s: 2 }, { n: 'x', c: 8, p: 30 }]; assert.deepEqual(T.clean({ days: { '2026-12-01': { f } } }, {}).days['2026-12-01'].f, f);
  assert.ok(Object.values(T.FOODS).every(a => a.length >= 3 && a[1] >= 0 && a[2] >= 0));
});
