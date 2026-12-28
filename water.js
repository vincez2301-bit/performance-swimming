/* The water in the photos ripples very gently. Each <canvas data-nuoc="image id"> covers that image;
   data-mask is the mask image (white is water), data-chan is the horizon height for images with perspective.
   Without WebGL, or with reduced motion, only the still image remains. */
{
const still = matchMedia('(prefers-reduced-motion:reduce)');
const FS = `precision highp float;uniform sampler2D B,M;uniform float T,H,K;varying vec2 u;
float h(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float w(vec2 p){return n(p+vec2(T*.16,T*.2))+.5*n(p*2.3+vec2(-T*.24,T*.27))+.2*n(p*5.+vec2(T*.4,-T*.3));}
void main(){float m=texture2D(M,u).r;if(H<0.)m=1.;if(m<.02){gl_FragColor=vec4(0);return;}
 vec2 p=u*vec2(9.,5.2);float a=.0022;if(H>=0.){float d=.4/max(u.y-H,.012);p=vec2((u.x-.5)*d*3.,d*1.4);a=.0011*clamp(3./d,.1,1.);}
 float c=w(p),x=w(p+vec2(.08,0))-c,y=w(p+vec2(0,.08))-c;vec2 q=u+vec2(x,y)*a/.08;
 if(H>=0.&&texture2D(M,q).r<.9)q=u;vec3 o=texture2D(B,q).rgb*(1.+(x*.5+y)*K);gl_FragColor=vec4(o*m,m);}`;
const make = cv => {
  const img = document.getElementById(cv.dataset.nuoc), src = cv.dataset.mask, hor = cv.dataset.chan ? +cv.dataset.chan : -1;
  const mk = src ? Object.assign(new Image(), { src }) : null;
  Promise.all([img.decode(), mk && mk.decode()]).then(() => {
    const gl = cv.getContext('webgl', { alpha: true, antialias: false }); if (!gl) return;
    const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; }, pr = gl.createProgram();
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, 'attribute vec2 a;varying vec2 u;void main(){u=vec2(a.x+1.,1.-a.y)*.5;gl_Position=vec4(a,0.,1.);}')); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS));
    gl.bindAttribLocation(pr, 0, 'a'); gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return; gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    const U = k => gl.getUniformLocation(pr, k), W = Math.min(gl.getParameter(gl.MAX_TEXTURE_SIZE), innerWidth < 900 ? 1600 : 2048);
    [[img, 'B'], [mk || img, 'M']].forEach(([im, k], i) => { const c = document.createElement('canvas'); c.width = Math.min(W, im.naturalWidth); c.height = c.width * im.naturalHeight / im.naturalWidth; c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
      gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, c);
      for (const [a, b] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, a, b); gl.uniform1i(U(k), i); });
    gl.uniform1f(U('H'), hor); gl.uniform1f(U('K'), hor < 0 ? .3 : .16); const uT = U('T');
    let raf = 0, last = 0, ms = 0, k = 1, seen = false; const T0 = performance.now();
    const size = () => { const w = cv.clientWidth, h = cv.clientHeight; if (!w || !h) return; const q = Math.min(1.5, devicePixelRatio || 1, Math.sqrt(1.6e6 / (w * h))) * k; cv.width = w * q | 0; cv.height = h * q | 0; gl.viewport(0, 0, cv.width, cv.height); };
    const loop = t => { raf = 0; if (!seen || document.hidden || still.matches) return; if (t - last > 30) { const g = t - last; if (last && g < 400) { ms = ms * .9 + g * .1; if (ms > 55 && k > .4) { k *= .75; ms = 0; size(); } } last = t; gl.uniform1f(uT, (t - T0) / 1000 + 9); gl.drawArrays(gl.TRIANGLES, 0, 3); } raf = requestAnimationFrame(loop); };
    const go = () => { cv.classList.toggle('on', !still.matches); if (!still.matches && seen && !raf) { last = 0; raf = requestAnimationFrame(loop); } };
    new ResizeObserver(size).observe(cv); new IntersectionObserver(e => { seen = e[e.length - 1].isIntersecting; if (seen) go(); }).observe(cv);
    document.addEventListener('visibilitychange', go); still.addEventListener('change', go); cv.addEventListener('webglcontextlost', () => cv.classList.remove('on'));
  }).catch(() => {});
};
document.querySelectorAll('canvas[data-nuoc]').forEach(make);
}
