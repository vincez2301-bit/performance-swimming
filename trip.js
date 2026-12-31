/* The journey: every metre swum moves you along the seven channels of the Oceans Seven.
   Weeks in a row and medals come from the same log. Rest days never break a run, and sick or injured weeks are skipped. */
const TripCalc = (() => {
const LEGS = [['Strait of Gibraltar', 14.4], ['Tsugaru Strait', 19.5], ['Cook Strait', 22.5], ['Catalina Channel', 32.3], ['English Channel', 33.5], ['North Channel', 34.5], ['Molokai Channel', 42]], ALL = LEGS.reduce((a, l) => a + l[1], 0);
const DAY = /^\d{4}-\d\d-\d\d$/;
const dist = (l, plan = 0) => l?.done ? Math.max(0, +(l.snap?.dist ?? plan) || 0) * (+l.part === .5 ? .5 : 1) : 0;
/* where a distance in metres puts you: lap, leg, km done in the leg, share of the leg */
const at = m => { let k = m / 1000; const lap = Math.floor(k / ALL); k -= lap * ALL; let i = 0; while (i < 6 && k >= LEGS[i][1]) k -= LEGS[i++][1]; return { lap, i, k, f: Math.min(1, k / LEGS[i][1]), left: LEGS[i][1] - k }; };
/* W: weeks from old to new, each { n swims, need, off }; the last one is still running and cannot break the run */
const run = W => { let c = 0; for (let i = W.length - 1; i >= 0; i--) { const w = W[i]; if (w.n >= w.need) c++; else if (!w.off && i < W.length - 1) break; } return c; };
const longest = W => { let c = 0, b = 0; W.forEach((w, i) => { if (w.n >= w.need) b = Math.max(b, ++c); else if (!w.off && i < W.length - 1) c = 0; }); return b; };
const MEDALS = [['First swim', 'n', 1], ['10 swims', 'n', 10], ['50 swims', 'n', 50], ['100 swims', 'n', 100], ['2 km in one session', 'far', 2], ['3 km in one session', 'far', 3], ['5 km in one session', 'far', 5], ['4 weeks in a row', 'best', 4], ['12 weeks in a row', 'best', 12], ['10 technique sessions', 'tech', 10], ['8 of 10 reps on target', 'hit', 8], ['Faster than your first time', 'pb', 1]];
const medals = F => MEDALS.map(([name, k, goal]) => ({ name, k, goal, v: Math.min(goal, F[k] || 0), got: (F[k] || 0) >= goal }));
return { LEGS, ALL, DAY, dist, at, run, longest, medals };
})();
if (typeof module !== 'undefined') module.exports = TripCalc;

const Trip = C => {
const T = TripCalc, { S, E } = C, $ = i => document.getElementById(i), km1 = m => (m / 1000).toFixed(1), add = (d, n) => S.iso(S.day(d, n)), monday = d => add(S.monday(d), 0);
const facts = () => { const st = C.st(), Q = C.Q(), L = st.logs, now = C.now(), days = Object.keys(L).filter(d => T.DAY.test(d) && L[d].done && d <= now).sort(), plan = d => C.ses(d)?.dist || 0, ds = days.map(d => T.dist(L[d], plan(d)));
  const first = days[0] && monday(days[0]), end = monday(now), W = []; for (let w = first && first > add(end, -77) ? add(end, -77) : first || add(end, -77); w <= end; w = add(w, 7)) { const D = [0, 1, 2, 3, 4, 5, 6].map(i => add(w, i)), q = Q.weeks.find(x => x.from <= D[6] && x.to >= w); W.push({ from: w, n: D.filter(d => d <= now && L[d]?.done).length, need: q ? Math.max(1, Math.ceil(q.sessions.length / 2)) : 2, off: D.some(d => +L[d]?.feel === 4 || +L[d]?.sh >= 7), pre: !first || w < first }); }
  const R = [...(st.p.results || [])].filter(r => r.stroke === st.p.stroke && +r.event === +st.p.event).sort((a, b) => a.date < b.date ? -1 : 1).map(r => S.parse(r.time)).filter(t => t > 0);
  return { m: ds.reduce((a, b) => a + b, 0), n: days.length, far: Math.max(0, ...ds) / 1000, W, run: T.run(W), best: T.longest(W), tech: days.filter(d => (L[d].snap?.type || C.ses(d)?.type) === 'TECH').length, hit: Math.max(0, ...days.map(d => { const h = L[d].hit; return h && h[1] >= 8 ? Math.floor(h[0] / h[1] * 10) : 0; })), pb: R.length > 1 && Math.min(...R.slice(1)) < R[0] ? 1 : 0 }; };
const nm = s => Lang.t(s + ' km').replace(/ km$/, '');
const IC = { n: 'M3 10c2.250 0 2.250-2 4.500-2s2.250 2 4.500 2 2.250-2 4.500-2S18.750 10 21 10M3 15.500c2.250 0 2.250-2 4.500-2s2.250 2 4.500 2 2.250-2 4.500-2 2.250 2 4.500 2', far: 'M3 12h18M7 8l-4 4 4 4M17 8l4 4-4 4', best: 'M4 6h16v14H4zM4 10.500h16M8.500 3.500V7M15.500 3.500V7', tech: 'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z', hit: 'm5 12.500 4.500 4.500L19 7.500', pb: 'M13 3 5 14h6l-1 7 8-11h-6z' };
const medal = (x, i) => `<li class="md t${i % 4}${x.got ? ' got' : ''}"><span class="mc"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${IC[x.k]}"/></svg></span><b>${x.name}</b>${x.got ? '<em>Earned</em>' : `<span class="mp"><i style="width:${x.v / x.goal * 100}%"></i></span>`}</li>`;
/* the route: seven stops on a winding line; x and y run from 0 to 100 */
const P = (f, tall) => tall ? [50 + 30 * Math.sin(f * 6.5 + .4), 5 + 89 * f] : [4 + 90 * f, 52 + 24 * Math.sin(f * 7.4 + 3.4)];
const path = (a, b, tall) => { let d = ''; for (let i = 0; i <= 60; i++) { const [x, y] = P(a + (b - a) * i / 60, tall); d += (i ? 'L' : 'M') + x.toFixed(2) + ' ' + y.toFixed(2); } return d; };
const route = (F, tall) => { const a = T.at(F.m), f = (a.i + a.f) / 7, me = P(f, tall);
  return `<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path class="all" d="${path(0, 1, tall)}"/>${f > .002 ? `<path class="did" d="${path(0, f, tall)}"/>` : ''}</svg>${T.LEGS.map(([n, k], i) => { const p = P((i + 1) / 7, tall), up = tall ? '' : P((i + 1) / 7, false)[1] > 52 ? ' dn' : ' up', side = tall ? (p[0] > 50 ? ' lf' : ' rt') + ([2, 3, 6].includes(i) ? ' lo' : ' hi') : ''; return `<span class="stp${i < a.i ? ' got' : i === a.i ? ' nx' : ''}${up}${side}" style="left:${p[0].toFixed(1)}%;top:${p[1].toFixed(1)}%"><i></i><b>${n.replace(/^Strait of | Strait$|(?<=Catalina|Molokai) Channel$/g, '')}</b><small>${k} km</small></span>`; }).join('')}<span class="you" style="left:${me[0].toFixed(1)}%;top:${me[1].toFixed(1)}%"><i></i></span>`; };
const left = F => { const a = T.at(F.m); return `${a.left < .05 ? '0.1' : a.left.toFixed(1)} km to finish the ${T.LEGS[a.i][0]}`; };
const tall = matchMedia('(max-width:999px)');
const draw = () => { if ($('v-journey').hidden) return; const F = facts(), a = T.at(F.m), M = T.medals(F), W = F.W.slice(-12);
  $('j-n').innerHTML = `<strong class="num">${km1(F.m)}<small>km</small></strong><p>${left(F)}</p>${a.lap ? `<p class="lap">Lap ${a.lap + 1}</p>` : ''}`; $('j-r').innerHTML = route(F, tall.matches);
  $('j-w').innerHTML = `<div class="jw0"><strong class="num">${F.run}</strong><div><h2>${F.run === 1 ? 'week in a row' : 'weeks in a row'}</h2><p>Best run: ${C.pl(F.best, 'week')}</p></div></div><ol class="wks">${W.map((w, i) => { const now = i === W.length - 1, k = w.n >= w.need ? 'ok' : w.off ? 'off' : now ? 'now' : w.pre ? 'pre' : 'no'; return `<li class="${k}"><i style="--f:${Math.min(1, w.n / w.need) * 100}%"></i><span>${now ? 'Now' : C.dm(w.from)}</span><span class="vh0">${{ ok: 'Kept', off: 'Rest, sick or injured', now: `${w.n} of ${w.need} swims`, pre: 'Before you started', no: 'Missed' }[k]}</span></li>`; }).join('')}</ol><p class="jr">${W.at(-1).n >= W.at(-1).need ? 'This week counts.' : `${C.pl(W.at(-1).need - W.at(-1).n, 'more swim')} and this week counts.`}</p><details class="tip"><summary aria-label="More about this">i</summary><div><p>A week counts when you swim at least half of the planned sessions, or two swims without a plan. Rest days do not matter. Weeks when you log being sick or strong shoulder pain are skipped, so the run goes on.</p></div></details>`;
  $('j-m').innerHTML = `<h2>Medals <span class="num">${M.filter(x => x.got).length}/${M.length}</span></h2><ul class="mds">${M.map(medal).join('')}</ul>`; };
tall.addEventListener('change', draw);
/* after a session: what it added */
const box = $('yay'); let wait = null, raf = 0;
const show = (d, was) => { const F = facts(), l = C.st().logs[d]; if (!l?.done) return; const s = l.snap || C.ses(d) || {}, m = T.dist(l, C.ses(d)?.dist), Q = C.Q(), w = Q.weeks.find(x => d >= x.from && d <= x.to), sw = w ? w.sessions.reduce((a, x) => a + T.dist(C.st().logs[x.date], x.dist), 0) : 0, had = T.medals(was), M = T.medals(F).filter((x, i) => x.got && !had[i].got), a = T.at(F.m), b = T.at(was.m), same = a.i === b.i && a.lap === b.lap, nx = C.next(d);
  box.innerHTML = `<div class="bub" aria-hidden="true">${Array.from({ length: 16 }, (_, i) => `<i style="--x:${(i * 61) % 100}%;--s:${6 + i * 7 % 17}px;--d:${(i * .37 % 2.6).toFixed(2)}s"></i>`).join('')}</div><button id="yx" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
<p class="yt">Session done</p><h2 tabindex="-1" id="yay-h">${E(s.title || 'Swim')}</h2>${m ? `<p class="yn num" translate="no"><span id="yc">${nm(km1(m))}</span><small>km</small></p>` : ''}
<div class="yr">${w ? `<div><span>This week</span><b class="num" translate="no">${Lang.t(`${km1(sw)} km`)} / ${Lang.t(`${km1(w.dist)} km`)}</b><u><i style="--a:${Math.min(100, (sw - m) / w.dist * 100)}%;--b:${Math.min(100, sw / w.dist * 100)}%"></i></u></div>` : ''}<div><span>${T.LEGS[a.i][0]}</span><b class="num" translate="no">${Lang.t(`${a.k.toFixed(1)} km`)} / ${Lang.t(`${T.LEGS[a.i][1]} km`)}</b><u><i class="j" style="--a:${same ? b.f * 100 : 0}%;--b:${a.f * 100}%"></i></u></div></div>
${!same ? `<p class="yl">You finished the ${T.LEGS[b.i][0]}</p>` : ''}${M.length ? `<ul class="mds">${M.slice(0, 3).map(medal).join('')}</ul>` : ''}
${nx ? `<p class="yx2"><span>Next: ${nx}</span></p>` : ''}<div class="yb">${l.rpe ? '' : `<button class="go" data-ask="rpe" data-day="${d}">Rate the effort</button>`}<a href="#journey"${l.rpe ? ' class="go"' : ''}>See the journey</a></div>`;
  box.showModal(); $('yay-h').focus({ preventScroll: true }); navigator.vibrate?.(30);
  const c = $('yc'), t0 = performance.now(); cancelAnimationFrame(raf); if (c && !matchMedia('(prefers-reduced-motion:reduce)').matches) { const f = t => { const k = Math.min(1, (t - t0) / 900), v = m * (1 - (1 - k) ** 3) / 1000; c.textContent = nm(v.toFixed(1)); if (k < 1 && box.open) raf = requestAnimationFrame(f); }; raf = requestAnimationFrame(f); } else if (c) c.textContent = nm(km1(m)); };
const free = () => { if (!wait || document.querySelector('dialog[open]')) return; const [d, was] = wait; wait = null; show(d, was); };
document.addEventListener('close', () => setTimeout(free, 60), true);
box.addEventListener('click', e => { if (e.target === box || e.target.closest('#yx,a,[data-ask]')) box.close(); });
return { draw, facts, left, queue(d, was) { wait = [d, wait?.[0] === d ? wait[1] : was]; setTimeout(free, 350); }, cancel(d) { if (wait?.[0] === d) wait = null; } };
};
