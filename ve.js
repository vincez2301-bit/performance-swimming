/* Race diagram drawn on canvas. Ve.race: the path of one race, one line per 50 m. */
const Ve = (() => {
const still = matchMedia('(prefers-reduced-motion:reduce)'), { max, min } = Math;
/* the loop runs only while the canvas is on screen */
const run = (cv, draw) => { const c = cv.getContext('2d'); let W = 0, H = 0, raf = 0, seen = false, last = 0; const T0 = performance.now(), paint = t => { if (!W) return; const q = cv.width / W; c.setTransform(q, 0, 0, q, 0, 0); c.clearRect(0, 0, W, H); draw(c, W, H, (t - T0) / 1000); };
  const loop = t => { raf = 0; if (!seen || document.hidden || still.matches) return; if (t - last > 24) { last = t; paint(t); } raf = requestAnimationFrame(loop); }, go = () => { if (still.matches) paint(T0 + 1300); else if (seen && !raf) raf = requestAnimationFrame(loop); };
  new ResizeObserver(() => { W = cv.clientWidth; H = cv.clientHeight; const q = min(2, devicePixelRatio || 1); cv.width = W * q | 0; cv.height = H * q | 0; paint(still.matches ? T0 + 1300 : performance.now()); }).observe(cv);
  new IntersectionObserver(e => { seen = e[e.length - 1].isIntersecting; if (seen) go(); }).observe(cv); document.addEventListener('visibilitychange', go); still.addEventListener('change', go); return () => paint(performance.now()); };
/* race: one lane per 50 m; thick bars mark start, turns and finish */
const race = (cv, get) => run(cv, (c, W, H, t) => { const D = get(), n = D / 50, m = max(14, W * .03), A = m, B = W - m, len = B - A, lh = H / n, T = D / 50 * 5.2 + 1.6, d = min(D, (t % T) / 5.2 * 50), px = s => { const l = min(n - 1, Math.floor(s / 50)), q = s - l * 50; return [l % 2 ? B - q / 50 * len : A + q / 50 * len, lh * (l + .5)]; };
  const seg = (a, b, col, wd) => { for (let l = Math.floor(a / 50); l <= Math.floor((b - .01) / 50); l++) { const s = max(a, l * 50), e = min(b, l * 50 + 50) - .001, p = px(s), r = px(e); c.strokeStyle = col; c.lineWidth = wd; c.lineCap = 'butt'; c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(r[0], p[1]); c.stroke(); } };
  const P = [[0, 15, 1]]; for (let l = 0; l < n; l++) { P.push([l * 50 + 15, l * 50 + 45, 0]); if (l < n - 1) P.push([l * 50 + 45, l * 50 + 65, 1]); } P.push([D - 5, D, 1]);
  for (const [a, b, g] of P) seg(a, b, g ? '#ffffff' : '#ffffff80', g ? 9 : 1);
  const e = min(d, D - .01), [x, y] = px(e), back = Math.floor(e / 50) % 2 ? 1 : -1, tail = min(e % 50, 8) / 50 * len, g = c.createLinearGradient(x, 0, x + back * tail, 0);
  g.addColorStop(0, '#e5343d'); g.addColorStop(1, '#e5343d00'); c.strokeStyle = g; c.lineWidth = 9; c.beginPath(); c.moveTo(x, y); c.lineTo(x + back * tail, y); c.stroke(); c.fillStyle = '#e5343d'; c.fillRect(x - 1.5, y - 15, 3, 30); });
return { race };
})();
