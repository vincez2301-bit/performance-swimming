/* One screen per page: tabs switch panels, long rows of cards slide sideways.
   data-p = tab on computers, data-m = tab on phones (same as data-p when missing), * = always shown. */
const Page = after => {
const $ = i => document.getElementById(i), pc = matchMedia('(min-width:1000px)'), on = {}, key = e => pc.matches ? e.dataset.p : e.dataset.m || e.dataset.p;
const live = s => [...s.querySelectorAll('[data-p]')].filter(e => !e.hidden && !e.parentElement.closest('[hidden]'));
const tabs = v => { const s = $('v-' + v), bar = [...(s?.querySelectorAll('.tabs') || [])].find(b => !b.parentElement.closest('[hidden]')); if (!bar || s.hidden) return; const P = live(s), N = [...new Set(P.map(key))].filter(k => k !== '*'); if (!N.includes(on[v])) on[v] = N[0];
  P.forEach(e => e.classList.toggle('off', key(e) !== '*' && key(e) !== on[v])); s.dataset.tab = on[v] || '';
  const f = bar.contains(document.activeElement), bad = new Set(P.filter(e => e.querySelector('[aria-invalid]')).map(key)); bar.hidden = N.length < 2;
  bar.innerHTML = N.map(k => `<button data-tab="${k}" aria-pressed="${k === on[v]}"${bad.has(k) ? ' class="bad"' : ''}>${k}</button>`).join('');
  const b = bar.querySelector('[aria-pressed=true]'); if (b) { if (f) b.focus({ preventScroll: true }); requestAnimationFrame(() => { bar.scrollLeft = b.offsetLeft - (bar.clientWidth - b.offsetWidth) / 2; }); } cars(s); };
const show = (v, k) => { on[v] = k; tabs(v); const b = $('v-' + v).querySelector('.body'); if (b) b.scrollTop = 0; $('sess').scrollTop = 0; after(v, on[v]); };
/* open the tab that holds a field, for example one with a mistake */
const reveal = e => { const p = e.closest('[data-p]'), s = e.closest('section'); if (p && s && key(p) !== '*') show(s.id.slice(2), key(p)); };
const next = v => { const N = [...$('v-' + v).querySelectorAll('.tabs button')].map(b => b.dataset.tab), i = N.indexOf(on[v]); if (i < N.length - 1) show(v, N[i + 1]); return i < N.length - 2; };
/* sliding rows */
const pos = c => { const a = c.children[0], w = a ? a.offsetWidth + parseFloat(getComputedStyle(c).columnGap || 0) : 1; return { w, i: Math.round(c.scrollLeft / w), n: Math.ceil(c.children.length / (+getComputedStyle(c).getPropertyValue('--k') || 1)), per: Math.max(1, Math.round(c.clientWidth / w)) }; };
const mark = c => { const n = c.nextElementSibling; if (!n?.classList.contains('cn')) return; const { i, n: t, per } = pos(c), end = Math.max(0, t - per); n.hidden = !end; if (!end) return;
  if (n.dataset.t !== t + '/' + per) { n.dataset.t = t + '/' + per; n.innerHTML = `<button data-go="-1" aria-label="Previous"><svg viewBox="0 0 18 18" aria-hidden="true"><path d="M11 3 5 9l6 6"/></svg></button><span aria-hidden="true">${end > 14 ? '<b class="num"></b>' : '<i></i>'.repeat(end + 1)}</span><button data-go="1" aria-label="Next"><svg viewBox="0 0 18 18" aria-hidden="true"><path d="m7 3 6 6-6 6"/></svg></button>`; }
  const nb = n.children[1].querySelector('b'); if (nb) nb.textContent = `${Math.ceil(Math.min(i, end) / per) + 1}/${Math.ceil(end / per) + 1}`; else [...n.children[1].children].forEach((d, k) => d.className = k === Math.min(i, end) ? 'on' : ''); n.children[0].disabled = i <= 0; n.children[2].disabled = i >= end; };
const cars = (r = document) => r.querySelectorAll('.car').forEach(c => { if (c.offsetWidth) mark(c); });
const to = (c, i) => c.scrollTo({ left: pos(c).w * i, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'instant' : 'smooth' });
document.addEventListener('scroll', e => { if (e.target.classList?.contains('car')) mark(e.target); }, { capture: true, passive: true });
document.addEventListener('click', e => { const g = e.target.closest('.cn button'), t = e.target.closest('.tabs button'), l = e.target.closest('a[data-open]');
  if (g) { const c = g.closest('.cn').previousElementSibling; to(c, pos(c).i + +g.dataset.go * (c.id === 'slib' ? pos(c).per : 1)); } if (t) show(t.closest('section').id.slice(2), t.dataset.tab); if (l) { const v = l.hash.slice(1); on[v] = l.dataset.open; if (!$('v-' + v).hidden) show(v, on[v]); } });
pc.addEventListener('change', () => document.querySelectorAll('main>section:not([hidden])').forEach(s => { tabs(s.id.slice(2)); after(s.id.slice(2), on[s.id.slice(2)]); }));
addEventListener('resize', () => cars());
/* notes float over the page, inside the window */
document.addEventListener('toggle', e => { const t = e.target; if (!t.open || !t.classList?.contains('tip') || !pc.matches) return; const b = t.lastElementChild, r = t.getBoundingClientRect(); b.style.left = Math.max(12, Math.min(r.left - 10, innerWidth - b.offsetWidth - 16)) + 'px'; b.style.top = Math.min(r.bottom + 10, innerHeight - b.offsetHeight - 16) + 'px'; }, true);
return { tabs, show, reveal, next, cars, to, tab: v => on[v], set: (v, k) => { on[v] = k; } };
};
