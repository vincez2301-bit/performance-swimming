/* Fit a session to the swimmer: pace and send-off of the main set, for one session or from now on. */
const Tune = C => {
const { S, E } = C, box = document.getElementById('tune'); let s, x, f, sw, int, from;
const step = () => { const d = x.td || x.d; return d <= 25 ? .5 : d <= 100 ? 1 : 2; }, base = k => f.gap == null ? f.base : Math.ceil((f.sw0 * k + f.gap) / 5) * 5;
const t1 = v => S.fmt(v, step() < 1 || v < 60 ? 1 : 0), kNow = () => sw / f.sw0;
const paint = () => { const lo = f.sw0 * .85, hi = f.sw0 * 1.35, std = base(1), q = id => box.querySelector(id);
  sw = Math.max(lo, Math.min(hi, sw)); int = Math.max(Math.ceil((sw + f.min) / 5) * 5, Math.min(base(kNow()) + 90 * f.sc, int));
  q('#tn-s').textContent = t1(sw); q('#tn-i').textContent = S.fmt(int);
  q('#tn-r').textContent = `About ${Math.round(int - sw)} s ${x.td ? 'for the easy 25 m and rest' : 'rest'}`; q('#tn-d').textContent = `Standard plan: ${t1(f.sw0)}, leave every ${S.fmt(std)}`; };
const row = (l, id, k) => `<div class="tnr"><span id="${id}l">${l}</span><div role="group" aria-labelledby="${id}l"><button data-s="${k},-1" aria-label="Less">−</button><output id="${id}" translate="no"></output><button data-s="${k},1" aria-label="More">+</button></div></div>`;
const close = () => { box.close(); };
box.addEventListener('click', e => { if (e.target === box) return close(); const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.s) { const [k, v] = b.dataset.s.split(','); if (k === 'sw') sw += v * step(); else int += v * 5; return paint(); }
  const a = b.dataset.t; if (a === 'x') return close(); const k = Math.round(kNow() * 1000) / 1000, F = { c: f.c, k: Math.abs(k - 1) < .004 ? 1 : k, r: Math.round((int - base(kNow())) / f.sc * 10) / 10 }; close(); C.save(s, a === 'std' ? null : F, a === 'all'); });
box.addEventListener('close', () => from?.isConnected && from.focus({ preventScroll: true }));
return { open(y, b) { s = y; from = b; x = s.blocks.find(b => /^Main set/.test(b.k))?.items.find(i => i.fit); if (!x) return; f = x.fit; sw = f.sw0 * f.k; int = x.int; const d = x.td || x.d;
  box.innerHTML = `<div class="tnh"><h2 id="tn-h">Make it fit you</h2><button data-t="x" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div><p class="tnx"><b class="num" translate="no">${x.n > 1 ? x.n + ' × ' : ''}${d} m</b> <span>${E(x.txt)}</span></p>${row(`Swim each ${d} m in`, 'tn-s', 'sw')}${row('Leave every', 'tn-i', 'int')}<p id="tn-r" role="status"></p><p id="tn-d" class="s"></p><div class="tnb"><button class="go" data-t="all">From now on</button><button data-t="one">Only this session</button><button data-t="std">Standard paces</button></div><p class="s">After each swim, say if you kept the send-offs. The plan then gives you more or less rest.</p>`; paint(); box.showModal(); } };
};
