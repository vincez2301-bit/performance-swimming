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
  assert.deepEqual(x.days, { '2026-12-01': { q: 3, f: [{ k: 'rice', c: 42, p: 4, t: 'a' }] }, '2026-12-02': { sl: 7.5 } });
  assert.equal(x.cost.length, 1); assert.deepEqual(x.set, { sleep: 8, budget: '', cur: 'VND', swim: 'late' });
  assert.deepEqual(T.clean({}, {}), { days: {}, cost: [], set: T.SET() });
});
test('foods and categories have Vietnamese names', () => { for (const s of [...Object.values(T.FOODS).map(f => f[0]), ...Object.values(T.CATS)]) assert.ok(Lang.tr(s), s); });

test('food is judged in words, and serving size survives a reload', () => {
  assert.deepEqual([0, 50, 80, 100, 300].map(v => T.level(v, 100)), [0, 1, 2, 3, 3]);
  const f = [{ k: 'pho', c: 84, p: 33.6, s: 2, t: 'm' }, { n: 'x', c: 8, p: 30, t: 'e' }]; assert.deepEqual(T.clean({ days: { '2026-12-01': { f } } }, {}).days['2026-12-01'].f, f);
  assert.ok(Object.values(T.FOODS).every(a => a.length >= 3 && a[1] >= 0 && a[2] >= 0));
});

test('meals are judged by when the swim is', () => {
  assert.deepEqual(['a', 'm', 'n', 'e'].map(t => T.role('early', t, true)), ['before', 'after', '', '']); assert.deepEqual(['m', 'n', 'a', 'e'].map(t => T.role('late', t, true)), ['', '', 'before', 'after']); assert.equal(T.role('late', 'e', false), '');
  const x = { f: [{ t: 'a', c: 0, p: 31 }, { t: 'e', c: 85, p: 5 }, { t: 'n', c: 85, p: 28 }], no: ['m'] };
  assert.deepEqual(['m', 'n', 'a', 'e'].map(t => T.judge(x, t, T.role('late', t, true), 70)), ['no', 'ok', 'c', 'p']); assert.equal(T.judge({}, 'm', '', 70), '');
});
test('the food analysis finds the one thing to fix', () => {
  const meal = (t, c, p) => ({ t, c, p }), day = (o = {}) => ({ mins: 60, at: 'late', rpe: 5, done: true, x: { f: [meal('m', 120, 30), meal('n', 130, 30), meal('a', 30, 5), meal('e', 130, 35)] }, ...o }), wk = f => Array.from({ length: 7 }, (_, i) => day(f?.(i)));
  const of = a => ({ x: { f: a } });
  assert.equal(T.study(wk(), 70).v, 'ok'); assert.equal(T.study([], 70).v, 'few');
  assert.equal(T.study(wk(() => of([meal('m', 40, 30), meal('n', 40, 30), meal('a', 30, 1), meal('e', 40, 30)])), 70).v, 'fuel');
  assert.equal(T.study(wk(() => of([meal('m', 150, 30), meal('n', 150, 30), meal('a', 30, 1), meal('e', 130, 5)])), 70).v, 'after');
  const b = T.study(wk(i => i < 4 ? { rpe: 7, ...of([meal('m', 150, 30), meal('n', 150, 30), meal('e', 130, 30)]) } : {}), 70); assert.equal(b.v, 'before'); assert.deepEqual([b.yes, b.no], [[5, 5, 5], [7, 7, 7, 7]]);
  const s = T.study(wk(() => of([meal('m', 150, 5), meal('n', 150, 30), meal('a', 40, 1), meal('e', 130, 30)])), 70); assert.deepEqual([s.v, s.low], ['spread', 'm']);
  /* half-logged days stay out */
  assert.equal(T.study(wk(() => of([meal('m', 40, 5)])), 70).days, 0);
});
test('readiness: two answers needed, plain rules put a ceiling on it', () => {
  const S = require('../engine.js'), s = o => T.score({ goal: 7, ...o }, S.ready({ sleep: o.sl, sh: o.sh, feel: o.feel }));
  assert.equal(s({ sl: 7 }), null); assert.equal(s({ sl: 7, fuel: 1 }), null); assert.equal(s({ sl: 7.5, feel: 1, sh: 0, fuel: 1 }).n, 100);
  assert.ok(s({ sl: 8, feel: 1, sh: 5 }).n <= 49); assert.ok(s({ sl: 5.5, feel: 2, sh: 0 }).n <= 74); assert.ok(s({ sl: 8, feel: 4, sh: 0 }).n <= 25); assert.equal(S.ready({ feel: 4 }), 'stop');
});
test('half a swim counts half', () => { const L = require('../lab.js'), snap = { dist: 3000, secs: 3600, z: {} }, [a, b] = L.rows({ '2026-12-01': { done: true, rpe: 6, snap, part: .5 }, '2026-12-02': { done: true, rpe: 6, snap } }, () => null); assert.deepEqual([a.dist, a.load, b.dist, b.load], [1500, 180, 3000, 360]); });
