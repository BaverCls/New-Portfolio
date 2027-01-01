import { reducedMotion, root } from './env';

// Hero: the wall of projects is a drawing on the left and real on the right. The border drifts slowly,
// and the area around the cursor turns real. One WebGL context is kept for the whole visit.
const wallImage = '/images/hero-wall.webp';
const vertex = `#version 300 es
  void main(){ vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2); gl_Position = vec4(p * 2. - 1., 0, 1); }`;
const fragment = `#version 300 es
  precision highp float; out vec4 o;
  uniform sampler2D tex; uniform vec2 res, mouse; uniform float time, near, intro, dark, push; uniform vec3 paper, ink;
  float h(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
  float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * f * (f * (f * 6. - 15.) + 10.); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + 1.), f.x), f.y); }
  void main(){
    vec2 uv = vec2(gl_FragCoord.x, res.y - gl_FragCoord.y) / res; float a = res.x / res.y, A = 16. / 9., tall = step(a, .85);
    vec2 fit = vec2(min(a / A, 1.), min(A / a, 1.)) * mix(.86, .8, tall);
    vec2 drift = vec2(sin(time * .05), cos(time * .037)) * .045;
    vec2 q = vec2(uv.x * a, uv.y);
    float wave = n(q * 2.1 + vec2(time * .07, -time * .05)) * .65 + n(q * 4.6 - time * .08) * .35 - .5;
    float axis = mix(uv.x, uv.y + .02, tall), open = smoothstep(.34 + push, .6 + push, axis);
    float d = distance(q, vec2(mouse.x * a, mouse.y));
    float f = axis - mix(1.5, mix(.66, .74, tall) + push * .6 + sin(time * .21) * .05, intro) + wave * .55 + exp(-d * d * 16.) * near * .75 * open;
    float front = smoothstep(-.05, .05, f) * (1. - smoothstep(-.05, .05, f)) * 4.;
    vec2 p = (uv - .5) * fit + .5 + drift + (vec2(n(q * 9. + time * .2), n(q * 9. - time * .2)) - .5) * front * .018;
    vec2 tx = vec2(textureSize(tex, 0)), s = fit / res; float lod = max(0., log2(s.x * tx.x));
    vec4 c = textureLod(tex, p, lod);
    float l[9]; for (int i = 0; i < 9; i++) { vec4 k = textureLod(tex, p + vec2(i % 3 - 1, i / 3 - 1) * s * .9, lod); l[i] = mix(.5, dot(k.rgb, vec3(.3, .59, .11)), k.a); }
    float e = length(vec2(l[2] + 2. * l[5] + l[8] - l[0] - 2. * l[3] - l[6], l[6] + 2. * l[7] + l[8] - l[0] - 2. * l[1] - l[2]));
    e = smoothstep(.1, .85, e) * mix(smoothstep(.27 + push * 1.15, .8 + push * .6, uv.x) * .62, smoothstep(.46 + push, .72 + push, uv.y) * .6, tall);
    float shade = smoothstep(.25, 1., textureLod(tex, p - vec2(0, .012), 5.).a) * mix(.2, .45, dark);
    vec3 draw = mix(paper, ink, e), real = mix(mix(paper, vec3(.05, .08, .11), shade), c.rgb * mix(1., .88, dark), c.a);
    float m = smoothstep(-.02, .02, f) * open;
    vec3 col = mix(draw, real, m);
    float end = smoothstep(1., .84, uv.y);
    o = vec4(mix(paper, col, end), 1);
  }`;

const rgb = value => value.match(/[\d.]+/g).slice(0, 3).map(v => v / 255);
let sky;

// Weak devices start with less blur and a lower resolution.
export function isWeakDevice() {
  return (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 4 || Boolean(navigator.connection?.saveData);
}

function createSky() {
  const canvas = document.createElement('canvas');
  const gl = canvas.getContext('webgl2', { antialias: false, powerPreference: 'low-power' });
  if (!gl) return null;
  const compile = (type, source) => { const shader = gl.createShader(type); gl.shaderSource(shader, source); gl.compileShader(shader); return shader; };
  const program = gl.createProgram();
  gl.attachShader(program, compile(gl.VERTEX_SHADER, vertex)); gl.attachShader(program, compile(gl.FRAGMENT_SHADER, fragment)); gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  const u = Object.fromEntries(['res', 'mouse', 'time', 'near', 'intro', 'dark', 'push', 'paper', 'ink'].map(k => [k, gl.getUniformLocation(program, k)]));

  let hero, onPlay, push = 0, ready = false, playing = true, visible = true, frame = 0, clock = 20, last = 0, born = 0, drawn = 0;
  let level = isWeakDevice() ? 1 : 0, sum = 0, count = 0, before = 0;
  const m = { x: .8, y: .5, tx: .8, ty: .5, near: 0, want: 0 };

  const image = new Image();
  image.onload = () => {
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image); gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.MIRRORED_REPEAT); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.MIRRORED_REPEAT);
    ready = true; born = performance.now(); wake();
  };
  image.src = wallImage;

  function setPlaying(value) { playing = value; onPlay?.(value); }
  // When frames get slow, resolution and blur go down first; if that is not enough, the picture stops.
  function measure(now) {
    const dt = now - before; before = now;
    if (dt > 250) return;
    sum += dt;
    if (++count < 40) return;
    const mean = sum / count; sum = count = 0;
    if (mean > 26 && level < 2) { level += 1; root().classList.add('lite'); } else if (mean > 55) setPlaying(false);
  }
  // How far the text reaches beyond the share the picture normally leaves free: sideways on wide screens, downwards on tall ones.
  function fit() {
    if (!hero) return;
    const box = hero.getBoundingClientRect(), tall = box.width / box.height <= .85;
    const words = document.createRange();
    const reach = selector => { words.selectNodeContents(hero.querySelector(selector)); const r = words.getBoundingClientRect(); return tall ? (r.bottom - box.top) / box.height : (r.right - box.left) / box.width; };
    push = Math.min(.3, Math.max(0, Math.max(reach('p'), reach('.acts'), reach('h1')) - (tall ? .48 : .34)));
  }
  function draw() {
    if (!ready || !hero) return;
    const scale = Math.min(devicePixelRatio, [1.5, 1, .7][level]), w = Math.round(hero.clientWidth * scale), h = Math.round(hero.clientHeight * scale);
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    const css = getComputedStyle(document.body), k = reducedMotion() ? 1 : Math.min(1, (performance.now() - born) / 2200);
    gl.viewport(0, 0, w, h); gl.uniform2f(u.res, w, h); gl.uniform2f(u.mouse, m.x, m.y); gl.uniform1f(u.time, clock); gl.uniform1f(u.near, m.near); gl.uniform1f(u.push, push);
    gl.uniform1f(u.intro, 1 - Math.pow(1 - k, 3)); gl.uniform1f(u.dark, root().dataset.theme === 'dark' ? 1 : 0);
    gl.uniform3fv(u.paper, rgb(css.backgroundColor)); gl.uniform3fv(u.ink, rgb(css.color)); gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  function tick(now) {
    frame = 0;
    measure(now);
    if (now - drawn > (level || (m.near < .03 && m.want === 0 && now - born > 2400) ? 30 : 12)) {
      clock += Math.min(.05, (now - last) / 1000 || 0); last = drawn = now;
      m.x += (m.tx - m.x) * .09; m.y += (m.ty - m.y) * .09; m.near += (m.want - m.near) * .06; draw();
    }
    wake();
  }
  function wake() {
    if (reducedMotion() || !playing) { draw(); return; }
    if (!frame && ready && visible && hero && !document.querySelector('dialog[open]')) frame = requestAnimationFrame(tick);
  }
  function hold() { cancelAnimationFrame(frame); frame = 0; }
  function resume() { before = last = performance.now(); sum = count = 0; wake(); }

  const move = e => { const r = hero.getBoundingClientRect(); m.tx = (e.clientX - r.left) / r.width; m.ty = (e.clientY - r.top) / r.height; m.want = e.pointerType === 'mouse' ? 1 : 0; };
  const leave = () => { m.want = 0; };
  const watch = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) { last = performance.now(); wake(); } else hold(); });
  const size = new ResizeObserver(() => { fit(); draw(); });
  window.addEventListener('themechange', draw);

  return {
    hold, resume,
    attach(section, host, callback) {
      hero = section; onPlay = callback; host.append(canvas); callback(playing);
      watch.observe(hero); size.observe(hero); size.observe(hero.querySelector('h1')); resume();
      hero.addEventListener('pointermove', move); hero.addEventListener('pointerleave', leave);
      return () => {
        watch.disconnect(); size.disconnect(); hold(); canvas.remove();
        section.removeEventListener('pointermove', move); section.removeEventListener('pointerleave', leave);
        hero = onPlay = undefined;
      };
    },
    toggle() { setPlaying(!playing); born = Math.min(born, performance.now() - 2200); hold(); last = performance.now(); wake(); },
  };
}

/** Returns null when WebGL2 is missing; the hero then shows a still picture. */
export function getSky() {
  if (sky === undefined) sky = createSky();
  return sky;
}
export const holdSky = () => sky?.hold();
export const resumeSky = () => sky?.resume();
