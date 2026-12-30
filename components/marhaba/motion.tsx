'use client'

import { useEffect, useRef, useState } from 'react'
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion'

/** True once we know the visitor has asked their device for less motion. */
export function useStill() {
  const [still, setStill] = useState(false)
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setStill(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])
  return still
}

/** A sentence that lights up word by word as it is scrolled through. */
export function LitWords({ text, progress }: { text: string; progress: MotionValue<number> }) {
  const words = text.split(' ')
  return (
    <>
      {words.map((word, i) => (
        <Word key={`${i}-${word}`} progress={progress} from={(i / words.length) * 0.82}>
          {i < words.length - 1 ? `${word} ` : word}
        </Word>
      ))}
    </>
  )
}

function Word({
  children,
  progress,
  from,
}: {
  children: string
  progress: MotionValue<number>
  from: number
}) {
  const opacity = useTransform(progress, [from, from + 0.18], [0.2, 1])
  return <motion.span style={{ opacity }}>{children}</motion.span>
}

/**
 * Counts up to a figure the first time it is seen. The finished figure is what
 * the page is sent with, and what a screen reader is given.
 */
export function CountUp({ value, suffix = '' }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const seen = useInView(ref, { once: true, margin: '-12% 0px' })
  const done = value.toLocaleString('en-US') + suffix

  useEffect(() => {
    const el = ref.current
    if (!el || !seen || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const run = animate(0, value, {
      duration: 1.7,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        el.textContent = Math.round(v).toLocaleString('en-US') + suffix
      },
    })
    return () => {
      run.stop()
      el.textContent = done
    }
  }, [seen, value, suffix, done])

  return (
    <>
      <span ref={ref} aria-hidden="true" className="font-tabular">
        {done}
      </span>
      <span className="sr-only">{done}</span>
    </>
  )
}

/** Leans a card towards the mouse. Touch screens and still pages leave it flat. */
export function Tilt({
  children,
  className,
  max = 7,
}: {
  children: React.ReactNode
  className?: string
  max?: number
}) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotateY = useSpring(x, { stiffness: 170, damping: 18 })
  const rotateX = useSpring(y, { stiffness: 170, damping: 18 })
  const still = useStill()
  return (
    <div
      className={className}
      style={{ perspective: 1100 }}
      onPointerMove={(e) => {
        if (still || e.pointerType !== 'mouse') return
        const box = e.currentTarget.getBoundingClientRect()
        x.set(((e.clientX - box.left) / box.width - 0.5) * 2 * max)
        y.set(((e.clientY - box.top) / box.height - 0.5) * -2 * max)
      }}
      onPointerLeave={() => {
        x.set(0)
        y.set(0)
      }}
    >
      <motion.div className="h-full" style={{ rotateX, rotateY }}>
        {children}
      </motion.div>
    </div>
  )
}
