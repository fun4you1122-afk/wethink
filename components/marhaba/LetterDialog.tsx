'use client'

import { useEffect, useLayoutEffect, useRef, type RefObject } from 'react'
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion'
import { LETTER } from './content'
import { letterSerif } from './font'
import css from './letter.module.css'
import type { LetterStage } from './letterStage'
import { LightDialog } from './LightDialog'

/**
 * The Ambassador's letter, opened: from Home and from Our Work.
 *
 * It arrives as a letter does. The envelope, the unfolding and the signature are
 * a scene in 3D (letterStage.ts); under it lies the page itself, with the
 * picture of the letter and its words written out, because on a phone the
 * picture is too small to read. Any tap, key or scroll hurries the scene along,
 * and whoever asked their device for less motion gets the page at once.
 */

const code = () => import('./letterStage')

export function LetterDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const scene = useRef<HTMLDivElement>(null)
  const near = useRef<HTMLSpanElement>(null)

  // the code of the scene is fetched when the letter comes near, so the envelope is there at the click
  useEffect(() => {
    if (!near.current) return
    const watch = new IntersectionObserver(([seen]) => {
      if (!seen.isIntersecting) return
      watch.disconnect()
      code().catch(() => {})
    }, { rootMargin: '900px 0px' })
    watch.observe(near.current)
    return () => watch.disconnect()
  }, [])

  return (
    <>
      <span ref={near} aria-hidden="true" className="block h-0" />
      <LightDialog
        open={open}
        onClose={onClose}
        label="Letter from the Ambassador of Thailand"
        className={css.room}
        leave={200}
        scene={<div ref={scene} className={css.scene} aria-hidden="true" />}
      >
        <Opened scene={scene} />
      </LightDialog>
    </>
  )
}

function Opened({ scene }: { scene: RefObject<HTMLDivElement> }) {
  const desk = useRef<HTMLDivElement>(null)
  const sheet = useRef<HTMLDivElement>(null)
  const side = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const el = desk.current, host = scene.current, dialog = el?.closest('dialog')
    if (!el || !host || !dialog || !sheet.current || !side.current) return
    const step = (name: string) => { el.dataset.step = name }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return step('still')
    step('wait')

    let stage: LetterStage | null = null
    let frame = 0, last = 0, t = 0, waited = 0, gone = false, rush = false, over = false
    let drawn = 0, spent = 0, eased = 0
    const born = performance.now()

    const finish = () => {
      over = true
      window.cancelAnimationFrame(frame)
      window.clearTimeout(late)
      size.disconnect()
      gestures.forEach((g) => dialog.removeEventListener(g, hurry, true))
      stage?.leave()
      stage = null
    }
    const plain = () => { if (over) return; finish(); step('plain') }
    const late = window.setTimeout(() => { if (!stage) plain() }, 2500)

    // the first tap finishes the scene; only the next one can close the letter
    const gestures = ['click', 'wheel', 'touchmove', 'keydown']
    const hurry = (e: Event) => {
      if (e.type === 'click') {
        if ((e.target as Element).closest('button')) return
        e.stopPropagation()
      }
      // the click that opened it may still be ringing
      if (performance.now() - born > 350) rush = true
    }
    gestures.forEach((g) => dialog.addEventListener(g, hurry, { capture: true, passive: true }))
    const size = new ResizeObserver(() => stage?.fit())
    size.observe(dialog)

    code().then(({ letterStage, NEEDS, CARD, SIGNED, OVER }) => {
      if (gone || over || !sheet.current || !side.current) return
      stage = letterStage({
        letter: LETTER,
        emblem: LETTER.emblem,
        signing: LETTER.signing,
        address: ['WeThink', 'Abu Dhabi'],
        font: letterSerif.style.fontFamily,
      })
      if (!stage) return plain()
      stage.enter(host, sheet.current, side.current)
      step('scene')
      const rest = SIGNED + 0.35
      const tick = (now: number) => {
        if (!stage) return
        if (stage.lost()) return plain()
        frame = window.requestAnimationFrame(tick)
        // a stall slows the scene down, it does not skip a part of it
        const dt = last ? Math.min((now - last) / 1000, 0.05) : 0
        // where the pictures come too slowly they are drawn a little less sharp: once below 40 a second,
        // and again below 24, but not for the 30 a second of a phone that saves its battery
        if (last) {
          spent += now - last
          if (++drawn === 20) {
            if (spent / drawn > [25, 42, Infinity][eased]) { eased++; stage.ease() }
            drawn = spent = 0
          }
        }
        last = now
        if (t >= NEEDS && !stage.ready()) {
          waited += dt
          if (waited > 6) return plain()
        } else t += dt * (rush && t < rest ? 6 : 1)
        if (t >= CARD && el.dataset.step === 'scene') step('read')
        if (t >= SIGNED + 0.1 && el.dataset.step === 'read') {
          // from here on the page's own picture lies under the scene's
          step('done')
          gestures.forEach((g) => dialog.removeEventListener(g, hurry, true))
        }
        stage.draw(t, waited)
        if (t >= OVER) finish()
      }
      frame = window.requestAnimationFrame(tick)
    }, plain)

    return () => { gone = true; if (!over) finish() }
  }, [scene])

  /* the letter leans towards the mouse a little, and the light on it moves along */
  const soft = { stiffness: 130, damping: 20, mass: 0.6 }
  const rx = useSpring(0, soft), ry = useSpring(0, soft)
  const x = useMotionValue(50), y = useMotionValue(50)
  const transform = useMotionTemplate`perspective(1500px) rotateX(${rx}deg) rotateY(${ry}deg)`
  const light = useMotionTemplate`radial-gradient(circle at ${x}% ${y}%, rgba(76, 29, 149, 0) 12%, rgba(76, 29, 149, 0.07) 78%)`
  const gilt = useMotionTemplate`radial-gradient(circle at ${x}% ${y}%, rgba(255, 247, 214, 0.95) 0%, rgba(255, 226, 140, 0.6) 22%, rgba(255, 226, 140, 0) 46%)`
  const follow = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse' || desk.current?.dataset.step !== 'done') return
    const b = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - b.left) / b.width, py = (e.clientY - b.top) / b.height
    x.set(px * 100); y.set(py * 100)
    ry.set((px - 0.5) * 7); rx.set((0.5 - py) * 5.5)
  }
  const settle = () => { rx.set(0); ry.set(0) }

  return (
    <div ref={desk} className={css.desk}>
      <div ref={sheet} className={css.sheet} onPointerMove={follow} onPointerLeave={settle}>
        <motion.div className={css.lean} style={{ transform }}>
          <img
            src={LETTER.image}
            width={LETTER.width}
            height={LETTER.height}
            alt={`Signed letter from ${LETTER.name}, ${LETTER.date}. Its full text is beside this picture.`}
            className={css.paper}
          />
          <motion.span aria-hidden="true" className={css.light} style={{ backgroundImage: light }} />
          <motion.span aria-hidden="true" className={css.gilt} style={{ backgroundImage: gilt }} />
        </motion.div>
      </div>

      <div ref={side} className="lg:mt-2">
        <div className={`${css.card} ${letterSerif.className} p-6 text-[1.1rem] leading-relaxed sm:p-8`}>
          <p style={{ color: 'var(--text-muted)' }}>{LETTER.date}</p>
          <div className={`${css.words} mt-4 space-y-4`}>
            <p>{LETTER.greeting}</p>
            {LETTER.body.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
            <p>
              {LETTER.signOff}
              <br />
              {LETTER.signature[0]}
              <br />
              {LETTER.signature[1]}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
