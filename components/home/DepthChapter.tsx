'use client'

import Rich from '@/components/kit/Rich'
import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { HOME } from '@/content/home'
import { UI } from '@/content/ui'
import { plain, toArabicDigits, type Lang } from '@/lib/i18n'

/**
 * The belief, felt rather than read.
 *
 * Four panels fly past the camera as you scroll: Think, Plan, Grow, and
 * where it is all built. The mechanic is the one already in the repository,
 * re-lit for paper, given real copy, and taught to clean up after itself.
 *
 * Phones and anyone who asked for less motion get the same four panels as
 * a plain stack. Nothing is lost, only the theatre.
 */

const TINTS = ['var(--tint-cyan)', 'var(--tint-blue)', 'var(--tint-violet)', 'var(--white)']

export default function DepthChapter({ lang }: { lang: Lang }) {
  const outer = useRef<HTMLDivElement>(null)
  const panels = useRef<(HTMLDivElement | null)[]>([])
  const items = HOME.think.panels

  useEffect(() => {
    if (window.innerWidth < 900) return
    if (document.documentElement.getAttribute('data-motion') === 'reduce') return

    const el = outer.current
    const list = panels.current.filter(Boolean) as HTMLDivElement[]
    if (!el || list.length < items.length) return

    gsap.registerPlugin(ScrollTrigger)

    list.forEach((p, i) => {
      gsap.set(p, {
        z: -12000,
        opacity: i === 0 ? 1 : 0,
        transformOrigin: '50% 50% 50vmin',
        transformStyle: 'preserve-3d',
      })
    })

    const step = 1 / items.length
    const tl = gsap.timeline({ defaults: { ease: 'none' } })
    tl.to(list[0], { z: 0, ease: 'power2.out', duration: step }, 0)
    tl.to(list[0], { z: 1200, opacity: 0, ease: 'power2.in', duration: step }, step)
    for (let i = 1; i < items.length; i++) {
      const inAt = i * step
      tl.to(list[i], { z: 0, opacity: 1, ease: 'power2.out', duration: step }, inAt)
      if (i < items.length - 1) {
        tl.to(list[i], { z: 1200, opacity: 0, ease: 'power2.in', duration: step }, inAt + step)
      }
    }

    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top top',
      end: 'bottom bottom',
      animation: tl,
      scrub: 1,
    })

    return () => {
      st.kill()
      tl.kill()
    }
  }, [items.length])

  const Panel = ({ i }: { i: number }) => {
    const p = items[i]
    const n = String(i + 1).padStart(2, '0')
    return (
      <>
        <span className="depth-n">{lang === 'ar' ? toArabicDigits(n) : n}</span>
        <h3 className="depth-k">{p.k[lang]}</h3>
        <p className="depth-v">{p.v[lang]}</p>
      </>
    )
  }

  return (
    <section aria-label={plain(HOME.think.title[lang])}>
      {/* the stack: phones, and anyone who asked for less motion */}
      <div className="depth-stack">
        <div className="container-w">
          <p className="eyebrow">{UI.eyebrow.howWeThink[lang]}</p>
          <h2 className="depth-title"><Rich text={HOME.think.title[lang]} /></h2>
        </div>
        {items.map((_, i) => (
          <div className="depth-flat" key={i} style={{ background: TINTS[i] }}>
            <div className="container-w depth-copy">
              <Panel i={i} />
            </div>
          </div>
        ))}
      </div>

      {/* the flight */}
      <div className="depth-outer" ref={outer}>
        <div className="depth-stage">
          {items.map((_, i) => (
            <div
              key={i}
              ref={(node) => {
                panels.current[i] = node
              }}
              className="depth-panel"
              style={{ background: TINTS[i], zIndex: items.length - i }}
            >
              <div className="container-w depth-copy">
                <Panel i={i} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
