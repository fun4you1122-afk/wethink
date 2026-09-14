'use client'

import { useEffect, useRef, useState, type ElementType, type ReactNode } from 'react'

/**
 * The one reveal on the site.
 *
 * Content starts visible and is only hidden once the observer has
 * confirmed it sits below the fold, so nothing above the fold ever
 * flashes and a reader with motion turned off sees a finished page.
 */
export default function Reveal({
  children,
  as: Tag = 'div',
  delay = 0,
  y = 24,
  className = '',
  id,
}: {
  children: ReactNode
  as?: ElementType
  delay?: number
  y?: number
  className?: string
  id?: string
}) {
  const ref = useRef<HTMLElement>(null)
  const [state, setState] = useState<'rest' | 'armed' | 'in'>('rest')

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (document.documentElement.getAttribute('data-motion') === 'reduce') return
    const box = el.getBoundingClientRect()
    if (box.top < window.innerHeight * 0.92) return // already on screen: leave it alone
    setState('armed')
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setState('in')
            io.disconnect()
          }
        })
      },
      { rootMargin: '0px 0px -10% 0px' },
    )
    io.observe(el)
    // A backstop: if the observer never fires for any reason, the content
    // still arrives rather than staying invisible.
    const safety = window.setTimeout(() => setState('in'), 4000)
    return () => {
      io.disconnect()
      window.clearTimeout(safety)
    }
  }, [])

  return (
    <Tag
      ref={ref}
      id={id}
      className={`reveal reveal-${state} ${className}`.trim()}
      style={{ '--rv-delay': `${delay}ms`, '--rv-y': `${y}px` } as React.CSSProperties}
    >
      {children}
    </Tag>
  )
}
