/* The opening film: four shots made from the photos and rendered live with WebGL.
   Start block, lane rope at speed, underwater kick, stopwatch. The still photo stays if WebGL is missing. */
const Film = (() => {
const still = matchMedia('(prefers-reduced-motion:reduce)'), hero = document.getElementById('hero'), cv = document.getElementById('film'), bt = document.getElementById('pp');
const HEAD = `precision highp float;uniform sampler2D A,B,C;uniform float t,R,O;varying vec2 v;
float h(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float w(vec2 p){return n(p+vec2(t*.2,t*.3))+.5*n(p*2.3+vec2(-t*.35,t*.4))+.2*n(p*5.+vec2(t*.6,-t*.45));}
vec2 cover(float ia,vec2 f,float z){vec2 s=(R>ia?vec2(1.,ia/R):vec2(R/ia,1.))/z;return clamp(f,s*.5,1.-s*.5)+(v-.5)*s;}
void look(vec3 c,float s){c=mix(vec3(dot(c,vec3(.3,.59,.11))),c,s);c=mix(c,c*c*(3.-2.*c),.35);c*=1.-.3*pow(length((v-.5)*vec2(1.1,1.)),2.);c+=(h(v*913.+fract(t)*7.)-.5)*.02;gl_FragColor=vec4(c,1.)*O;}
`;
/* each shot: images, seconds on screen, shader */
const SHOTS = [
{ im: ['arena.webp', 'nguoi.webp'], d: 5.4, fs: `void main(){float k=1.-exp(-t*.16);vec2 sw=vec2(sin(t*.7),cos(t*.53))*.0016;
vec2 u=cover(1.75,vec2(.603,.5),1.+.05*k)+sw,q=u;
if(u.y>.64){float d=.4/max(u.y-.625,.012);vec2 p=vec2((u.x-.5)*d*3.,d*1.4);float c=w(p),x=w(p+vec2(.08,0))-c,y=w(p+vec2(0,.08))-c;q=u+vec2(x,y)*.02*clamp(3./d,.1,1.);if(u.y>.915&&abs(u.x-.61)<.19)q=u;}
vec3 o=texture2D(A,q).rgb;
for(int i=0;i<2;i++){vec2 e=i==0?vec2(.752,-.06):vec2(.268,-.06);vec2 g=vec2((u.x-e.x)*1.75,u.y-e.y);float an=atan(g.x,g.y)+(i==0?.55:-.42),r=length(g);float b=exp(-an*an*9.)*(.5+.8*n(vec2(an*16.+t*.25,t*.4)))*exp(-r*2.3)*(.6+.6*n(u*vec2(5.,4.)+vec2(t*.12,-t*.2)));o+=vec3(.42,.5,.52)*b*(i==0?.55:.35);}
vec2 c=vec2(.603,.97),z=(u-c)/(1.012+.035*k)-sw*1.6;z.x/=1.+.006*sin(t*1.7)*smoothstep(-.35,-.65,z.y);z+=c;
vec2 m=(z-vec2(.48996,0.))/vec2(.22991,.9844);if(m.x>0.&&m.x<1.&&m.y>0.&&m.y<1.){vec4 b=texture2D(B,m);o=o*(1.-b.a)+b.rgb*1.04;}
look(o,.72);}` },
{ im: ['mat-nuoc.webp'], d: 2.3, fs: `void main(){float k=t/2.8,y=mix(.86,.1,k*(1.4-.4*k));vec2 u=cover(1.75,vec2(.9-.17*y-(R>1.?.1:.02),y),1.75);
float c=w(u*vec2(16.,9.));u+=(c-.8)*.006;vec3 o=vec3(0);float s=0.;
for(int i=0;i<14;i++){float f=(float(i)+h(v*771.))/14.-.5,g=1.-abs(f);vec2 p=u+vec2(-.17,1.)*f*.026;p.y=1.-abs(1.-abs(p.y));o+=texture2D(A,p).rgb*g;s+=g;}
look(o/s*1.35,.75);}` },
{ im: ['duoi-nuoc.webp', 'swim-water.webp', 'swim-mask.webp'], d: 5.6, fs: `float dots(vec2 p,float sz){vec2 i=floor(p),f=fract(p)-.5;float r=h(i);f+=vec2(h(i+3.)-.5,h(i+7.)-.5)*.5;f.x*=.6;float z=sz*(.25+.75*h(i+11.));return r>.66?smoothstep(z,z*.2,length(f)):0.;}
void main(){float k=t/6.;vec2 u=cover(1.,vec2(R>1.?.5:mix(.42,.74,smoothstep(0.,.9,k)),R>1.?.455:.5),1.12+.05*k);
vec2 a=(u-.5)/1.35+vec2(.42+.13*k,.46);a.y+=(w(u*vec2(3.,7.)+vec2(t*.8,0))-.8)*.006;vec3 o=vec3(0);for(int i=0;i<8;i++)o+=texture2D(B,a+vec2((float(i)+h(v*577.))/8.-.5,0.)*.05).rgb;o/=8.;
vec2 g=u-vec2(.62-.05*k,-.25);float an=atan(g.x,g.y);o*=.84+.42*n(vec2(an*20.+t*.5,t*.35))*smoothstep(.8,.1,u.y)+.1;
vec2 fl=vec2(1.,-.1)*t;o+=dots(u*vec2(26.,40.)+fl*11.,.1)*.3+dots(u*vec2(54.,80.)+fl*17.,.11)*.22;
vec2 p=u-vec2(-.045+.07*smoothstep(0.,1.,k),.0),F=vec2(.07,.72),ax=vec2(.932,-.362);float s=clamp(dot(p-F,ax)/.966,-.1,1.1),q=1.-clamp(s,0.,1.),ph=t*6.4+s*4.6;
p-=vec2(.362,.932)*(sin(ph)*.052*q*q+sin(ph-.9)*.006);p-=ax*(cos(ph)*.008*q);
float m=p.x<.002||p.x>.998?0.:texture2D(C,p).r;vec3 b=texture2D(A,p).rgb;b*=.9+.35*n(p*vec2(13.,16.)+vec2(t*2.2,t*.7))*smoothstep(.75,.35,p.y);o=mix(o,b,m);
o+=dots(u*vec2(15.,24.)+fl*12.,.07)*.45;look(o*.8,.68);}` },
{ im: ['bam-gio.webp'], d: 3, fs: `void main(){float k=t/3.5;vec2 u=cover(.75,vec2(R>1.?.36:.44,R>1.?.42:.47),(R>1.?1.32:1.12)+.1*k)+vec2(sin(t*1.1),cos(t*.8))*.0015;
vec2 q=u;float bg=smoothstep(.2,.32,distance(u*vec2(1.,1.33),vec2(.5,.62)));q+=(w(u*vec2(5.,14.))-.8)*.012*bg*step(u.x,.62);vec3 o=texture2D(A,q).rgb;
vec2 p=(u-vec2(.4352,.3861))*vec2(1080.,1440.);float an=.9+t*1.5;vec2 e=vec2(sin(an),-cos(an));float al=dot(p,e),ac=abs(dot(p,vec2(e.y,-e.x)));vec2 ps=p-vec2(2.,3.);
float sh=smoothstep(3.,.5,abs(dot(ps,vec2(e.y,-e.x))))*step(-20.,dot(ps,e))*step(dot(ps,e),88.),m=smoothstep(1.9,.7,ac)*smoothstep(-22.,-20.,al)*smoothstep(90.,88.,al);m=max(m,smoothstep(6.,4.6,length(p)));
o=mix(o*(1.-.45*sh),vec3(.86,.1,.12),m);look(o*1.08,.8);}` }];
const FADE = .55; let gl, cur = 0, st = 0, prev = -1, pt = 0, on = !still.matches, clock = 0, last = 0, raf = 0, seen = true, k = 1, ms = 0;
const tex = new Map(), load = f => { if (!tex.has(f)) tex.set(f, (async () => { const im = new Image(); im.src = f; await im.decode(); const c = document.createElement('canvas'), W = Math.min(gl.getParameter(gl.MAX_TEXTURE_SIZE), innerWidth < 900 ? 1600 : 2048, im.naturalWidth); c.width = W; c.height = W * im.naturalHeight / im.naturalWidth; c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
  const x = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, x); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c);
  for (const [a, b] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, a, b); return x; })()); return tex.get(f); };
const prep = async s => { const sh = (ty, x) => { const o = gl.createShader(ty); gl.shaderSource(o, x); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS) && !gl.isContextLost()) throw Error(gl.getShaderInfoLog(o)); return o; }, p = gl.createProgram();
  s.tx = await Promise.all(s.im.map(load)); gl.attachShader(p, sh(gl.VERTEX_SHADER, 'attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x+1.,1.-a.y)*.5;gl_Position=vec4(a,0.,1.);}')); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, HEAD + s.fs)); gl.bindAttribLocation(p, 0, 'a'); gl.linkProgram(p); gl.useProgram(p);
  s.u = Object.fromEntries(['t', 'R', 'O'].map(n => [n, gl.getUniformLocation(p, n)])); 'ABC'.split('').forEach((n, i) => gl.uniform1i(gl.getUniformLocation(p, n), i)); s.p = p; };
const shot = (i, t, o) => { const s = SHOTS[i]; gl.useProgram(s.p); s.tx.forEach((x, j) => { gl.activeTexture(gl.TEXTURE0 + j); gl.bindTexture(gl.TEXTURE_2D, x); }); gl.uniform1f(s.u.t, t); gl.uniform1f(s.u.R, cv.width / cv.height); gl.uniform1f(s.u.O, o); gl.drawArrays(gl.TRIANGLES, 0, 3); };
const draw = () => { if (!SHOTS[cur].p || !cv.width) return; const t = clock - st, f = prev < 0 ? 1 : Math.min(1, t / FADE); if (f < 1) shot(prev, clock - pt, 1); shot(cur, t, f * f * (3 - 2 * f)); };
const size = () => { const w = cv.clientWidth, h = cv.clientHeight; if (!w || !h) return; const q = Math.min(2, devicePixelRatio || 1, Math.sqrt(2.1e6 / (w * h))) * k; cv.width = w * q | 0; cv.height = h * q | 0; gl.viewport(0, 0, cv.width, cv.height); draw(); };
const loop = now => { raf = 0; if (!on || !seen || document.hidden) return; const g = now - last; if (g > 24) { last = now; if (g < 400) { clock += g / 1000; ms = ms * .9 + g * .1; if (ms > 50 && k > .4) { k *= .75; ms = 0; size(); } }
    const nx = (cur + 1) % SHOTS.length; if (clock - st > SHOTS[cur].d && SHOTS[nx].p) { prev = cur; pt = st; cur = nx; st = clock; } draw(); } raf = requestAnimationFrame(loop); };
const go = () => { if (on && seen && !raf && gl) { last = 0; raf = requestAnimationFrame(loop); } };
const label = () => { bt.setAttribute('aria-label', on ? 'Pause film' : 'Play film'); bt.classList.toggle('off', !on); };
bt.onclick = () => { on = !on; label(); go(); };
(async () => { gl = cv.getContext('webgl', { alpha: false, antialias: false }); if (!gl) return;
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  await prep(SHOTS[0]); size(); cv.classList.add('on'); bt.hidden = false; label();
  new ResizeObserver(size).observe(cv); new IntersectionObserver(e => { seen = e[e.length - 1].isIntersecting; go(); }).observe(hero); document.addEventListener('visibilitychange', go); still.addEventListener('change', () => { on = !still.matches; label(); go(); });
  cv.addEventListener('webglcontextlost', () => { on = false; cv.classList.remove('on'); bt.hidden = true; }); go();
  for (const s of SHOTS.slice(1)) await prep(s); Film.ready = true;
})().catch(e => { console.warn('film', e.message); if (!SHOTS[0].p) bt.hidden = true; });
return { show(i, t) { on = false; label(); prev = -1; cur = i; st = 0; clock = t; draw(); return cv.toDataURL('image/jpeg', .9); } };
})();
