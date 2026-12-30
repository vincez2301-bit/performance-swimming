const test = require('node:test'), assert = require('node:assert'), S = require('../engine.js'), Lang = require('../vi.js');
const base = { stroke: 'free', event: 100, pb: '1:20', target: '1:15', raceDate: '2027-03-21', start: '2026-12-28', kmNow: '10', t200: '', t400: '', pb50: '', level: 2, age: 30, height: '', span: '', weight: '', pulls: '', sc25: '', minutes: 60, focus: 'bal', coach: '', pool: '25', gymDays: 2, gym: 'gym', days: [0, 1, 3, 5], faults: [], gear: ['fins', 'buoy', 'paddles'], pain: false, results: [] };
test('every line of a plan has a Vietnamese version, with no long dashes', () => {
  const bad = new Set(), ck = s => { if (!s) return; const v = Lang.tr(s); if (v == null || /[\u2013\u2014]/.test(v)) bad.add(s); };
  let n = 0;
  for (const stroke of Object.keys(S.STROKES)) for (const [event, pb, target] of [[50, '35', '33'], [100, '1:20', '1:15'], [200, '2:55', '2:45'], [400, '6:10', '5:50']]) for (const age of [30, 50, 65]) for (const coach of ['', ...Object.keys(S.COACHES)]) for (const pool of ['25', '50'])
    for (const w of S.plan({ ...base, stroke, event, pb, target, age, coach, pool }, {}).weeks) { ck(w.why); for (const s of w.sessions) { n++; ck(s.title); for (const b of s.blocks) { ck(b.k); for (const x of b.items) { ck(x.txt); ck(x.note); } } } for (const g of w.gym) for (const x of g.items) { ck(x.name); ck(x.note); } }
  for (const sesGoal of ['2', '3.5', '5', '6']) for (const kmNow of ['', '6', '12']) for (const coach of ['', 'lane']) for (const pool of ['25', '50']) { const q = S.plan({ ...base, event: coach ? 50 : 100, pb: coach ? '35' : '1:20', target: coach ? '33' : '1:15', sesNow: 3, sesGoal, kmNow, coach, pool }, {}); q.weeks.forEach(w => ck(w.why)); q.A.factors.forEach(f => { ck(f.title); ck(f.fact); ck(f.change); }); for (const r of q.matrix(0).rows) for (const c of r.cells) for (const b of c.s.blocks) for (const x of b.items) { ck(x.txt); ck(x.note); } }
  for (const d of Object.values(S.DRILLS)) d.slice(1, 4).forEach(ck);
  assert.ok(n > 1000); assert.deepEqual([...bad], []);
});
test('a word keeps its own meaning by place', () => {
  assert.notEqual(Lang.tr('Swim'), null);
  // the same English line may not be listed twice with two meanings
  const src = require('node:fs').readFileSync(require('node:path').join(__dirname, '../vi.js'), 'utf8'), seen = new Map(), two = [];
  for (const l of src.split('\n')) { const i = l.indexOf(' ¦ '); if (i < 1) continue; const a = l.slice(0, i), b = l.slice(i + 3); if (seen.has(a) && seen.get(a) !== b) two.push(a); seen.set(a, b); }
  assert.deepEqual(two, []);
  // retired wording: "target" is one word everywhere
  assert.deepEqual([...seen.values()].filter(v => /cá heo/i.test(v)), []);
  assert.deepEqual([...seen.values()].filter(v => /đích/i.test(v) && !/về đích/i.test(v)), []);
});
