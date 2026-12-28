/* Nhà thi đấu ở trang giới thiệu: ảnh nền dựng 3D, riêng mặt nước được vẽ lại từng khung cho gợn sóng.
   Không có WebGL hoặc người xem tắt chuyển động thì ảnh tĩnh vẫn đủ. */
{
const box = document.getElementById('hero'), stage = box && box.querySelector('.stage'), cv = document.getElementById('nuoc'), img = document.getElementById('nen'), mk = document.getElementById('matna');
const still = matchMedia('(prefers-reduced-motion:reduce)');
const Y0 = .60, Y1 = .965; // dải ảnh có mặt nước
const start = () => {
  const gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false }); if (!gl) return;
  const FS = `precision highp float;uniform sampler2D B,M;uniform vec4 V;uniform vec2 R;uniform float T;
float h(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float w(vec2 p){return n(p*1.1+vec2(T*.22,T*.31))+.5*n(p*2.7+vec2(-T*.37,T*.42))+.22*n(p*6.1+vec2(T*.6,-T*.5));}
void main(){vec2 s=gl_FragCoord.xy/R;s.y=1.-s.y;vec2 u=mix(V.xy,V.zw,s);
 float dy=max(u.y-.592,.0015),d=.41/dy;vec2 p=vec2((u.x-.64)*d*2.35,d);           /* điểm trên mặt hồ, mét */
 float m=texture2D(M,u).r;if(m<.02){gl_FragColor=vec4(0);return;}
 float e=.06+d*.012,a=w(p),gx=(w(p+vec2(e,0))-a)/e,gy=(w(p+vec2(0,e))-a)/e;float near=clamp(7./d,.12,1.);
 vec2 o=vec2(gx,gy*.55)*.0062*near;vec2 q=u+o*smoothstep(.0,.03,dy);q=mix(u,q,step(.5,texture2D(M,q).r));
 vec3 c=texture2D(B,q).rgb;float sl=gx*.5+gy*.8;c*=1.+sl*.085*near;
 float g=pow(clamp(n(p*vec2(5.2,2.1)+vec2(T*.7,-T*.5))*n(p*vec2(9.,3.4)+vec2(-T*.9,T*.6))*1.3,0.,1.),8.);c+=vec3(.85,.96,1.)*g*.5*near;
 m=smoothstep(.35,.75,m);gl_FragColor=vec4(c*m,m);}`;
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; };
  const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}')); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return;
  gl.useProgram(pr); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, 'a'); gl.vertexAttribPointer(gl.getAttribLocation(pr, 'a'), 2, gl.FLOAT, false, 0, 0);
  const U = n => gl.getUniformLocation(pr, n), mx = gl.getParameter(gl.MAX_TEXTURE_SIZE);
  [[img, 'B'], [mk, 'M']].forEach(([im, k], i) => { let s = im; if (im.naturalWidth > mx) { s = document.createElement('canvas'); s.width = mx; s.height = mx * im.naturalHeight / im.naturalWidth; s.getContext('2d').drawImage(im, 0, 0, s.width, s.height); }
    gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, s); for (const [a, b] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, a, b); gl.uniform1i(U(k), i); });
  let raf = 0, last = 0, ms = 0, k = 1, seen = true; const T0 = performance.now(), uV = U('V'), uR = U('R'), uT = U('T');
  const size = () => { const W = stage.offsetWidth, H = stage.offsetHeight, L = stage.offsetLeft, Tp = stage.offsetTop, w = box.clientWidth, hh = box.clientHeight; if (!w) return;
    const x0 = Math.max(0, -L), x1 = Math.min(W, w - L), y0 = Y0 * H, y1 = Math.min(Y1 * H, hh - Tp), cw = x1 - x0, ch = y1 - y0; if (cw < 2 || ch < 2) return;
    cv.style.cssText = `left:${x0}px;top:${y0}px;width:${cw}px;height:${ch}px`;
    const q = Math.min(2, devicePixelRatio || 1, Math.sqrt(8e5 / (cw * ch))) * k; cv.width = cw * q | 0; cv.height = ch * q | 0; gl.viewport(0, 0, cv.width, cv.height); gl.uniform2f(uR, cv.width, cv.height); gl.uniform4f(uV, x0 / W, y0 / H, x1 / W, y1 / H); };
  const draw = t => { gl.uniform1f(uT, (t - T0) / 1000 + 9); gl.drawArrays(gl.TRIANGLES, 0, 3); };
  const loop = t => { raf = 0; if (!seen || document.hidden || still.matches) return; if (t - last > 30) { const g = t - last; if (last && g < 400) { ms = ms * .9 + g * .1; if (ms > 55 && k > .4) { k *= .75; ms = 0; size(); } } last = t; draw(t); } raf = requestAnimationFrame(loop); };
  const go = () => { if (still.matches) cv.classList.remove('on'); else { cv.classList.add('on'); if (!raf && seen) { last = 0; raf = requestAnimationFrame(loop); } } };
  new ResizeObserver(() => { size(); draw(performance.now()); }).observe(box);
  new IntersectionObserver(e => { seen = e[0].isIntersecting; if (seen) { size(); go(); } }).observe(box);
  document.addEventListener('visibilitychange', go); still.addEventListener('change', go);
  cv.addEventListener('webglcontextlost', () => cv.classList.remove('on'));
};
/* người đứng trước dịch rất nhẹ so với nền khi rê chuột, để thấy chiều sâu */
if (stage && matchMedia('(hover:hover) and (pointer:fine)').matches) box.addEventListener('pointermove', e => { if (still.matches) return; const x = e.clientX / innerWidth - .5; stage.style.setProperty('--dx', (-x * 14).toFixed(1) + 'px'); });
if (stage) Promise.all([img.decode(), mk.decode()]).then(start).catch(() => {});
}
