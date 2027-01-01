import { isStill, onStill } from './still';

/*
 * Makes a photograph live, by drawing it again on a canvas laid over it.
 *
 * ridge: lanterns and windows flicker, and the cloud in the valley drifts. The shader finds them by
 *   colour: a small spot much warmer than its surroundings is a lamp, a pale blue-grey area is cloud.
 * flag: waves travel across the cloth, with the light moving over the folds.
 *
 * When it is off, or WebGL 2 is missing, the plain photograph is what you see.
 */
export type Scene = 'ridge' | 'flag';

const VERT = `#version 300 es
in vec2 p;out vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}`;
const HEAD = `#version 300 es
precision highp float;
in vec2 v;out vec4 o;uniform sampler2D photo;uniform float t,on,shape;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
`;
const FRAG: Record<Scene, string> = {
  ridge: `${HEAD}void main(){
  vec2 u=vec2(v.x,1.-v.y),q=u*vec2(shape,1.);
  vec3 a=textureLod(photo,u,3.).rgb,b=textureLod(photo,u,5.).rgb,far=textureLod(photo,u,7.).rgb;
  float cloud=smoothstep(.56,.7,b.g/max(b.b,.01))*smoothstep(.13,.24,b.b)*smoothstep(.05,.13,b.b-b.r)*smoothstep(.03,.1,a.b-a.r)*on;
  vec2 d=vec2(.022,0.)*cloud;
  float s=t*.055,k=fract(s),m=fract(s+.5);
  vec3 c=textureLod(photo,u,0.).rgb;
  c=mix(c,mix(textureLod(photo,u-d*(k-.5),0.).rgb,textureLod(photo,u-d*(m-.5),0.).rgb,abs(2.*k-1.)),step(.001,cloud));
  float lamp=smoothstep(.04,.2,(a.r-a.b)-max(0.,far.r-far.b)*1.2)*(1.-smoothstep(.07,.15,b.r-b.b))*on;
  float w=n(q*4.)*9.,f=.5+.5*sin(t*2.3+w)*sin(t*3.7+w*1.7);
  c*=1.+lamp*(f-.55)*.75;
  c+=vec3(1.,.52,.18)*lamp*f*.07;
  o=vec4(c,1.);
}`,
  flag: `${HEAD}void main(){
  vec2 u=vec2(v.x,1.-v.y);
  u=.5+(u-.5)*mix(1.,.95,on);
  vec2 q=u*vec2(shape,1.);
  float a=q.x*5.2+q.y*2.4-t*1.9+1.6*n(q*1.3+vec2(-t*.25,0.)),b=q.x*11.+q.y*4.-t*3.1+2.*n(q*2.);
  float gust=.6+.4*n(vec2(t*.3,q.x-t*.2));
  vec2 d=vec2(.35*cos(a),sin(a))*.012+vec2(.3*cos(b),sin(b))*.0035;
  d.x/=shape;
  vec3 c=textureLod(photo,u+d*gust*on,0.).rgb;
  c*=1.+on*gust*(.15*cos(a)+.05*cos(b));
  o=vec4(c,1.);
}`,
};

export type Life = { show(source: HTMLCanvasElement): void; hide(): void; stop(): void };

export function createLife(canvas: HTMLCanvasElement, scene: Scene): Life | undefined {
  const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'low-power' });
  if (!gl) return undefined;
  const prog = gl.createProgram();
  for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG[scene]]] as const) {
    const sh = gl.createShader(type);
    if (!sh) return undefined;
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    gl.attachShader(prog, sh);
  }
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return undefined;
  gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const at = gl.getAttribLocation(prog, 'p');
  gl.enableVertexAttribArray(at);
  gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  const u = Object.fromEntries(['t', 'on', 'shape'].map((name) => [name, gl.getUniformLocation(prog, name)]));

  let showing = false;
  let seen = true;
  let on = 0;
  let clock = 30;
  let last = 0;
  let raf = 0;

  const frame = (now: number) => {
    raf = requestAnimationFrame(frame);
    if (now - last < 32) return;
    const dt = Math.min((now - last) / 1000, 0.1);
    last = now;
    clock += dt;
    on = Math.min(1, on + dt / 1.6);
    gl.uniform1f(u.t, clock);
    gl.uniform1f(u.on, on * on * (3 - 2 * on));
    gl.uniform1f(u.shape, canvas.width / canvas.height);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    canvas.dataset.on = '';
  };
  const check = () => {
    const go = showing && seen && !isStill() && !document.hidden;
    if (go && !raf) raf = requestAnimationFrame(frame);
    if (!go && raf) {
      cancelAnimationFrame(raf);
      raf = 0;
    }
  };
  const io = new IntersectionObserver(([e]) => {
    seen = e.isIntersecting;
    check();
  });
  io.observe(canvas);
  const off = onStill(check);
  document.addEventListener('visibilitychange', check);

  const hide = () => {
    showing = false;
    delete canvas.dataset.on;
    check();
  };
  canvas.addEventListener('webglcontextlost', hide);
  return {
    show(source) {
      canvas.width = source.width;
      canvas.height = source.height;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, source);
      gl.generateMipmap(gl.TEXTURE_2D);
      on = 0;
      showing = true;
      check();
    },
    hide,
    stop() {
      hide();
      io.disconnect();
      off();
      document.removeEventListener('visibilitychange', check);
    },
  };
}

/** Lives over an ordinary picture that fills its box with object-fit: cover. */
export async function livePhoto(canvas: HTMLCanvasElement, img: HTMLImageElement, scene: Scene, signal: AbortSignal) {
  await img.decode();
  if (signal.aborted) return;
  const life = createLife(canvas, scene);
  if (!life) return;
  const copy = document.createElement('canvas');
  const fit = () => {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h) return;
    const k = Math.max(w / img.naturalWidth, h / img.naturalHeight);
    const dpr = Math.min(devicePixelRatio, 1.5, Math.max(1, 1 / k));
    copy.width = Math.round(w * dpr);
    copy.height = Math.round(h * dpr);
    const [fx, fy] = getComputedStyle(img).objectPosition.split(' ').map((p) => parseFloat(p) / 100);
    const iw = img.naturalWidth * k;
    const ih = img.naturalHeight * k;
    copy.getContext('2d')?.drawImage(img, (w - iw) * fx * dpr, (h - ih) * fy * dpr, iw * dpr, ih * dpr);
    life.show(copy);
  };
  const ro = new ResizeObserver(fit);
  ro.observe(canvas);
  signal.addEventListener('abort', () => {
    ro.disconnect();
    life.stop();
  });
}
