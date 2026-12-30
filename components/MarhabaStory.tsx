'use client'

import { useEffect, useRef, useState } from 'react'
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion'
import { ArrowUpRight, Play } from 'lucide-react'
import { LETTER, POSTS, PRESS, QUOTES } from '@/components/marhaba/content'
import { LetterDialog } from '@/components/marhaba/AmbassadorLetter'
import { letterSerif } from '@/components/marhaba/font'
import { InstagramFilm } from '@/components/marhaba/LightDialog'
import { CountUp, LitWords, Tilt, useStill } from '@/components/marhaba/motion'

/**
 * Marhaba Thailand, told as a walk.
 *
 * The bamboo gate is the photo stand we designed for the festival. Scrolling
 * moves a camera through it: the gate grows and passes on both sides, petals
 * drift by at their own depths, and the three things we built come forward from
 * the far side. After that the page scrolls normally again, with the Embassy's
 * film and the Ambassador's words.
 *
 * Everything is placed from two CSS lengths in globals.css, the height of the
 * gate and of a phone, so the opening of the gate and the phones behind it always
 * share one vanishing point, whatever the screen. Visitors who ask for less motion
 * get the gate and the three links standing still.
 */

/** how far through the pinned part of the scroll the camera is past the gate */
const THROUGH = 0.58

const SCREENS = [
  {
    href: '/embassy/opening',
    image: '/projects/marhaba/opening-hero.jpg',
    title: 'VIP invitation',
    note: 'For the Opening Ceremony, with registration',
  },
  {
    href: '/embassy',
    image: '/projects/marhaba/invitation-phone.jpg',
    title: 'Public invitation',
    note: 'For everyone coming to Reem Mall',
  },
  {
    href: '/embassy/programme',
    image: '/projects/marhaba/programme-live.jpg',
    title: 'Live programme',
    note: 'Three stages, opened from QR codes at the venue',
  },
]

const FACTS = [
  { value: 10000, suffix: '+', label: 'visitors over two days', source: 'The Ambassador’s letter' },
  { value: 3000, suffix: '+', label: 'entries in the prize draw', source: 'The Embassy, on Instagram' },
  { value: 3, suffix: '', label: 'digital guides by WeThink', source: 'Two invitations and a live programme' },
]

/* ── far layer ─────────────────────────────────────────────────────────── */

/** one chedi, the same drawing as on the invitation */
function chedi(x: number, h: number, base = 260) {
  const w = h * 0.34
  const n = (v: number) => v.toFixed(1)
  return [
    `M${n(x - w)} ${base}L${n(x + w)} ${base}L${n(x + w * 0.78)} ${n(base - h * 0.13)}L${n(x - w * 0.78)} ${n(base - h * 0.13)}Z`,
    `M${n(x - w * 0.72)} ${n(base - h * 0.13)}C${n(x - w * 0.66)} ${n(base - h * 0.46)} ${n(x - w * 0.3)} ${n(base - h * 0.58)} ${n(x)} ${n(base - h * 0.62)}C${n(x + w * 0.3)} ${n(base - h * 0.58)} ${n(x + w * 0.66)} ${n(base - h * 0.46)} ${n(x + w * 0.72)} ${n(base - h * 0.13)}Z`,
    `M${n(x)} ${n(base - h)}L${n(x + w * 0.13)} ${n(base - h * 0.6)}L${n(x - w * 0.13)} ${n(base - h * 0.6)}Z`,
  ].join('')
}
const FAR = [60, 330, 560, 830, 1090, 1330, 1560].map((x, i) => chedi(x, [120, 168, 96, 150, 110, 176, 104][i])).join('')
const NEAR = [170, 450, 700, 980, 1210, 1450].map((x, i) => chedi(x, [214, 132, 176, 122, 236, 150][i])).join('')

function Horizon({ p, drift }: { p: MotionValue<number>; drift: MotionValue<number> }) {
  const scale = useTransform(p, [0, 1], [1, 1.34])
  const near = useTransform(p, [0, 1], [1, 1.75])
  const x = useTransform(drift, (v) => v * 10)
  const nearX = useTransform(drift, (v) => v * 20)
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      <div
        className="absolute left-1/2 aspect-square w-[max(70vw,90svh)] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          top: 'var(--vanish)',
          background:
            'radial-gradient(circle, rgba(255,214,140,0.62) 0%, rgba(255,226,176,0.34) 26%, rgba(255,240,214,0) 62%)',
        }}
      />
      {[
        { d: FAR, s: scale, x, o: 0.12 },
        { d: NEAR, s: near, x: nearX, o: 0.15 },
      ].map((band) => (
        <motion.svg
          key={band.o}
          viewBox="0 0 1600 260"
          preserveAspectRatio="xMidYMax slice"
          className="absolute inset-x-0 bottom-0 h-[34svh] w-full"
          style={{
            scale: band.s,
            x: band.x,
            willChange: 'transform',
            transformOrigin: '50% 100%',
            opacity: band.o,
            maskImage: 'linear-gradient(180deg, #000 46%, transparent 94%)',
            WebkitMaskImage: 'linear-gradient(180deg, #000 46%, transparent 94%)',
          }}
        >
          <path d={band.d} fill="#037A8A" />
        </motion.svg>
      ))}
    </div>
  )
}

/* ── petals, each at its own depth ─────────────────────────────────────── */

/** x and y from the vanishing point, then depth, size, turn and colour */
const PETALS: [number, number, number, number, number, string][] = [
  [-74, -46, 1.18, 74, 24, '#F6A9BE'],
  [66, -58, 1.05, 60, -40, '#F7C65B'],
  [-48, 40, 0.92, 66, 70, '#F9C3D0'],
  [82, 26, 1.3, 84, 130, '#F6A9BE'],
  [38, 62, 0.8, 54, -110, '#F7D27C'],
  [-92, 4, 1.42, 90, -20, '#F7C65B'],
  [20, -74, 1.24, 62, 160, '#F9C3D0'],
  [-30, -66, 0.74, 48, 95, '#F7D27C'],
  [58, -14, 0.7, 50, 15, '#F6A9BE'],
  [-60, 70, 1.12, 70, -75, '#F6A9BE'],
]

function Petal({ at, p }: { at: (typeof PETALS)[number]; p: MotionValue<number> }) {
  const [x0, y0, depth, size, turn, colour] = at
  const away = useTransform(p, (v) => Math.max(depth - Math.min(v / THROUGH, 1.25), 0.04))
  const scale = useTransform(away, (a) => 0.2 / a)
  const x = useTransform(scale, (s) => `${(x0 * s).toFixed(2)}vw`)
  const y = useTransform(scale, (s) => `${(y0 * s).toFixed(2)}svh`)
  const opacity = useTransform(away, [0.05, 0.14, 1.1, 1.45], [0, 0.95, 0.9, 0.6])
  const rotate = useTransform(p, (v) => turn + v * 160)
  return (
    <motion.svg
      viewBox="-1 -1.1 2 2"
      className="absolute"
      style={{ width: size, height: size, left: -size / 2, top: -size / 2, willChange: 'transform', x, y, scale, opacity, rotate }}
    >
      <path d="M0-1C.62-.5.5.45 0 .72C-.5.45-.62-.5 0-1Z" fill={colour} />
      <path d="M0-.8C.1-.3.08.2 0 .6" fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth=".05" />
    </motion.svg>
  )
}

/* ── the three things we built ─────────────────────────────────────────── */

function Screen({
  screen,
  side,
  fan,
  caption,
}: {
  screen: (typeof SCREENS)[number]
  side: -1 | 0 | 1
  fan: MotionValue<number>
  caption: MotionValue<number>
}) {
  const shift = useTransform(fan, (v) => (side * v).toFixed(4))
  const x = useMotionTemplate`calc(var(--spread) * ${shift})`
  const rotateY = useTransform(fan, (v) => side * -22 * v)
  const scale = side === 0 ? 1 : 0.88
  return (
    <motion.a
      href={screen.href}
      aria-label={`${screen.title}: ${screen.note}. Open it`}
      className="group absolute inset-0 block no-underline outline-none"
      style={{ x, zIndex: side === 0 ? 3 : 1 }}
    >
      <motion.span
        className="block h-full w-full overflow-hidden rounded-[12%/5.8%] border-[clamp(5px,0.9svh,9px)] border-white bg-white group-focus-visible:outline group-focus-visible:outline-[3px] group-focus-visible:outline-offset-4 group-focus-visible:outline-violet-500"
        style={{
          rotateY,
          scale,
          boxShadow: '0 0 0 1px rgba(3,90,104,0.16), 0 34px 70px rgba(3,70,84,0.24)',
        }}
      >
        <img
          src={screen.image}
          alt=""
          loading="lazy"
          className="h-full w-full rounded-[9%/4.4%] object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
      </motion.span>
      <motion.span
        aria-hidden="true"
        className="marhaba-wide marhaba-caption absolute left-1/2 top-full -translate-x-1/2 pt-3 text-center"
        style={{ opacity: caption }}
      >
        <span className="inline-flex items-center gap-1 whitespace-nowrap text-[17px] font-bold" style={{ color: 'var(--text)' }}>
          {screen.title}
          <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" style={{ color: '#037A8A' }} />
        </span>
        <span className="marhaba-note mt-0.5 text-[13.5px] leading-snug" style={{ color: 'var(--text-muted)' }}>
          {screen.note}
        </span>
      </motion.span>
    </motion.a>
  )
}

function Walk() {
  const stage = useRef<HTMLDivElement>(null)
  const still = useStill()
  const { scrollYProgress } = useScroll({ target: stage, offset: ['start start', 'end end'] })
  const walked = useTransform(scrollYProgress, (v) => (still || !Number.isFinite(v) ? 0 : v))
  const p = useSpring(walked, { stiffness: 150, damping: 32, mass: 0.35 })

  // how large the gate has grown by the time its posts are past the sides of the screen
  const gateRef = useRef<HTMLDivElement>(null)
  const past = useRef(6.9)
  useEffect(() => {
    const measure = () => {
      const width = gateRef.current?.offsetWidth
      if (width) past.current = Math.max(window.innerWidth / 2 / (width * 0.2), 2.4)
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [])

  // the camera moves steadily, so things near it grow slowly and then rush past
  const travel = useTransform(p, (v) => Math.min(Math.max(v, 0) / THROUGH, 1))
  const gate = useTransform(travel, (t) =>
    Math.min(1 / (1 - t * Math.max(0.885, 1 - 1 / (1.1 * past.current))), past.current),
  )
  const gateSeen = useTransform(gate, (s) => Math.min(Math.max((past.current - s) / (past.current * 0.5), 0), 1))
  const gateShown = useTransform(gateSeen, (v) => (v > 0 ? 'visible' : 'hidden'))
  const phones = useTransform(travel, (t) => 0.2 / (1 - t * 0.8))
  const fan = useTransform(p, [0.36, 0.64], [0, 1])
  const caption = useTransform(p, [0.6, 0.72], [0, 1])
  const reach = useTransform(p, (v) => (v > 0.55 ? 'auto' : 'none'))

  const words = useTransform(p, [0.03, 0.17], [1, 0])
  const wordsLeft = useTransform(p, [0.03, 0.2], [0, -70])
  const wordsRight = useTransform(p, [0.03, 0.2], [0, 70])

  // the mouse leans the scene a little, nearest things most
  const mouse = useMotionValue(0)
  const drift = useSpring(mouse, { stiffness: 60, damping: 18 })
  const gateX = useTransform(drift, (v) => v * -30)
  const phonesX = useTransform(drift, (v) => v * -12)
  const rise = useTransform(fan, (v) => v.toFixed(4))
  const phonesY = useMotionTemplate`calc(var(--rise) * ${rise})`

  /** a link reached with the keyboard brings its part of the walk with it */
  const bringForward = () => {
    const el = stage.current
    if (!el || scrollYProgress.get() > 0.7) return
    const top = el.getBoundingClientRect().top + window.scrollY
    window.scrollTo({ top: top + (el.offsetHeight - window.innerHeight) * 0.8 })
  }

  return (
    <div ref={stage} className="relative h-[270vh] motion-reduce:h-[100svh]">
      <div
        className="marhaba-stage sticky top-0 h-[100svh] w-full overflow-hidden"
        onPointerMove={(e) => {
          if (e.pointerType === 'mouse') mouse.set(e.clientX / window.innerWidth - 0.5)
        }}
        onPointerLeave={() => mouse.set(0)}
      >
        <Horizon p={p} drift={drift} />

        {/* what it is, on either side of the gate */}
        <motion.div
          className="marhaba-title pointer-events-none absolute z-10"
          style={{ opacity: words, x: wordsLeft }}
        >
          <p className="section-label !mb-2" style={{ color: '#03606D' }}>
            Royal Thai Embassy, Abu Dhabi
          </p>
          <h2 id="marhaba-title" className="font-black leading-[1.02]" style={{ color: 'var(--text)' }}>
            Marhaba <span style={{ color: '#037A8A' }}>Thailand</span>
          </h2>
        </motion.div>
        <motion.div
          className="marhaba-lead pointer-events-none absolute z-10"
          style={{ opacity: words, x: wordsRight }}
        >
          <p className="leading-relaxed" style={{ color: 'var(--text)' }}>
            <span className="marhaba-roomy">Two days of Thai culture at Reem Mall. </span>
            The invitations, the live programme and this gate are our work.
          </p>
          <div className="marhaba-wide">
            <p
              className="mt-4 flex items-center gap-2 text-sm font-semibold motion-reduce:hidden"
              style={{ color: '#03606D' }}
            >
              <span className="marhaba-nudge" aria-hidden="true" />
              Scroll to walk through
            </p>
          </div>
        </motion.div>

        {/* what is on the other side */}
        <motion.div
          className="marhaba-built pointer-events-none absolute inset-x-6 text-center motion-reduce:hidden"
          style={{ opacity: caption }}
        >
          <h3 className="text-[clamp(1.6rem,3.2vw,2.5rem)] font-black leading-tight" style={{ color: 'var(--text)' }}>
            What we built for it
          </h3>
        </motion.div>
        <div className="absolute inset-0" style={{ perspective: 1500 }}>
          <motion.div
            className="absolute left-1/2 motion-reduce:hidden"
            onFocus={bringForward}
            style={{
              top: 'var(--vanish)',
              height: 'var(--phone)',
              aspectRatio: '860 / 1800',
              marginTop: 'calc(var(--phone) * -0.5)',
              marginLeft: 'calc(var(--phone) * -0.2389)',
              x: phonesX,
              y: phonesY,
              scale: phones,
              pointerEvents: reach as MotionValue<'auto' | 'none'>,
              transformStyle: 'preserve-3d',
            }}
          >
            {SCREENS.map((screen, i) => (
              <Screen key={screen.href} screen={screen} side={(i - 1) as -1 | 0 | 1} fan={fan} caption={caption} />
            ))}
          </motion.div>
        </div>

        <motion.ul
          className="marhaba-list absolute inset-x-5 bottom-[max(1.25rem,2.5svh)] mx-auto max-w-md list-none gap-2 pr-16"
          style={{ opacity: caption, pointerEvents: reach as MotionValue<'auto' | 'none'> }}
          aria-hidden="true"
        >
          {SCREENS.map((screen) => (
            <li key={screen.href}>
              <a
                href={screen.href}
                tabIndex={-1}
                className="flex min-h-[46px] items-center justify-between gap-3 rounded-2xl border bg-white/90 px-4 text-[15px] font-semibold no-underline"
                style={{ color: 'var(--text)', borderColor: 'rgba(3,122,138,0.2)' }}
              >
                {screen.title}
                <ArrowUpRight className="h-4 w-4 shrink-0" style={{ color: '#037A8A' }} />
              </a>
            </li>
          ))}
        </motion.ul>

        {/* the gate. The picture itself is what moves, so the graphics chip can scale it without repainting */}
        <div
          ref={gateRef}
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2"
          style={{
            bottom: '2.5svh',
            height: 'var(--gate)',
            aspectRatio: '1200 / 1734',
            marginLeft: 'calc(var(--gate) * -0.3737)',
          }}
        >
          <motion.span
            className="absolute inset-x-[-4%] bottom-[-2.4%] block h-[6%] rounded-[50%]"
            style={{ background: 'radial-gradient(closest-side, rgba(3,70,84,0.34), rgba(3,70,84,0))', opacity: words }}
          />
          <picture>
            <source media="(max-width: 767px)" srcSet="/marhaba/gate-small.webp" />
            <motion.img
              src="/marhaba/gate.webp"
              alt=""
              width={1200}
              height={1734}
              loading="lazy"
              className="relative h-full w-full max-w-none"
              style={{
                transformOrigin: '54% 38.8%',
                willChange: 'transform, opacity',
                x: gateX,
                scale: gate,
                opacity: gateSeen,
                visibility: gateShown as MotionValue<'visible' | 'hidden'>,
              }}
            />
          </picture>
        </div>

        {/* petals between the visitor and the gate */}
        <div
          className="pointer-events-none absolute left-1/2 motion-reduce:hidden"
          style={{ top: 'var(--vanish)' }}
          aria-hidden="true"
        >
          {PETALS.map((at) => (
            <Petal key={`${at[0]}${at[1]}`} at={at} p={p} />
          ))}
        </div>
      </div>
    </div>
  )
}

/** The same three links, standing still, for visitors who ask for less motion. */
function StillScreens() {
  return (
    <div className="mx-auto hidden max-w-5xl grid-cols-1 gap-10 px-6 pt-16 motion-reduce:grid sm:grid-cols-3">
      {SCREENS.map((screen) => (
        <a key={screen.href} href={screen.href} className="block text-center no-underline">
          <img
            src={screen.image}
            alt=""
            loading="lazy"
            className="mx-auto w-full max-w-[230px] rounded-[1.8rem] border-8 border-white"
            style={{ boxShadow: '0 24px 50px rgba(3,70,84,0.2)' }}
          />
          <span className="mt-4 block font-bold" style={{ color: 'var(--text)' }}>
            {screen.title}
          </span>
          <span className="block text-sm" style={{ color: 'var(--text-muted)' }}>
            {screen.note}
          </span>
        </a>
      ))}
    </div>
  )
}

/* ── the film and the Ambassador's words ───────────────────────────────── */

function FilmCard({ onPlay }: { onPlay: () => void }) {
  const card = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: card, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-3.6%', '3.6%'])
  return (
    <div ref={card} className="mx-auto w-full max-w-[400px] -rotate-2">
      <Tilt>
        <button
          type="button"
          onClick={onPlay}
          className="group block w-full rounded-[1.75rem] border bg-white p-3 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-500"
          style={{ borderColor: 'rgba(3,122,138,0.16)', boxShadow: '0 30px 70px rgba(3,70,84,0.18)' }}
        >
          <span className="relative block overflow-hidden rounded-[1.15rem]" style={{ aspectRatio: '3 / 4' }}>
            <motion.img
              src="/marhaba/partners-wall.webp"
              alt="The festival’s partners’ wall, with the WeThink logo beside Amazing Thailand, PTT and PTTEP"
              width={820}
              height={1181}
              loading="lazy"
              className="absolute inset-x-0 top-[-4%] h-[108%] w-full object-cover"
              style={{ y }}
            />
          </span>
          <span className="flex items-center gap-4 px-2 pb-2 pt-4">
            <span
              className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full text-white transition-transform duration-300 group-hover:scale-110"
              style={{ background: 'var(--primary)', boxShadow: '0 12px 28px rgba(124,58,237,0.34)' }}
            >
              <Play className="ml-0.5 h-6 w-6 fill-current" />
            </span>
            <span>
              <span className="block text-[17px] font-bold" style={{ color: 'var(--text)' }}>
                Watch Day 1 at Reem Mall
              </span>
              <span className="block text-sm" style={{ color: 'var(--text-muted)' }}>
                Film by the Royal Thai Embassy
              </span>
            </span>
          </span>
        </button>
      </Tilt>
    </div>
  )
}

export default function MarhabaStory() {
  const quote = useRef<HTMLQuoteElement>(null)
  const { scrollYProgress } = useScroll({ target: quote, offset: ['start 0.92', 'end 0.6'] })
  const finished = useMotionValue(1)
  const still = useStill()
  const [film, setFilm] = useState(false)
  const [letter, setLetter] = useState(false)

  return (
    <section
      id="marhaba-thailand"
      aria-labelledby="marhaba-title"
      style={{ background: 'linear-gradient(180deg, var(--bg) 0, #E9F6F7 60svh, #E3F3F5 60%, var(--bg) 100%)' }}
    >
      <Walk />
      <StillScreens />

      <div className="mx-auto grid max-w-6xl items-center gap-16 px-6 py-24 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20 lg:py-32">
        <FilmCard onPlay={() => setFilm(true)} />

        <div>
          <figure>
            <blockquote
              ref={quote}
              className={`${letterSerif.className} text-[clamp(1.5rem,2.5vw,2.15rem)] leading-[1.32]`}
              style={{ color: 'var(--text)', textWrap: 'pretty' } as React.CSSProperties}
            >
              <LitWords text={`“${QUOTES.work}”`} progress={still ? finished : scrollYProgress} />
            </blockquote>
            <figcaption className="mt-6 flex items-center gap-4 text-[15px] leading-snug" style={{ color: 'var(--text-muted)' }}>
              <img
                src="/embassy/royal-thai-embassy.png"
                alt=""
                className="h-14 w-auto shrink-0"
                loading="lazy"
              />
              <span>
                <span className="block font-bold" style={{ color: 'var(--text)' }}>
                  {LETTER.name}
                </span>
                {LETTER.title}
                <button
                  type="button"
                  onClick={() => setLetter(true)}
                  className="mt-1 block min-h-[32px] border-0 bg-transparent p-0 text-left font-semibold hover:underline"
                  style={{ color: 'var(--primary)' }}
                >
                  Read the full letter
                </button>
              </span>
            </figcaption>
          </figure>

          <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 border-t pt-8 sm:grid-cols-3" style={{ borderColor: 'rgba(3,122,138,0.2)' }}>
            {FACTS.map((fact) => (
              <div key={fact.label} className="flex flex-col-reverse justify-end last:col-span-2 sm:last:col-span-1">
                <dt className="mt-1 text-[14px] leading-snug" style={{ color: 'var(--text)' }}>
                  {fact.label}
                  <span className="mt-1 block text-[12.5px]" style={{ color: 'var(--text-muted)' }}>
                    {fact.source}
                  </span>
                </dt>
                <dd className="text-[clamp(1.9rem,3.4vw,2.7rem)] font-black leading-none" style={{ color: '#037A8A' }}>
                  <CountUp value={fact.value} suffix={fact.suffix} />
                </dd>
              </div>
            ))}
          </dl>

          <ul className="mt-9 list-none divide-y border-y text-[15px]" style={{ borderColor: 'rgba(3,122,138,0.2)' }}>
            {[
              { href: PRESS.url, title: PRESS.headline, from: `${PRESS.outlet}, ${PRESS.date}` },
              {
                href: POSTS.winners,
                title: 'The prize winners meet the Ambassador',
                from: 'Royal Thai Embassy on Instagram, 18 September 2026',
              },
            ].map((item) => (
              <li key={item.href} style={{ borderColor: 'rgba(3,122,138,0.2)' }}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 py-4 no-underline"
                >
                  <span>
                    <span className="block font-semibold leading-snug" style={{ color: 'var(--text)' }}>
                      {item.title}
                    </span>
                    <span className="block text-[13.5px]" style={{ color: 'var(--text-muted)' }}>
                      {item.from}
                    </span>
                  </span>
                  <ArrowUpRight
                    className="h-5 w-5 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    style={{ color: '#037A8A' }}
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <InstagramFilm
        open={film}
        onClose={() => setFilm(false)}
        url={POSTS.film}
        title="Day 1 of Marhaba Thailand at Reem Mall"
        credit="Film by the Royal Thai Embassy, Abu Dhabi"
      />
      <LetterDialog open={letter} onClose={() => setLetter(false)} />
    </section>
  )
}
