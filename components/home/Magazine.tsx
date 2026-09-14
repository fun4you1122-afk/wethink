'use client'

import Rich from '@/components/kit/Rich'
import { useEffect, useRef } from 'react'
import Image from 'next/image'
import { MAGAZINE } from '@/content/media'
import { eventById } from '@/content/events'
import { HOME } from '@/content/home'
import { UI } from '@/content/ui'
import { plain, type Lang } from '@/lib/i18n'

/**
 * The magazine.
 *
 * Every event photograph we have, scattered, then gathered into a ring,
 * then fanned into an arc as you scroll, each card flipping to the name of
 * the event it came from.
 *
 * Three things changed from the version in the repository. The scatter is
 * seeded rather than random, so the same composition renders every time.
 * The driver is the page's own scroll rather than a captured wheel, so the
 * smooth scroll is never fought for control and a visitor can always
 * leave. And it is written against the DOM with one animation frame rather
 * than through a motion library, because this section is a long way down
 * the page and should not cost every visitor a hundred kilobytes to reach.
 *
 * The cards are laid out at the end of the arc in the markup, so the page
 * at rest is already the finished picture; the flight is what JavaScript
 * adds.
 */

function seeded(seed: number) {
  return () => {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

type Place = { x: number; y: number; r: number; s: number; o: number }

function layout(n: number) {
  const rand = seeded(20260911)
  const scatter: Place[] = []
  const ring: Place[] = []
  const arc: Place[] = []
  for (let i = 0; i < n; i++) {
    scatter.push({
      x: (rand() - 0.5) * 1180,
      y: (rand() - 0.5) * 620,
      r: (rand() - 0.5) * 150,
      s: 0.62,
      o: 1,
    })
    const a = (i / n) * Math.PI * 2 - Math.PI / 2
    ring.push({ x: Math.cos(a) * 250, y: Math.sin(a) * 200, r: (a * 180) / Math.PI + 90, s: 0.86, o: 1 })
    const u = n === 1 ? 0.5 : i / (n - 1)
    const c = u - 0.5
    /* a shallow fan: the middle rides highest, the ends dip away */
    arc.push({ x: c * 1180, y: c * c * 440 - 150, r: c * 30, s: 1, o: 1 })
  }
  return { scatter, ring, arc }
}

const lerp = (a: number, b: number, t: number) => a + (b - a) * t

function css(p: Place) {
  return `translate3d(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px, 0) rotate(${p.r.toFixed(2)}deg) scale(${p.s.toFixed(3)})`
}

export default function Magazine({ lang }: { lang: Lang }) {
  const outer = useRef<HTMLDivElement>(null)
  const field = useRef<HTMLDivElement>(null)
  const cards = MAGAZINE
  const { scatter, ring, arc } = layout(cards.length)

  useEffect(() => {
    const box = outer.current
    const stage = field.current
    if (!box || !stage) return
    if (document.documentElement.getAttribute('data-motion') === 'reduce') return

    const nodes = Array.from(stage.children) as HTMLElement[]
    const small = () => window.innerWidth < 900
    let frame = 0
    let sway = 0
    let target = 0

    const paint = () => {
      frame = 0
      const rect = box.getBoundingClientRect()
      const span = rect.height - window.innerHeight
      const t = span <= 0 ? 1 : Math.min(1, Math.max(0, -rect.top / span))
      sway += (target - sway) * 0.08
      const scale = small() ? 0.62 : 1

      nodes.forEach((node, i) => {
        const a = scatter[i]
        const b = ring[i]
        const c = arc[i]
        const k = t < 0.36 ? t / 0.36 : (t - 0.36) / 0.64
        const from = t < 0.36 ? a : b
        const to = t < 0.36 ? b : c
        const e = k * k * (3 - 2 * k) // smoothstep, so the gather settles
        const p: Place = {
          x: lerp(from.x, to.x, e) * scale + sway * (0.4 + (i % 5) * 0.16),
          y: lerp(from.y, to.y, e) * scale,
          r: lerp(from.r, to.r, e),
          s: lerp(from.s, to.s, e) * scale,
          o: 1,
        }
        node.style.transform = css(p)
        node.style.opacity = String(p.o)
      })
    }

    const request = () => {
      if (!frame) frame = requestAnimationFrame(paint)
    }
    const onMove = (e: MouseEvent) => {
      const rect = box.getBoundingClientRect()
      target = (((e.clientX - rect.left) / rect.width) * 2 - 1) * 46
      request()
    }

    paint()
    window.addEventListener('scroll', request, { passive: true })
    window.addEventListener('resize', request)
    box.addEventListener('mousemove', onMove)
    return () => {
      window.removeEventListener('scroll', request)
      window.removeEventListener('resize', request)
      box.removeEventListener('mousemove', onMove)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [scatter, ring, arc])

  return (
    <section className="mag" aria-label={plain(HOME.magazine.title[lang])}>
      <div className="mag-outer" ref={outer}>
        <div className="mag-stage">
          <div className="container-w mag-head">
            <p className="eyebrow">{UI.eyebrow.whereYouFindUs[lang]}</p>
            <h2 className="mag-title"><Rich text={HOME.magazine.title[lang]} /></h2>
            <p className="muted mag-note">{HOME.magazine.note[lang]}</p>
          </div>

          <div className="mag-field" ref={field}>
            {cards.map((c, i) => {
              const ev = eventById(c.event)
              const name = ev ? ev.name[lang] : c.where[lang]
              return (
                <div className="mag-card" key={c.id} style={{ transform: css(arc[i]), zIndex: i }}>
                  <div className="mag-flip">
                    <div className="mag-face mag-front">
                      {c.src && (
                        /* eager: the cards are moved by transform, so the
                           browser's own guess at what is on screen is wrong */
                        <Image
                          src={c.src}
                          alt={name}
                          fill
                          sizes="160px"
                          quality={70}
                          loading="eager"
                          className="slot-img"
                        />
                      )}
                    </div>
                    <div className="mag-face mag-back">
                      <span className="mag-back-name">{name}</span>
                      {ev && <span className="mag-back-meta">{ev.venue[lang]}</span>}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
