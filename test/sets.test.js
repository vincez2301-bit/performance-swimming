const test = require('node:test'), assert = require('node:assert'), S = require('../engine.js'), Lang = require('../vi.js'), L = S.LIBRARY;
const base = { stroke: 'free', event: 100, pb: '1:20', target: '1:12', raceDate: '2027-03-21', start: '2026-12-28', kmNow: '10', t200: '', t400: '', level: 2, age: 30, minutes: 60, coach: '', pool: '25', days: [0, 2, 4], faults: [], gear: [], pain: false, results: [] };
test('every library set builds for every stroke, pool, age, level and length, inside the limits', () => {
  for (const pool of ['25', '50']) for (const stroke of ['free', 'back', 'breast', 'fly']) for (const age of [30, 55, 66]) for (const level of [1, 2, 3]) for (const M of [2000, 3000, 4000, 6000]) for (const s of L.LIST) {
    const p = { ...base, pool, stroke, age, level }, x = S.library(s.id, p, S.metrics(p), M), at = [s.id, pool, stroke, age, level, M].join();
    assert.ok(x && x.dist <= M + 150 && x.dist >= 900, at); assert.ok(x.secs <= (age >= 60 ? 90 : 150) * 60 * 1.02, at + x.secs);
    assert.equal(x.dist, x.blocks.flatMap(b => b.items).reduce((t, i) => t + i.n * i.d, 0)); assert.ok(Math.abs(Object.values(x.z).reduce((a, b) => a + b) - x.dist) < 1, at);
    for (const i of x.blocks.flatMap(b => b.items)) { assert.ok(i.n > 0 && i.d > 0 && i.secs > 0, at); if (pool === '50') assert.equal(i.d % 50, 0, at); }
  }
});
test('every line of the library has a Vietnamese version', () => {
  const bad = new Set(), ck = s => { if (!s) return; const v = Lang.tr(s); if (v == null || /[\u2013\u2014]/.test(v)) bad.add(s); };
  for (const pool of ['25', '50']) for (const stroke of ['free', 'back', 'breast', 'fly']) for (const [age, pain] of [[30, false], [66, false], [30, true]]) for (const s of L.LIST) { const p = { ...base, pool, stroke, age, pain }; ck(s.name); ck(s.orig + '.'); if (s.full) ck(s.who); for (const b of S.library(s.id, p, S.metrics(p), 4000).blocks) { ck(b.k); b.items.forEach(i => { ck(i.txt); ck(i.note); }); } }
  Object.values(L.LAND).forEach(ck); Object.values(L.GOAL).forEach(g => ck(g[0])); assert.deepEqual([...bad], []);
});
test('a library set replaces or adds a session on one day only, and never a finished one or race day', () => {
  const a = S.plan(base, {}), all = q => q.weeks.flatMap(w => w.sessions), d = all(a)[1].date, rest = a.weeks[0].sessions.map(s => s.date).includes('2026-12-29') ? '2026-12-31' : '2026-12-29';
  const b = S.plan(base, { [d]: { lib: 'troy', km: 4 }, [rest]: { lib: 'kds', km: 2 }, '2027-03-21': { lib: 'troy' } });
  assert.equal(all(b).length, all(a).length + 1); assert.equal(all(b).find(s => s.date === d).lib, 'troy'); assert.equal(all(b).find(s => s.date === rest).lib, 'kds'); assert.ok(!all(b).some(s => s.date === '2027-03-21' && s.lib));
  assert.deepEqual(all(b).filter(s => s.date !== d && s.date !== rest).map(s => s.dist), all(a).filter(s => s.date !== d).map(s => s.dist));
  const { d: _, date: __, ...snap } = all(a)[1]; assert.ok(!all(S.plan(base, { [d]: { lib: 'troy', done: true, snap } })).find(s => s.date === d).lib);
});
test('sources: every set names a page, and unread pages are marked', () => { for (const s of L.LIST) { if (!s.full) assert.match(s.src, /^https?:\/\//); assert.ok(s.at.length && s.at.every(a => L.LAND[a])); } assert.ok(L.LIST.filter(s => s.half).length <= 3); });
