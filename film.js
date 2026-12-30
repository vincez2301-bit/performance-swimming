/* The opening film: four shots made from the photos and rendered live with WebGL.
   The start block in front of full stands, lane rope at speed, the water under the surface. The still photo stays if WebGL is missing. */
const Film = (() => {
const still = matchMedia('(prefers-reduced-motion:reduce)'), hero = document.getElementById('hero'), cv = document.getElementById('film'), bt = document.getElementById('pp');
const HEAD = `precision highp float;uniform sampler2D A,B,C;uniform float t,R,O,K;varying vec2 v;
float h(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float w(vec2 p){return n(p+vec2(t*.2,t*.3))+.5*n(p*2.3+vec2(-t*.35,t*.4))+.2*n(p*5.+vec2(t*.6,-t*.45));}
vec2 cover(float ia,vec2 f,float z){vec2 s=(R>ia?vec2(1.,ia/R):vec2(R/ia,1.))/z;return clamp(f,s*.5,1.-s*.5)+(v-.5)*s;}
/* the word itself */
void word(inout vec3 o,vec2 p,float a){if(K<.5||p.x<0.||p.x>1.||p.y<0.||p.y>1.)return;float m=texture2D(C,p).a*a;o=mix(o,mix(vec3(1.),vec3(.86,.95,1.),p.y),m);}
void look(vec3 c,float s){c=clamp(c,0.,1.);c=mix(vec3(dot(c,vec3(.3,.59,.11))),c,s);c=mix(c,c*c*(3.-2.*c),.35);c*=1.-.3*pow(length((v-.5)*vec2(1.1,1.)),2.);c+=(h(v*913.+fract(t)*7.)-.5)*.02;gl_FragColor=vec4(clamp(c,0.,1.),1.)*O;}
`;
/* each shot: images, seconds on screen, shader */
const SHOTS = [
{ im: ['arena.webp', 'nguoi.webp'], d: 7, fs: `void main(){float k=1.-exp(-t*.14);vec2 sw=vec2(sin(t*.7),cos(t*.53))*.0014;
/* the picture: roof to .55, full stands to .69, pool below. Tall screens see all of it, wide ones the lower part */
vec2 u=cover(1.1838,vec2(R<1.?.587:.6,R<1.?.6:.66),(R<1.?1.2:1.)*(1.+.045*k))+sw,ua=u;/* tall screens: a wider lens on the hall, so the stands show beside the athlete */if(R<1.)u.x=.6+(u.x-.6)*1.85;vec2 q=u;const float U=.3237,L=.6763;float y=(u.y-U)/L;
if(y>.645){float d=.4/max(y-.625,.012);vec2 p=vec2((u.x-.5)*d*3.,d*1.4);float c=w(p),X=w(p+vec2(.08,0))-c,Y=w(p+vec2(0,.08))-c;q=u+vec2(X,Y)*.016*clamp(3./d,.1,1.);if(y>.915&&abs(u.x-.61)<.19)q=u;}
vec3 o=texture2D(A,q).rgb;float lum=dot(o,vec3(.3,.5,.2)),cr=smoothstep(.05,.13,lum)*(1.-smoothstep(.6,.8,lum))*(1.-smoothstep(.685,.692,u.y))*smoothstep(-.012,.012,u.y-.62+max(max(.288-u.x,u.x-.674),0.)*.66);
if(cr>0.){vec2 e=vec2(n(u*vec2(150.,120.)+vec2(t*1.1,3.))-.5,n(u*vec2(130.,150.)+vec2(9.,t*2.6))-.5);o=mix(o,texture2D(A,u+e*vec2(.0014,.004)).rgb,cr);
vec2 g=u*vec2(46.,52.),i=floor(g);float sl=floor(t*7.+h(i)*9.),on=step(.9965,h(i+sl*1.7));vec2 f=fract(g)-.5-(vec2(h(i+5.),h(i+8.))-.5)*.6;o*=1.+(R<1.?1.1:.45)*cr;o+=vec3(.9,.97,1.)*on*cr*(exp(-dot(f,f)*70.)*1.6+exp(-dot(f,f)*9.)*.25);}
o+=vec3(.45,.8,.95)*.05*exp(-pow((y-.56)*4.,2.))*(.6+.8*n(u*vec2(4.,3.)+vec2(t*.1,0.)));
if(y>.645){float dp=smoothstep(.645,.7,y),sp=n(vec2(q.x*26./max(y-.55,.08)*.2,y*90.+t*1.2));o=o*mix(1.,.82,dp)+vec3(.75,.95,1.)*pow(sp,6.)*.42*dp*(1.-smoothstep(.75,1.,y)*.6);}
float hz=.808;word(o,v,.97);if(v.y>hz){vec2 rp=vec2(v.x+(q.x-u.x)*1.5+(n(vec2(v.y*60.-t*2.,v.x*3.))-.5)*.02,hz-(v.y-hz)*1.15);if(y<.915||abs(u.x-.61)>.19)word(o,rp,.16*(1.-smoothstep(hz,hz+.26,v.y)));}
vec2 c=vec2(.603,U+L*.97),z=(ua-c)/(1.01+.025*k)-sw*1.4;z.x/=1.+.006*sin(t*1.7)*smoothstep(-.24,-.44,z.y);z+=c;
vec2 m=(z-vec2(.48996,U))/vec2(.22991,.9844*L);if(m.x>0.&&m.x<1.&&m.y>0.&&m.y<1.){vec4 b=texture2D(B,m);float sl=0.,sr=0.;for(int i=1;i<7;i++){vec2 e=vec2(float(i)*.0075,0.);sl+=1.-texture2D(B,m-e).a;sr+=1.-texture2D(B,m+e).a;}sl=sl/6.*b.a;sr=sr/6.*b.a;
float pl=dot(b.rgb,vec3(.35,.45,.2));vec3 p=mix(vec3(pl),b.rgb,.86)*1.06+vec3(.78,.93,1.)*(sl*sl*(.05+.55*pl)+sr*sr*(.07+.8*pl));o=o*(1.-b.a)+p;}
look(o,1.04);}` },
{ im: ['mat-nuoc.webp'], d: 2.3, fs: `void main(){float k=t/2.8,y=mix(.86,.1,k*(1.4-.4*k));vec2 u=cover(1.75,vec2(.9-.17*y-(R>1.?.1:.02),y),1.75);
float c=w(u*vec2(16.,9.));u+=(c-.8)*.006;vec3 o=vec3(0);float s=0.;
for(int i=0;i<14;i++){float f=(float(i)+h(v*771.))/14.-.5,g=1.-abs(f);vec2 p=u+vec2(-.17,1.)*f*.026;p.y=1.-abs(1.-abs(p.y));o+=texture2D(A,p).rgb*g;s+=g;}
o=o/s*1.35;float l=dot(o,vec3(.33));o=o*vec3(.85,1.08,1.14)*1.15+max(0.,l-.45)*.6;word(o,v,.96);look(o,1.1);}` },
{ im: ['anh-sang.webp'], d: 4.2, fs: `float dots(vec2 p,float sz){vec2 i=floor(p),f=fract(p)-.5;float r=h(i);f+=vec2(h(i+3.)-.5,h(i+7.)-.5)*.5;f*=vec2(1.5,.42);float z=sz*(.25+.75*h(i+11.));return r>.8?smoothstep(z,z*.2,length(f)):0.;}
void main(){float k=t/4.5,beat=sin(t*8.);vec2 u=cover(1.,vec2(.5+.05*k,R>1.?.36:.46),1.16+.16*k)+vec2(.0012*sin(t*1.3),.0035*beat);
vec2 q=u;q+=(vec2(w(u*vec2(5.,16.)+vec2(0.,t*1.4)),w(u*vec2(6.,18.)+vec2(7.,t*1.6)))-.8)*.03*smoothstep(.42,.0,u.y);vec3 o=texture2D(A,clamp(q,.002,.998)).rgb;
vec2 g=u-vec2(.56,-.22);float an=atan(g.x,g.y);o*=.82+.5*n(vec2(an*22.+t*.45,t*.4))*smoothstep(.95,.1,u.y);
vec2 c=(v-vec2(.52,.56))*vec2(R,1.);float r=length(c),a=atan(c.y,c.x),fade=smoothstep(.1,.45,r);
o+=dots(vec2(a*15.,log(r+.02)*5.-t*3.4),.13)*fade*.24;o+=dots(vec2(a*31.+4.,log(r+.02)*8.-t*4.6),.12)*fade*.16;
float l=dot(o,vec3(.33));o=o*vec3(.8,1.05,1.15)+l*l*.3;word(o,v+(vec2(w(v*vec2(5.,9.)+t*.3),w(v*vec2(6.,8.)+9.+t*.3))-.8)*.012,.96);look(o*.95,1.1);}` }];
const FADE = .55; let gl, cur = 0, st = 0, prev = -1, pt = 0, on = !still.matches, clock = 0, last = 0, raf = 0, seen = true, k = 1, ms = 0;
/* the h1 is drawn into the film, so the swimmer can stand in front of it */
let wt = null; const h1 = document.getElementById('h1'), big = matchMedia('(min-width:1000px)');
const text = q => { const c = document.createElement('canvas'), x = c.getContext('2d'), s = getComputedStyle(h1), b = h1.getBoundingClientRect(), a = cv.getBoundingClientRect(); if (!big.matches || !('letterSpacing' in x) || !b.width) { wt = null; hero.classList.remove('inn'); return; }
  c.width = cv.width; c.height = cv.height; x.scale(q, q); x.font = `${s.fontWeight} ${s.fontSize} ${s.fontFamily}`; x.letterSpacing = s.letterSpacing; const m = x.measureText('M'); x.fillStyle = '#fff'; x.fillText(h1.textContent, b.left - a.left, b.top - a.top + b.height / 2 + (m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2);
  wt ??= gl.createTexture(); gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, wt); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c); for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v); gl.activeTexture(gl.TEXTURE0); hero.classList.add('inn'); };
const tex = new Map(), load = f => { if (!tex.has(f)) tex.set(f, (async () => { const im = new Image(); im.src = f; await im.decode(); const c = document.createElement('canvas'), W = Math.min(gl.getParameter(gl.MAX_TEXTURE_SIZE), innerWidth < 900 ? 1600 : 2048, im.naturalWidth); c.width = W; c.height = W * im.naturalHeight / im.naturalWidth; c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
  const x = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, x); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c);
  for (const [a, b] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, a, b); return x; })()); return tex.get(f); };
const prep = async s => { const sh = (ty, x) => { const o = gl.createShader(ty); gl.shaderSource(o, x); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS) && !gl.isContextLost()) throw Error(gl.getShaderInfoLog(o)); return o; }, p = gl.createProgram();
  s.tx = await Promise.all(s.im.map(load)); gl.attachShader(p, sh(gl.VERTEX_SHADER, 'attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x+1.,1.-a.y)*.5;gl_Position=vec4(a,0.,1.);}')); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, HEAD + s.fs)); gl.bindAttribLocation(p, 0, 'a'); gl.linkProgram(p); gl.useProgram(p);
  s.u = Object.fromEntries(['t', 'R', 'O', 'K'].map(n => [n, gl.getUniformLocation(p, n)])); 'ABC'.split('').forEach((n, i) => gl.uniform1i(gl.getUniformLocation(p, n), i)); s.p = p; };
const shot = (i, t, o) => { const s = SHOTS[i]; gl.useProgram(s.p); s.tx.forEach((x, j) => { gl.activeTexture(gl.TEXTURE0 + j); gl.bindTexture(gl.TEXTURE_2D, x); }); gl.uniform1f(s.u.t, t); gl.uniform1f(s.u.R, cv.width / cv.height); gl.uniform1f(s.u.O, o); gl.uniform1f(s.u.K, wt ? 1 : 0); if (wt) { gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, wt); } gl.drawArrays(gl.TRIANGLES, 0, 3); };
const draw = () => { if (!SHOTS[cur].p || !cv.width) return; const t = clock - st, f = prev < 0 ? 1 : Math.min(1, t / FADE); if (f < 1) shot(prev, clock - pt, 1); shot(cur, t, f * f * (3 - 2 * f)); };
const size = () => { const w = cv.clientWidth, h = cv.clientHeight; if (!w || !h) return; const q = Math.min(2, devicePixelRatio || 1, Math.sqrt(2.1e6 / (w * h))) * k; cv.width = w * q | 0; cv.height = h * q | 0; gl.viewport(0, 0, cv.width, cv.height); text(cv.width / w); draw(); };
const loop = now => { raf = 0; if (!on || !seen || document.hidden) return; const g = now - last; if (g > 24) { last = now; if (g < 400) { clock += g / 1000; ms = ms * .9 + g * .1; if (ms > 50 && k > .4) { k *= .75; ms = 0; size(); } }
    const nx = (cur + 1) % SHOTS.length; if (clock - st > SHOTS[cur].d && SHOTS[nx].p) { prev = cur; pt = st; cur = nx; st = clock; } draw(); } raf = requestAnimationFrame(loop); };
const go = () => { if (on && seen && !raf && gl) { last = 0; raf = requestAnimationFrame(loop); } };
const label = () => { bt.setAttribute('aria-label', on ? 'Pause film' : 'Play film'); bt.classList.toggle('off', !on); };
bt.onclick = () => { on = !on; label(); go(); };
(async () => { gl = cv.getContext('webgl', { alpha: false, antialias: false }); if (!gl) return;
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  await Promise.all([prep(SHOTS[0]), document.fonts?.load(`600 200px ${getComputedStyle(h1).fontFamily}`).catch(() => {})]); size(); cv.classList.add('on'); bt.hidden = false; label();
  new ResizeObserver(size).observe(cv); new IntersectionObserver(e => { seen = e[e.length - 1].isIntersecting; go(); }).observe(hero); document.addEventListener('visibilitychange', go); still.addEventListener('change', () => { on = !still.matches; label(); go(); });
  cv.addEventListener('webglcontextlost', () => { on = false; cv.classList.remove('on'); hero.classList.remove('inn'); bt.hidden = true; }); go();
  for (const s of SHOTS.slice(1)) await prep(s); Film.ready = true;
})().catch(e => { console.warn('film', e.message); if (!SHOTS[0].p) bt.hidden = true; });
return { show(i, t) { on = false; label(); prev = -1; cur = i; st = 0; clock = t; draw(); return cv.toDataURL('image/jpeg', .9); } };
})();
