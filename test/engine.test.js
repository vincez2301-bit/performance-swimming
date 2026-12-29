/* Run: node --test
   Sample numbers from section 8 of the handoff, not the user's own. */
const test = require('node:test'), assert = require('node:assert/strict');
const S = require('../engine.js');
const mau = o => ({ stroke: 'free', event: 100, pb: '1:08.5', target: '1:05', t200: '2:32', t400: '5:22', level: 2, age: 28, minutes: 75, days: [0, 1, 3, 5], start: '2026-12-28', raceDate: '2027-03-21', kmNow: 10, faults: ['catch', 'rot'], gear: ['fins', 'buoy'], gym: 'gym', gymDays: 2, pain: false, focus: 'bal', pool: '25', height: 172, span: 176, weight: 66, pulls: 6, sc25: 23, pb50: '30.2', results: [], ...o });
const heavy = s => /THR|SPD|RP|TEST/.test(s.type);
const back2back = q => { const L = q.weeks.flatMap(w => w.sessions); return L.filter((s, i) => L[i + 1] && heavy(s) && heavy(L[i + 1]) && S.dayNo(L[i + 1].date) - S.dayNo(s.date) === 1).length; };

test('section 8 reference numbers: unchanged part', () => {
  const p = mau(), q = S.plan(p);
  assert.deepEqual(q.m.err, []);
  assert.equal(q.m.css, 85);
  assert.equal(q.m.gain.toFixed(1), '5.1');
  const v = S.verdict(q.p, q.m);
  assert.equal(v[0], 'Ambitious');
  assert.match(v[1], /1:06\.4/);
  assert.equal(q.A.lim, 'endur');
  assert.deepEqual(q.A.count.slice(0, 2), [17, 22]);
  assert.equal(q.weeks.length, 12);
  assert.equal(q.weeks[0].rp, 35);
  assert.equal(q.weeks[9].rp, 33.25);
  const x = q.weeks[5].sessions.find(s => s.type === 'RP').blocks.find(b => /^Main set/.test(b.k)).items[0];
  assert.deepEqual([x.n, x.d, x.tgt.toFixed(1), x.int], [16, 25, '17.0', 40]);
});

/* Old numbers: 12550, 11720, 13850, 7640, 14600, 12770, 14500, 7590, 11670, 11770, 7510, 4490.
   Changed because weeks 1 and 2 are held to a 10% rise from the current 10 km; weeks 1, 3, 5 and 7 no longer swap the
   only speed session for a second threshold one; technique sits between hard sessions.
   Changed again when the main sets began to rotate week by week, so the same minutes hold other sets. */
// weeks 3 to 10 changed again when sets from the library joined the rotation
test('volume and session order after the section 9 fixes', () => {
  const q = S.plan(mau());
  assert.deepEqual(q.weeks.map(w => w.dist), [10990, 11650, 12650, 8500, 13200, 12770, 13500, 8200, 12450, 12400, 7510, 4490]);
  assert.deepEqual(q.weeks[0].sessions.map(s => s.type), ['SPD', 'TECH', 'THR', 'RP']);
  assert.equal(back2back(q), 0);
  assert.ok(q.weeks.every(w => w.sessions.some(s => s.type === 'SPD')));
});

test('week one is at most 110% of current volume', () => {
  for (const kmNow of [6, 8, 10, 12]) assert.ok(S.plan(mau({ kmNow })).weeks[0].dist <= kmNow * 1100, kmNow + ' km');
  assert.match(S.plan(mau({ kmNow: 2 })).weeks[0].why, /drop a session/);
  assert.match(S.plan(mau({ kmNow: '' })).m.err.join(), /how many km/);
});

test('no back-to-back hard days when the schedule allows', () => {
  for (const days of [[0, 2, 4], [0, 1, 3, 5], [1, 2, 4, 6], [0, 2, 4, 6]]) for (const [event, pb, target] of [[100, '1:08.5', '1:05'], [200, '2:30', '2:25'], [1500, '21:00', '20:30']])
    assert.equal(back2back(S.plan(mau({ days, event, pb, target, pb50: '' }))), 0, days + ' ' + event);
});

test('race day: counted back, last session is always the primer, dryland at least 3 days out', () => {
  for (const days of [[0, 1, 2], [0, 2, 4, 6], [1, 3, 6], [0, 1, 3, 5]]) for (let k = 15; k <= 21; k++) {
    const raceDate = '2027-03-' + k, q = S.plan(mau({ days, raceDate })), L = q.weeks.flatMap(w => w.sessions), g = q.weeks.flatMap(w => w.gym);
    assert.equal(L.at(-1).type, 'ACT', raceDate + ' ' + days);
    assert.equal(L.filter(s => s.type === 'ACT').length, 1);
    assert.ok(L.every(s => s.date < raceDate));
    assert.ok(g.every(s => S.dayNo(raceDate) - S.dayNo(s.date) >= 3));
  }
  assert.match(S.plan(mau({ raceDate: '2026-12-01' })).m.err.join(), /Race day must be after/);
  assert.equal(S.plan(mau({ raceDate: '2028-03-21' })).weeks.length, S.MAXW);
  assert.ok(S.plan(mau({ start: '2026-12-30' })).weeks[0].sessions.every(s => s.date >= '2026-12-30'));
  for (const raceDate of ['2026-12-29', '2027-01-02', '2027-01-05', '2027-01-20']) assert.ok(S.plan(mau({ raceDate })).weeks.length);
});

test('50 m pool has no reps ending mid-pool', () => {
  const ev = [[50, '30.2', '29'], [100, '1:08.5', '1:05'], [200, '2:30', '2:25'], [400, '5:22', '5:10'], [1500, '21:00', '20:30']];
  for (const [event, pb, target] of ev) for (const coach of ['', ...Object.keys(S.COACHES)]) {
    const q = S.plan(mau({ event, pb, target, coach, pool: '50', pb50: '' }));
    for (const x of q.weeks.flatMap(w => w.sessions.flatMap(s => s.blocks.flatMap(b => b.items)))) assert.ok(x.d < 25 || x.d % 50 === 0, coach + event + ': ' + x.d);
  }
  const x = S.plan(mau({ pool: '50' })).weeks[5].sessions.find(s => s.type === 'RP').blocks[2].items[0];
  assert.deepEqual([x.d, x.td, x.tgt.toFixed(1), x.mix], [50, 25, '17.0', { Z5: 25, Z1: 25 }]);
});

test('completed sessions stay fixed when the profile changes', () => {
  const { d, date, ...snap } = S.plan(mau()).weeks[0].sessions[0], logs = { [date]: { done: true, rpe: '7', snap } };
  const q = S.plan(mau({ t200: '2:28', t400: '5:12', minutes: 45, days: [2, 4] }), logs);
  assert.deepEqual(q.weeks[0].sessions[0], { ...snap, d, date });
});

test('RPE and shoulder pain', () => {
  const a = S.plan(mau()), log = rpe => Object.fromEntries(a.weeks[4].sessions.map(s => [s.date, { done: true, rpe }]));
  assert.equal(S.plan(mau(), log(9)).weeks[5].adj, .88);
  assert.equal(S.plan(mau(), log(4)).weeks[5].adj, 1.05);
  const t = JSON.stringify(S.plan(mau({ pain: true, gear: ['paddles', 'chute', 'band'] })).weeks);
  assert.doesNotMatch(t, /small paddles|resisted \(|[Bb]ench press|chest press/);
});

test('adults only, accepts several time formats', () => {
  assert.match(S.plan(mau({ age: 12 })).m.err.join(), /18 to 99/);
  for (const age of [18, 45, 55, 70]) assert.ok(S.plan(mau({ age })).weeks.length);
  assert.deepEqual(['1:08.5', '1:08,5', '1.08.5', '1p08'].map(S.parse), [68.5, 68.5, 68.5, 68]);
});

test('session length: 3 km grows to 5 km, at most 10% a week', () => {
  const q = S.plan(mau({ kmNow: '', sesNow: 3, sesGoal: 5 }));
  assert.deepEqual(q.m.err, []);
  const main = q.weeks.filter(w => w.ph !== 'taper' && !w.deload).map(w => Math.max(...w.sessions.map(s => s.dist)));
  assert.ok(main[0] <= 3350 && main[0] >= 3150);
  main.reduce((a, b) => { assert.ok(b <= a * 1.12, a + ' ' + b); return b; });
  assert.ok(main.at(-1) >= 4950 && main.at(-1) <= 5050);
  for (const s of q.weeks.flatMap(w => w.sessions)) { const d = s.blocks.flatMap(b => b.items).reduce((a, x) => a + x.n * x.d, 0); assert.equal(s.dist, d); assert.ok(Math.abs(Object.values(s.z).reduce((a, b) => a + b, 0) - d) < 1); }
});

test('distance matrix hits every length; one day can be changed on its own', () => {
  for (const o of [{}, { stroke: 'breast', event: 200, pb: '3:00', target: '2:50', pool: '50' }, { coach: 'marshall' }]) for (const r of S.plan(mau(o)).matrix(0).rows) for (const c of r.cells) assert.ok(c.ok && Math.abs(c.s.dist - c.km * 1000) <= 100, r.type + c.km + ' ' + c.s.dist);
  const a = S.plan(mau()), d = a.weeks[0].sessions[1].date, b = S.plan(mau(), { [d]: { km: 5 } });
  assert.ok(Math.abs(b.weeks[0].sessions[1].dist - 5000) <= 60);
  assert.deepEqual(b.weeks.slice(1).map(w => w.dist), a.weeks.slice(1).map(w => w.dist));
});

test('the swimmer sets the send-off, and the plan follows how it went', () => {
  const p = { ...mau(), so: '1:45' }, x = (l = {}, q = p) => S.plan(q, l).weeks[0].sessions.find(s => s.type === 'THR'), f = s => s.blocks.find(b => /^Main set/.test(b.k)).items[0];
  const std = S.plan(mau(), {}).weeks[0].sessions.find(s => s.type === 'THR'), a = x();
  assert.ok(f(a).int > f(std).int && f(a).tgt === f(std).tgt); assert.ok(a.secs < std.secs * 1.15);
  const d0 = S.plan(p, {}).weeks[0].sessions.find(s => s.date < a.date).date;
  assert.equal(x({ [d0]: { fit: 3, fc: 'css' } }).ad, 10); assert.equal(x({ [d0]: { fit: 2, fc: 'css' } }).ad, 5); assert.equal(x({ [d0]: { fit: 2, fc: 'rp' } }).ad, 0);
  assert.equal(x({ '2020-01-01': { fit: 1, fc: 'css' }, '2020-01-02': { fit: 1, fc: 'css' } }).ad, -5);
  /* typing a send-off never makes the plan harder; the dialog may */
  assert.equal(f(x({}, { ...mau(), so: '1:00' })).int, f(std).int); assert.ok(f(x({}, { ...mau(), so: '1:00', sox: 1 })).int < f(std).int);
  /* one session only: the week before and after stay the same */
  const one = S.plan(mau(), { [a.date]: { fx: { c: 'css', k: 1.1, r: 20 } } }), base = S.plan(mau(), {});
  assert.deepEqual(one.weeks[1].sessions, base.weeks[1].sessions); assert.ok(f(one.weeks[0].sessions.find(s => s.date === a.date)).tgt > f(std).tgt);
});

test('main sets rotate and can be swapped', () => {
  const q = S.plan(mau(), {}), names = new Set(q.weeks.slice(0, 9).flatMap(w => w.sessions).flatMap(s => s.blocks.filter(b => /^Main set/.test(b.k)).map(b => b.k)));
  assert.ok(names.size >= 9, String([...names]));
  const s = q.weeks[0].sessions.find(s => s.type === 'THR'), m = r => r.blocks.find(b => /^Main set/.test(b.k));
  assert.ok(m(s).alts > 1); assert.notEqual(m(S.plan(mau(), { [s.date]: { alt: 1 } }).weeks[0].sessions.find(x => x.date === s.date)).k, m(s).k);
});

test('every drill has a moving diagram', () => {
  assert.deepEqual(Object.keys(S.DRILLS).sort(), require('../dfig.js').ids.sort());
});
