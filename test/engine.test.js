/* Chạy: node --test
   Số mẫu trong mục 8 của bản bàn giao, không phải số của người dùng. */
const test = require('node:test'), assert = require('node:assert/strict');
const S = require('../engine.js');
const mau = o => ({ stroke: 'free', event: 100, pb: '1:08.5', target: '1:05', t200: '2:32', t400: '5:22', level: 2, age: 28, minutes: 75, days: [0, 1, 3, 5], start: '2026-12-28', raceDate: '2027-03-21', kmNow: 10, faults: ['catch', 'rot'], gear: ['fins', 'buoy'], gym: 'gym', gymDays: 2, pain: false, focus: 'bal', pool: '25', height: 172, span: 176, weight: 66, pulls: 6, sc25: 23, pb50: '30.2', results: [], ...o });
const heavy = s => /THR|SPD|RP|TEST/.test(s.type);
const back2back = q => { const L = q.weeks.flatMap(w => w.sessions); return L.filter((s, i) => L[i + 1] && heavy(s) && heavy(L[i + 1]) && S.dayNo(L[i + 1].date) - S.dayNo(s.date) === 1).length; };

test('số đối chiếu mục 8: phần không đổi', () => {
  const p = mau(), q = S.plan(p);
  assert.deepEqual(q.m.err, []);
  assert.equal(q.m.css, 85);
  assert.equal(q.m.gain.toFixed(1), '5.1');
  const v = S.verdict(q.p, q.m);
  assert.equal(v[0], 'Tham vọng');
  assert.match(v[1], /1:06\.4/);
  assert.equal(q.A.lim, 'endur');
  assert.deepEqual(q.A.count.slice(0, 2), [17, 22]);
  assert.equal(q.weeks.length, 12);
  assert.equal(q.weeks[0].rp, 35);
  assert.equal(q.weeks[9].rp, 33.25);
  const x = q.weeks[5].sessions.find(s => s.type === 'RP').blocks.find(b => /^Bài chính/.test(b.k)).items[0];
  assert.deepEqual([x.n, x.d, x.tgt.toFixed(1), x.int], [16, 25, '17.0', 40]);
});

/* Số cũ: 12550, 11720, 13850, 7640, 14600, 12770, 14500, 7590, 11670, 11770, 7510, 4490.
   Đổi vì: tuần 1 và 2 bị giữ dưới mức tăng 10% từ 10 km đang bơi; tuần 1, 3, 5, 7 không còn thay buổi
   tốc độ duy nhất bằng buổi ngưỡng thứ hai; buổi kỹ thuật xen vào giữa các buổi nặng. */
test('số mét và thứ tự buổi sau khi sửa mục 9', () => {
  const q = S.plan(mau());
  assert.deepEqual(q.weeks.map(w => w.dist), [10420, 11340, 12420, 7640, 12770, 12870, 12870, 7590, 11670, 11770, 7510, 4490]);
  assert.deepEqual(q.weeks[0].sessions.map(s => s.type), ['SPD', 'TECH', 'THR', 'RP']);
  assert.equal(back2back(q), 0);
  assert.ok(q.weeks.every(w => w.sessions.some(s => s.type === 'SPD')));
});

test('tuần đầu không quá 110% mức đang bơi', () => {
  for (const kmNow of [6, 8, 10, 12]) assert.ok(S.plan(mau({ kmNow })).weeks[0].dist <= kmNow * 1100, kmNow + ' km');
  assert.match(S.plan(mau({ kmNow: 2 })).weeks[0].why, /bỏ bớt một buổi/);
  assert.match(S.plan(mau({ kmNow: '' })).m.err.join(), /số km/);
});

test('không có hai buổi nặng liền ngày khi lịch cho phép', () => {
  for (const days of [[0, 2, 4], [0, 1, 3, 5], [1, 2, 4, 6], [0, 2, 4, 6]]) for (const [event, pb, target] of [[100, '1:08.5', '1:05'], [200, '2:30', '2:25'], [1500, '21:00', '20:30']])
    assert.equal(back2back(S.plan(mau({ days, event, pb, target, pb50: '' }))), 0, days + ' ' + event);
});

test('ngày thi: tính ngược, buổi cuối luôn là kích hoạt, tập cạn cách ít nhất 3 ngày', () => {
  for (const days of [[0, 1, 2], [0, 2, 4, 6], [1, 3, 6], [0, 1, 3, 5]]) for (let k = 15; k <= 21; k++) {
    const raceDate = '2027-03-' + k, q = S.plan(mau({ days, raceDate })), L = q.weeks.flatMap(w => w.sessions), g = q.weeks.flatMap(w => w.gym);
    assert.equal(L.at(-1).type, 'ACT', raceDate + ' ' + days);
    assert.equal(L.filter(s => s.type === 'ACT').length, 1);
    assert.ok(L.every(s => s.date < raceDate));
    assert.ok(g.every(s => S.dayNo(raceDate) - S.dayNo(s.date) >= 3));
  }
  assert.match(S.plan(mau({ raceDate: '2026-12-01' })).m.err.join(), /Ngày thi phải sau/);
  assert.equal(S.plan(mau({ raceDate: '2028-03-21' })).weeks.length, S.MAXW);
  assert.ok(S.plan(mau({ start: '2026-12-30' })).weeks[0].sessions.every(s => s.date >= '2026-12-30'));
  for (const raceDate of ['2026-12-29', '2027-01-02', '2027-01-05', '2027-01-20']) assert.ok(S.plan(mau({ raceDate })).weeks.length);
});

test('bể 50 m không có lượt kết thúc giữa bể', () => {
  const ev = [[50, '30.2', '29'], [100, '1:08.5', '1:05'], [200, '2:30', '2:25'], [400, '5:22', '5:10'], [1500, '21:00', '20:30']];
  for (const [event, pb, target] of ev) for (const coach of ['', ...Object.keys(S.COACHES)]) {
    const q = S.plan(mau({ event, pb, target, coach, pool: '50', pb50: '' }));
    for (const x of q.weeks.flatMap(w => w.sessions.flatMap(s => s.blocks.flatMap(b => b.items)))) assert.ok(x.d < 25 || x.d % 50 === 0, coach + event + ': ' + x.d);
  }
  const x = S.plan(mau({ pool: '50' })).weeks[5].sessions.find(s => s.type === 'RP').blocks[2].items[0];
  assert.deepEqual([x.d, x.td, x.tgt.toFixed(1), x.mix], [50, 25, '17.0', { Z5: 25, Z1: 25 }]);
});

test('buổi đã bơi giữ nguyên khi đổi hồ sơ', () => {
  const { d, date, ...snap } = S.plan(mau()).weeks[0].sessions[0], logs = { [date]: { done: true, rpe: '7', snap } };
  const q = S.plan(mau({ t200: '2:28', t400: '5:12', minutes: 45, days: [2, 4] }), logs);
  assert.deepEqual(q.weeks[0].sessions[0], { ...snap, d, date });
});

test('RPE và đau vai', () => {
  const a = S.plan(mau()), log = rpe => Object.fromEntries(a.weeks[4].sessions.map(s => [s.date, { done: true, rpe }]));
  assert.equal(S.plan(mau(), log(9)).weeks[5].adj, .88);
  assert.equal(S.plan(mau(), log(4)).weeks[5].adj, 1.05);
  const t = JSON.stringify(S.plan(mau({ pain: true, gear: ['paddles', 'chute', 'band'] })).weeks);
  assert.doesNotMatch(t, /bàn quạt nhỏ|kháng lực \(|Đẩy ngực/);
});

test('chỉ người lớn, nhận nhiều cách ghi giờ', () => {
  assert.match(S.plan(mau({ age: 12 })).m.err.join(), /18 đến 99/);
  for (const age of [18, 45, 55, 70]) assert.ok(S.plan(mau({ age })).weeks.length);
  assert.deepEqual(['1:08.5', '1:08,5', '1.08.5', '1p08'].map(S.parse), [68.5, 68.5, 68.5, 68]);
});
