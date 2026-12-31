/**
 * The opening of the Ambassador's letter, drawn straight with WebGL 2.
 *
 * An envelope addressed to us flies in, turns round and opens. The letter comes
 * out, unfolds on the way to its place on the page, light passes over it and the
 * signature is written. After that the page's own picture is in charge again.
 *
 * The letter and the Embassy's emblem are the only pictures. The envelope, its
 * silk and the petals are drawn by the code below, sharp at every size, so there
 * is nothing more to load. The whole scene is a function of one number, the
 * seconds since it began: it can be drawn at any moment and in any order.
 */

export type LetterStage = {
  /** takes its place in the opened page; `host` is where the scene is shown */
  enter(host: HTMLElement, sheet: HTMLElement, card: HTMLElement): void
  /** draws the scene as it is `t` seconds after it began; `waited` keeps the envelope afloat while it waits */
  draw(t: number, waited?: number): void
  /** measures the page again */
  fit(): void
  /** draws fewer pixels from now on, for a device that cannot keep up; twice at most */
  ease(): void
  /** the pictures have arrived; the scene must not go past `NEEDS` before that */
  ready(): boolean
  /** the graphics card was taken away */
  lost(): boolean
  /** leaves the page and gives back the memory of its picture */
  leave(): void
}

type Options = {
  /** `folds` are the two heights at which the sheet is folded, from 0 at the top to 1 */
  letter: { image: string; width: number; height: number; folds: number[] }
  emblem: string
  signing: string
  /** the two lines on the envelope, and the font they are set in */
  address: [string, string]
  font: string
}

/**
 * One stage for as long as the page is open, however often the letter is: a
 * browser allows only a few of these at a time and takes the oldest away when
 * there are too many, which on Home would be the hero's.
 */
let kept: LetterStage | null = null
export function letterStage(o: Options): LetterStage | null {
  if (kept?.lost()) kept = null
  return (kept ??= createStage(o))
}

/** the moments of the scene, in seconds */
export const NEEDS = 0.98, CARD = 2.3, LANDED = 2.72, SIGNED = 4.25, OVER = 7.6

/** the signature's place on the sheet: left, top, width, height */
const INK = [800 / 1440, 1196 / 1478, 400 / 1440, 148 / 1478]

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const mix = (a: number, b: number, k: number) => a + (b - a) * k
const part = (t: number, a: number, b: number) => clamp((t - a) / (b - a))
const rad = Math.PI / 180

/** the same curves CSS uses, written cubic-bezier(a, b, c, d) */
const curve = (a: number, b: number, c: number, d: number) => (x: number) => {
  if (x <= 0) return 0
  if (x >= 1) return 1
  let lo = 0, hi = 1, s = x
  const at = (p: number, q: number, k: number) => 3 * p * k * (1 - k) ** 2 + 3 * q * k * k * (1 - k) + k ** 3
  for (let i = 0; i < 22; i++) { if (at(a, c, s) < x) lo = s; else hi = s; s = (lo + hi) / 2 }
  return at(b, d, s)
}
const ARRIVE = curve(0.2, 0.75, 0.25, 1)
const TURN = curve(0.55, 0, 0.2, 1)
const LIFT = curve(0.45, 0, 0.2, 1)
const FALL = curve(0.5, 0, 0.8, 0.5)
const FLY = curve(0.45, 0, 0.12, 1)
const EVEN = curve(0.45, 0.05, 0.55, 0.95)

/* ── shaders ───────────────────────────────────────────────────────────── */

const HEAD = `#version 300 es
precision highp float;
`
// `uV` is half the width, half the height and the distance of the eye. What lies at
// depth 0 is as large as on the page, which is how the letter can land on its picture.
const PLACE = `uniform mat4 uM; uniform vec3 uV;
vec4 place(vec3 p){ vec4 w=uM*vec4(p,1.); return vec4(w.xy/uV.xy,0.,1.-w.z/uV.z); }
`
const TOOLS = `
const vec3 L=vec3(-.362,.523,.772);
const float HH=.3125, LEN=.385;
float rnd(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
float grain(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(rnd(i),rnd(i+vec2(1.,0.)),f.x),mix(rnd(i+vec2(0.,1.)),rnd(i+vec2(1.,1.)),f.x),f.y); }
float smax(float a, float b, float k){ float h=max(k-abs(a-b),0.)/k; return max(a,b)+h*h*k*.25; }
float box(vec2 p, vec2 h, float r){ vec2 q=abs(p)-h+r; return length(max(q,0.))+min(max(q.x,q.y),0.)-r; }
float edge(float d){ return clamp(.5-d/max(fwidth(d),1e-5),0.,1.); }
// never thinner than a dot of the screen, or it would break into dashes
float line(float d, float w){ return edge(abs(d)-max(w,.55*fwidth(d))); }
float lit(vec3 n, float k){ return 1.+k*(dot(n,L)-L.z); }
// on a light page shade is lilac, not grey (and the power of a number below zero is not a colour)
vec3 tone(float k){ k=max(k,0.); return vec3(pow(k,.98),pow(k,1.1),pow(k,.78)); }
vec3 paper(vec2 p){ return vec3(1.,.985,.952)*(1.+.013*(grain(p*vec2(210.,70.))-.5)+.011*(grain(p*vec2(60.,40.)+7.)-.5)); }
vec3 gold(vec3 n, float at){ float s=pow(max(dot(n,normalize(L+vec3(0.,0.,1.))),0.),18.);
  return mix(mix(vec3(.72,.52,.18),vec3(.92,.75,.38),.35+.65*s),vec3(1.,.95,.80),.85*exp(-at*at*9.)); }
vec3 silk(vec2 p, float turn){
  float k=clamp(.5+p.x*1.06-p.y*.22,0.,1.);
  vec3 c=k<.5 ? mix(vec3(.10,.74,.80),vec3(.40,.55,1.),k*2.) : mix(vec3(.40,.55,1.),vec3(.66,.45,1.),k*2.-1.);
  float s=.5+.5*sin(p.x*5.4+p.y*8.6+turn+1.5*sin(p.y*4.2+p.x*2.4-turn*.6));
  return mix(c*.88,c*1.03,s)+s*s*s*s*s*.27+(grain(p*vec2(46.,560.))-.5)*.03;
}
`

const FLAT_V = `${HEAD}layout(location=0) in vec2 a; uniform vec4 uQ; out vec2 vP;
${PLACE}void main(){ vP=uQ.xy+a*uQ.zw; gl_Position=place(vec3(vP,0.)); }`

/** the envelope: its inside, the pocket in front, or the side with the address */
const ENVELOPE_F = `${HEAD}in vec2 vP; out vec4 o;
uniform int uPart; uniform vec3 uN; uniform vec3 uE; uniform sampler2D tText;
${TOOLS}
float sides(vec2 p){ p.x=-abs(p.x); vec2 n=normalize(vec2(HH,.46));
  return smax(dot(p-vec2(-.5,HH),n),dot(p-vec2(-.5,-HH-.03),vec2(n.x,-n.y)),.06); }
float foot(vec2 p){ vec2 n=normalize(vec2(HH+.05,.5));
  return smax(dot(p-vec2(.5,-HH),n),dot(vec2(-p.x,p.y)-vec2(.5,-HH),n),.08); }
float flap(vec2 p){ vec2 q=vec2(abs(p.x),HH-p.y), n=normalize(vec2(LEN,.5));
  float t=smax(dot(q-vec2(.5,0.),n),dot(vec2(-q.x,q.y)-vec2(.5,0.),n),.09)-.016*sin(clamp(q.y/LEN,0.,1.)*3.1416);
  return min(t,length((q-vec2(0.,LEN-.03))*vec2(1.315,1.))-.088); }
void main(){
  vec2 p=vP; float d=box(p,vec2(.5,HH),.016), l=lit(uN,.24), at=p.x*.8+p.y*.6-uE.z;
  if(uPart==2){
    p.x=-p.x;
    vec3 c=paper(p+3.);
    c=mix(c,gold(uN,at),line(box(p,vec2(.5,HH)-.036,.006),.0013));
    vec2 t=(p-vec2(0.,-.004))/vec2(.36,.18);
    if(abs(t.x)<1.&&abs(t.y)<1.) c*=mix(vec3(1.),texture(tText,vec2(t.x,-t.y)*.5+.5).rgb,.94);
    c*=tone(l*(1.-.05*exp(min(d,0.)/.012))*(1.-.05*(p.x*.7-p.y)));
    float a=edge(d); o=vec4(c*a,a); return;
  }
  float s=sides(p), f=foot(p), pocket=min(s,f), over=flap(p), open=uE.x;
  // the closed flap lies on the pocket and shades it
  float under=.24*pow(max(1.-open,0.),2.2)/(1.+exp(over/(.007+.09*open)));
  if(uPart==0){
    vec3 c=mix(paper(p),silk(p+vec2(0.,.3),uE.y)*(.90+.08*smoothstep(-.05,HH,p.y)),edge(d+.018));
    c*=tone((1.-.30*exp(-max(pocket,0.)/.04))*(1.-.12*exp(-(HH-p.y)/.016))*(1.-under)*l);
    float a=edge(d); o=vec4(c*a,a); return;
  }
  float a=edge(max(pocket,d));
  float isFoot=edge(f);
  vec3 c=paper(p+vec2(1.7,.4));
  float k=mix(.972,1.,isFoot)*(1.-.17*(1.-isFoot)*exp(-max(f,0.)/.014));
  c+=.05*exp(-abs(f+.003)/.0028)*isFoot+.035*exp(-abs(s+.003)/.0028)*(1.-isFoot);
  c*=tone(k*l*(1.-under)*(1.-.07*exp(min(d,0.)/.012))*(1.-.06*(p.x*.7-p.y)));
  // and the pocket shades what stands in it
  float sh=(1.-a)*.28*exp(-max(pocket,0.)/.013)*edge(d);
  o=vec4(c*a+vec3(.17,.10,.28)*sh,a+sh);
}`

/** a sheet that bends along its length; the shape of the bend is worked out for every picture */
const SHEET_V = `${HEAD}layout(location=0) in vec2 a; uniform vec4 uP[ROWS]; uniform float uS[ROWS]; uniform float uX;
out vec2 vP; out vec3 vN;
${PLACE}void main(){ int i=int(a.y+.5); vec4 q=uP[i]; vP=vec2(a.x*uX,uS[i]); vN=mat3(uM)*vec3(0.,q.zw); gl_Position=place(vec3(vP.x,q.xy)); }`

const FLAP_F = `${HEAD}in vec2 vP; in vec3 vN; out vec4 o; uniform vec3 uE; uniform sampler2D tSeal;
${TOOLS}
void main(){
  vec2 p=vP, n2=normalize(vec2(LEN,.5));
  float d=smax(dot(p-vec2(.5,0.),n2),dot(vec2(-p.x,p.y)-vec2(.5,0.),n2),.09)-.016*sin(clamp(p.y/LEN,0.,1.)*3.1416);
  d=max(d,box(p-vec2(0.,HH),vec2(.5,HH),.016));
  vec2 q=(p-vec2(0.,LEN-.03))/vec2(.0646,.085);
  vec3 n=normalize(vN); float at=p.x*.8-p.y*.6-uE.z, a=edge(d);
  if(gl_FrontFacing){
    float ring=length(q)-1.;
    vec3 c=paper(p+5.);
    c=mix(c,gold(n,at),line(d+.024,.0015));
    c*=tone(lit(n,.24)*(1.-.06*exp(min(d,0.)/.012))*(1.-.30*exp(-max(length(q-vec2(-.04,.06))-1.,0.)/.12)));
    vec4 e=abs(q.x)<1.&&abs(q.y)<1. ? texture(tSeal,q*.5+.5) : vec4(0.);
    float w=(q.x*.5+q.y*.35-uE.z*2.2)*3.2;
    e.rgb*=lit(n,.24); e.rgb+=e.a*vec3(1.,.95,.8)*.5*exp(-w*w);
    o=vec4(c*a,a); o=e+o*(1.-e.a); return;
  }
  n=-n;
  vec3 c=mix(paper(p+9.),silk(p,uE.y+1.2),edge(d+.018)*smoothstep(.008,.014,p.y));
  c*=tone(lit(n,.24)*(1.-.10*exp(-p.y/.016)));
  // the back of the seal
  float w=length(q), r=edge(w-1.), g=.5+.5*sin((q.x*.8+q.y*.6)*2.6+uE.y*1.3);
  vec3 b=mix(vec3(.93,.76,.40),vec3(1.,.93,.72),g)*mix(1.,.86,smoothstep(.84,.90,w)*(1.-smoothstep(.93,.97,w)))*lit(n,.24);
  b*=1.-.25*exp(-max(d,0.)/.006);
  o=vec4(mix(b,c,a),1.)*max(a,r);
}`

const LETTER_F = `${HEAD}in vec2 vP; in vec3 vN; out vec4 o;
uniform sampler2D tLetter, tSign; uniform vec4 uF, uG; uniform vec3 uSz; uniform vec4 uInk; uniform vec2 uFold;
${TOOLS}
void main(){
  vec2 uv=vec2(vP.x/uSz.x+.5,vP.y);
  float d=box(vec2(vP.x,(vP.y-.5)*uSz.y),uSz.xy*.5,uSz.z), a=edge(d)*uG.w;
  vec3 n=normalize(vN), c;
  float s=uv.x*.5+uv.y*.86, at=s-uG.x;
  if(!gl_FrontFacing){
    n=-n;
    // plain paper, and the print faintly showing through
    c=vec3(.985,.975,.957)-.075*(1.-textureLod(tLetter,uv,1.6).rgb);
  } else {
    c=texture(tLetter,uv).rgb;
    float gilt=smoothstep(.10,.34,c.r-c.b);
    vec2 r=(uv-uInk.xy)/uInk.zw;
    if(r.x>0.&&r.x<1.&&r.y>0.&&r.y<1.){
      // the pen has not been here yet
      float shown=smoothstep(0.,.012,uG.z-texture(tSign,r).r);
      float ink=max(step(uv.y,1330./1478.),clamp((c.b-c.r)*5.,0.,1.));
      c=mix(mix(c,vec3(.9755),ink),c,shown);
    }
    // folded paper keeps the light out
    float up=(uv.y-uFold.x)/(uFold.y-uFold.x), top=(uFold.x-uv.y)/uFold.x, low=(uv.y-uFold.y)/(1.-uFold.y);
    float dark=up<0. ? .11*uF.x*(1.-smoothstep(0.,1.2,top)) : up>1. ? .17*uF.y*(1.-smoothstep(0.,1.2,low))
      : .28*uF.x*(1.-smoothstep(0.,1.1,up))+.26*uF.y*(1.-smoothstep(0.,1.1,1.-up));
    c*=tone(1.-dark);
    vec2 cr=(uv.y-uFold)*uSz.y;
    vec2 g=exp(-cr*cr/3.)*.13-exp(-(cr-2.4)*(cr-2.4)/5.)*.05;
    c*=1.-(g.x+g.y)*uF.z*smoothstep(-.05,.12,at);
    // the light comes over the page and stays
    c*=1.-uF.w*vec3(.058,.066,.030)*smoothstep(-.10,.22,at);
    float crest=exp(-at*at*60.);
    c+=uG.y*crest*(vec3(1.,.93,.76)*.06+gilt*vec3(1.,.86,.52)*.75);
  }
  c*=tone(min(lit(n,.26),1.03));
  o=vec4(clamp(c,0.,1.)*a,a);
}`

/** soft things: the shadow of a rectangle, worked out exactly as the browser draws a box-shadow, and light */
const SOFT_F = `${HEAD}in vec2 vP; out vec4 o; uniform vec4 uB; uniform vec4 uC; uniform int uKind;
vec4 er(vec4 x){ vec4 s=sign(x), a=abs(x); x=1.+(.278393+(.230389+.078108*(a*a))*a)*a; x*=x; return s-s/(x*x); }
void main(){
  float a;
  if(uKind==0){ vec4 q=.5+.5*er(vec4(vP+uB.xy,vP-uB.xy)*(.70711/uB.z)); a=(q.x-q.z)*(q.y-q.w); }
  else { float r=length(vP/uB.xy); a=max(1.-r,0.); a*=a; }
  a*=uC.a; o=vec4(uC.rgb*a,a);
}`

/** petals of the golden shower tree, Thailand's national flower, with a few orchid ones, and gold dust */
const PETAL_V = `${HEAD}layout(location=0) in vec2 a; layout(location=1) in vec4 i0; layout(location=2) in vec4 i1; layout(location=3) in vec4 i2; layout(location=4) in vec4 i3;
uniform float uT; uniform vec4 uO; uniform vec3 uV;
out vec2 vP; out vec3 vN; flat out vec4 vK;
mat3 turn(vec3 k, float g){ float s=sin(g), c=cos(g), m=1.-c;
  return mat3(c+k.x*k.x*m,k.y*k.x*m+k.z*s,k.z*k.x*m-k.y*s, k.x*k.y*m-k.z*s,c+k.y*k.y*m,k.z*k.y*m+k.x*s, k.x*k.z*m+k.y*s,k.y*k.z*m-k.x*s,c+k.z*k.z*m); }
void main(){
  float t=uT-i0.w, u=uO.z;
  if(t<=0.){ gl_Position=vec4(2.,2.,0.,1.); vP=vec2(0.); vN=vec3(0.,0.,1.); vK=vec4(0.); return; }
  float slow=1.-exp(-1.7*t), sway=slow*i3.y;
  vec3 c=vec3(uO.x+i3.w*u,uO.y,0.)+i1.xyz*u*slow/1.7-vec3(0.,i1.w*u*(t-slow/1.7),0.);
  c.x+=u*sway*sin(t*i3.x+i3.z); c.y+=u*sway*.35*cos(t*i3.x*2.+i3.z);
  // they come out small and grow, instead of fading in
  float size=i0.x*u*mix(.25,1.,smoothstep(0.,.32,t));
  vec3 p=vec3(a.x*.40,a.y-.5,0.); p.z=-.75*(a.y-.4)*(a.y-.4)-.20*a.x*a.x;
  vec3 n=normalize(vec3(.40*a.x/.40,1.5*(a.y-.4),1.));
  mat3 r=turn(normalize(i2.xyz),i2.w*t+i3.z*2.);
  if(i0.y>1.5) p=vec3(a.x,a.y*2.-1.,0.); else { p=r*p; n=r*n; }
  p=c+p*size; vP=a; vN=n;
  // out of focus the further it is from the letter
  float far=abs(p.z)/uV.z;
  vK=vec4(i0.y,i0.z,smoothstep(.10,.55,far),smoothstep(0.,.05,t)*uO.w);
  if(i0.y>1.5) vK.z=.5+.5*sin(t*i3.x*3.+i3.z*5.);
  gl_Position=vec4(p.xy/uV.xy,0.,1.-p.z/uV.z);
}`
const PETAL_F = `${HEAD}in vec2 vP; in vec3 vN; flat in vec4 vK; out vec4 o; uniform vec4 uR[2]; uniform vec2 uH, uPx;
const vec3 L=vec3(-.362,.523,.772);
void main(){
  float hide=0.;
  vec2 at=vec2(gl_FragCoord.x,uPx.y-gl_FragCoord.y)/uPx.x;
  for(int i=0;i<2;i++){ vec2 q=abs(at-uR[i].xy)-uR[i].zw; if(q.x<0.&&q.y<0.) hide=max(hide,uH[i]); }
  if(vK.x>1.5){ float r=length(vP*vec2(1.,2.)-vec2(0.,1.)); float a=pow(max(1.-r,0.),1.6)*vK.w*vK.z*(1.-hide); o=vec4(vec3(.93,.72,.28)*a,a); return; }
  // pointed where it grew, round at the end
  float v=clamp(vP.y,0.,1.), k=(v-.62)/.38, w=v<.62 ? pow(max(sin(1.5708*v/.62),0.),1.25) : sqrt(max(1.-k*k,0.));
  float e=w*.97-abs(vP.x), soft=mix(.02,.62,vK.z);
  float a=smoothstep(0.,soft+fwidth(e)*1.4,e)*mix(1.,.55,vK.z)*vK.w*(1.-hide);
  vec3 n=normalize(vN); if(!gl_FrontFacing) n=-n;
  float side=1.-abs(n.z), l=.86+.26*max(dot(n,L),0.)+.10*side*side;
  vec3 c=vK.y<.5 ? mix(vec3(.97,.70,.13),vec3(1.,.90,.50),smoothstep(0.,.95,v)) : mix(vec3(.66,.46,.95),vec3(.92,.84,1.),smoothstep(0.,.95,v));
  c*=1.-.07*exp(-abs(vP.x)*12.)*(1.-.7*v);
  o=vec4(min(c*l,1.)*a,a);
}`

/* ── shapes ────────────────────────────────────────────────────────────── */

/** rows of the sheet between two folds */
const THIRD = 26
const ROWS_FLAP: number[] = Array.from({ length: 30 }, (_, i) => (i / 29) * 0.445)

const matrix = (x: number, y: number, z: number, rx: number, ry: number, rz: number, s: number) => {
  const [cx, sx, cy, sy, cz, sz] = [Math.cos(rx), Math.sin(rx), Math.cos(ry), Math.sin(ry), Math.cos(rz), Math.sin(rz)]
  const col = (a: number, b: number, c: number) => [(cz * a - sz * b) * s, (sz * a + cz * b) * s, c * s, 0]
  return new Float32Array([...col(cy, sx * sy, -cx * sy), ...col(0, cx, sx), ...col(sy, -sx * cy, cx * cy), x, y, z, 1])
}
type Pose = [x: number, y: number, z: number, rx: number, ry: number, rz: number, s: number]

/** always the same petals: a scene that can be drawn at any moment cannot roll dice */
const dice = (seed: number) => () => {
  seed = (seed * 16807) % 2147483647
  return seed / 2147483647
}

function createStage(o: Options): LetterStage | null {
  const canvas = document.createElement('canvas')
  canvas.style.cssText = 'display:block;width:100%;height:100%'
  const [f0, f1] = o.letter.folds
  const ROWS_LETTER = [[0, f0], [f0, f1], [f1, 1]].flatMap(([a, b]) => Array.from({ length: THIRD + 1 }, (_, i) => mix(a, b, i / THIRD)))
  const gl = canvas.getContext('webgl2', {
    alpha: true, antialias: true, premultipliedAlpha: true, depth: false,
    // a computer without a working graphics card gets the quiet version
    failIfMajorPerformanceCaveat: true,
  })
  if (!gl) return null

  type Prog = { p: WebGLProgram; u: Record<string, WebGLUniformLocation | null> }
  const program = (vs: string, fs: string): Prog => {
    const p = gl.createProgram()!
    for (const [type, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]] as const) {
      const s = gl.createShader(type)!
      gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(p, s)
    }
    gl.linkProgram(p)
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
      const why = gl.getAttachedShaders(p)?.map((s) => gl.getShaderInfoLog(s)).join('\n')
      throw new Error(`letter: ${gl.getProgramInfoLog(p)} ${why}`)
    }
    const u: Prog['u'] = {}
    const n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS) as number
    for (let i = 0; i < n; i++) { const name = gl.getActiveUniform(p, i)!.name.replace('[0]', ''); u[name] = gl.getUniformLocation(p, name) }
    return { p, u }
  }
  const texture = (first: number[]) => {
    const t = gl.createTexture()
    gl.bindTexture(gl.TEXTURE_2D, t)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(first))
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
    return t
  }
  const fill = (t: WebGLTexture | null, src: TexImageSource, mips: boolean) => {
    gl.bindTexture(gl.TEXTURE_2D, t)
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src)
    if (!mips) return
    gl.generateMipmap(gl.TEXTURE_2D)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR)
    const more = gl.getExtension('EXT_texture_filter_anisotropic')
    if (more) gl.texParameterf(gl.TEXTURE_2D, more.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(8, gl.getParameter(more.MAX_TEXTURE_MAX_ANISOTROPY_EXT) as number))
  }

  let flat: Prog, soft: Prog, flapP: Prog, letterP: Prog, petalP: Prog
  let quad: WebGLVertexArrayObject | null, bands: WebGLVertexArrayObject | null, petals: WebGLVertexArrayObject | null
  let petalIx = 0
  const BEHIND = 17, FRONT = 9, DUST = 34
  try {
    flat = program(FLAT_V, ENVELOPE_F)
    soft = program(FLAT_V, SOFT_F)
    flapP = program(SHEET_V.replace(/ROWS/g, String(ROWS_FLAP.length)), FLAP_F)
    letterP = program(SHEET_V.replace(/ROWS/g, String(ROWS_LETTER.length)), LETTER_F)
    petalP = program(PETAL_V, PETAL_F)

    quad = gl.createVertexArray(); gl.bindVertexArray(quad)
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW)
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)

    // one long ribbon of rows; the letter and the flap use as many of them as they have
    bands = gl.createVertexArray(); gl.bindVertexArray(bands)
    const strip: number[] = []
    for (let i = 0; i < ROWS_LETTER.length; i++) strip.push(-1, i, 1, i)
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(strip), gl.STATIC_DRAW)
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)
    const ix: number[] = []
    for (let i = 0; i < ROWS_LETTER.length - 1; i++) { const a = i * 2; ix.push(a, a + 2, a + 1, a + 1, a + 2, a + 3) }
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(ix), gl.STATIC_DRAW)

    petals = gl.createVertexArray(); gl.bindVertexArray(petals)
    const leaf: number[] = [], lx: number[] = [], C = 4, R = 8
    for (let j = 0; j <= R; j++) for (let i = 0; i <= C; i++) leaf.push((i / C) * 2 - 1, j / R)
    for (let j = 0; j < R; j++) for (let i = 0; i < C; i++) { const a = j * (C + 1) + i; lx.push(a, a + 1, a + C + 1, a + 1, a + C + 2, a + C + 1) }
    petalIx = lx.length
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(leaf), gl.STATIC_DRAW)
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(lx), gl.STATIC_DRAW)
    const roll = dice(20260922), each: number[] = []
    const between = (a: number, b: number) => a + (b - a) * roll()
    const add = (kind: number, near: boolean) => {
      const dust = kind > 1, side = roll() < 0.5 ? -1 : 1
      const vz = near ? between(0.55, 1.35) : between(-1.5, -0.25)
      each.push(
        dust ? between(0.004, 0.009) : between(0.05, 0.082), kind, kind === 1 ? 1 : 0, 1.16 + between(0, 0.5),
        side * between(near ? 0.75 : 0.15, near ? 1.5 : 1.75), between(0.85, 2.15), vz, dust ? between(0.05, 0.13) : between(0.14, 0.27),
        between(-1, 1), between(-1, 1), between(-0.6, 0.6), between(0.9, 2.3) * (roll() < 0.5 ? -1 : 1),
        between(1.1, 2.1), between(0.02, 0.075), between(0, 6.28), between(-0.3, 0.3),
      )
    }
    for (let i = 0; i < BEHIND; i++) add(i % 3 === 1 ? 1 : 0, false)
    for (let i = 0; i < DUST; i++) add(2, false)
    for (let i = 0; i < FRONT; i++) add(i % 3 === 2 ? 1 : 0, true)
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(each), gl.STATIC_DRAW)
    for (let k = 0; k < 4; k++) gl.vertexAttribDivisor(k + 1, 1)
    gl.bindVertexArray(null)
  } catch (e) {
    console.warn(e)
    gl.getExtension('WEBGL_lose_context')?.loseContext()
    return null
  }
  const petalData = gl.getParameter(gl.ARRAY_BUFFER_BINDING) as WebGLBuffer

  gl.enable(gl.BLEND)
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
  gl.clearColor(0, 0, 0, 0)

  /* ── pictures ── */
  const tText = texture([255, 255, 255, 255]), tSeal = texture([0, 0, 0, 0]), tLetter = texture([248, 248, 248, 255]), tSign = texture([255, 255, 255, 255])
  let letter: HTMLImageElement | null = null, printed = 0
  // the scene can do without the emblem or the pen, but not without the letter
  const wanted = [
    { src: o.letter.image, must: true, state: '', use: (i: HTMLImageElement) => { letter = i; print() } },
    { src: o.signing, must: false, state: '', use: (i: HTMLImageElement) => fill(tSign, i, false) },
    { src: o.emblem, must: false, state: '', use: (i: HTMLImageElement) => fill(tSeal, i, true) },
  ]
  const load = () => wanted.forEach((w) => {
    if (w.state) return
    w.state = 'asked'
    const i = new Image()
    i.src = w.src
    i.decode().then(() => { w.use(i); w.state = 'here' }).catch(() => { w.state = w.must ? '' : 'here' })
  })

  const write = () => {
    const c = document.createElement('canvas')
    c.width = 1024; c.height = 512
    const x = c.getContext('2d')
    if (!x) return
    x.fillStyle = '#fff'; x.fillRect(0, 0, 1024, 512)
    x.fillStyle = '#2B2340'; x.textAlign = 'center'; x.textBaseline = 'alphabetic'
    x.font = `500 236px ${o.font}`; x.fillText(o.address[0], 512, 282)
    x.font = `400 74px ${o.font}`; x.fillText(o.address[1], 512, 402)
    fill(tText, c, true)
  }
  write()
  // the font is on the page already; this only waits if it is still on its way
  document.fonts?.load(`500 40px ${o.font}`).then(write).catch(() => {})

  /* ── the page ── */
  let sheetEl: HTMLElement | null = null, cardEl: HTMLElement | null = null
  let W = 1, H = 1, sharp = 1, E = 1, eye = 1000
  let land = { x: 0, y: 0, w: 1, h: 1 }
  const hide = new Float32Array(8)
  /** the letter in exactly the size it lands in, drawn by the browser: the same print the page shows afterwards */
  const print = () => {
    const w = Math.round(land.w * sharp)
    if (!letter || !sheetEl || printed === w) return
    const c = document.createElement('canvas')
    c.width = w; c.height = Math.round(land.h * sharp)
    const x = c.getContext('2d')
    if (!x) return
    x.imageSmoothingQuality = 'high'
    x.drawImage(letter, 0, 0, c.width, c.height)
    fill(tLetter, c, true)
    printed = w
  }
  let eased = 0
  const fit = () => {
    if (!sheetEl || !cardEl) return
    const c = canvas.getBoundingClientRect()
    W = Math.max(1, c.width); H = Math.max(1, c.height)
    // as sharp as the screen, as long as that is not too much to fill
    const most = W * H > 1_800_000 ? 1.5 : W * H > 500_000 ? 2 : 3
    sharp = Math.max(1, Math.min(window.devicePixelRatio || 1, most) * [1, 2 / 3, 0][eased])
    const w = Math.round(W * sharp), h = Math.round(H * sharp)
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h }
    E = Math.min(W * 0.85, H * 0.68, 820)
    eye = E * 2.7 + 100
    const r = sheetEl.getBoundingClientRect()
    // on whole pixels, as the browser lays its pictures
    const [left, top, right, bottom] = [r.left - c.left, r.top - c.top, r.right - c.left, r.bottom - c.top].map((v) => Math.round(v * sharp) / sharp)
    land = { x: (left + right - W) / 2, y: (H - top - bottom) / 2, w: right - left, h: bottom - top }
    print()
    ;[sheetEl, cardEl].forEach((el, i) => {
      const b = el.getBoundingClientRect()
      hide.set([b.left + b.width / 2 - c.left, b.top + b.height / 2 - c.top, b.width / 2 - 2, b.height / 2 - 2], i * 4)
    })
  }

  /* ── drawing ── */
  const use = (g: Prog, m: Float32Array | null) => {
    gl.useProgram(g.p)
    if (m) gl.uniformMatrix4fv(g.u.uM, false, m)
    gl.uniform3f(g.u.uV, W / 2, H / 2, eye)
  }
  const bind = (unit: number, t: WebGLTexture | null, at: WebGLUniformLocation | null) => {
    gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t); gl.uniform1i(at, unit)
  }
  const shadow = (x: number, y: number, hw: number, hh: number, sigma: number, alpha: number) => {
    if (alpha <= 0.002) return
    use(soft, matrix(x, y, 0, 0, 0, 0, 1))
    gl.uniform1i(soft.u.uKind, 0)
    gl.uniform4f(soft.u.uQ, 0, 0, hw + sigma * 3, hh + sigma * 3)
    gl.uniform4f(soft.u.uB, hw, hh, sigma, 0)
    gl.uniform4f(soft.u.uC, 76 / 255, 29 / 255, 149 / 255, alpha)
    gl.bindVertexArray(quad); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
  }
  const glow = (x: number, y: number, r: number, squash: number, alpha: number) => {
    if (alpha <= 0.002) return
    use(soft, matrix(x, y, 0, 0, 0, 0, 1))
    gl.uniform1i(soft.u.uKind, 1)
    gl.uniform4f(soft.u.uQ, 0, 0, r, r * squash)
    gl.uniform4f(soft.u.uB, r, r * squash, 0, 0)
    gl.uniform4f(soft.u.uC, 1, 0.86, 0.5, alpha)
    gl.bindVertexArray(quad); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
  }
  const envelope = (which: number, m: Float32Array, n: number[], open: number, silk: number, sweep: number) => {
    use(flat, m)
    gl.uniform1i(flat.u.uPart, which)
    gl.uniform4f(flat.u.uQ, 0, 0, 0.505, 0.3175)
    gl.uniform3f(flat.u.uN, n[0], n[1], n[2])
    gl.uniform3f(flat.u.uE, open, silk, sweep)
    bind(0, tText, flat.u.tText)
    gl.bindVertexArray(quad); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
  }

  const bendF = new Float32Array(ROWS_FLAP.length * 4), rowsF = new Float32Array(ROWS_FLAP)
  const bendL = new Float32Array(ROWS_LETTER.length * 4), rowsL = new Float32Array(ROWS_LETTER)

  /** how far the flap has turned, in radians, `late` seconds ago */
  const flapAt = (t: number) => {
    const x = part(t, 1.0, 1.52)
    return (174 * LIFT(x) + 7 * Math.sin(Math.PI * part(t, 1.4, 1.75))) * rad
  }
  const topAt = (t: number) => mix(178, 168, LIFT(part(t, 1.7, 1.95))) * (1 - LIFT(part(t, 1.93, 2.5))) - 9 * Math.sin(Math.PI * part(t, 2.38, 2.72)) * (1 - part(t, 2.38, 2.72))
  const lowAt = (t: number) => mix(179, 174, LIFT(part(t, 1.7, 1.95))) * (1 - LIFT(part(t, 2.06, 2.6))) - 8 * Math.sin(Math.PI * part(t, 2.5, 2.8)) * (1 - part(t, 2.5, 2.8))

  const drawFlap = (t: number, m: Float32Array, silk: number, sweep: number) => {
    let y = 0.3125, z = 0
    ROWS_FLAP.forEach((s, i) => {
      const g = flapAt(t - 0.085 * (s / 0.445)), ds = i ? s - ROWS_FLAP[i - 1] : 0
      y -= Math.cos(g) * ds; z += Math.sin(g) * ds
      bendF.set([y, z, Math.sin(g), Math.cos(g)], i * 4)
    })
    use(flapP, m)
    gl.uniform1f(flapP.u.uX, 0.5)
    gl.uniform4fv(flapP.u.uP, bendF)
    gl.uniform1fv(flapP.u.uS, rowsF)
    gl.uniform3f(flapP.u.uE, 0, silk, sweep)
    bind(0, tSeal, flapP.u.tSeal)
    gl.bindVertexArray(bands)
    gl.drawElements(gl.TRIANGLES, (ROWS_FLAP.length - 1) * 6, gl.UNSIGNED_SHORT, 0)
  }

  /** bends the sheet; its own size is its size on the page */
  const bend = (t: number) => {
    const h = land.h
    // away from both folds, each third follows its fold a little late, as paper does
    const run = (from: number, sign: 1 | -1, angle: (t: number) => number) => {
      let y = (0.5 - from) * h, z = 0
      const start = sign > 0 ? THIRD : 2 * (THIRD + 1), long = sign > 0 ? f0 : 1 - f1
      for (let k = 0; k <= THIRD; k++) {
        const i = start + (sign > 0 ? -k : k), away = Math.abs(ROWS_LETTER[i] - from)
        const g = angle(t - 0.075 * (away / long)) * rad
        if (k) { const ds = (long / THIRD) * h; y += sign * Math.cos(g) * ds; z += Math.sin(g) * ds }
        bendL.set([y, z, -sign * Math.sin(g), Math.cos(g)], i * 4)
      }
    }
    for (let k = 0; k <= THIRD; k++) { const i = THIRD + 1 + k; bendL.set([(0.5 - ROWS_LETTER[i]) * h, 0, 0, 1], i * 4) }
    run(f0, 1, topAt); run(f1, -1, lowAt)
  }

  /** a sheet that would reach over the edge of the screen on its way stays further back */
  const within = (p: Pose): Pose => {
    const m = matrix(...p)
    const side = Math.max(W / 2 - 8, Math.abs(land.x) + land.w / 2), top = Math.max(H / 2 - 8, land.y + land.h / 2)
    let back = 0
    for (let i = 0; i < bendL.length; i += 8) for (const x of [-land.w / 2, land.w / 2]) {
      const [X, Y, Z] = [0, 1, 2].map((k) => m[k] * x + m[k + 4] * bendL[i] + m[k + 8] * bendL[i + 1] + m[k + 12])
      back = Math.min(back, eye * (1 - Math.max(Math.abs(X) / side, Y / top)) - Z)
    }
    p[2] += back
    return p
  }

  const drawLetter = (t: number, p: Pose, alpha: number) => {
    const h = land.h
    use(letterP, matrix(...p))
    gl.uniform1f(letterP.u.uX, land.w / 2)
    gl.uniform4fv(letterP.u.uP, bendL)
    gl.uniform1fv(letterP.u.uS, rowsL)
    const sweep = part(t, 2.5, 3.45)
    gl.uniform4f(letterP.u.uF, clamp(topAt(t) / 180), clamp(lowAt(t) / 180), 1, 1)
    gl.uniform4f(letterP.u.uG, mix(-0.35, 1.75, EVEN(sweep)), sweep > 0 && sweep < 1 ? 1 : 0, 1.03 * EVEN(part(t, 3.0, SIGNED)), alpha)
    gl.uniform3f(letterP.u.uSz, land.w, h, 8)
    gl.uniform4f(letterP.u.uInk, INK[0], INK[1], INK[2], INK[3])
    gl.uniform2f(letterP.u.uFold, f0, f1)
    bind(0, tLetter, letterP.u.tLetter); bind(1, tSign, letterP.u.tSign)
    gl.bindVertexArray(bands)
    const band = THIRD * 6, step = (THIRD + 1) * 12
    // the middle lies at the back, then the lower third, then the upper one
    gl.drawElements(gl.TRIANGLES, band, gl.UNSIGNED_SHORT, step)
    gl.drawElements(gl.TRIANGLES, band, gl.UNSIGNED_SHORT, step * 2)
    gl.drawElements(gl.TRIANGLES, band, gl.UNSIGNED_SHORT, 0)
  }

  const drawPetals = (t: number, front: boolean) => {
    const from = front ? BEHIND + DUST : 0, n = front ? FRONT : BEHIND + DUST
    const fade = 1 - part(t, OVER - 1.6, OVER - 0.1)
    if (t < 1.1 || fade <= 0) return
    use(petalP, null)
    gl.uniform1f(petalP.u.uT, t)
    gl.uniform4f(petalP.u.uO, 0, E * 0.12, E, fade)
    gl.uniform4fv(petalP.u.uR, hide)
    // nothing lies on the words once they can be read
    gl.uniform2f(petalP.u.uH, front ? part(t, 2.2, 2.7) : t > LANDED ? 1 : 0, part(t, CARD, CARD + 0.35))
    gl.uniform2f(petalP.u.uPx, sharp, canvas.height)
    gl.bindVertexArray(petals)
    gl.bindBuffer(gl.ARRAY_BUFFER, petalData)
    for (let k = 0; k < 4; k++) { gl.enableVertexAttribArray(k + 1); gl.vertexAttribPointer(k + 1, 4, gl.FLOAT, false, 64, from * 64 + k * 16) }
    gl.drawElementsInstanced(gl.TRIANGLES, petalIx, gl.UNSIGNED_SHORT, 0, n)
  }

  const draw = (t: number, waited = 0) => {
    if (!sheetEl || gl.isContextLost()) return
    gl.viewport(0, 0, canvas.width, canvas.height)
    gl.clear(gl.COLOR_BUFFER_BIT)

    /* the envelope; `away` takes all of it off the screen, open flap and seal included */
    const away = H * 0.5 + E * 0.86
    const come = ARRIVE(part(t, 0, 0.86)), turn = TURN(part(t, 0.52, 1.1)), open = LIFT(part(t, 1.0, 1.55))
    const drop = FALL(part(t, 1.86, 2.5)), calm = 1 - part(t, 1.2, 1.7)
    const env: Pose = [
      mix(W * 0.1, 0, come) + E * 0.01 * Math.sin(t * 2.1) * calm,
      mix(-H / 2 - E * 0.52, 0, come) + E * 0.014 * Math.sin(waited * 2.4) - E * 0.15 * open - away * drop,
      mix(E * 0.5, 0, come) + E * 0.16 * Math.sin(Math.PI * turn) - E * 0.25 * drop,
      (mix(-58, 5, come) - 5 * open - 26 * drop) * rad,
      (mix(-232, -163, come) + 163 * turn) * rad,
      (mix(-20, 4, come) - 4 * turn + 5 * drop) * rad,
      E,
    ]
    const m = matrix(...env)
    const n = [m[8] / E, m[9] / E, m[10] / E]
    // which side the eye sees
    const back = n[0] * -env[0] + n[1] * -env[1] + n[2] * (eye - env[2]) > 0
    const silk = -2.6 + 4.2 * open + 0.5 * t, sweep = mix(-1.5, 1.5, part(t, 0.72, 1.18))
    const here = drop < 1

    /* the letter: in the envelope first, then on its way to the page */
    const slide = LIFT(part(t, 1.32, 1.9)), fly = FLY(part(t, 1.84, LANDED))
    const inside = (E / 1.075) / land.w, tall = land.h * (f1 - f0) * inside / E
    const low = -0.3125 + 0.028 + tall / 2, rise = mix(low, 0.3125 + 0.02 + tall / 2, slide)
    // the envelope sinks away, the letter does not
    const hold = away * drop
    const mid = land.h * (0.5 - (f0 + f1) / 2)
    const arc = Math.sin(Math.PI * fly)
    const from: Pose = [env[0] + m[4] * rise, env[1] + m[5] * rise + hold, env[2] + E * 0.25 * drop + m[6] * rise, env[3] + 26 * drop * rad, 0, env[5] - 5 * drop * rad, inside]
    bend(t)
    const sheet = within([
      mix(from[0], land.x, fly),
      mix(from[1] - mid * inside, land.y, fly) + E * 0.05 * arc,
      mix(from[2], 0, fly) + E * 0.3 * arc,
      mix(from[3], 0, fly) - 17 * rad * arc,
      (land.x < -E * 0.1 ? 13 : 6) * rad * arc,
      mix(from[5], 0, fly) + 2.5 * rad * arc,
      mix(inside, 1, fly),
    ])
    const out = t > 1.9

    drawPetals(t, false)

    if (here) {
      const wide = Math.max(Math.abs(Math.cos(env[4])), 0.1), near = clamp(1 - Math.abs(env[1]) / H)
      shadow(env[0], env[1] - E * 0.085, E * 0.46 * wide, E * 0.27, E * 0.07, 0.24 * near)
      const warm = LIFT(part(t, 1.05, 1.6)) * (1 - part(t, 1.9, 2.6))
      glow(env[0], env[1] + E * 0.24, E * 0.95, 0.72, 0.85 * warm)
      if (back) {
        const tip = flapAt(t - 0.05)
        if (tip > Math.PI / 2) drawFlap(t, m, silk, sweep)
        envelope(0, m, n, tip / Math.PI, silk, sweep)
        if (!out && t > 1.0) drawLetter(t, sheet, 1)
        envelope(1, m, n, tip / Math.PI, silk, sweep)
        if (tip <= Math.PI / 2) drawFlap(t, m, silk, sweep)
      } else envelope(2, m, [-n[0], -n[1], -n[2]], 0, 0, mix(-1.4, 1.6, part(t, 0.1, 0.75)))
    }

    if (out) {
      const alpha = 1 - part(t, SIGNED + 0.1, SIGNED + 0.35)
      // the page's own shadow, once the page's own picture lies there
      if (alpha > 0) {
        const up = clamp(topAt(t) / 180), down = clamp(lowAt(t) / 180), k = sheet[6]
        const topY = Math.cos(up * Math.PI), lowY = Math.cos(down * Math.PI)
        const hi = Math.max(0, topY) * f0, lo = Math.max(0, lowY) * (1 - f1), span = (hi + lo + f1 - f0) * land.h * k
        const y = sheet[1] + (0.5 - (f0 - hi + f1 + lo) / 2) * land.h * k
        if (t < SIGNED + 0.1) shadow(sheet[0], y - mix(18, 30, fly), (land.w * k) / 2, span / 2, mix(26, 40, fly), mix(0.2, 0.18, fly) * part(t, 1.9, 2.1))
        drawLetter(t, sheet, alpha)
      }
    }
    drawPetals(t, true)
  }

  return {
    enter(host, sheet, card) {
      sheetEl = sheet; cardEl = card
      host.appendChild(canvas)
      load()
      fit()
    },
    draw,
    fit,
    ease() { eased = Math.min(2, eased + 1); fit() },
    ready: () => wanted.every((w) => w.state === 'here'),
    lost: () => gl.isContextLost(),
    leave() {
      sheetEl = cardEl = null
      eased = 0
      canvas.remove()
      canvas.width = canvas.height = 1
    },
  }
}
