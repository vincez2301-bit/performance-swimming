/* Poolside: one set at a time in very large type, with a send-off clock.
   Tap at the wall to record a rep; reps of the main set are checked against the target. */
const Pool = C => {
const { S, E } = C, $ = i => document.getElementById(i), box = $('pool'), KEY = 'boi.pool';
let hold = 0, tapped = false, late = 0, eased = 0, fitv = 0;
let s, L, i, times, t0, k, touched, run, timer, ac, lock, beeped, sound = true, rpe = 0;
const f1 = x => S.fmt(Math.max(0, x), 1).replace(' s', ''), f0 = x => { x = Math.max(0, Math.ceil(x)); return (x / 60 | 0) + ':' + String(x % 60).padStart(2, '0'); };
const beep = (hz, len) => { if (!sound || !ac) return; const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = hz; o.connect(g); g.connect(ac.destination); g.gain.setValueAtTime(.35, ac.currentTime); g.gain.exponentialRampToValueAtTime(.001, ac.currentTime + len); o.start(); o.stop(ac.currentTime + len); };
const awake = async on => { try { if (on) lock = await navigator.wakeLock?.request('screen'); else { await lock?.release(); lock = null; } } catch {} };
const keep = () => { try { sessionStorage.setItem(KEY, JSON.stringify({ d: s.date, i, times })); } catch {} };
/* a rep counts as on target within half a second per 100 m, never less than 0.3 s */
const judged = x => x.tgt > 0 && x.d > 0 && !x.td, good = (x, t) => t <= x.tgt + Math.max(.3, x.d / 200);
const score = () => { let h = 0, n = 0; L.forEach((x, j) => { if (judged(x)) (times[j] || []).forEach(t => { if (t > 0) { n++; if (good(x, t)) h++; } }); }); return [h, n]; };

const stop = () => { clearInterval(timer); timer = 0; run = false; };
const load = j => { stop(); hold = 0; i = j; k = 0; touched = null; beeped = -1; if (i >= L.length) return done(); if (i < L.length) keep(); draw(); };
const draw = () => { const x = L[i], T = times[i] || [];
  box.innerHTML = `<div class="ph0"><button data-a="close" aria-label="Close poolside view"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button><p>Set ${i + 1} of ${L.length}</p><button data-a="sound" aria-pressed="${sound}">${sound ? 'Sound on' : 'Sound off'}</button></div>
<div class="pb0" aria-hidden="true">${L.map((y, j) => `<i class="${j < i ? 'on' : j === i ? 'at' : ''}" style="--m:${Math.max(60, y.n * y.d)}"></i>`).join('')}</div>
<div class="pm"><p class="pk">${E(x.k)}</p><h2 translate="no">${x.n > 1 ? x.n + ' × ' : ''}${x.d ? x.d + '<small>m</small>' : '20 s'}</h2><p class="px">${E(x.txt)}</p>
<div class="pc"><b id="pt" translate="no">0:00</b><span id="ps"></span></div>
<dl>${x.tgt ? `<div><dt>${x.td ? `first ${x.td} m` : 'target per rep'}</dt><dd translate="no">${f1(x.tgt)}</dd></div>` : ''}${x.int ? `<div><dt>${x.n > 1 ? 'leave every' : 'total with rest'}</dt><dd translate="no" id="pi">${f0(x.int)}</dd></div>` : ''}<div><dt>rep</dt><dd translate="no"><span id="pr">${Math.min(k + 1, x.n)}</span>/${x.n}</dd></div></dl>
${x.int && x.n > 1 ? '<div class="pe"><button data-a="less" aria-label="5 seconds less on the send-off">−5 s</button><span>send-off</span><button data-a="more" aria-label="5 seconds more on the send-off">+5 s</button></div>' : ''}
<div class="pt0" id="pl" translate="no">${T.map(t => chip(x, t)).join('')}</div></div>
<div class="pf0"><button data-a="prev" ${i ? '' : 'disabled'}>Back</button><button data-a="main" id="pg">Go</button><button data-a="next">${i === L.length - 1 ? 'End' : 'Next'}</button></div>`; tick(); };
const chip = (x, t) => t > 0 ? `<i class="${judged(x) ? good(x, t) ? 'ok' : 'no' : ''}">${f1(t)}</i>` : '';
const ease = v => { const x = L[i], o = x.int; if (v < 0 && o + v < (x.fit ? x.fit.sw0 * x.fit.k + x.fit.min : 15)) return; L.forEach((y, j) => { if (j >= i && y.txt === x.txt && y.d === x.d && y.int) y.int += v; }); eased += v; $('pi').textContent = f0(x.int); tick(); };
const go = () => { hold = 0; t0 = Date.now(); touched = null; run = true; beeped = -1; beep(1320, .5); $('pr').textContent = Math.min(k + 1, L[i].n); if (!timer) timer = setInterval(tick, 100); tick(); };
const wall = () => { const x = L[i], t = (Date.now() - t0) / 1000; if (t < 3) return; tapped = true; touched = t; if (x.int && t > x.int - 5) { late++; hold = t + 15; } const T = times[i] ||= []; T[k] = Math.round(t * 10) / 10; $('pl').innerHTML = Array.from(T, t => chip(x, t)).join(''); keep(); if (!x.int) { run = false; k++; if (k >= x.n) return load(i + 1); } tick(); };
const tick = () => { const x = L[i]; if (!x || !$('pt')) return; const t = (Date.now() - t0) / 1000, B = $('pg'), m = (a, b, c) => { $('pt').textContent = a; if ($('ps').dataset.v !== b) { $('ps').dataset.v = b; $('ps').textContent = b; } if (B.dataset.v !== c) { B.dataset.v = c; B.textContent = c; } };
  box.classList.toggle('rest', !!(run && touched)); if (!run) return m(touched ? f1(touched) : '0:00', touched ? 'Rest, then go again' : 'Ready when you are', touched ? 'Next rep' : 'Go');
  if (x.int) { const I = Math.max(x.int, hold), left = I - t, c = Math.ceil(left); if (c <= 3 && c >= 1 && c !== beeped) { beeped = c; beep(880, .12); }
    /* still swimming when the next start is due: wait for the touch, then give 15 s. Without taps the clock just runs on. */
    if (left <= 0 && tapped && !touched && t < x.int + 60) return m(f1(t), 'Finish the rep, then rest 15 s', 'At the wall');
    if (left <= 0) { const nx = Math.max(1, Math.floor(t / I)); hold = 0; k += nx; if (k >= x.n) { beep(660, .6); return load(i + 1); } t0 += nx * I * 1000; touched = null; beeped = -1; beep(1320, .5); $('pr').textContent = k + 1; return tick(); }
    return touched ? m(f0(left), k + 1 >= x.n ? 'to the next set' : 'to the next start', 'Resting') : m(f1(t), 'Tap when you touch the wall', 'At the wall'); }
  m(f1(t), 'Tap when you touch the wall', 'At the wall'); };
const done = () => { const [h, n] = score(); rpe = 0; fitv = late > 3 ? 3 : late || eased > 0 ? 2 : tapped ? 1 : 0; try { sessionStorage.removeItem(KEY); } catch {}
  box.classList.remove('rest'); box.innerHTML = `<div class="ph0"><button data-a="close" aria-label="Close poolside view"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button><p>Session done</p><span></span></div><div class="pm"><p class="pk">${n ? 'Reps on target' : 'Distance swum'}</p><h2 translate="no">${n ? `${h}/${n}` : (s.dist / 1000).toFixed(1) + '<small>km</small>'}</h2>${n ? `<p class="px">${h / n >= .8 ? 'The pace held. Keep this target next time.' : h / n >= .5 ? 'Close. Next time, start the first reps a little easier.' : 'The target was too fast today. Hold your technique first, then the pace.'}</p>` : ''}<p class="pk" id="prl">How hard was it? 1 is very easy, 10 is all out.</p><div class="p10" role="group" aria-labelledby="prl">${Array.from({ length: 10 }, (_, j) => `<button data-r="${j + 1}" aria-pressed="false">${j + 1}</button>`).join('')}</div>${s.c ? `<p class="pk" id="pfl">Did you keep the send-offs?</p><div class="p3" role="group" aria-labelledby="pfl">${['Kept them all', 'Missed some', 'Missed most'].map((t, j) => `<button data-f="${j + 1}" aria-pressed="${fitv === j + 1}">${t}</button>`).join('')}</div>` : ''}</div><div class="pf0"><button data-a="back">Back to sets</button><button data-a="save">Save session</button></div>`; };
const close = () => { stop(); awake(false); if (box.open) box.close(); };
box.addEventListener('close', () => { stop(); awake(false); });
box.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.r) { rpe = +b.dataset.r; box.querySelectorAll('[data-r]').forEach(x => x.setAttribute('aria-pressed', x === b)); return; }
  if (b.dataset.f) { fitv = +b.dataset.f; box.querySelectorAll('[data-f]').forEach(x => x.setAttribute('aria-pressed', x === b)); return; }
  const a = b.dataset.a; if (a === 'more' || a === 'less') ease(a === 'more' ? 5 : -5); else if (a === 'close') close(); else if (a === 'sound') { sound = !sound; b.setAttribute('aria-pressed', sound); b.textContent = sound ? 'Sound on' : 'Sound off'; } else if (a === 'prev') load(i - 1); else if (a === 'next') load(i + 1); else if (a === 'back') load(L.length - 1);
  else if (a === 'save') { const [h, n] = score(), date = s.date; close(); C.save(date, { ...(rpe ? { rpe: String(rpe) } : {}), ...(n ? { hit: [h, n] } : {}), ...(s.c && fitv ? { fit: fitv, fc: s.c } : {}) }); }
  else if (a === 'main') { try { ac ||= new (window.AudioContext || window.webkitAudioContext)(); ac.resume?.(); } catch {} if (!run) go(); else if (!touched) wall(); } });
document.addEventListener('visibilitychange', () => { if (box.open && !document.hidden) awake(true); });
return { open(x) { s = x; late = eased = hold = 0; tapped = false; L = s.blocks.flatMap(b => b.items.map(y => ({ ...y, k: b.k }))); times = []; let j = 0; try { const o = JSON.parse(sessionStorage.getItem(KEY)); if (o?.d === s.date && o.i < L.length && Array.isArray(o.times)) { j = o.i; times = o.times.map(a => Array.isArray(a) ? a.map(Number) : []); } } catch {} box.showModal(); awake(true); load(j); } };
};
