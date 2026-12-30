/* The set library page, one set in detail, and logging a swim that is not in the plan. */
const SetsUI = C => {
const { S, E } = C, $ = i => document.getElementById(i), LB = S.LIBRARY, LS = LB.LIST, n0 = x => Math.round(x).toLocaleString('en'), H = { Z1: 24, Z2: 42, Z3: 64, Z4: 82, Z5: 100 };
let goal = 'all', land = '', len = 0, cur = null, own = null, from = null;
const lands = [...new Set(LS.flatMap(s => s.at))].sort((a, b) => LB.LAND[a] < LB.LAND[b] ? -1 : 1), X = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';
const km = () => len || Math.max(2, Math.min(6, Math.round(+C.p().sesGoal || +C.p().sesNow || 3)));
/* without a profile, paces assume 2:00 per 100 m */
const noP = () => !(C.Q().m.css > 0) || !S.stageOf(C.p().age) || !(C.Q().m.pb > 0), who = () => ({ ...C.p(), level: C.p().level || 1, age: S.stageOf(C.p().age) ? C.p().age : 30 });
const make = id => { const m = C.Q().m; return S.library(id, who(), noP() ? { css: 120, pb: 0 } : m, km() * 1000); };
const list = () => LS.filter(s => (goal === 'all' || s.goal === goal) && (!land || s.at.includes(land)));
const bars = s => `<div class="sq" aria-hidden="true">${s.blocks.flatMap(b => b.items).map(i => `<i class="${i.z}" style="flex:${i.n * i.d} 1 0;height:${H[i.z]}%"></i>`).join('')}</div>`;
const draw = () => { const L = list(); $('sl-k').value = km(); $('sl-a').value = land; $('c-set').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.g === goal)); $('sl-p').disabled = !L.length;
  $('slib').innerHTML = L.map(s => { const x = make(s.id); return `<button class="sc g-${s.goal}" data-set="${s.id}"><span class="sg"><em>${LB.GOAL[s.goal][0]}</em>${s.full ? '<em>Full session</em>' : ''}${s.at.map(a => `<em>${LB.LAND[a]}</em>`).join('')}</span><b>${s.name}</b><span class="swh" ${s.full ? '' : 'translate="no"'}>${E(s.who)}</span>${bars(x)}<span class="sn"><strong class="num">${(x.dist / 1000).toFixed(1)} km</strong><span class="num">${Math.round(x.secs / 60)} min</span></span></button>`; }).join('') || `<div class="tc sno"><h2>No set matches</h2><p>Choose another goal or country.</p></div>`; $('slib').scrollLeft = 0; C.cars(); };
/* one set */
const detail = (id, b) => { const s = LB.get(id); if (!s) return; if (b) from = b; cur = { ...make(id), date: C.now() }; const l = C.logs()[cur.date] || {}, on = C.inPlan(cur.date);
  $('sd').className = 'g-' + s.goal; $('sd').innerHTML = `<div class="sdh"><div><p class="sg"><em>${LB.GOAL[s.goal][0]}</em>${s.at.map(a => `<em>${LB.LAND[a]}</em>`).join('')}</p><h2 id="sd-h">${s.name}</h2><p ${s.full ? '' : 'translate="no"'}>${E(s.who)}</p></div><button data-x aria-label="Close">${X}</button></div>
<div class="sdm"><b class="num">${n0(cur.dist)}<small>m</small></b><b class="num">${Math.round(cur.secs / 60)}<small>min</small></b>${bars(cur)}</div>
<div class="sdb" tabindex="0">${noP() ? '<p class="note">Paces assume 2:00 per 100 m. <a href="#profile">Add your times</a> to get your own.</p>' : ''}${cur.blocks.map((b, i) => `<div class="blk${b.lib ? ' main' : ''}"><div class="bh"><h3>${E(b.k)}</h3><span class="num">${n0(b.items.reduce((a, x) => a + x.n * x.d, 0))} / ${n0(cur.blocks.slice(0, i + 1).flatMap(c => c.items).reduce((a, x) => a + x.n * x.d, 0))} m</span></div>${group(b.items)}</div>`).join('')}
<p class="s"><b>Original:</b> ${s.orig}.</p><p class="s">${s.src ? `<a href="${s.src}"><span>Source:</span> <span translate="no">${s.web}</span></a>.` : `Source: ${s.web}. Its distances are read as meters.`} ${s.half ? 'Only a search summary of this page was read. ' : ''}Reps, pace and rest are scaled for you. The coaches and swimmers are not involved with this site.</p></div>
<div class="sdf">${on && !l.done ? (l.lib === id ? '<button class="go" data-a="off">Back to the plan</button>' : '<button class="go" data-a="use">Swim this today</button>') : ''}<button data-a="pool"${on && !l.done ? '' : ' class="go"'}>Start at the pool</button><button data-a="done">I swam this</button></div>`; if (!$('sd').open) $('sd').showModal(); $('sd').querySelector('.sdb').scrollTop = 0; C.fig($('sd')); };
/* repeated rounds are shown once */
const group = it => { const k = x => [x.n, x.d, x.txt, x.int].join(), a = it.map(k); for (let u = 1; u <= it.length / 2; u++) if (it.length % u === 0 && a.every((v, i) => v === a[i % u])) return `<p class="rds">${it.length / u} rounds of</p>` + it.slice(0, u).map(C.set).join(''); return it.map(C.set).join(''); };
/* a swim of your own */
const KIND = { easy: ['Easy', 'TECH', { Z1: .7, Z2: .3 }, 1.35], end: ['Endurance', 'AER', { Z1: .25, Z2: .75 }, 1.25], thr: ['Threshold', 'THR', { Z1: .35, Z2: .25, Z3: .4 }, 1.3], spd: ['Speed', 'SPD', { Z1: .65, Z2: .2, Z5: .15 }, 1.65], tech: ['Technique', 'TECH', { Z1: .6, Z2: .4 }, 1.55], mix: ['Mixed', 'AER', { Z1: .35, Z2: .35, Z3: .2, Z5: .1 }, 1.4] };
const RP = [[3, 'Easy'], [5, 'Moderate'], [7, 'Hard'], [10, 'All out']], add = (d, n) => S.iso(S.day(d, n));
const css = () => noP() ? 120 : C.Q().m.css, mins = () => own.min || (own.set ? Math.round(own.set.secs / 60 * own.d / own.set.dist) : Math.round(own.d / 100 * css() * KIND[own.k][3] / 60 / 5) * 5);
const row = (t, k, L, v) => `<div class="ow"><h3 id="ow-${k}">${t}</h3><div role="group" aria-labelledby="ow-${k}">${L.map(([x, y]) => `<button data-k="${k}" data-v="${x}" aria-pressed="${String(x) === String(v)}">${y}</button>`).join('')}</div></div>`;
const paint = () => { const t = C.now(), o = own, was = C.logs()[o.date], D = [t, add(t, -1), add(t, -2)];
  $('own').innerHTML = `<div class="tnh"><h2 id="ow-h">${o.set ? o.set.title : 'Log my own swim'}</h2><button data-x aria-label="Close">${X}</button></div><div class="owb">
${row('When', 'date', [[D[0], 'Today'], [D[1], 'Yesterday'], [D[2], C.wd(D[2])]], o.date)}<label class="owd">Another day <input type="date" id="ow-d" max="${t}" value="${o.date}"></label>
${row('How far', 'd', [...new Set([...(o.set ? [o.set.dist] : []), 1000, 1500, 2000, 2500, 3000, 3500, 4000, 5000, 6000])].sort((a, b) => a - b).map(x => [x, (x / 1000).toFixed(x % 500 ? 2 : 1).replace('.0', '') + ' km']), o.d)}
${o.set ? '' : row('What kind', 'k', Object.entries(KIND).map(([k, v]) => [k, v[0]]), o.k)}
${row('How long', 'min', [[0, `About ${Math.round(o.set && !o.min ? mins() : own.min ? (own.min = 0, mins()) : mins())} min`], ...[30, 45, 60, 75, 90, 120].map(x => [x, x + ' min'])], o.keep || 0)}
${row('How hard', 'rpe', RP, o.rpe)}</div>
${was?.done && was.snap ? '<p class="s">You already logged a swim that day. The two are added together.</p>' : ''}<button class="go" data-a="save">Save this swim</button>`; own.min = own.keep || 0; };
const scale = (s, f) => ({ ...s, dist: Math.round(s.dist * f), secs: s.secs * f, z: Object.fromEntries(Object.entries(s.z).map(([k, v]) => [k, v * f])) });
const open = (o = {}) => { from = o.from || from; own = { date: o.date || C.now(), d: o.set?.dist || km() * 1000, k: 'mix', min: 0, keep: 0, rpe: '', set: o.set || null }; if (own.date > C.now()) own.date = C.now(); paint(); $('own').showModal(); };
/* a second swim on a finished day is added to the first */
const join = (was, s, rpe) => { const a = scale(was.snap, +was.part || 1), secs = a.secs + s.secs, z = { ...a.z }; for (const k in s.z) z[k] = (z[k] || 0) + s.z[k]; return [{ ...a, title: 'Two swims', dist: a.dist + s.dist, secs, z, blocks: [...a.blocks, ...s.blocks], c: '' }, +was.rpe && +rpe ? Math.round((+was.rpe * a.secs + rpe * s.secs) / secs) : +rpe || was.rpe || '']; };
const save = () => { const o = own, K = KIND[o.k], secs = mins() * 60; let snap;
  if (o.set) { const { date, d, ...x } = o.set; snap = scale(x, o.d / o.set.dist); snap.secs = secs; }
  else { const z = Object.fromEntries(Object.entries(K[2]).map(([k, v]) => [k, Math.round(o.d * v)])), top = { easy: 'Z1', end: 'Z2', thr: 'Z3', spd: 'Z5', tech: 'Z1', mix: 'Z2' }[o.k]; snap = { type: K[1], title: 'My own swim', own: o.k, load: S.TYPES[K[1]][1], dist: o.d, secs, z, c: '', blocks: [{ k: K[0], items: [{ n: 1, d: o.d, txt: 'Your own swim, intensity estimated from the kind you chose', z: top, tgt: null, int: null, note: '', drill: null, mix: z, secs }] }] }; }
  const was = C.logs()[o.date]; let rpe = o.rpe ? +o.rpe : '';
  if (was?.done && was.snap) [snap, rpe] = join(was, snap, rpe);
  $('own').close(); if ($('sd').open) $('sd').close(); C.save(o.date, { done: true, snap, rpe: rpe ? String(rpe) : '', part: undefined, miss: undefined }, `${(snap.dist / 1000).toFixed(1)} km saved.`); };
$('own').addEventListener('click', e => { if (e.target === $('own') || e.target.closest('[data-x]')) return $('own').close(); const b = e.target.closest('button'); if (!b) return; if (b.dataset.a) return save();
  const { k, v } = b.dataset; if (k === 'min') own.keep = +v; else own[k] = k === 'd' ? +v : v; own.min = own.keep; const y = $('own').querySelector('.owb').scrollTop; paint(); $('own').querySelector('.owb').scrollTop = y; $('own').querySelector(`[data-k="${k}"][data-v="${v}"]`)?.focus({ preventScroll: true }); });
$('own').addEventListener('change', e => { if (e.target.id === 'ow-d' && /^\d{4}-\d\d-\d\d$/.test(e.target.value) && e.target.value <= C.now()) { own.date = e.target.value; paint(); $('ow-d').focus(); } });
$('sd').addEventListener('click', e => { if (e.target === $('sd') || e.target.closest('[data-x]')) return $('sd').close(); if (e.target.closest('a[href^="#"]')) return $('sd').close(); const a = e.target.closest('[data-a]')?.dataset.a; if (!a) return;
  if (a === 'done') return open({ set: cur }); $('sd').close(); if (a === 'pool') C.pool(cur); else C.use(a === 'use' ? cur.lib : '', km(), C.now()); });
for (const d of ['sd', 'own']) $(d).addEventListener('close', () => from?.isConnected && !$('sd').open && from.focus({ preventScroll: true }));
document.addEventListener('click', e => { const s = e.target.closest('[data-set]'), o = e.target.closest('[data-own]'); if (s) { e.preventDefault(); detail(s.dataset.set, s); } if (o) { document.querySelectorAll('dialog[open]').forEach(d => d.close()); open({ date: o.dataset.own || C.now(), from: o }); } });
$('c-set').innerHTML = [['all', 'All'], ...Object.entries(LB.GOAL).map(([k, v]) => [k, v[0]])].map(([k, t]) => `<button data-g="${k}">${t}</button>`).join('');
$('sl-k').innerHTML = [2, 3, 4, 5, 6].map(k => `<option value="${k}">${k} km</option>`).join(''); $('sl-a').innerHTML = '<option value="">All countries</option>' + lands.map(a => `<option value="${a}">${LB.LAND[a]}</option>`).join('');
$('c-set').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { goal = b.dataset.g; draw(); } }); $('sl-k').addEventListener('change', e => { len = +e.target.value; draw(); }); $('sl-a').addEventListener('change', e => { land = e.target.value; draw(); });
/* one tap: a set that suits today, never the hardest kinds after a bad check */
$('sl-p').addEventListener('click', e => { let L = list(); const r = C.ready(C.now()); if (goal === 'all') { const ok = r === 'easy' || r === 'stop' ? ['tech', 'kick'] : r === 'trim' ? ['end', 'tech', 'kick'] : null, q = ok && L.filter(s => ok.includes(s.goal)); if (q?.length) L = q; } const s = L[Math.floor(Math.random() * L.length)]; if (s) detail(s.id, e.currentTarget); });
return { draw, detail, open, join, count: LS.length, lands: lands.length };
};
