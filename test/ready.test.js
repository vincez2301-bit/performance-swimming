const test = require('node:test'), assert = require('node:assert'), S = require('../engine.js');
test('ready check: shoulder first, then sleep and feel', () => {
  const r = (sleep, sh, feel) => S.ready({ sleep, sh, feel });
  assert.equal(r('', '', undefined), ''); assert.equal(r(8, 0, 1), 'go'); assert.equal(r(8, 1, 3), 'trim'); assert.equal(r(5, 0, 1), 'trim');
  assert.equal(r(5, 0, 3), 'easy'); assert.equal(r(8, 4, 1), 'easy'); assert.equal(r('', '7', undefined), 'stop');
});
const p = { stroke: 'free', event: 100, pb: '1:08.5', target: '1:05', raceDate: '2027-03-21', start: '2026-12-28', t200: '2:32', t400: '5:22', pb50: '', kmNow: 12, sesNow: '', sesGoal: '', level: 2, age: 28, minutes: 75, days: [0, 1, 3, 5], faults: [], gear: ['paddles'], gym: 'gym', gymDays: 1, pain: false, focus: 'bal', coach: '', pool: '25', tests: [], results: [] };
test('easing one day changes only that day', () => {
  const a = S.plan(p), hard = a.weeks[1].sessions.find(s => s.type === 'THR' || s.type === 'RP'), D = ez => S.plan(p, { [hard.date]: { ez } }), get = q => q.weeks[1].sessions.find(s => s.date === hard.date);
  const cut = get(D(1)), easy = get(D(2)); assert.equal(cut.type, hard.type); assert.ok(cut.dist < hard.dist && cut.dist > hard.dist * .7, `${cut.dist} of ${hard.dist}`);
  assert.equal(easy.type, 'TECH'); assert.ok(easy.dist < hard.dist * .85); assert.ok(!easy.blocks.some(b => b.items.some(i => /Z[45]/.test(i.z) && i.n * i.d > 200)));
  assert.deepEqual(D(2).weeks.slice(2).map(w => w.dist), a.weeks.slice(2).map(w => w.dist));
});
