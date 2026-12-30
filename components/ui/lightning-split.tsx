'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import type { ReactNode, CSSProperties } from 'react'
import { motion } from 'framer-motion'

export const ELECTRIC_CONFIG = {
  timeClampSec: 0.05,
  svg: {
    strokes: {
      outer: { width: 3, color: 'rgba(124,58,237,0.6)' },
      mid: { width: 2.2, color: 'rgba(59,130,246,0.6)' },
      core: { width: 1.2, opacity: 0.95, color: 'white' },
    },
    glowBlur: 0.9,
  },
  speeds: [-1.32, 0.42, 0.95],
  shimmer: { speed: 4.2, freq: 8.5, amp: 0.25 },
  segments: 48,
  freqs: [0.7, 2.7, 3.9],
  easeStiffness: 6,
  clipOffset: 25,
  amps: [0.4, -0.8, 0.6],
} as const

// where the edge stands when nobody touches it, in % of the width
const REST = 60

interface DiagonalSliderProps {
  leftComponent?: ReactNode
  rightComponent?: ReactNode
}

function ShaderCanvas({ className = '' }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animationFrameRef = useRef<number>(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const gl = canvas.getContext('webgl', { premultipliedAlpha: false, alpha: true })
    if (!gl) return

    const vertSrc = `attribute vec2 a_position; void main() { gl_Position = vec4(a_position, 0.0, 1.0); }`
    const fragSrc = `
      precision highp float;
      uniform float iTime;
      uniform vec2 iResolution;
      vec3 random3(vec3 c) {
        float j = 4096.0*sin(dot(c,vec3(17.0,59.4,15.0)));
        vec3 r; r.z=fract(512.0*j); j*=.125; r.x=fract(512.0*j); j*=.125; r.y=fract(512.0*j);
        return r-0.5;
      }
      const float F3=0.3333333; const float G3=0.1666667;
      float simplex3d(vec3 p) {
        vec3 s=floor(p+dot(p,vec3(F3))); vec3 x=p-s+dot(s,vec3(G3));
        vec3 e=step(vec3(0.0),x-x.yzx); vec3 i1=e*(1.0-e.zxy); vec3 i2=1.0-e.zxy*(1.0-e);
        vec3 x1=x-i1+G3; vec3 x2=x-i2+2.0*G3; vec3 x3=x-1.0+3.0*G3;
        vec4 w,d;
        w.x=dot(x,x); w.y=dot(x1,x1); w.z=dot(x2,x2); w.w=dot(x3,x3);
        w=max(0.6-w,0.0);
        d.x=dot(random3(s),x); d.y=dot(random3(s+i1),x1); d.z=dot(random3(s+i2),x2); d.w=dot(random3(s+1.0),x3);
        w*=w; w*=w; d*=w; return dot(d,vec4(52.0));
      }
      float noise(vec3 m) {
        return 0.5333333*simplex3d(m)+0.2666667*simplex3d(2.0*m)+0.1333333*simplex3d(4.0*m)+0.0666667*simplex3d(8.0*m);
      }
      void main() {
        vec2 uv=gl_FragCoord.xy/iResolution.xy; uv=uv*2.-1.;
        vec2 p=gl_FragCoord.xy/iResolution.x; vec3 p3=vec3(p,iTime*0.25);
        float intensity=noise(vec3(p3*12.0+12.0));
        float t=clamp((uv.x*-uv.x*0.16)+0.15,0.,1.);
        float y=abs(intensity*-t+uv.y);
        float g=pow(y,0.14);
        vec3 col=vec3(2.0,2.1,2.3); col=col*-g+col; col=col*col; col=col*col;
        float power=dot(col,vec3(0.299,0.587,0.114));
        vec3 halo=mix(vec3(0.49,0.23,0.93),vec3(0.16,0.45,0.96),0.5+0.5*sin(uv.x*5.0+iTime*0.6));
        gl_FragColor=vec4(mix(halo,vec3(1.0),smoothstep(0.9,2.2,power)),pow(clamp(power,0.0,1.0),1.6));
      }
    `

    const glCtx = gl
    function mkShader(type: number, src: string) {
      const s = glCtx.createShader(type)!
      glCtx.shaderSource(s, src); glCtx.compileShader(s)
      if (!glCtx.getShaderParameter(s, glCtx.COMPILE_STATUS)) { glCtx.deleteShader(s); return null }
      return s
    }

    const vs = mkShader(gl.VERTEX_SHADER, vertSrc)
    const fs = mkShader(gl.FRAGMENT_SHADER, fragSrc)
    if (!vs || !fs) return

    const prog = gl.createProgram()!
    gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.linkProgram(prog)
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return

    const posLoc = gl.getAttribLocation(prog, 'a_position')
    const timeLoc = gl.getUniformLocation(prog, 'iTime')
    const resLoc = gl.getUniformLocation(prog, 'iResolution')

    const buf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]), gl.STATIC_DRAW)

    function render(t: number) {
      if (!canvas || !gl) return
      if (canvas.width !== canvas.clientWidth || canvas.height !== canvas.clientHeight) {
        canvas.width = canvas.clientWidth; canvas.height = canvas.clientHeight
      }
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.clearColor(0,0,0,0); gl.clear(gl.COLOR_BUFFER_BIT)
      // one full-screen layer on a clear canvas: blending here would count the
      // transparency twice and leave a grey edge on light panels
      gl.disable(gl.BLEND)
      gl.useProgram(prog)
      gl.enableVertexAttribArray(posLoc)
      gl.bindBuffer(gl.ARRAY_BUFFER, buf)
      gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0)
      gl.uniform1f(timeLoc, t * 0.001)
      gl.uniform2f(resLoc, canvas.width, canvas.height)
      gl.drawArrays(gl.TRIANGLES, 0, 6)
      animationFrameRef.current = requestAnimationFrame(render)
    }
    // Run the shader only while the canvas is on screen
    let running = false
    const io = new IntersectionObserver((entries) => {
      const onScreen = entries[entries.length - 1].isIntersecting
      if (onScreen && !running) {
        running = true
        animationFrameRef.current = requestAnimationFrame(render)
      } else if (!onScreen && running) {
        running = false
        cancelAnimationFrame(animationFrameRef.current)
      }
    })
    io.observe(canvas)
    return () => {
      io.disconnect()
      cancelAnimationFrame(animationFrameRef.current)
    }
  }, [])

  return <canvas ref={canvasRef} className={`${className} pointer-events-none bg-transparent`} style={{ display: 'block' }} />
}

export function Component({ leftComponent, rightComponent }: DiagonalSliderProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [position, setPosition] = useState(REST)
  const [displayPos, setDisplayPos] = useState(REST)
  const [time, setTime] = useState(0)
  const [inView, setInView] = useState(false)
  const [size, setSize] = useState({ width: 1920, height: 1080 })

  // Track section visibility so the arc animation only runs on screen
  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const io = new IntersectionObserver((entries) => setInView(entries[entries.length - 1].isIntersecting))
    io.observe(el)
    const ro = new ResizeObserver(() => setSize({ width: el.clientWidth, height: el.clientHeight }))
    ro.observe(el)
    return () => {
      io.disconnect()
      ro.disconnect()
    }
  }, [])

  useEffect(() => {
    if (!inView) return
    let raf = 0, last = performance.now()
    const tick = (now: number) => {
      const dt = Math.min(ELECTRIC_CONFIG.timeClampSec, (now - last) / 1000)
      last = now
      setTime(t => t + dt)
      setDisplayPos(p => p + (position - p) * (1 - Math.exp(-ELECTRIC_CONFIG.easeStiffness * dt)))
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [position, inView])

  // Left half opens the left panel, right half the right one
  const sideAt = (clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect()
    return rect && clientX - rect.left < rect.width / 2 ? 110 : 20
  }

  // A mouse opens the side it is over and closes it on leaving. A finger taps
  // a side to open it and taps it again to close it. Browsers send mouse
  // events after a tap too, so each handler checks which one it was.
  const pointer = useRef('mouse')
  const handlePointerMove = (e: React.PointerEvent) => {
    if (e.pointerType === 'mouse') setPosition(sideAt(e.clientX))
  }
  const handlePointerLeave = (e: React.PointerEvent) => {
    if (e.pointerType === 'mouse') setPosition(REST)
  }
  const handlePointerDown = (e: React.PointerEvent) => {
    pointer.current = e.pointerType
  }
  const handleClick = (e: React.MouseEvent) => {
    if (pointer.current === 'mouse') return
    const side = sideAt(e.clientX)
    setPosition(now => (now === side ? REST : side))
  }

  const clamp = (v: number) => Math.max(0, Math.min(100, v))

  const { polyPointsStr, clipPolygonStr } = useMemo(() => {
    const topX = clamp(displayPos)
    const bottomX = clamp(displayPos - ELECTRIC_CONFIG.clipOffset)
    const pts: Array<{ x: number; y: number }> = []
    for (let i = 0; i <= ELECTRIC_CONFIG.segments; i++) {
      const tNorm = i / ELECTRIC_CONFIG.segments
      const y = tNorm * 100
      const base = topX * (1 - tNorm) + bottomX * tNorm
      let off = 0
      for (let k = 0; k < ELECTRIC_CONFIG.amps.length; k++) {
        off += ELECTRIC_CONFIG.amps[k] * Math.sin(2 * Math.PI * (ELECTRIC_CONFIG.freqs[k] * tNorm + ELECTRIC_CONFIG.speeds[k] * time) + k * 1.3)
      }
      off += ELECTRIC_CONFIG.shimmer.amp * Math.sin(2 * Math.PI * (ELECTRIC_CONFIG.shimmer.freq * tNorm + ELECTRIC_CONFIG.shimmer.speed * time))
      pts.push({ y, x: clamp(base + off) })
    }
    const polyPointsStr = pts.map(p => `${p.x},${p.y}`).join(' ')
    const edgePoints = pts.map(p => `${p.x}% ${p.y}%`).join(', ')
    const clipPolygonStr = `polygon(0% 0%, ${edgePoints}, 0% 100%)`
    return { polyPointsStr, clipPolygonStr }
  }, [displayPos, time])

  // The bolt runs along the same line as the edge between the two panels
  const x1 = (clamp(displayPos) / 100) * size.width
  const x2 = (clamp(displayPos - ELECTRIC_CONFIG.clipOffset) / 100) * size.width
  const angle = Math.atan2(size.height, x2 - x1) * (180 / Math.PI)
  const lineLength = Math.hypot(x2 - x1, size.height)

  const leftClipStyle: CSSProperties & { WebkitClipPath?: string } = {
    WebkitClipPath: clipPolygonStr,
    clipPath: clipPolygonStr,
  }

  const fallbackLeft = (
    <div className="flex h-full w-full items-center justify-center bg-blue-950">
      <h1 className="text-6xl font-bold text-white">A</h1>
    </div>
  )
  const fallbackRight = (
    <div className="flex h-full w-full items-center justify-center bg-purple-950">
      <h1 className="text-6xl font-bold text-white">B</h1>
    </div>
  )

  return (
    <motion.div
      ref={containerRef}
      className="relative h-screen w-screen overflow-hidden select-none"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerDown={handlePointerDown}
      onClick={handleClick}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      style={{ pointerEvents: 'auto' }}
    >
      {/* Right panel — base layer */}
      <div className="pointer-events-auto absolute inset-0 overflow-hidden">
        <div className="h-full w-full">{rightComponent ?? fallbackRight}</div>
      </div>

      {/* Left panel — electric-clipped layer */}
      <div className="pointer-events-auto absolute inset-0 overflow-hidden" style={leftClipStyle}>
        <div className="h-full w-full">{leftComponent ?? fallbackLeft}</div>
      </div>

      {/* SVG electric arc */}
      <svg
        className="pointer-events-none absolute inset-0 z-30 select-none"
        width="100%" height="100%"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        style={{ userSelect: 'none' }}
      >
        <defs>
          <filter id="electric-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation={ELECTRIC_CONFIG.svg.glowBlur} result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>
        <polyline points={polyPointsStr} fill="none" stroke={ELECTRIC_CONFIG.svg.strokes.mid.color} strokeWidth={ELECTRIC_CONFIG.svg.strokes.mid.width} vectorEffect="non-scaling-stroke" filter="url(#electric-glow)" />
        <polyline points={polyPointsStr} fill="none" stroke={ELECTRIC_CONFIG.svg.strokes.core.color} strokeOpacity={ELECTRIC_CONFIG.svg.strokes.core.opacity} strokeWidth={ELECTRIC_CONFIG.svg.strokes.core.width} vectorEffect="non-scaling-stroke" />
        <polyline points={polyPointsStr} fill="none" stroke={ELECTRIC_CONFIG.svg.strokes.outer.color} strokeWidth={ELECTRIC_CONFIG.svg.strokes.outer.width} vectorEffect="non-scaling-stroke" filter="url(#electric-glow)" />
      </svg>

      {/* Shader glow overlay */}
      <div
        className="absolute z-20 select-none"
        style={{
          width: `${lineLength}px`,
          transform: `translateX(${x1}px) rotate(${angle}deg)`,
          transformOrigin: 'left center',
          userSelect: 'none',
        }}
      >
        <div className="h-8 w-[120vw] -translate-x-16">
          <div className="pointer-events-none relative h-screen w-screen opacity-90">
            <div className="pointer-events-none absolute inset-0 z-20 h-screen w-[100vw] translate-x-[10%] -translate-y-1/2 scale-150 lg:w-screen lg:translate-x-0">
              <ShaderCanvas className="pointer-events-none h-[100vh] w-[200vw]" />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
