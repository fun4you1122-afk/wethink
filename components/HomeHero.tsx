'use client'

import { useCallback, useEffect, useRef, useState, type CSSProperties, type FormEvent, type KeyboardEvent } from 'react'
import { flushSync } from 'react-dom'
import Link from 'next/link'
import { ArrowRight, Pause, Play } from 'lucide-react'
import LogoMarquee from '@/components/LogoMarquee'
import WeWordmark from '@/components/WeWordmark'
import { createStage, type Stage } from '@/components/hero/stage'
import { STORIES } from '@/components/hero/stories'
import css from '@/components/hero/hero.module.css'

/**
 * The hero of the Home page.
 *
 * The page opens inside our own footage, then draws back until the footage is
 * playing inside a large 3D W. Five stories follow each other; the strokes of
 * the W turn into the pieces of each one.
 *
 * Three things keep it dependable. The first stroke is plain HTML, so there is
 * a picture before any script runs. The words appear by themselves if the
 * scripts are late. And where 3D is not available, or the visitor asked for
 * less movement, still pictures of the same scenes take its place.
 */

/** screens that deserve the larger film and pictures; hero.module.css asks the same */
const LARGE = '(min-width: 1024px) and (min-height: 600px) and (min-resolution: 1.2dppx), (min-width: 1800px)'
/** the words stand beside the scene, not below it (hero.module.css asks the same) */
const BESIDE = '(min-aspect-ratio: 11/10) and (min-width: 540px)'

const at = (i: number) => ({ '--i': i }) as CSSProperties
/** `inert` is not in React 18's types yet */
const off = (hidden: boolean) => (hidden ? ({ inert: '', 'aria-hidden': true } as object) : {})

export default function HomeHero() {
  const [story, setStory] = useState(0)
  /** what is on the stage: the plain first stroke, the 3D scene, or still pictures */
  const [look, setLook] = useState<'wait' | 'stage' | 'still'>('wait')
  const [words, setWords] = useState(false)
  /** the scripts came after the page had already helped itself with a still picture */
  const [late, setLate] = useState(false)
  const [paused, setPaused] = useState(false)
  const [asking, setAsking] = useState(false)
  const [brief, setBrief] = useState('')

  const view = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const room = useRef<HTMLDivElement>(null)
  const opener = useRef<HTMLDivElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const askButton = useRef<HTMLButtonElement>(null)
  const bars = useRef<(HTMLElement | null)[]>([])
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const stage = useRef<Stage | null>(null)
  /** read by the drawing loop, which runs outside React */
  const now = useRef({ story: 0, clock: 0, paused: false, asking: false, reading: false, calm: false })

  const fill = useCallback((part: number) => {
    const { story: current } = now.current
    bars.current.forEach((b, i) => {
      if (b) b.style.transform = `scaleX(${i < current ? 1 : i === current ? part : 0})`
    })
  }, [])

  const go = useCallback((to: number) => {
    const n = (to + STORIES.length) % STORIES.length
    const s = now.current
    s.clock = 0
    if (n !== s.story) {
      s.story = n
      stage.current?.go(n)
      setStory(n)
      setAsking((s.asking = false))
    }
    fill(s.calm || s.paused ? 1 : 0)
  }, [fill])

  useEffect(() => {
    const box = view.current!
    const s = now.current
    s.calm = matchMedia('(prefers-reduced-motion: reduce)').matches

    /** nothing moves before the first picture is there, or we know that it will not come */
    let started = false
    const settle = () => {
      started = true
      setLook('still')
      setWords(true)
    }
    if (s.calm) {
      settle()
      fill(1)
      return
    }

    let frame = 0
    let last = 0
    let height = box.offsetHeight
    let onScreen = window.scrollY < height
    let told = false
    let opened = false
    const away = () => Math.min(1, Math.max(0, window.scrollY / height))
    // on a phone the W shrinks across the place of the words, so they wait until it has passed
    const cue = matchMedia(BESIDE).matches ? 1.2 : 1.5

    const tick = (time: number) => {
      frame = requestAnimationFrame(tick)
      const dt = last ? Math.min(0.1, (time - last) / 1000) : 0
      last = time
      const st = stage.current
      st?.frame(dt, away())
      const opening = st ? st.opening() : -1
      if (!told && (opening < 0 || opening > cue)) {
        told = true
        setWords(true)
      }
      if (opening >= 0 && opening < 2.1) return
      if (s.paused || s.asking || s.reading) return
      const { stay } = STORIES[s.story]
      s.clock += dt
      fill(Math.min(1, s.clock / stay))
      // a slow connection may need a moment more for the next pictures
      const next = (s.story + 1) % STORIES.length
      if (s.clock >= stay && (!st || st.ready(next) || s.clock > stay + 6)) go(next)
    }
    const wake = () => {
      const on = onScreen && !document.hidden
      stage.current?.sleep(!on)
      cancelAnimationFrame(frame)
      last = 0
      if (on && started) frame = requestAnimationFrame(tick)
    }

    const { connection } = navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }
    const slow = Boolean(connection?.saveData || connection?.effectiveType?.includes('2g'))
    stage.current = createStage({
      canvas: canvas.current!,
      room: room.current!,
      opener: opener.current,
      kind: matchMedia(LARGE).matches && !slow ? 'wide' : 'slim',
      noFilm: slow,
      onReady: () => {
        requestAnimationFrame(() => {
          const st = stage.current
          if (!st) return
          // the page shows the words and a still logo by itself after a while; then there is nothing left to open
          const helped = !opened && getComputedStyle(opener.current!).opacity !== '1'
          const opening = !opened && !helped && window.scrollY < height * 0.6
          if (!opened) st.open(opening)
          opened = started = true
          st.frame(0, away())
          flushSync(() => {
            setLook('stage')
            if (helped) setLate(true)
            if (!opening) setWords((told = true))
          })
          wake()
        })
      },
      onLost: () => {
        settle()
        wake()
      },
    })
    if (!stage.current) {
      settle()
      wake()
    }

    const seen = new IntersectionObserver(([e]) => {
      if (e.isIntersecting === onScreen) return
      onScreen = e.isIntersecting
      wake()
    })
    seen.observe(box)
    const size = new ResizeObserver(() => {
      height = box.offsetHeight
      stage.current?.fit()
      if (opened) stage.current?.frame(0, away())
    })
    size.observe(box)
    size.observe(room.current!)
    document.addEventListener('visibilitychange', wake)

    /* the mouse turns the scene a little */
    const look = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') stage.current?.look((e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1)
    }
    const rest = () => stage.current?.look(0, 0)
    window.addEventListener('pointermove', look, { passive: true })
    document.documentElement.addEventListener('pointerleave', rest)

    /* a finger swipes to the next story */
    let hold: { id: number; x: number; y: number; t: number; on: boolean } | null = null
    const zoomed = () => (window.visualViewport?.scale ?? 1) > 1.02
    const down = (e: PointerEvent) => {
      if (e.pointerType === 'mouse' || hold || zoomed() || (e.target as Element).closest('input')) return
      hold = { id: e.pointerId, x: e.clientX, y: e.clientY, t: e.timeStamp, on: false }
    }
    const move = (e: PointerEvent) => {
      if (!hold || e.pointerId !== hold.id) return
      const x = e.clientX - hold.x
      if (!hold.on && Math.abs(x) > 10 && Math.abs(x) > Math.abs(e.clientY - hold.y) * 1.3) hold.on = true
      if (hold.on) stage.current?.drag(x)
    }
    const up = (e: PointerEvent) => {
      if (!hold || e.pointerId !== hold.id) return
      const x = e.clientX - hold.x
      const speed = Math.abs(x) / Math.max(1, e.timeStamp - hold.t)
      if (hold.on && e.type === 'pointerup' && (Math.abs(x) > 50 || (Math.abs(x) > 18 && speed > 0.11))) go(s.story + (x < 0 ? 1 : -1))
      stage.current?.drag(0)
      hold = null
    }
    // someone who has zoomed in needs to move around freely
    const free = () => (box.style.touchAction = zoomed() ? 'auto' : '')
    window.visualViewport?.addEventListener('resize', free)
    box.addEventListener('pointerdown', down)
    box.addEventListener('pointermove', move)
    box.addEventListener('pointerup', up)
    box.addEventListener('pointercancel', up)

    return () => {
      cancelAnimationFrame(frame)
      seen.disconnect()
      size.disconnect()
      document.removeEventListener('visibilitychange', wake)
      window.removeEventListener('pointermove', look)
      document.documentElement.removeEventListener('pointerleave', rest)
      window.visualViewport?.removeEventListener('resize', free)
      box.removeEventListener('pointerdown', down)
      box.removeEventListener('pointermove', move)
      box.removeEventListener('pointerup', up)
      box.removeEventListener('pointercancel', up)
      stage.current?.destroy()
      stage.current = null
    }
  }, [fill, go])

  const ask = () => {
    now.current.asking = true
    // iPhones open the keyboard only if the box is focused within the tap itself
    flushSync(() => setAsking(true))
    input.current?.focus()
  }
  const leave = (back: boolean) => {
    now.current.asking = false
    flushSync(() => setAsking(false))
    if (back) askButton.current?.focus()
  }
  const send = (e: FormEvent) => {
    e.preventDefault()
    const text = brief.trim()
      ? `Hello WeThink, I'd like to talk about: ${brief.trim()}`
      : 'Hello WeThink, I would like to discuss a project.'
    window.open(`https://wa.me/971503125078?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer')
  }
  const pause = () => {
    const on = !paused
    now.current.paused = on
    stage.current?.hold(on)
    if (on) fill(1)
    setPaused(on)
  }
  const arrows = (e: KeyboardEvent) => {
    const n = STORIES.length
    const to = { ArrowRight: story + 1, ArrowLeft: story - 1, Home: 0, End: n - 1 }[e.key]
    if (to === undefined) return
    e.preventDefault()
    go(to)
    tabs.current[(to + n) % n]?.focus()
  }

  return (
    <section id="home" className={css.hero} data-look={look} data-late={late}>
      <div className={css.ground} aria-hidden="true" />

      <div ref={view} className={css.view}>
        <div ref={opener} className={css.opener} aria-hidden="true">
          <div className={css.glass}>
            <div className={css.film}>
              <picture>
                <source media={LARGE} srcSet="/hero/film-wide.webp" />
                <img src="/hero/film-slim.webp" alt="" fetchPriority="high" decoding="sync" draggable={false} />
              </picture>
            </div>
            <div className={css.shine} />
          </div>
        </div>
        <canvas ref={canvas} className={css.canvas} aria-hidden="true" />
        <div ref={room} className={css.room} aria-hidden="true">
          {look === 'still' && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={story}
              className={css.still}
              src={`/hero/still-${story + 1}.webp`}
              srcSet={`/hero/still-${story + 1}-small.webp 760w, /hero/still-${story + 1}.webp 1520w`}
              sizes="(min-aspect-ratio: 11/10) 75vw, 130vw"
              alt=""
              draggable={false}
            />
          )}
        </div>

        <div
          className={css.copy}
          // a visitor reading with the keyboard is not interrupted
          onFocus={(e) => (now.current.reading = e.target.matches(':focus-visible'))}
          onBlur={() => (now.current.reading = false)}
        >
          <div className={css.story} data-first="" data-on={words && story === 0} {...off(words && story !== 0)}>
            <h1 className={css.word}>
              <span className="sr-only">WeThink</span>
              <span className={css.line} style={at(0)} aria-hidden="true">
                <span>
                  <WeWordmark run={words && story === 0} />
                </span>
              </span>
            </h1>
            <p className={`${css.text} ${css.rise}`} style={at(2)}>
              {STORIES[0].text}
            </p>
            <div className={`${css.actions} ${css.rise}`} style={at(4)} data-asking={asking}>
              <div className={css.row} {...off(asking)}>
                <button ref={askButton} type="button" className={css.pill} onClick={ask}>
                  Tell us what you need
                </button>
                <Link className={css.more} href={STORIES[0].action.href}>
                  {STORIES[0].action.label}
                </Link>
              </div>
              <form
                className={css.ask}
                onSubmit={send}
                onKeyDown={(e) => e.key === 'Escape' && leave(true)}
                onBlur={(e) => {
                  if (asking && !brief.trim() && !e.currentTarget.contains(e.relatedTarget)) leave(false)
                }}
                {...off(!asking)}
              >
                <input
                  ref={input}
                  value={brief}
                  onChange={(e) => setBrief(e.target.value)}
                  placeholder="Tell us what you need"
                  aria-label="Tell us what you need"
                  enterKeyHint="send"
                  autoComplete="off"
                />
                <button type="submit" className={css.send}>
                  <span>Get Started</span>
                  <ArrowRight size={18} aria-hidden="true" />
                </button>
              </form>
            </div>
          </div>

          {STORIES.slice(1).map((s, i) => (
            <div key={s.tab[1]} className={css.story} data-on={words && story === i + 1} {...off(story !== i + 1)}>
              <span className={`${css.label} ${css.rise}`} style={at(0)}>
                {s.label}
              </span>
              <h2 className={css.title}>
                {s.oneLine ? (
                  <span className={css.line} style={at(1)}>
                    <span>
                      {s.title![0]}
                      <span style={{ color: s.tint }}>{s.title![1]}</span>
                    </span>
                  </span>
                ) : (
                  s.title!.map((line, k) => (
                    <span key={line} className={css.line} style={at(1 + k)}>
                      <span style={k ? { color: s.tint } : undefined}>{line}{k ? '' : ' '}</span>
                    </span>
                  ))
                )}
              </h2>
              <p className={`${css.text} ${css.rise}`} style={at(3)}>
                {s.text}
              </p>
              <div className={`${css.actions} ${css.rise}`} style={at(4)}>
                <div className={css.row}>
                  <Link className={css.pill} href={s.action.href}>
                    {s.action.label}
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className={css.strip} data-on={words} role="group" aria-label="Our stories" onKeyDown={arrows}>
          {STORIES.map((s, i) => (
            <button
              key={s.tab[1]}
              ref={(el) => void (tabs.current[i] = el)}
              type="button"
              className={css.tab}
              aria-current={story === i || undefined}
              onClick={() => go(i)}
            >
              <span className={css.bar}>
                <i ref={(el) => void (bars.current[i] = el)} />
              </span>
              <span className={css.name}>
                <small>{s.tab[0]}</small> {s.tab[1]}
              </span>
            </button>
          ))}
          <button type="button" className={css.pause} onClick={pause} aria-label={paused ? 'Play the stories' : 'Pause the stories'}>
            {paused ? <Play size={17} fill="currentColor" aria-hidden="true" /> : <Pause size={17} fill="currentColor" aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div className="relative z-10 w-full pb-14 pt-8">
        <LogoMarquee />
      </div>
    </section>
  )
}
