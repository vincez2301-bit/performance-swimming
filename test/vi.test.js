const test = require('node:test'), assert = require('node:assert'), S = require('../engine.js'), Lang = require('../vi.js');
const base = { stroke: 'free', event: 100, pb: '1:20', target: '1:15', raceDate: '2027-03-21', start: '2026-12-28', kmNow: '10', t200: '', t400: '', pb50: '', level: 2, age: 30, height: '', span: '', weight: '', pulls: '', sc25: '', minutes: 60, focus: 'bal', coach: '', pool: '25', gymDays: 2, gym: 'gym', days: [0, 1, 3, 5], faults: [], gear: ['fins', 'buoy', 'paddles'], pain: false, results: [] };
test('every line of a plan has a Vietnamese version, with no long dashes', () => {
  const bad = new Set(), ck = s => { if (!s) return; const v = Lang.tr(s); if (v == null || /[\u2013\u2014]/.test(v)) bad.add(s); };
  let n = 0;
  for (const stroke of Object.keys(S.STROKES)) for (const [event, pb, target] of [[50, '35', '33'], [100, '1:20', '1:15'], [200, '2:55', '2:45'], [400, '6:10', '5:50']]) for (const age of [30, 50, 65]) for (const coach of ['', ...Object.keys(S.COACHES)]) for (const pool of ['25', '50'])
    for (const w of S.plan({ ...base, stroke, event, pb, target, age, coach, pool }, {}).weeks) { ck(w.why); for (const s of w.sessions) { n++; ck(s.title); for (const b of s.blocks) { ck(b.k); for (const x of b.items) { ck(x.txt); ck(x.note); } } } for (const g of w.gym) for (const x of g.items) { ck(x.name); ck(x.note); } }
  for (const d of Object.values(S.DRILLS)) d.slice(1, 4).forEach(ck);
  assert.ok(n > 1000); assert.deepEqual([...bad], []);
});
