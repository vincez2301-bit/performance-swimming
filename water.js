/* Mặt nước hồ bơi nhìn từ trên xuống: gạch đáy, vạch làn, dây phao và ánh nước. Chỉ chạy khi đang thấy trên màn hình. */
{
const cv = document.getElementById('sea'), gl = cv.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' });
if (gl) {
const FS = `precision highp float;
uniform vec2 R; uniform float T, N, S, O; uniform vec3 P[4];
vec2 h2(vec2 p){ vec3 q = fract(vec3(p.xyx) * vec3(.1031,.1030,.0973)); q += dot(q, q.yzx + 33.33); return fract((q.xx + q.yz) * q.zy); }
float cell(vec2 p, float t){ vec2 i = floor(p), f = fract(p); float a = 8., b = 8.;
  for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++){ vec2 g = vec2(float(x),float(y)), o = h2(i+g); o = .5 + .42*sin(t + 6.283*o); float d = length(g+o-f); if(d<a){ b=a; a=d; } else if(d<b) b=d; }
  return b - a; }
float wave(vec2 p){ float t = T*.55; return sin(p.x*1.7+t*1.3+sin(p.y*1.1+t))*.5 + sin(p.y*2.3-t*1.1+sin(p.x*1.4-t*.7))*.35 + sin((p.x+p.y)*3.4+t*1.9)*.14; }
void main(){
  vec2 uv = gl_FragCoord.xy / R.y, p = uv * S; float a = -.30; mat2 M = mat2(cos(a),-sin(a),sin(a),cos(a)); p = M * p; p.y += O;
  for(int i=0;i<4;i++){ vec2 c = M * (P[i].xy / R.y * S); c.y += O; float d = distance(p,c), k = P[i].z; if(k<3.) p += normalize(p-c+1e-4) * sin(d*13. - k*9.) * exp(-d*1.1 - k*1.6) * smoothstep(k*1.6+.25, k*1.6-.25, d) * .16; }
  float e = .04; vec2 g = vec2(wave(p+vec2(e,0.))-wave(p-vec2(e,0.)), wave(p+vec2(0.,e))-wave(p-vec2(0.,e))) / (2.*e);
  vec2 q = p + g*.085;
  /* đáy hồ */
  vec3 col = mix(vec3(.018,.30,.35), vec3(.07,.55,.60), smoothstep(-.9,1.1, wave(q*.45)*.6 + .15));
  vec2 tl = abs(fract(q*3.2)-.5); float grout = smoothstep(.455,.49, max(tl.x,tl.y)); col = mix(col, col*1.28+.015, grout*.42);
  vec2 id = floor(q*3.2); col *= .955 + .09*h2(id).x;
  /* vạch làn dưới đáy */
  float L = 2.6, lane = mod(q.y+.35, L) - L*.5; float ln = smoothstep(.185,.165, abs(lane)); col = mix(col, vec3(.008,.085,.115), ln*.86);
  /* ánh nước */
  vec2 w = q + g*.12; float c1 = 1.-smoothstep(.0,.17, cell(w*1.25+vec2(T*.05,0.), T*.62)), c2 = 1.-smoothstep(.0,.21, cell(w*1.9+vec2(4.,-T*.06), T*.75+2.));
  float ca = c1*c1*.62 + c2*c2*.34 + c1*c2*.7; col += vec3(.42,.80,.78) * ca * .36 * (1.-N*.55);
  /* dây phao: bóng dưới đáy rồi phao trên mặt */
  float ry = p.y+.35 + g.y*.045 + .5*L; float sh = mod(q.y+.35+.5*L+.30, L)-L*.5; col *= 1.-.42*smoothstep(.15,.04,abs(sh));
  float rp = mod(ry, L)-L*.5, u = p.x*7.2 + g.x*.2, bx = fract(u)-.5, n = floor(u);
  float body = smoothstep(.095,.080, abs(rp)*(1.+.25*bx*bx*4.)) * smoothstep(.47,.40,abs(bx));
  float red = step(8., mod(n, 14.)); vec3 bc = mix(vec3(.93,.96,.95), vec3(.86,.16,.09), red);
  float round_ = sqrt(max(0., 1.-pow(rp/.095,2.))); vec3 bs = bc*(.42+.62*round_) + vec3(.5)*pow(max(0.,1.-abs(rp-.034)/.026),2.)*.55; bs *= .82+.18*smoothstep(.45,.1,abs(bx));
  float cord = smoothstep(.022,.012,abs(rp)); col = mix(col, vec3(.55,.68,.68), cord*.7); col = mix(col, bs*(1.-N*.35), body);
  /* mặt nước loáng */
  float sp = pow(max(0., dot(normalize(vec3(-g*.55,1.)), normalize(vec3(.42,.5,.78)))), 46.); col += vec3(.75,.95,.93)*sp*.20*(1.-body);
  col *= mix(1., .52, N);
  gl_FragColor = vec4(pow(col, vec3(.95)), 1.);
}`;
const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; };
const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}')); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr);
if (gl.getProgramParameter(pr, gl.LINK_STATUS)) {
  gl.useProgram(pr); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, 'a'); gl.vertexAttribPointer(gl.getAttribLocation(pr, 'a'), 2, gl.FLOAT, false, 0, 0);
  const U = n => gl.getUniformLocation(pr, n), uR = U('R'), uT = U('T'), uN = U('N'), uS = U('S'), uP = U('P'), uO = U('O'), rip = [0, 1, 2, 3].map(() => [0, 0, -9]);
  const still = matchMedia('(prefers-reduced-motion:reduce)'), dk = matchMedia('(prefers-color-scheme:dark)'), T0 = performance.now(); let seen = true, raf = 0, last = 0, ri = 0, ms = 0, k = 1;
  const night = () => { const t = document.documentElement.dataset.theme; return t ? t === 'dark' : dk.matches; };
  const size = () => { const w = cv.clientWidth, h = cv.clientHeight, q = Math.min(1.5, devicePixelRatio || 1, Math.sqrt(9e5 / Math.max(1, w * h))) * k; cv.width = Math.max(2, w * q | 0); cv.height = Math.max(2, h * q | 0); };
  const draw = t => { const s = (t - T0) / 1000; gl.viewport(0, 0, cv.width, cv.height); gl.uniform2f(uR, cv.width, cv.height); gl.uniform1f(uT, s + 20); gl.uniform1f(uN, night() ? 1 : 0); const nar = cv.clientWidth < 760, S = cv.clientHeight / (nar ? 178 : 118); gl.uniform1f(uS, S); gl.uniform1f(uO, nar ? 2.25 - (S * Math.cos(.3) - (cv.clientWidth / 178 / 2) * Math.sin(-.3)) + .0 : .62); gl.uniform3fv(uP, rip.flatMap(r => [r[0] * cv.width, r[1] * cv.height, Math.min(9, s - r[2])])); gl.drawArrays(gl.TRIANGLES, 0, 3); };
  /* khoảng 30 khung mỗi giây; máy chậm thì tự hạ độ nét */
  const loop = t => { raf = 0; if (!seen || document.hidden || still.matches) return; if (t - last > 30) { const g = t - last; if (last && g < 400) { ms = ms * .9 + g * .1; if (ms > 55 && k > .5) { k *= .75; ms = 0; size(); } } last = t; draw(t); } raf = requestAnimationFrame(loop); };
  const go = () => { if (still.matches) draw(T0); else if (!raf) { last = 0; raf = requestAnimationFrame(loop); } };
  const seaRO = new ResizeObserver(() => { size(); draw(still.matches ? T0 : performance.now()); }); seaRO.observe(cv);
  const seaIO = new IntersectionObserver(e => { seen = e[0].isIntersecting; if (seen) go(); }); seaIO.observe(cv);
  document.addEventListener('visibilitychange', go); still.addEventListener('change', go); dk.addEventListener('change', go);
  const themeMO = new MutationObserver(() => draw(still.matches ? T0 : performance.now())); themeMO.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  cv.parentElement.addEventListener('pointerdown', e => { if (still.matches) return; const b = cv.getBoundingClientRect(); rip[ri++ % 4] = [(e.clientX - b.left) / b.width, 1 - (e.clientY - b.top) / b.height, (performance.now() - T0) / 1000]; });
  cv.addEventListener('webglcontextlost', () => { cv.style.display = 'none'; });
  cv.classList.add('on');
}}
}
