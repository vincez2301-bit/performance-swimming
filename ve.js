/* Hồ bơi nhìn từ trên: người bơi vẽ bằng canvas, tay chân chuyển động theo đúng kỹ thuật từng kiểu.
   Ve.lanes: bốn làn, bốn kiểu bơi. Ve.one: một người bơi ngang. Ve.race: đường bơi của một lượt đua. */
const Ve = (() => {
const still = matchMedia('(prefers-reduced-motion:reduce)'), TAU = Math.PI * 2, { sin, cos, abs, max, min, PI } = Math;
const mix = (a, b, t) => a + (b - a) * t, ez = t => t * t * (3 - 2 * t), cl = t => max(0, min(1, t));
/* một đoạn chi thon dần giữa hai khớp */
const limb = (c, x1, y1, r1, x2, y2, r2) => { const a = Math.atan2(y2 - y1, x2 - x1); c.beginPath(); c.arc(x1, y1, r1, a + PI / 2, a - PI / 2); c.arc(x2, y2, r2, a - PI / 2, a + PI / 2); c.closePath(); c.fill(); };
/* tư thế theo pha t (0..1). Đầu ở phía trên, vai ở y=-34, hông y=24. Trả về khuỷu, bàn tay, gối, bàn chân từng bên */
const keys = (K, t) => { t = (t % 1 + 1) % 1; let i = K.findIndex(k => k[0] > t); if (i < 0) i = K.length; const a = K[i - 1], b = K[i] || [1, ...K[0].slice(1)], u = ez((t - a[0]) / (b[0] - a[0])); return a.slice(1).map((v, j) => mix(v, b[j + 1], u)); };
const POSE = {
  free: t => { const arm = u => { const a = u * TAU, over = sin(a) < 0; return { e: [17 + 8 * abs(sin(a)) * (over ? 1.25 : .5), -36 - 23 * cos(a)], h: [14 + (over ? 9 : -7) * abs(sin(a)), -38 - 50 * cos(a)], over }; };
    const k = s => { const y = sin(t * TAU * 3 + (s > 0 ? 0 : PI)); return { k: [7.5, 54 + y], f: [6 + y, 84 + 2 * y] }; }; return { L: { ...arm(t), ...k(-1) }, R: { ...arm(t + .5), ...k(1) }, roll: sin(t * TAU) }; },
  back: t => { const p = POSE.free(-t); p.face = 1; return p; },
  /* khuỷu x,y | tay x,y | gối x,y | chân x,y */
  breast: t => { const v = keys([[0, 10, -60, 4, -86, 7, 54, 5, 86], [.34, 10, -60, 4, -86, 7, 54, 5, 86], [.52, 25, -58, 33, -76, 8, 53, 6, 82], [.64, 27, -40, 13, -52, 14, 47, 9, 64], [.76, 14, -52, 5, -70, 17, 46, 25, 63], [.88, 10, -60, 4, -86, 16, 52, 25, 76]], t), s = { e: [v[0], v[1]], h: [v[2], v[3]], k: [v[4], v[5]], f: [v[6], v[7]], over: false }; return { L: s, R: s, roll: 0 }; },
  fly: t => { const v = keys([[0, 14, -58, 12, -84], [.2, 24, -52, 26, -72], [.38, 21, -26, 8, -16], [.52, 20, -14, 19, 10], [.66, 37, -26, 58, -16], [.8, 40, -44, 64, -50], [.92, 24, -58, 30, -82]], t), y = sin(t * TAU * 2), s = { e: [v[0], v[1]], h: [v[2], v[3]], k: [6, 54 + y * 2], f: [5, 84 + y * 4], over: t % 1 > .5 }; return { L: s, R: s, roll: 0, up: max(0, sin((t - .3) * TAU)) }; } };
const body = (c, p, shade) => {
  const skin = shade || (() => { const g = c.createLinearGradient(-26, 0, 26, 0); g.addColorStop(0, '#f2c39c'); g.addColorStop(.45, '#d99a6c'); g.addColorStop(1, '#a96a45'); return g; })(), F = f => { c.fillStyle = shade || f; };
  const arm = (s, a) => { F(s < 0 ? '#e8b189' : '#c07f56'); const sx = 17 * s, ex = a.e[0] * s, hx = a.h[0] * s; limb(c, sx, -33, 6.4, ex, a.e[1], 4.4); limb(c, ex, a.e[1], 4.6, hx, a.h[1], 2.9); const d = Math.atan2(a.h[1] - a.e[1], hx - ex); limb(c, hx, a.h[1], 3.2, hx + 6 * cos(d), a.h[1] + 6 * sin(d), 2); };
  const leg = (s, a) => { F(s < 0 ? '#e3aa80' : '#b97a52'); const kx = a.k[0] * s, fx = a.f[0] * s; limb(c, kx * .96, a.k[1] - 8, 6, kx, a.k[1], 5); limb(c, kx, a.k[1], 5.2, fx, a.f[1], 2.9); const d = Math.atan2(a.f[1] - a.k[1], fx - kx); limb(c, fx, a.f[1], 3, fx + 9 * cos(d), a.f[1] + 9 * sin(d), 2); F('#0b2733'); limb(c, 7.5 * s, 25, 9.6, kx * .96, a.k[1] - 10, 6.6); };
  leg(-1, p.L); leg(1, p.R);
  if (!shade) c.globalAlpha *= .72; for (const [s, a] of [[-1, p.L], [1, p.R]]) if (!a.over) arm(s, a); if (!shade) c.globalAlpha /= .72;
  c.save(); c.transform(1 - .1 * abs(p.roll), 0, 0, 1, p.roll * 1.6, 0);
  c.beginPath(); c.moveTo(0, -47); c.bezierCurveTo(9, -45, 21, -42, 23, -33); c.bezierCurveTo(23, -18, 15, -4, 15, 12); c.bezierCurveTo(16, 20, 17, 26, 15, 32); c.lineTo(-15, 32); c.bezierCurveTo(-17, 26, -16, 20, -15, 12); c.bezierCurveTo(-15, -4, -23, -18, -23, -33); c.bezierCurveTo(-21, -42, -9, -45, 0, -47); c.fillStyle = skin; c.fill();
  F('#0b2733'); c.beginPath(); c.moveTo(-15.3, 13); c.quadraticCurveTo(0, 17, 15.3, 13); c.bezierCurveTo(17, 22, 18, 28, 16, 35); c.lineTo(-16, 35); c.bezierCurveTo(-18, 28, -17, 22, -15.3, 13); c.fill();
  if (!shade) { c.lineCap = 'round'; if (p.face) { c.strokeStyle = '#8a5030aa'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(-14, -25); c.quadraticCurveTo(-6, -19, 0, -24); c.quadraticCurveTo(6, -19, 14, -25); c.moveTo(0, -22); c.lineTo(0, 6); c.stroke(); } else { c.strokeStyle = '#8a503099'; c.lineWidth = 1.7; c.beginPath(); c.moveTo(0, -38); c.quadraticCurveTo(1.6, -10, 0, 11); c.stroke(); c.lineWidth = 1.2; c.beginPath(); c.moveTo(-13, -34); c.quadraticCurveTo(-5, -26, -8, -17); c.moveTo(13, -34); c.quadraticCurveTo(5, -26, 8, -17); c.stroke(); } }
  c.restore();
  F('#d99a6c'); limb(c, 0, -44, 5.4, 0, -50, 5.4); const hy = -58 - (p.up || 0) * 2;
  if (p.face) { F('#e2a67c'); c.beginPath(); c.ellipse(0, hy, 8, 10, 0, 0, TAU); c.fill(); F('#ff5a3c'); c.beginPath(); c.ellipse(0, hy - 3.5, 8.4, 7.4, 0, PI, TAU); c.fill(); if (!shade) { c.fillStyle = '#0b2733'; for (const s of [-1, 1]) { c.beginPath(); c.ellipse(3.3 * s, hy - 1, 2.6, 1.8, 0, 0, TAU); c.fill(); } } }
  else { F('#ff5a3c'); c.beginPath(); c.ellipse(0, hy, 8.4, 10.6, 0, 0, TAU); c.fill(); if (!shade) { c.fillStyle = '#ffffff59'; c.beginPath(); c.ellipse(-3, hy - 3, 2.2, 5, .35, 0, TAU); c.fill(); } }
  for (const [s, a] of [[-1, p.L], [1, p.R]]) if (a.over) arm(s, a);
};
/* bọt và gợn nước sau lưng */
const rnd = i => { const x = sin(i * 127.1) * 43758.5; return x - Math.floor(x); };
const wake = (c, t, k) => { c.strokeStyle = '#ffffff'; c.lineCap = 'round';
  for (let i = 0; i < 4; i++) { const u = (t * .5 + i / 4) % 1; c.globalAlpha = .34 * (1 - u) * min(1, u * 5); c.lineWidth = 1.4; for (const s of [-1, 1]) { c.beginPath(); c.moveTo(s * (12 + u * 10), -66 + u * 60); c.quadraticCurveTo(s * (30 + u * 26), -40 + u * 90, s * (34 + u * 34), 6 + u * 130); c.stroke(); } }
  c.fillStyle = '#fff'; for (let i = 0; i < 46; i++) { const u = (t * (.5 + rnd(i) * .3) + rnd(i + 9)) % 1; c.globalAlpha = .85 * (1 - u) * k; c.beginPath(); c.arc((rnd(i + 40) - .5) * (16 + 46 * u), 82 + u * 74, (1 - u * .5) * (1.2 + 3 * rnd(i + 70)), 0, TAU); c.fill(); } c.globalAlpha = 1; };
const swimmer = (c, st, x, y, k, rot, t, sh = 1) => { const p = POSE[st](t), at = (dx, dy, f) => { c.save(); c.translate(x + dx, y + dy); c.rotate(rot); c.scale(k, k); f(); c.restore(); };
  if (sh) at(26 * k * sh, 34 * k * sh, () => { c.globalAlpha = .26; body(c, p, '#02475c'); }); at(0, 0, () => wake(c, t, st === 'breast' ? .55 : 1)); at(0, 0, () => body(c, p));
  /* nước bắn chỗ tay vào nước */
  at(0, 0, () => { c.fillStyle = '#fff'; for (const [s, a] of [[-1, p.L], [1, p.R]]) if (a.h[1] < -74 && st !== 'breast') for (let i = 0; i < 9; i++) { c.globalAlpha = .7 * rnd(i + 5); c.beginPath(); c.arc(a.h[0] * s + (rnd(i) - .5) * 20, a.h[1] - 5 + (rnd(i + 20) - .5) * 13, 1 + 1.8 * rnd(i + 3), 0, TAU); c.fill(); } c.globalAlpha = 1; }); };
/* dây phao: các phao tròn cạnh có sáng tối, hai đầu đỏ */
const rope = (c, x1, y1, x2, y2, w, off = 0, red = 0) => { const L = Math.hypot(x2 - x1, y2 - y1), n = L / w, a = Math.atan2(y2 - y1, x2 - x1); c.save(); c.translate(x1, y1); c.rotate(a);
  c.fillStyle = '#02475c3d'; c.fillRect(0, w * 1.5, L, w * .8);
  for (let i = -1; i < n; i++) { const X = (i + off % 1) * w, j = i - Math.floor(off), r = red ? (X < red || X > L - red) : ((j % 10 + 10) % 10 < 5); c.fillStyle = r ? '#f0452b' : '#ffffff'; c.beginPath(); c.roundRect(X + .6, -w * .5, w - 1.2, w, w * .28); c.fill(); c.fillStyle = r ? '#a82312' : '#b4d9e2'; c.fillRect(X + .9, w * .16, w - 1.8, w * .26); } c.restore(); };
/* vòng lặp chỉ chạy khi canvas nằm trong màn hình */
const run = (cv, draw) => { const c = cv.getContext('2d'); let W = 0, H = 0, raf = 0, seen = false, last = 0; const T0 = performance.now(), paint = t => { if (!W) return; const q = cv.width / W; c.setTransform(q, 0, 0, q, 0, 0); c.clearRect(0, 0, W, H); draw(c, W, H, (t - T0) / 1000); };
  const loop = t => { raf = 0; if (!seen || document.hidden || still.matches) return; if (t - last > 24) { last = t; paint(t); } raf = requestAnimationFrame(loop); }, go = () => { if (still.matches) paint(T0 + 1300); else if (seen && !raf) raf = requestAnimationFrame(loop); };
  new ResizeObserver(() => { W = cv.clientWidth; H = cv.clientHeight; const q = min(2, devicePixelRatio || 1); cv.width = W * q | 0; cv.height = H * q | 0; paint(still.matches ? T0 + 1300 : performance.now()); }).observe(cv);
  new IntersectionObserver(e => { seen = e[e.length - 1].isIntersecting; if (seen) go(); }).observe(cv); document.addEventListener('visibilitychange', go); still.addEventListener('change', go); return () => paint(performance.now()); };
const SP = { free: .62, back: .55, breast: .5, fly: .6 };
const lanes = (cv, ids) => { let hot = -1; const y0 = [.46, .6, .5, .62], redraw = run(cv, (c, W, H, t) => { const n = ids.length, v = W < 700, cols = v ? 2 : n, rows = n / cols, w = W / cols, h = H / rows, k = min(w / 168, h / 300);
    c.fillStyle = '#04566d'; c.globalAlpha = .5; for (let i = 0; i < cols; i++) { const x = w * (i + .5), b = max(8, w * .07); c.fillRect(x - b / 2, 0, b, H); } c.globalAlpha = 1;
    ids.forEach((id, i) => { const x = w * (i % cols + .5), Y = h * Math.floor(i / cols); c.save(); c.beginPath(); c.rect(0, Y, W, h); c.clip(); swimmer(c, id, x + sin(t * .7 + i) * 3, Y + h * (v ? .42 : y0[i] - .06) + sin(t * .45 + i * 2) * h * .035, k, 0, t * SP[id] * (hot === i ? 1.5 : 1) + i * .23); c.restore(); });
    const fl = max(9, min(14, W / 90)); for (let i = 1; i < cols; i++) rope(c, w * i, 0, w * i, H, fl, t * 1.6); if (rows > 1) { c.fillStyle = '#ffffff'; c.fillRect(0, h - 1, W, 2); } }); return i => { hot = i; redraw(); }; };
const one = (cv, get) => run(cv, (c, W, H, t) => { const k = min(H / 165, W / 330), u = W < 700 ? .66 : .72; swimmer(c, get(), W * u + sin(t * .5) * W * .015, H * .5, k, PI / 2, t * SP[get()], .8); });
/* lượt đua: mỗi 50 m một làn; vàng là đoạn xuất phát, quay vòng, về đích */
const race = (cv, get) => run(cv, (c, W, H, t) => { const D = get(), n = D / 50, m = max(14, W * .03), A = m, B = W - m, len = B - A, lh = H / n, T = D / 50 * 5.2 + 1.6, d = min(D, (t % T) / 5.2 * 50), px = s => { const l = min(n - 1, Math.floor(s / 50)), q = s - l * 50; return [l % 2 ? B - q / 50 * len : A + q / 50 * len, lh * (l + .5)]; };
  const fast = s => s < 15 || s > D - 5 || (() => { const q = s % 50, l = Math.floor(s / 50); return (l > 0 && q < 15) || (l < n - 1 && q > 45); })();
  const seg = (a, b, col, wd) => { for (let l = Math.floor(a / 50); l <= Math.floor((b - .01) / 50); l++) { const s = max(a, l * 50), e = min(b, l * 50 + 50) - .001, p = px(s), r = px(e); c.strokeStyle = col; c.lineWidth = wd; c.lineCap = 'butt'; c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(r[0], p[1]); c.stroke(); } };
  const wd = min(lh * .5, 64), P = [[0, 15, 1]]; for (let l = 0; l < n; l++) { P.push([l * 50 + 15, l * 50 + 45, 0]); if (l < n - 1) P.push([l * 50 + 45, l * 50 + 65, 1]); } P.push([D - 5, D, 1]);
  for (const [a, b, g] of P) seg(a, b, g ? '#ffd23f' : '#ffffff38', wd);
  for (let i = 0; i <= n; i++) { const y = i === 0 ? 5 : i === n ? H - 9 : lh * i; rope(c, A, y, B, y, max(6, min(10, W / 130)), 0, len * .1); }
  const [x, y] = px(min(d, D - .01)), left = Math.floor(min(d, D - .01) / 50) % 2; swimmer(c, 'free', x, y, min(lh / 105, W / 620, 1.15), left ? -PI / 2 : PI / 2, d >= D ? .25 : t * (fast(d) ? 1.1 : .8), .4); });
return { lanes, one, race };
})();
