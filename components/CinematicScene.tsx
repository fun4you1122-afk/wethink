'use client'

import { useEffect, useRef } from 'react'

/* A flight towards a glass globe while the words change: Think, Plan, Grow.
   The sky is the page's own light ground (CSS, behind a clear canvas), and the
   globe, its rings and the dust carry the colours of the logo. */

/* the logo's ramp, left stroke through to the dot */
const LOGO = ['#00B4BD', '#006FA3', '#4474E3', '#4E11BB', '#7840CF']

const lerp = (a: number, b: number, t: number) => a + (b - a) * t
const easeInOut = (t: number) => t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t
const easeIn    = (t: number) => t * t * t

/* ─── Scroll progress for a section ──────────────────────── */
function getProgress(section: HTMLElement) {
  const total = section.offsetHeight - window.innerHeight
  return Math.max(0, Math.min(1, -section.getBoundingClientRect().top / total))
}

/* ─── Where the camera and the globe should be ───────────── */
// p 0.00→0.33: wide approach
// p 0.33→0.66: accelerate, tilt
// p 0.66→1.00: the globe opens up and the camera goes through it
const aim = (p: number) => ({
  camZ:
    p < 0.33 ? mapRange(p, 0, 0.33, 30, 13) :
    p < 0.66 ? mapRange(p, 0.33, 0.66, 13, 5.5) :
               mapRange(p, 0.66, 1, 5.5, 1.2),
  camX: p < 0.5
    ? mapRange(easeInOut(p / 0.5), 0, 1, 0, 1.8)
    : mapRange(easeInOut((p - 0.5) / 0.5), 0, 1, 1.8, 0),
  camY: p < 0.5
    ? mapRange(easeInOut(p / 0.5), 0, 1, 0, 0.6)
    : mapRange(easeInOut((p - 0.5) / 0.5), 0, 1, 0.6, 0),
  camRotY: mapRange(p, 0, 1, 0, 0.85),
  camRotX: p < 0.5 ? mapRange(p, 0.2, 0.5, 0, -0.07) : mapRange(p, 0.5, 0.8, -0.07, 0),
  scale: mapRange(easeIn(p), 0, 1, 0.35, 4.5),
  open: mapRange(p, 0.62, 0.84, 0, 1),
})

const GLSL_RAMP = /* glsl */ `
  uniform vec3 uLogo[5];
  vec3 ramp(float t) {
    t = clamp(t, 0.0, 1.0) * 4.0;
    vec3 c = mix(uLogo[0], uLogo[1], clamp(t, 0.0, 1.0));
    c = mix(c, uLogo[2], clamp(t - 1.0, 0.0, 1.0));
    c = mix(c, uLogo[3], clamp(t - 2.0, 0.0, 1.0));
    return mix(c, uLogo[4], clamp(t - 3.0, 0.0, 1.0));
  }
`
const VERTEX = /* glsl */ `
  varying vec3 vAt;
  varying vec3 vNormalV;
  varying vec3 vToEye;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vAt = position;
    vNormalV = normalize(normalMatrix * normal);
    vToEye = normalize(-mv.xyz);
    gl_Position = projectionMatrix * mv;
  }
`
/* solid and glossy from afar; close by, the middle clears to light and only
   the rim keeps its colour, so the last word stays readable over it */
const GLOBE = /* glsl */ `
  uniform float uOpen;
  uniform float uTurn;
  varying vec3 vAt;
  varying vec3 vNormalV;
  varying vec3 vToEye;
  ${GLSL_RAMP}
  void main() {
    vec3 n = normalize(vNormalV);
    vec3 eye = normalize(vToEye);
    vec3 sun = normalize(vec3(-0.55, 0.75, 0.65));
    float rim = pow(1.0 - clamp(dot(n, eye), 0.0, 1.0), 2.0);
    vec3 at = normalize(vAt);
    float c = cos(uTurn), s = sin(uTurn);
    at.xz = mat2(c, -s, s, c) * at.xz;
    float band = 0.5 + 0.5 * dot(at, normalize(vec3(0.72, -0.5, 0.35)));
    vec3 hue = ramp(band + 0.08 * sin(at.y * 5.0 + uTurn * 2.0));
    float lit = 0.5 + 0.5 * dot(n, sun);
    vec3 solid = mix(hue * 0.82, mix(hue, vec3(1.0), 0.38), lit * lit);
    solid = mix(solid, vec3(0.93, 0.89, 1.0), rim * 0.55);
    solid += pow(max(dot(reflect(-sun, n), eye), 0.0), 46.0) * 0.85;
    vec3 glass = mix(vec3(1.0), hue, 0.2 + 0.8 * rim);
    gl_FragColor = vec4(mix(solid, glass, uOpen), mix(1.0, 0.16 + 0.62 * rim, uOpen));
  }
`
/* the thin shell around the globe: nothing but its edge */
const SHELL = /* glsl */ `
  uniform float uOpen;
  varying vec3 vAt;
  varying vec3 vNormalV;
  varying vec3 vToEye;
  ${GLSL_RAMP}
  void main() {
    float rim = pow(1.0 - abs(dot(normalize(vNormalV), normalize(vToEye))), 2.4);
    vec3 at = normalize(vAt);
    gl_FragColor = vec4(ramp(0.5 + 0.5 * dot(at, normalize(vec3(0.7, 0.6, 0.0)))), rim * mix(0.4, 0.3, uOpen));
  }
`
const RING = /* glsl */ `
  uniform float uFrom;
  varying vec3 vAt;
  varying vec3 vNormalV;
  varying vec3 vToEye;
  ${GLSL_RAMP}
  void main() {
    float around = 0.5 + 0.5 * sin(atan(vAt.y, vAt.x) + uFrom);
    float lit = 0.5 + 0.5 * dot(normalize(vNormalV), normalize(vec3(-0.55, 0.75, 0.65)));
    gl_FragColor = vec4(mix(ramp(around), vec3(1.0), 0.42 * lit * lit), 1.0);
  }
`

export default function CinematicScene() {
  const canvasRef  = useRef<HTMLCanvasElement>(null)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const canvas  = canvasRef.current
    const section = sectionRef.current
    if (!canvas || !section) return

    let animId = 0
    let onScreen = false
    let cancelled = false
    let draw: ((p: number, dt: number, jump: boolean) => void) | undefined
    let dispose: (() => void) | undefined
    let last = 0

    const frame = (now: number) => {
      animId = requestAnimationFrame(frame)
      const p = getProgress(section)
      updateText(p)
      draw?.(p, Math.min((now - last) / 1000, 0.05), false)
      last = now
    }

    // Runs only while the scene is on screen, and picks up where the page is
    const seen = new IntersectionObserver((entries) => {
      const now = entries[entries.length - 1].isIntersecting
      if (now === onScreen) return
      onScreen = now
      cancelAnimationFrame(animId)
      if (!onScreen) return
      last = performance.now()
      draw?.(getProgress(section), 0, true)
      animId = requestAnimationFrame(frame)
    })
    seen.observe(section)

    async function setup(canvas: HTMLCanvasElement, section: HTMLElement) {
      const THREE = await import('three')
      // Component unmounted while three.js was loading — skip scene creation
      if (cancelled) return

      const mobile = window.innerWidth < 768
      const still  = window.matchMedia('(prefers-reduced-motion: reduce)').matches

      /* ── Renderer ───────────────────────────────────────── */
      const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true })
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
      renderer.setSize(window.innerWidth, window.innerHeight, false)

      const scene = new THREE.Scene()
      scene.fog = new THREE.FogExp2(0xf4eefc, 0.024)
      const camera = new THREE.PerspectiveCamera(62, window.innerWidth / window.innerHeight, 0.1, 300)

      /* ── Dust, in three depths ──────────────────────────── */
      const dot = document.createElement('canvas')
      dot.width = dot.height = 64
      const ink = dot.getContext('2d')!
      const soft = ink.createRadialGradient(32, 32, 0, 32, 32, 32)
      soft.addColorStop(0, 'rgba(255,255,255,1)')
      soft.addColorStop(0.55, 'rgba(255,255,255,0.95)')
      soft.addColorStop(1, 'rgba(255,255,255,0)')
      ink.fillStyle = soft
      ink.fillRect(0, 0, 64, 64)
      const dotMap = new THREE.CanvasTexture(dot)

      const dust = (count: number, size: number, opacity: number, place: () => [number, number, number]) => {
        const at = new Float32Array(count * 3)
        const hue = new Float32Array(count * 3)
        const c = new THREE.Color()
        for (let i = 0; i < count; i++) {
          at.set(place(), i * 3)
          c.set(LOGO[Math.floor(Math.random() * LOGO.length)])
          hue.set([c.r, c.g, c.b], i * 3)
        }
        const geo = new THREE.BufferGeometry()
        geo.setAttribute('position', new THREE.BufferAttribute(at, 3))
        geo.setAttribute('color', new THREE.BufferAttribute(hue, 3))
        const points = new THREE.Points(geo, new THREE.PointsMaterial({
          map: dotMap, vertexColors: true, size, transparent: true, opacity,
          sizeAttenuation: true, depthWrite: false,
        }))
        scene.add(points)
        return points
      }
      const ball = (from: number, depth: number, flat: number) => (): [number, number, number] => {
        const theta = Math.random() * Math.PI * 2
        const phi   = Math.acos(2 * Math.random() - 1)
        const r     = from + Math.random() * depth
        return [r * Math.sin(phi) * Math.cos(theta), r * Math.sin(phi) * Math.sin(theta) * flat, r * Math.cos(phi)]
      }
      const box = (): [number, number, number] => [(Math.random() - 0.5) * 8, (Math.random() - 0.5) * 8, (Math.random() - 0.5) * 8]
      const farDust  = dust(mobile ? 900 : 2500, 0.1, 0.5, ball(14, 28, 0.55))
      const midDust  = dust(mobile ? 450 : 1200, 0.06, 0.6, ball(3, 11, 1))
      const nearDust = dust(mobile ? 100 : 260, 0.035, 0.55, box)

      /* ── Globe and its shell ────────────────────────────── */
      // the shaders write screen colours directly, so these stay as sRGB
      const uLogo = { value: LOGO.map(h => new THREE.Color().setStyle(h, THREE.LinearSRGBColorSpace)) }
      const uOpen = { value: 0 }
      const uTurn = { value: 0 }
      const globe = new THREE.Mesh(
        new THREE.SphereGeometry(0.9, 96, 64),
        new THREE.ShaderMaterial({ vertexShader: VERTEX, fragmentShader: GLOBE, uniforms: { uLogo, uOpen, uTurn }, transparent: true }),
      )
      const shell = new THREE.Mesh(
        new THREE.SphereGeometry(1.2, 96, 64),
        new THREE.ShaderMaterial({ vertexShader: VERTEX, fragmentShader: SHELL, uniforms: { uLogo, uOpen }, transparent: true, depthWrite: false, side: THREE.BackSide }),
      )
      scene.add(shell, globe)

      /* ── Orbit rings ────────────────────────────────────── */
      const ring = (r: number, tube: number, from: number) => {
        const mesh = new THREE.Mesh(
          new THREE.TorusGeometry(r, tube, 16, 160),
          new THREE.ShaderMaterial({ vertexShader: VERTEX, fragmentShader: RING, uniforms: { uLogo, uFrom: { value: from } } }),
        )
        scene.add(mesh)
        return mesh
      }
      const ring1 = ring(1.9, 0.04, 0)
      const ring2 = ring(2.7, 0.025, 2.1)
      const ring3 = ring(3.5, 0.016, 4.2)

      const live = aim(getProgress(section))
      let elapsed = 0

      draw = (p, dt, jump) => {
        if (!still) elapsed += dt
        const to = aim(p)
        const speed = 0.055
        for (const k of Object.keys(live) as (keyof typeof live)[])
          live[k] = jump ? to[k] : lerp(live[k], to[k], k === 'scale' ? speed * 0.8 : speed)

        camera.position.set(live.camX, live.camY, live.camZ)
        camera.rotation.y = live.camRotY
        camera.rotation.x = live.camRotX
        globe.scale.setScalar(live.scale)
        shell.scale.setScalar(live.scale)
        uOpen.value = live.open
        uTurn.value = elapsed * 0.22
        ;(scene.fog as InstanceType<typeof THREE.FogExp2>).density = mapRange(p, 0, 0.85, 0.024, 0.003)

        /* Continuous rotation */
        farDust.rotation.y  =  elapsed * 0.013
        farDust.rotation.x  =  elapsed * 0.004
        midDust.rotation.y  = -elapsed * 0.019
        midDust.rotation.x  =  elapsed * 0.007
        nearDust.rotation.y =  elapsed * 0.028
        ring1.rotation.set(Math.PI / 2.4 + elapsed * 0.14, 0, elapsed * 0.06)
        ring2.rotation.set(Math.PI / 3.5 + elapsed * 0.09, elapsed * 0.07, Math.PI / 5)
        ring3.rotation.set(Math.PI / 6 - elapsed * 0.04, 0, -Math.PI / 7 + elapsed * 0.05)

        renderer.render(scene, camera)
      }
      draw(getProgress(section), 0, true)

      const onResize = () => {
        camera.aspect = window.innerWidth / window.innerHeight
        camera.updateProjectionMatrix()
        renderer.setSize(window.innerWidth, window.innerHeight, false)
      }
      window.addEventListener('resize', onResize)

      dispose = () => {
        window.removeEventListener('resize', onResize)
        scene.traverse(o => {
          const m = o as InstanceType<typeof THREE.Mesh>
          m.geometry?.dispose()
          ;(m.material as InstanceType<typeof THREE.Material> | undefined)?.dispose()
        })
        dotMap.dispose()
        renderer.dispose()
      }
    }

    // Where 3D isn't available the words still play on the light sky
    setup(canvas, section).catch(() => {})

    return () => {
      cancelled = true
      seen.disconnect()
      cancelAnimationFrame(animId)
      dispose?.()
    }
  }, [])

  const word = 'font-black leading-none tracking-tighter'
  const size = { fontSize: 'clamp(72px, 14vw, 160px)' }
  const kicker = 'text-violet-800 text-[10px] md:text-xs font-semibold uppercase tracking-[0.4em] mb-5'
  const line = 'text-gray-600 text-sm md:text-base mt-5 max-w-xs mx-auto'
  // keeps the small lines clear of a ring or a dot passing behind them
  const clear = { textShadow: '0 0 10px #FBF8FF, 0 0 10px #FBF8FF, 0 0 18px #FBF8FF' }

  return (
    <section
      ref={sectionRef}
      style={{ height: '300vh' }}
      className="relative"
      aria-label="Think. Plan. Grow."
    >
      {/* Sticky viewport */}
      <div
        className="sticky top-0 h-screen overflow-hidden"
        style={{ background: 'radial-gradient(ellipse 80% 70% at 50% 50%, #FFFFFF 0%, #F8F3FF 48%, var(--bg) 100%)' }}
      >
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

        {/* ── Word overlays ──────────────────────────────── */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">

          {/* THINK */}
          <div id="ct-think" className="absolute text-center" style={{ opacity: 0, transform: 'translateY(40px)' }}>
            <p className={kicker} style={clear}>The WeThink Philosophy</p>
            <h2 className={word} style={{ ...size, color: '#2E1065' }}>Think.</h2>
            <p className={line} style={clear}>Every project starts with the right questions.</p>
          </div>

          {/* PLAN */}
          <div id="ct-plan" className="absolute text-center" style={{ opacity: 0, transform: 'translateY(40px)' }}>
            <p className={kicker} style={clear}>Strategy before execution</p>
            <h2 className={word} style={{ ...size, color: '#2E1065' }}>Plan.</h2>
            <p className={line} style={clear}>Precision-engineered roadmaps. No guesswork.</p>
          </div>

          {/* GROW */}
          <div id="ct-grow" className="absolute text-center" style={{ opacity: 0, transform: 'translateY(40px)' }}>
            <p className={kicker} style={clear}>Measurable, lasting impact</p>
            <h2
              className={word}
              style={{
                ...size,
                background: 'linear-gradient(135deg, #0E7490 0%, #4338CA 38%, #7C3AED 68%, #C026D3 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Grow.
            </h2>
            <p className={line} style={clear}>Outcomes that outlast the engagement.</p>
          </div>
        </div>

        {/* Scroll hint — fades out as user scrolls */}
        <div id="ct-scroll-hint"
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10 pointer-events-none">
          <span className="text-gray-500 text-[9px] uppercase tracking-[0.35em]">Scroll</span>
          <div className="w-px h-10 bg-gradient-to-b from-violet-500/70 to-transparent" />
        </div>
      </div>
    </section>
  )
}

/* ─── Text animation driven by scroll progress ─────────────── */
function updateText(p: number) {
  const set = (id: string, opacity: number, y: number) => {
    const el = document.getElementById(id)
    if (!el) return
    el.style.opacity    = String(Math.max(0, Math.min(1, opacity)))
    el.style.transform  = `translateY(${y}px)`
    el.style.transition = 'opacity 0.05s linear, transform 0.05s linear'
  }

  // THINK:  visible 0.00 → 0.28
  const thinkIn  = mapRange(p, 0.01, 0.10, 0, 1)
  const thinkOut = mapRange(p, 0.22, 0.30, 1, 0)
  const thinkO   = p < 0.22 ? thinkIn : thinkOut
  const thinkY   = p < 0.10 ? mapRange(p, 0.01, 0.10, 40, 0) : p > 0.22 ? mapRange(p, 0.22, 0.30, 0, -30) : 0
  set('ct-think', thinkO, thinkY)

  // PLAN:   visible 0.33 → 0.60
  const planIn  = mapRange(p, 0.34, 0.42, 0, 1)
  const planOut = mapRange(p, 0.54, 0.62, 1, 0)
  const planO   = p < 0.54 ? planIn : planOut
  const planY   = p < 0.42 ? mapRange(p, 0.34, 0.42, 40, 0) : p > 0.54 ? mapRange(p, 0.54, 0.62, 0, -30) : 0
  set('ct-plan', planO, planY)

  // GROW:   visible 0.68 → 1.00
  const growIn = mapRange(p, 0.69, 0.78, 0, 1)
  const growO  = Math.min(growIn, 1)
  const growY  = p < 0.78 ? mapRange(p, 0.69, 0.78, 40, 0) : 0
  set('ct-grow', growO, growY)

  // Scroll hint fades out after first 10%
  const hint = document.getElementById('ct-scroll-hint')
  if (hint) hint.style.opacity = String(mapRange(p, 0.05, 0.15, 1, 0))
}

function mapRange(v: number, inMin: number, inMax: number, outMin: number, outMax: number) {
  const t = Math.max(0, Math.min(1, (v - inMin) / (inMax - inMin)))
  return outMin + t * (outMax - outMin)
}
