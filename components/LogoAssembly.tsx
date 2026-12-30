'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion'

const pieces = [
  {
    id: 'left-arm',
    clip: 'polygon(0% 0%, 46% 0%, 46% 100%, 0% 100%)',
    fromX: -380,
    fromY: 80,
    fromRotate: -18,
  },
  {
    id: 'middle-arch',
    clip: 'polygon(35% 0%, 65% 0%, 65% 100%, 35% 100%)',
    fromX: 0,
    fromY: -300,
    fromRotate: 0,
  },
  {
    id: 'right-arm',
    clip: 'polygon(54% 36%, 100% 36%, 100% 100%, 54% 100%)',
    fromX: 380,
    fromY: 80,
    fromRotate: 18,
  },
  {
    id: 'dot',
    clip: 'polygon(66% 0%, 100% 0%, 100% 36%, 66% 36%)',
    fromX: 260,
    fromY: -280,
    fromRotate: 25,
  },
]

function Piece({
  piece,
  progress,
}: {
  piece: typeof pieces[0]
  progress: MotionValue<number>
}) {
  const x = useTransform(progress, [0, 1], [piece.fromX, 0])
  const y = useTransform(progress, [0, 1], [piece.fromY, 0])
  const rotate = useTransform(progress, [0, 1], [piece.fromRotate, 0])
  const opacity = useTransform(progress, [0, 0.25], [0, 1])

  return (
    <motion.div
      style={{
        x,
        y,
        rotate,
        opacity,
        clipPath: piece.clip,
        position: 'absolute',
        inset: 0,
      }}
    >
      <img
        src="/logo.png"
        alt=""
        className="w-full h-full object-contain"
        draggable={false}
      />
    </motion.div>
  )
}

export default function LogoAssembly() {
  const sectionRef = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  })

  const assembleProgress = useTransform(scrollYProgress, [0, 0.65], [0, 1])
  const glowOpacity = useTransform(scrollYProgress, [0, 0.65], [0, 1])
  const logoScale = useTransform(scrollYProgress, [0, 0.65, 0.85], [1.15, 1, 0.9])
  const textOpacity = useTransform(scrollYProgress, [0.68, 0.85], [0, 1])
  const textY = useTransform(scrollYProgress, [0.68, 0.85], [30, 0])
  const hintOpacity = useTransform(scrollYProgress, [0, 0.12], [1, 0])

  return (
    <section ref={sectionRef} style={{ height: '450vh' }} className="relative">
      <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-center overflow-hidden"
        style={{ background: 'radial-gradient(ellipse 75% 65% at 50% 46%, #FFFFFF 0%, #F9F5FF 45%, var(--bg) 100%)' }}>

        {/* Ambient glow */}
        <motion.div
          style={{ opacity: glowOpacity }}
          className="absolute w-[760px] h-[760px] pointer-events-none"
          // inline style needed to use motion value
        >
          <div className="w-full h-full" style={{
            background: 'radial-gradient(circle 258px at 34% 47%, rgba(0,180,189,0.2) 0%, rgba(0,180,189,0.07) 50%, transparent 100%), radial-gradient(circle 288px at 62% 50%, rgba(124,58,237,0.24) 0%, rgba(124,58,237,0.08) 52%, transparent 100%)',
          }} />
        </motion.div>

        {/* Logo */}
        <motion.div
          style={{ scale: logoScale }}
          className="relative w-[260px] h-[260px] md:w-[340px] md:h-[340px]"
        >
          {pieces.map((piece) => (
            <Piece key={piece.id} piece={piece} progress={assembleProgress} />
          ))}
        </motion.div>

        {/* Text after assembly */}
        <motion.div
          style={{ opacity: textOpacity, y: textY }}
          className="mt-6 text-center"
        >
          <p className="text-2xl md:text-3xl font-black tracking-tight" style={{ color: 'var(--text)' }}>
            We<span className="gradient-text">Think</span>
          </p>
          <p className="text-sm mt-2 tracking-widest uppercase" style={{ color: 'var(--text-muted)' }}>
            Thank You for Visiting Us!
          </p>
        </motion.div>

        {/* Scroll hint */}
        <motion.div
          style={{ opacity: hintOpacity }}
          className="absolute bottom-10 flex flex-col items-center gap-2"
        >
          <span className="text-[10px] uppercase tracking-widest text-gray-600">Scroll to assemble</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            className="w-4 h-7 border border-violet-400/60 rounded-full flex items-start justify-center pt-1"
          >
            <div className="w-0.5 h-1.5 rounded-full bg-violet-600" />
          </motion.div>
        </motion.div>

      </div>
    </section>
  )
}
