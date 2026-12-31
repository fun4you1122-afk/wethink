/**
 * The 3D stage of the Home hero, drawn straight with WebGL 2.
 *
 * Every piece is one shape: a rounded slab whose width, height, corner, depth
 * and edge are numbers. That is why a stroke of the W can turn into a phone or
 * a dashboard, and why the dot is only a slab as deep as it is wide. A story
 * change moves the numbers of the five pieces; nothing is created or removed.
 *
 * No 3D library is loaded for this. The page needs one shape, one film and one
 * sheet of pictures, and a phone should not wait for more than that.
 */

import { ARRIVE, DRIFT, FILES, LYING, SCENES, SHADE_FIT, type Face, type Kind, type Ramp, type Scene, type Slab } from './scenes'

type Num = Float32Array
export type Stage = {
  /** draws one picture; `scroll` runs from 0 to 1 while the hero leaves the screen */
  frame(dt: number, scroll: number): void
  /** moves to a story; `now` skips the movement */
  go(story: number, now?: boolean): void
  /** begins with the opening, or straight in the scene */
  open(opening: boolean): void
  /** seconds since the opening began, or -1 when it is over */
  opening(): number
  /** measures the page again */
  fit(): void
  /** the mouse, from -1 to 1 across the hero */
  look(x: number, y: number): void
  /** a finger dragging sideways, in pixels */
  drag(px: number): void
  /** the visitor paused the stories */
  hold(on: boolean): void
  /** out of sight: the film stops, and is not even loaded before it is needed */
  sleep(on: boolean): void
  /** whether the pictures of this story have arrived */
  ready(story: number): boolean
  destroy(): void
}
type Options = {
  canvas: HTMLCanvasElement
  /** the box the page keeps free for the scene */
  room: HTMLElement
  /** the still stroke the page shows before this code arrives */
  opener: HTMLElement | null
  kind: Kind
  /** leave the film out and keep its still picture */
  noFilm: boolean
  /** the first picture is ready to be drawn */
  onReady: () => void
  /** no picture for now; `onReady` follows if the graphics card comes back */
  onLost: () => void
}

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const mix = (a: number, b: number, k: number) => a + (b - a) * k
const part = (t: number, a: number, b: number) => clamp((t - a) / (b - a))
const inOut = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2)
const out = (x: number) => (x >= 1 ? 1 : 1 - 2 ** (-10 * x))
const smooth = (x: number) => x * x * (3 - 2 * x)

/* ── shaders ───────────────────────────────────────────────────────────── */

const SLAB_V = `#version 300 es
layout(location=0) in vec4 a; layout(location=1) in vec4 b;
uniform mat4 uM, uV; uniform vec4 uS; uniform float uB;
out vec3 vP, vN, vW; flat out float vF;
void main(){
  float reach=b.x, rise=b.y, side=b.z, cap=b.w;
  vec3 p=vec3(a.xy*(uS.xy-uS.z)+a.zw*(uS.z-uB+uB*reach), side*(uS.w*.5-uB+uB*rise));
  if(cap>1.5) p.xy=vec2(0.);
  vec3 n=cap>.5 ? vec3(0.,0.,side) : vec3(a.zw*reach, side*rise);
  vP=p; vN=mat3(uM)*n; vF=cap>.5 ? side : 0.;
  vec4 w=uM*vec4(p,1.); vW=w.xyz; gl_Position=uV*w;
}`

const SLAB_F = `#version 300 es
precision highp float;
in vec3 vP, vN, vW; flat in float vF; out vec4 o;
uniform vec3 uEye; uniform vec4 uS, uK, uUp; uniform mat3 uC;
uniform float uMix, uLive, uPics, uGlint;
uniform sampler2D tStill, tFilm, tPics;
uniform int uKa, uKb; uniform vec4 uMa, uMb, uQa, uQb; uniform vec2 uWash; uniform mat3 uGa, uGb;

vec3 ramp(mat3 g, float t){ return t<.5 ? mix(g[0],g[1],t*2.) : mix(g[1],g[2],t*2.-1.); }
float box(vec2 p, vec2 h, float r){ vec2 q=abs(p)-h+r; return length(max(q,0.))+min(max(q.x,q.y),0.)-r; }
vec3 soft(vec3 a, vec3 b){ return mix(a-(1.-2.*b)*a*(1.-a), a+(2.*b-1.)*(sqrt(a)-a), step(.5,b)); }

/* a pale photo studio: bright ceiling, violet floor, one large softbox */
vec3 studio(vec3 n, vec3 v, vec3 c, float gloss){
  vec3 key=normalize(vec3(900.,700.,800.)), r=reflect(-v,n), body=c*c;
  float up=n.y*.5+.5, lit=max(dot(n,key),0.), hot=max(dot(n,normalize(key+v)),0.);
  float rimlight=.04+.96*pow(1.-clamp(dot(n,v),0.,1.),5.);
  // coloured glass is a little deeper than the frames of the screens
  float deep=mix(mix(1.28,.62,gloss),.96,clamp(uK.x/4.,0.,1.));
  vec3 col=body*deep*(mix(vec3(.74,.66,1.02),vec3(1.1),up)+lit*.62);
  vec3 room=mix(vec3(.46,.38,.76),vec3(1.05),smoothstep(-.7,.85,r.y));
  room+=smoothstep(.70,.95,dot(r,normalize(vec3(-300.,760.,420.))))*1.9;
  col+=room*rimlight*gloss*1.25+pow(hot,mix(26.,110.,gloss))*gloss*.42+smoothstep(.9972,.9992,hot)*.6*gloss;
  return sqrt(clamp(col,0.,1.));
}
vec3 look(int k, vec4 m, vec4 q, float wash, mat3 g, vec2 uv, vec2 own, float t){
  vec3 s=ramp(g,t);
  if(k==0) return s;
  vec2 c=clamp((k==3 ? own.yx : uv)*m.xy+m.zw,q.xy,q.zw);
  if(k==2) return mix(s,texture(tPics,c).rgb,uPics);
  vec3 a=mix(texture(tStill,c).rgb,texture(tFilm,c).rgb,uLive);
  return mix(mix(a,soft(a,s),.7*wash),s,.3*wash);
}
void main(){
  vec3 v=normalize(uEye-vW), n=normalize(vN);
  float t=clamp(vP.y/(2.*uS.y)+.5,0.,1.);
  vec3 rim=ramp(uC,t);
  if(vF<.5){ o=vec4(studio(n,v,rim,uK.w),1.); return; }
  vec2 q=vec2(uUp.x*vP.x-uUp.y*vP.y,uUp.y*vP.x+uUp.x*vP.y), uv=q*uUp.zw+.5; uv.y=1.-uv.y;
  // the piece's own left and right, top and foot: the clip of the first stroke lies along it
  vec2 own=vP.xy/(2.*uS.xy)+.5; own.y=1.-own.y;
  vec3 c;
  if(uMix<.002) c=look(uKa,uMa,uQa,uWash.x,uGa,uv,own,t);
  else if(uMix>.998) c=look(uKb,uMb,uQb,uWash.y,uGb,uv,own,t);
  else c=mix(look(uKa,uMa,uQa,uWash.x,uGa,uv,own,t),look(uKb,uMb,uQb,uWash.y,uGb,uv,own,t),uMix);
  float sd=box(vP.xy,uS.xy,uS.z), aa=fwidth(sd);
  c=mix(c,uC[1],uK.y*.6/(1.+exp(-1.7*(sd+6.5)/9.)));
  float k=uv.x*.3+uv.y*.7, g=k<.3 ? mix(.34,.05,k/.3) : .05*(1.-k)/.7;
  float slide=(uv.x*.42+uv.y*.72-uGlint)/.075;
  c=mix(c,vec3(1.),clamp((g+exp(-slide*slide)*.15)*uK.z,0.,1.));
  if(uK.x>.01) c=mix(c,studio(n,v,rim,uK.w),smoothstep(-uK.x-aa,-uK.x+aa,sd));
  o=vec4(c,1.);
}`

const FLAT_V = `#version 300 es
layout(location=0) in vec2 a; uniform mat4 uM, uV; uniform vec2 uQ; out vec2 vP;
void main(){ vP=a*uQ; gl_Position=uV*uM*vec4(vP,0.,1.); }`

const FLAT_F = `#version 300 es
precision highp float;
in vec2 vP; out vec4 o; uniform vec4 uS, uRect; uniform vec3 uT; uniform vec2 uQ; uniform sampler2D tPics;
float box(vec2 p, vec2 h, float r){ vec2 q=abs(p)-h+r; return length(max(q,0.))+min(max(q.x,q.y),0.)-r; }
void main(){
  if(uT.x<.5){ float a=uT.y/(1.+exp(1.7*box(vP,uS.xy,uS.z)/uT.z)); o=vec4(vec3(.165,.055,.388)*a,a); return; }
  vec2 uv=vP/(2.*uQ)+.5; uv.y=1.-uv.y;
  o=texture(tPics,uRect.xy+uv*uRect.zw)*uT.y;
}`

/* ── the shape ─────────────────────────────────────────────────────────── */

function shape(round = 22, edge = 9) {
  const ring: number[][] = []
  const corner = [[1, 1], [-1, 1], [-1, -1], [1, -1]]
  corner.forEach(([sx, sy], c) => {
    for (let i = 0; i <= round; i++) {
      const a = ((c + i / round) * Math.PI) / 2
      ring.push([sx, sy, Math.cos(a), Math.sin(a)])
    }
  })
  const rows: number[][] = [[0, 1, 1, 2], [0, 1, 1, 1]]
  for (let j = 0; j <= edge; j++) { const f = ((1 - j / edge) * Math.PI) / 2; rows.push([Math.cos(f), Math.sin(f), 1, 0]) }
  for (let j = 0; j <= edge; j++) { const f = ((j / edge) * Math.PI) / 2; rows.push([Math.cos(f), Math.sin(f), -1, 0]) }
  rows.push([0, 1, -1, 1], [0, 1, -1, 2])
  const v: number[] = [], ix: number[] = [], n = ring.length
  rows.forEach((row) => ring.forEach((p) => v.push(...p, ...row)))
  for (let k = 0; k < rows.length - 1; k++) {
    // the face and the edge meet here, but the light on them differs
    if (rows[k][3] === 1 && rows[k + 1][3] === 0) continue
    if (rows[k][3] === 0 && rows[k + 1][3] === 1) continue
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n, a = k * n + i, b = k * n + j
      ix.push(a, a + n, b, b, a + n, b + n)
    }
  }
  return { v: new Float32Array(v), ix: new Uint16Array(ix) }
}

/* ── a piece as a row of numbers, so any two can be blended ────────────── */

const X = 0, Y = 1, Z = 2, RX = 3, RY = 4, RZ = 5, HX = 6, HY = 7, R = 8, D = 9, B = 10, UP = 11
const FRAME = 12, EDGE = 13, SHEEN = 14, GLOSS = 15, SA = 16, SB = 17, SX = 18, SY = 19, RIM = 20, OX = 29, OY = 30, LONG = 31

const pack = (s: Slab) =>
  new Float32Array([s.x, s.y, s.z, s.rx, s.ry, s.rz, s.w / 2, s.h / 2, s.r, s.d, s.b, s.up, s.frame, s.edge, s.sheen, s.gloss, s.sa, s.sb, s.sx, s.sy, ...s.rim.flat(), s.ox, s.oy])

type Piece = {
  now: Num; from: Num; to: Num
  a: Face; b: Face; mix: number
  /** seconds into the move, and how the piece turns on the way */
  t: number; wait: number; spin: number; swap: boolean
}
const LAST = 1.3

export function createStage(o: Options): Stage | null {
  const { canvas, room, kind } = o
  const gl = canvas.getContext('webgl2', {
    alpha: true, antialias: true, premultipliedAlpha: true, depth: true,
    // a computer without a working graphics card gets the still version
    failIfMajorPerformanceCaveat: true,
  })
  if (!gl) return null

  const files = FILES[kind]
  const base = `/hero/film-${kind}`

  /* ── things that live on the graphics card ── */
  type Prog = { p: WebGLProgram; u: Record<string, WebGLUniformLocation | null> }
  let slab: Prog, flat: Prog, shapeVao: WebGLVertexArrayObject | null, quadVao: WebGLVertexArrayObject | null
  let count = 0, tStill: WebGLTexture | null, tFilm: WebGLTexture | null, tPics: WebGLTexture | null
  let alive = false, gone = false

  const program = (vs: string, fs: string): Prog => {
    const p = gl.createProgram()!
    for (const [type, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]] as const) {
      const s = gl.createShader(type)!
      gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(p, s)
    }
    gl.linkProgram(p)
    if (!gl.getProgramParameter(p, gl.LINK_STATUS) && !gl.isContextLost()) {
      const why = gl.getAttachedShaders(p)?.map((s) => gl.getShaderInfoLog(s)).join('\n')
      throw new Error(`hero: ${gl.getProgramInfoLog(p)} ${why}`)
    }
    const u: Prog['u'] = {}
    const n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS) as number
    for (let i = 0; i < n; i++) { const { name } = gl.getActiveUniform(p, i)!; u[name] = gl.getUniformLocation(p, name) }
    return { p, u }
  }
  const texture = (mips: boolean) => {
    const t = gl.createTexture()
    gl.bindTexture(gl.TEXTURE_2D, t)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([225, 215, 245, 255]))
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mips ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR)
    if (mips) {
      gl.generateMipmap(gl.TEXTURE_2D)
      const more = gl.getExtension('EXT_texture_filter_anisotropic')
      if (more) gl.texParameterf(gl.TEXTURE_2D, more.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(8, gl.getParameter(more.MAX_TEXTURE_MAX_ANISOTROPY_EXT) as number))
    }
    return t
  }
  const fill = (t: WebGLTexture | null, src: TexImageSource, mips: boolean, alpha: boolean) => {
    gl.bindTexture(gl.TEXTURE_2D, t)
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, alpha)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src)
    if (mips) gl.generateMipmap(gl.TEXTURE_2D)
  }

  const build = () => {
    slab = program(SLAB_V, SLAB_F)
    flat = program(FLAT_V, FLAT_F)
    const { v, ix } = shape()
    count = ix.length
    shapeVao = gl.createVertexArray(); gl.bindVertexArray(shapeVao)
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, v, gl.STATIC_DRAW)
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 32, 0)
    gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 32, 16)
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, ix, gl.STATIC_DRAW)
    quadVao = gl.createVertexArray(); gl.bindVertexArray(quadVao)
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW)
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)
    gl.bindVertexArray(null)
    tStill = texture(true); tFilm = texture(false); tPics = texture(true)
    gl.useProgram(slab.p); gl.uniform1i(slab.u.tStill, 0); gl.uniform1i(slab.u.tFilm, 1); gl.uniform1i(slab.u.tPics, 2)
    gl.useProgram(flat.p); gl.uniform1i(flat.u.tPics, 2)
    gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL)
    gl.enable(gl.CULL_FACE); gl.cullFace(gl.BACK)
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
    gl.clearColor(0, 0, 0, 0)
    alive = true
  }
  try { build() } catch (e) { console.warn(e); return null }

  /* ── pictures and film ── */
  const picture = (src: string) => {
    const i = new Image()
    i.decoding = 'async'
    i.src = src
    return i.decode().then(() => i)
  }
  let still: HTMLImageElement | null = null, sheet: HTMLImageElement | null = null
  let pics = 0, live = 0, hasFilm = false
  picture(`${base}.webp`).then((i) => {
    if (gone) return
    still = i
    if (alive) fill(tStill, i, true, false)
    o.onReady()
  }).catch(() => { if (!gone) o.onLost() })
  const loadSheet = () => {
    if (sheetAsked) return
    sheetAsked = true
    picture(`/hero/pics-${kind}.webp`).then((i) => {
      if (gone) return
      sheet = i
      if (alive) fill(tPics, i, true, true)
    }).catch(() => { sheetAsked = false })
  }
  let sheetAsked = false

  let video: HTMLVideoElement | null = null, fresh = false, seen = -1, quiet = 0
  /** whether the browser tells us about every new film frame */
  let counts = false
  const play = () => { if (video && !held && !asleep) video.play().catch(() => {}) }
  const loadFilm = () => {
    if (video || o.noFilm) return
    const v = document.createElement('video')
    v.muted = v.defaultMuted = v.loop = v.playsInline = true
    v.setAttribute('muted', ''); v.setAttribute('playsinline', '')
    v.setAttribute('aria-hidden', 'true'); v.tabIndex = -1
    v.preload = 'auto'
    v.style.cssText = 'position:absolute;left:0;top:0;width:2px;height:2px;opacity:0;pointer-events:none'
    v.src = `${base}.mp4`
    canvas.parentElement?.appendChild(v)
    video = v
    type Next = HTMLVideoElement & { requestVideoFrameCallback?: (f: () => void) => number }
    const next = v as Next
    if (next.requestVideoFrameCallback) {
      counts = true
      const again = () => { fresh = true; if (!gone) next.requestVideoFrameCallback!(again) }
      next.requestVideoFrameCallback(again)
    }
    play()
  }
  const load = () => { loadFilm(); loadSheet(); play() }
  // some phones only start a film after the first touch
  const nudge = () => { if (video?.paused) play() }
  window.addEventListener('pointerup', nudge, { passive: true })

  /* ── the page: how large the picture is, and where the scene stands ── */
  let W = 1, H = 1, sharp = 1, scale = 1, eye = 1500
  /** a new size empties the canvas, so it waits for the next drawing */
  let refit = false
  let cx = 0, cy = 0, roomW = 1, roomH = 1, off = [0, 0], aside = 0
  let start = { x: 0, y: 0, s: 1 }
  const view = new Float32Array(16)
  const need = (s: Scene) => Math.min(roomW / s.box[0], roomH / s.box[1])

  const fit = () => {
    const c = canvas.getBoundingClientRect(), r = room.getBoundingClientRect()
    if (!c.width || !c.height || !r.width || !r.height) return
    W = c.width; H = c.height; roomW = r.width; roomH = r.height
    cx = r.left - c.left + r.width / 2 - W / 2
    cy = H / 2 - (r.top - c.top + r.height / 2)
    const pixels = Math.max(1, Math.min(window.devicePixelRatio || 1, 2) * sharp)
    const most = Math.sqrt(5.2e6 / (W * H))
    const d = Math.min(pixels, most)
    const w = Math.round(W * d), h = Math.round(H * d)
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h }
    scale = need(SCENES[0])
    // on a phone held sideways the chat buttons cover the right edge, so the stories keep to the left
    aside = W > H && H < 520 ? 44 : 0
    group.to = stand(SCENES[story])
    if (group.t > 98) group.now = [...group.to]
    eye = 1500 * scale
    // the logo is seen slightly from its left, as in the approved design
    off = [cx - (223 + SCENES[0].box[2]) * scale, cy - (12 + SCENES[0].box[3]) * scale]
    const near = eye * 0.05, far = eye * 7
    view.fill(0)
    view[0] = (2 * eye) / W; view[5] = (2 * eye) / H
    view[8] = (-2 * off[0]) / W; view[9] = (-2 * off[1]) / H; view[10] = -(far + near) / (far - near); view[11] = -1
    view[12] = (2 * off[0] * eye) / W; view[13] = (2 * off[1] * eye) / H
    view[14] = (eye * (far + near) - 2 * far * near) / (far - near); view[15] = eye
    // the opening begins exactly where the page already shows the first stroke
    const first = SCENES[0].parts[0].slab
    let wide = Math.min(W * 0.64, H * 0.42), ox = 0, oy = 0
    if (o.opener?.offsetWidth) {
      const q = o.opener.getBoundingClientRect()
      wide = o.opener.offsetWidth
      ox = q.left + q.width / 2 - c.left - W / 2
      oy = H / 2 - (q.top + q.height / 2 - c.top)
    }
    // the outline is widest just behind the rounded edge
    const front = first.z + first.d / 2, widest = front - first.b
    const s = wide / (first.w + (widest * wide) / eye), big = eye / (eye - front * s)
    start = { s, x: (ox - off[0]) / big - first.x * s, y: (oy - off[1]) / big - first.y * s }
  }

  /* ── the pieces ── */
  const pieces: Piece[] = SCENES[0].parts.map((p) => {
    const n = pack(p.slab)
    return { now: n, from: n.slice(), to: n.slice(), a: p.face, b: p.face, mix: 0, t: 99, wait: 0, spin: 0, swap: false }
  })
  /** how the whole scene is turned, its size next to the logo, and its middle */
  const stand = (s: Scene) => {
    const size = need(s), spare = Math.max(0, roomW - s.box[0] * size) / 2
    return [s.yaw, s.pitch, size / scale, s.box[2] + Math.min(spare + 12, aside) / size, s.box[3]]
  }
  const group = { t: 99, from: stand(SCENES[0]), now: stand(SCENES[0]), to: stand(SCENES[0]) }
  const gate = { on: 0, from: 0, to: 0, t: 99 }
  let story = 0, clock = 0, opened = -1, held = false, asleep = false
  let tx = 0, ty = 0, px = 0, py = 0, vx = 0, vy = 0, pull = 0, pullTo = 0

  const same = (a: Face, b: Face) => a.k === b.k && (a.k === 'plain' ? a === b : a.k === 'pic' ? a.name === (b as typeof a).name : a.clip === (b as typeof a).clip)

  const go = (n: number, now = false) => {
    const scene = SCENES[n]
    if (scene.gate || scene.parts.some((p) => p.face.k === 'pic')) loadSheet()
    const back = n < story && !(story === SCENES.length - 1 && n === 0)
    scene.parts.forEach((p, i) => {
      const q = pieces[i]
      if (q.t < LAST && q.mix > 0.5) q.a = q.b
      else if (q.t >= LAST) q.a = q.b
      q.b = p.face
      q.from.set(q.now)
      // the shortest way round
      q.from[RY] = ((q.from[RY] + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI
      q.to = pack(p.slab)
      q.swap = !same(q.a, q.b)
      q.mix = q.swap ? 0 : 1
      const hidden = p.slab.ox || p.slab.oy
      q.spin = i < 4 && q.swap && !hidden ? (p.spin || 1) * (back ? -1 : 1) : 0
      q.wait = [0, 0.07, 0.03, 0.12, 0.05][i]
      q.t = 0
      if (now) { q.t = 99; q.now.set(q.to); q.mix = 1 }
    })
    group.from = [...group.now]
    group.to = stand(scene)
    group.t = 0
    gate.from = gate.on; gate.to = scene.gate ? 1 : 0; gate.t = 0
    if (now) { group.t = 99; group.now = [...group.to]; gate.t = 99; gate.on = gate.to }
    story = n
  }

  /* ── drawing ── */
  const G = new Float32Array(16), M = new Float32Array(16)
  const setGroup = (x: number, y: number, yaw: number, pitch: number, s: number) => {
    const a = Math.cos(yaw), b = Math.sin(yaw), c = Math.cos(pitch), d = Math.sin(pitch)
    G.set([a * s, 0, -b * s, 0, b * d * s, c * s, a * d * s, 0, b * c * s, -d * s, a * c * s, 0, x, y, 0, 1])
  }
  /** group × place × turn × nod × (shift) × tilt */
  const setPiece = (x: number, y: number, z: number, rx: number, ry: number, rz: number, sx = 0, sy = 0, sz = 0) => {
    const cy_ = Math.cos(ry), sy_ = Math.sin(ry), cx_ = Math.cos(rx), sx_ = Math.sin(rx), cz = Math.cos(rz), sz_ = Math.sin(rz)
    const A = [cy_, 0, -sy_], Bc = [sy_ * sx_, cx_, cy_ * sx_], C = [sy_ * cx_, -sx_, cy_ * cx_]
    const L = [
      [cz * A[0] + sz_ * Bc[0], cz * A[1] + sz_ * Bc[1], cz * A[2] + sz_ * Bc[2]],
      [-sz_ * A[0] + cz * Bc[0], -sz_ * A[1] + cz * Bc[1], -sz_ * A[2] + cz * Bc[2]],
      C,
      [x + A[0] * sx + Bc[0] * sy + C[0] * sz, y + A[1] * sx + Bc[1] * sy + C[1] * sz, z + A[2] * sx + Bc[2] * sy + C[2] * sz],
    ]
    for (let k = 0; k < 4; k++) for (let i = 0; i < 4; i++) M[k * 4 + i] = G[i] * L[k][0] + G[4 + i] * L[k][1] + G[8 + i] * L[k][2] + (k === 3 ? G[12 + i] : 0)
  }
  const map = new Float32Array(4), lim = new Float32Array(4)
  const show = (f: Face, c: Num, across: number, up: number, side: 'a' | 'b') => {
    const u = slab.u
    gl.uniform1i(u[side === 'a' ? 'uKa' : 'uKb'], f.k === 'plain' ? 0 : f.k === 'pic' ? 2 : f.clip === LYING ? 3 : 1)
    gl.uniformMatrix3fv(u[side === 'a' ? 'uGa' : 'uGb'], false, (f.g as Ramp).flat())
    if (f.k === 'plain') return
    const [aw, ah] = f.k === 'film' ? files.film : files.sheet
    const [bx, by, bw, bh] = f.k === 'film' ? files.clips[f.clip] : files.pics[f.name]
    const lying = f.k === 'film' && f.clip === LYING
    const pw = lying ? bh : bw, ph = lying ? bw : bh
    const hw = lying ? c[HX] : across, hh = lying ? c[HY] : up
    const zoom = f.k === 'film' ? f.zoom : 1
    // cover the piece without stretching the picture
    const k = Math.max((2 * hw) / pw, (2 * hh) / ph) * zoom
    const vw = (2 * hw) / (pw * k), vh = (2 * hh) / (ph * k)
    const x0 = clamp((f.k === 'film' ? f.x : 0.5) - vw / 2, 0, 1 - vw)
    const y0 = f.k === 'film' ? clamp(f.y - vh / 2, 0, 1 - vh) : 0
    map[0] = (bw * (lying ? vh : vw)) / aw; map[1] = (bh * (lying ? vw : vh)) / ah
    map[2] = (bx + bw * (lying ? y0 : x0)) / aw; map[3] = (by + bh * (lying ? x0 : y0)) / ah
    lim[0] = (bx + 0.75) / aw; lim[1] = (by + 0.75) / ah; lim[2] = (bx + bw - 0.75) / aw; lim[3] = (by + bh - 0.75) / ah
    gl.uniform4fv(u[side === 'a' ? 'uMa' : 'uMb'], map); gl.uniform4fv(u[side === 'a' ? 'uQa' : 'uQb'], lim)
  }

  const cur = pieces.map(() => new Float32Array(LONG))
  type Late = { z: number; draw: () => void }

  const frame = (dt: number, scroll: number) => {
    if (!alive || gone) return
    if (refit) { refit = false; fit() }
    if (!held) clock += dt
    if (opened >= 0) opened += dt

    /* the film */
    if (video && video.readyState >= 2 && !asleep) {
      const at = video.currentTime
      // the clock is the fallback where those messages do not come
      if (fresh || (at !== seen && ++quiet > (counts ? 9 : 0))) {
        fresh = false; seen = at; quiet = 0
        gl.activeTexture(gl.TEXTURE1)
        try { fill(tFilm, video, false, false); hasFilm = true } catch { /* keep the still */ }
      }
    }
    if (hasFilm && live < 1) live = Math.min(1, live + dt / 0.35)
    if (sheet && pics < 1) pics = Math.min(1, pics + dt / 0.4)

    /* the mouse pulls gently, like a spring */
    const h = Math.min(dt, 0.03)
    vx += ((tx - px) * 62 - vx * 13) * h; px += vx * h
    vy += ((ty - py) * 62 - vy * 13) * h; py += vy * h
    pull += (pullTo - pull) * (1 - Math.exp(-dt * 14))

    /* where every piece is right now */
    const t = opened
    const intro = t >= 0
    pieces.forEach((q, i) => {
      if (q.t < 98) {
        q.t += dt
        const e = inOut(part(q.t, q.wait, q.wait + LAST - 0.12))
        for (let n = 0; n < LONG; n++) q.now[n] = mix(q.from[n], q.to[n], e)
        const arc = Math.sin(Math.PI * e)
        q.now[Z] += arc * (q.spin ? 210 : 60)
        q.now[RY] += q.spin * 2 * Math.PI * e
        if (q.swap) q.mix = q.spin ? (e > 0.5 ? 1 : 0) : smooth(part(e, 0.3, 0.75))
        if (q.t > LAST + q.wait) { q.now.set(q.to); q.mix = 1; q.a = q.b; q.t = 99 }
      }
      const c = cur[i]
      c.set(q.now)
      c[X] += (c[OX] * W) / scale; c[Y] += (c[OY] * H) / scale
      const w = clock * 0.95 + i * 1.7
      if (story > 0 || q.t < 98) {
        const calmly = story > 0 ? 1 : 0
        c[Y] += Math.sin(w * 1.1) * 4 * calmly; c[RY] += Math.sin(w) * 0.03 * calmly
      }
      if (intro) {
        const p = 1 - out(part(t, 0.3 + [0, 0.12, 0.05, 0.2, 0.25][i], 2.3 + [0, 0.12, 0.05, 0.2, 0.2][i])), A = ARRIVE[i]
        c[X] += A[0] * p; c[Y] += A[1] * p; c[Z] += A[2] * p; c[RX] += A[3] * p; c[RY] += A[4] * p; c[RZ] += A[5] * p
      }
      if (scroll > 0) {
        const s = scroll * scroll * 1.5 + scroll * 0.35, A = DRIFT[i]
        c[X] += A[0] * s; c[Y] += A[1] * s; c[Z] += A[2] * s; c[RY] += A[3] * s
      }
    })
    if (group.t < 98) {
      group.t += dt
      const e = inOut(part(group.t, 0, LAST))
      group.now = group.now.map((_, i) => mix(group.from[i], group.to[i], e))
      if (group.t > LAST) { group.now = [...group.to]; group.t = 99 }
    }
    if (gate.t < 98) {
      gate.t += dt
      const e = gate.to ? out(part(gate.t, 0.32, 1.75)) : inOut(part(gate.t, 0, 0.75))
      gate.on = mix(gate.from, gate.to, e)
      if (gate.t > 1.8) { gate.on = gate.to; gate.t = 99 }
    }

    /* the whole scene */
    const sway = intro ? smooth(part(t, 2, 3.4)) : 1
    let yaw = group.now[0] + sway * (story ? 0.02 : 0.075) * Math.sin(clock * 1.05 + 0.4)
    let pitch = group.now[1] + sway * (story ? 0.012 : 0.022) * Math.sin(clock * 0.8 + 1)
    let s = scale * group.now[2]
    const hx = (223 + SCENES[0].box[2]) * scale - group.now[3] * s, hy = (12 + SCENES[0].box[3]) * scale - group.now[4] * s
    let gx = hx, gy = hy
    if (intro) {
      const k = inOut(part(t, 0.35, 2.35))
      s = Math.exp(mix(Math.log(start.s), Math.log(s), k))
      gx = mix(start.x, hx, k); gy = mix(start.y, hy, k)
      yaw = mix(0, yaw, k); pitch = mix(0, pitch, k)
      if (t > 2.7) opened = -1
    }
    yaw += px * 0.15 + pull * 0.0014; pitch -= py * 0.09
    gx += pull * 0.32
    setGroup(gx, gy, yaw, pitch, s)
    const glint = 0.5 - (yaw + 0.33) * 2.4 + py * 0.12

    gl.viewport(0, 0, canvas.width, canvas.height)
    gl.depthMask(true)
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tStill)
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, tFilm)
    gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, tPics)

    /* solid pieces first */
    const soft: Late[] = []
    gl.disable(gl.BLEND); gl.enable(gl.CULL_FACE)
    gl.useProgram(slab.p); gl.bindVertexArray(shapeVao)
    const u = slab.u
    gl.uniformMatrix4fv(u.uV, false, view); gl.uniform3f(u.uEye, 0, 0, eye)
    gl.uniform1f(u.uLive, live); gl.uniform1f(u.uPics, pics); gl.uniform1f(u.uGlint, glint)
    pieces.forEach((q, i) => {
      const c = cur[i]
      setPiece(c[X], c[Y], c[Z], c[RX], c[RY], c[RZ])
      const reach = (Math.hypot(c[HX], c[HY]) + c[D]) * s
      // behind the camera, or well outside the picture
      if (M[14] > eye * 0.93) return
      const far = eye / (eye - M[14])
      if (Math.abs(M[12] * far + off[0]) - reach * far > W / 2 + 40 || Math.abs(M[13] * far + off[1]) - reach * far > H / 2 + 40) return
      const a = c[RZ] * c[UP], ca = Math.cos(a), sa = Math.sin(a), ix = c[HX] - c[R], iy = c[HY] - c[R]
      const hw = Math.abs(ix * ca) + Math.abs(iy * sa) + c[R], hh = Math.abs(ix * sa) + Math.abs(iy * ca) + c[R]
      gl.uniformMatrix4fv(u.uM, false, M)
      gl.uniform4f(u.uS, c[HX], c[HY], c[R], c[D]); gl.uniform1f(u.uB, Math.min(c[B], c[R], c[D] / 2))
      gl.uniform4f(u.uK, c[FRAME], c[EDGE], c[SHEEN], c[GLOSS])
      gl.uniform4f(u.uUp, ca, sa, 0.5 / hw, 0.5 / hh)
      gl.uniformMatrix3fv(u.uC, false, c.subarray(RIM, RIM + 9))
      gl.uniform1f(u.uMix, q.mix)
      if (q.mix < 0.998) show(q.a, c, hw, hh, 'a')
      if (q.mix > 0.002) show(q.b, c, hw, hh, 'b')
      gl.uniform2f(u.uWash, q.a.k === 'film' ? q.a.wash : 0, q.b.k === 'film' ? q.b.wash : 0)
      gl.drawElements(gl.TRIANGLES, count, gl.UNSIGNED_SHORT, 0)
      soft.push({
        z: M[14] - 40 * s,
        draw: () => {
          const blur = c[SB]
          setPiece(c[X], c[Y], c[Z], c[RX], c[RY], c[RZ], c[SX], c[SY], -c[D] / 2 - blur)
          gl.uniformMatrix4fv(flat.u.uM, false, M)
          gl.uniform2f(flat.u.uQ, c[HX] + blur * 3.3, c[HY] + blur * 3.3)
          gl.uniform4f(flat.u.uS, c[HX] * 0.97, c[HY] * 0.98, c[R] * 0.97, 0)
          // a piece turned on its edge throws hardly any shadow
          gl.uniform3f(flat.u.uT, 0, c[SA] * Math.abs(Math.cos(c[RY])), blur)
        },
      })
    })

    /* then everything soft or see-through, from the back to the front */
    const g = SCENES[1].gate!
    if (gate.on > 0.004 && sheet) {
      const e = 1 - gate.on, gh = g.h / 2, gw = (gh * files.pics.gate[2]) / files.pics.gate[3]
      const drift = scroll * scroll * 1.5 + scroll * 0.35
      // it comes in from the right and leaves upwards
      const right = gate.to ? (W / scale) * 0.62 * e : 0, up = gate.to ? 0 : (H / scale) * 0.95 * e
      const at = [g.x + right, g.y + up + Math.sin(clock * 1.1 + 2) * 4 + 60 * drift, g.z + 330 * drift] as const
      const ry = g.ry - 1.1 * e + Math.sin(clock * 0.95 + 1) * 0.03
      const quad = (shade: boolean) => () => {
        const [x, y, w, hh] = files.pics[shade ? 'shade' : 'gate'], k = shade ? SHADE_FIT : 1
        setPiece(at[0], at[1], at[2], 0.03, ry, 0, shade ? 13 : 0, shade ? -15 : 0, shade ? -24 : 0)
        gl.uniformMatrix4fv(flat.u.uM, false, M)
        gl.uniform2f(flat.u.uQ, gw * k, gh * k)
        gl.uniform4f(flat.u.uRect, x / files.sheet[0], y / files.sheet[1], w / files.sheet[0], hh / files.sheet[1])
        gl.uniform3f(flat.u.uT, 1, (shade ? 0.5 : 1) * pics, 1)
      }
      setPiece(...at, 0.03, ry, 0)
      soft.push({ z: M[14] - 24 * s, draw: quad(true) }, { z: M[14], draw: quad(false) })
    }
    gl.enable(gl.BLEND); gl.depthMask(false); gl.disable(gl.CULL_FACE)
    gl.useProgram(flat.p); gl.bindVertexArray(quadVao); gl.uniformMatrix4fv(flat.u.uV, false, view)
    soft.sort((a, b) => a.z - b.z).forEach((l) => { l.draw(); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4) })
    gl.bindVertexArray(null)

    pace(dt)
  }

  /* ── a slower machine gets a slightly softer picture, not a slower one ── */
  let times: number[] = [], settle = 0, first = 0, tries = 0
  const pace = (dt: number) => {
    settle += dt
    if (settle < 1.2 || tries > 2) return
    times.push(dt)
    if (times.length < 50) return
    const mid = times.sort((a, b) => a - b)[25]
    times = []; settle = 0.6
    if (tries === 2 && mid > first * 0.88) {
      // no help: a phone that saves power shows 30 pictures a second whatever they cost, so it keeps the sharp ones
      sharp = 1; tries = 3; refit = true
    } else if (mid > 0.026) {
      first ||= mid; sharp *= 0.78; tries++; refit = true
    }
  }

  const lost = (e: Event) => { e.preventDefault(); alive = false; opened = -1; o.onLost() }
  const found = () => {
    if (gone) return
    try { build() } catch { return }
    if (still) fill(tStill, still, true, false)
    if (sheet) fill(tPics, sheet, true, true)
    live = 0; hasFilm = false
    fit(); o.onReady()
  }
  canvas.addEventListener('webglcontextlost', lost)
  canvas.addEventListener('webglcontextrestored', found)
  fit()

  return {
    frame, go, fit,
    open: (opening) => { opened = opening ? 0 : -1 },
    opening: () => opened,
    look: (x, y) => { tx = x; ty = y },
    drag: (d) => { pullTo = d },
    hold: (on) => { held = on; if (on) video?.pause(); else play() },
    sleep: (on) => { asleep = on; if (on) video?.pause(); else load() },
    ready: (n) => pics > 0 || !(SCENES[n].gate || SCENES[n].parts.some((p) => p.face.k === 'pic')),
    destroy: () => {
      gone = true; alive = false
      window.removeEventListener('pointerup', nudge)
      canvas.removeEventListener('webglcontextlost', lost)
      canvas.removeEventListener('webglcontextrestored', found)
      if (video) { video.pause(); video.removeAttribute('src'); video.load(); video.remove() }
      ;[tStill, tFilm, tPics].forEach((t) => gl.deleteTexture(t))
      gl.deleteProgram(slab.p); gl.deleteProgram(flat.p)
      // browsers only keep a few of these alive
      if (!canvas.isConnected) gl.getExtension('WEBGL_lose_context')?.loseContext()
    },
  }
}
