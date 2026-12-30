'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion'
import { ArrowRight, Search } from 'lucide-react'
import { LETTER, QUOTES } from './content'
import { letterSerif } from './font'
import { LightDialog } from './LightDialog'
import { LitWords, useStill } from './motion'

/**
 * The Ambassador's letter, first in Client Stories.
 *
 * It is the letter itself, not a card about it: folded in three as it would
 * arrive, and opened by scrolling. Once it is flat, a mouse becomes a
 * magnifying glass over the page, and a click or a tap opens it full size with
 * its words written out beside it, because on a phone the picture is too small
 * to read.
 */

const LENS = 210
const ZOOM = 2.4
const BACK = 'linear-gradient(180deg, #FFFFFF 0%, #F6F3EE 100%)'
/** where the sheet is folded: close to the thirds, in the gaps between lines of text */
const FOLDS = [0, 0.3417, 0.6908, 1]

export function LetterDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <LightDialog open={open} onClose={onClose} label="Letter from the Ambassador of Thailand">
      <div className="mx-auto grid max-w-6xl items-start gap-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-12">
        <img
          src={LETTER.image}
          width={LETTER.width}
          height={LETTER.height}
          alt={`Signed letter from ${LETTER.name}, ${LETTER.date}. Its full text is beside this picture.`}
          className="h-auto w-full rounded-lg bg-white"
          style={{ boxShadow: '0 30px 80px rgba(76,29,149,0.18)' }}
        />
        <div
          className={`${letterSerif.className} space-y-4 rounded-3xl border bg-white p-6 text-[1.1rem] leading-relaxed sm:p-8 lg:mt-2`}
          style={{ color: 'var(--text)', borderColor: 'rgba(124,58,237,0.12)' }}
        >
          <p style={{ color: 'var(--text-muted)' }}>{LETTER.date}</p>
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
    </LightDialog>
  )
}

/** One third of the sheet: the letter on the front, plain paper on the back. */
function Third({
  index,
  angle,
  children,
}: {
  index: 0 | 1 | 2
  angle?: MotionValue<number>
  children?: React.ReactNode
}) {
  const flat = useMotionValue(0)
  const turn = angle ?? flat
  const shade = useTransform(turn, (a) => Math.min(Math.abs(a) / 180, 1) * 0.42)
  const from = FOLDS[index]
  const tall = FOLDS[index + 1] - from
  return (
    <motion.span
      className="absolute inset-x-0 block"
      style={{
        top: `${from * 100}%`,
        height: `${tall * 100}%`,
        rotateX: turn,
        transformStyle: 'preserve-3d',
        transformOrigin: index === 0 ? '50% 100%' : '50% 0%',
      }}
    >
      <span
        className="absolute inset-0 block"
        style={{
          backgroundImage: `url(${LETTER.image})`,
          backgroundSize: `100% ${100 / tall}%`,
          backgroundPosition: `0 ${(from / (1 - tall)) * 100}%`,
          backfaceVisibility: 'hidden',
          WebkitBackfaceVisibility: 'hidden',
        }}
      >
        <motion.span className="absolute inset-0 block" style={{ background: '#3B2F4A', opacity: shade }} />
      </span>
      {angle && (
        <span
          className="absolute inset-0 flex items-center justify-center"
          style={{
            background: BACK,
            transform: 'rotateX(180deg)',
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            boxShadow: 'inset 0 0 0 1px rgba(76,60,40,0.07)',
          }}
        >
          {children}
        </span>
      )}
    </motion.span>
  )
}

function LetterSheet({ open, onRead }: { open: MotionValue<number>; onRead: () => void }) {
  const sheet = useRef<HTMLSpanElement>(null)
  const [size, setSize] = useState({ w: 0, h: 0 })
  const [reading, setReading] = useState(false)

  const top = useTransform(open, [0, 0.66], [-171, 0])
  const bottom = useTransform(open, [0.28, 1], [176, 0])
  const rotateX = useTransform(open, [0, 1], [16, 0])
  const rotateY = useTransform(open, [0, 1], [-20, 0])
  const rotateZ = useTransform(open, [0, 1], [5, -2])
  const flat = useTransform(open, (v) => (v > 0.985 ? 1 : 0))
  const shadow = useTransform(open, [0.6, 1], [0, 1])

  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const lensX = useTransform(x, (v) => v - LENS / 2)
  const lensY = useTransform(y, (v) => v - LENS / 2)
  const seenX = useTransform(x, (v) => LENS / 2 - v * ZOOM)
  const seenY = useTransform(y, (v) => LENS / 2 - v * ZOOM)
  const backgroundPosition = useMotionTemplate`${seenX}px ${seenY}px`

  useEffect(() => {
    const el = sheet.current
    if (!el) return
    const measure = () => setSize({ w: el.offsetWidth, h: el.offsetHeight })
    measure()
    const watch = new ResizeObserver(measure)
    watch.observe(el)
    return () => watch.disconnect()
  }, [])

  return (
    <button
      type="button"
      onClick={onRead}
      aria-label="Read the letter from the Ambassador of Thailand"
      className="group relative mx-auto block w-full max-w-[540px] cursor-zoom-in rounded-md border-0 bg-transparent p-0 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-violet-500"
      style={{ perspective: 1500 }}
    >
      <motion.span
        aria-hidden="true"
        className="absolute inset-x-[6%] bottom-[-3%] block h-[12%] rounded-[50%]"
        style={{ background: 'rgba(76,29,149,0.22)', filter: 'blur(26px)', opacity: shadow }}
      />
      <motion.span
        ref={sheet}
        aria-hidden="true"
        className="relative block w-full"
        style={{ aspectRatio: `${LETTER.width} / ${LETTER.height}`, rotateX, rotateY, rotateZ, transformStyle: 'preserve-3d' }}
      >
        <Third index={1} />
        <Third index={2} angle={bottom} />
        <Third index={0} angle={top}>
          <img src="/embassy/royal-thai-embassy.png" alt="" className="h-[58%] w-auto" loading="lazy" />
        </Third>

        {/* the whole page in one piece once it is flat, so no seam shows */}
        <motion.span
          className="absolute inset-0 block"
          style={{ opacity: flat, backgroundImage: `url(${LETTER.image})`, backgroundSize: '100% 100%', z: 1 }}
        >
          {[FOLDS[1], FOLDS[2]].map((at) => (
            <span
              key={at}
              className="absolute inset-x-0 block h-[7%] -translate-y-1/2"
              style={{
                top: `${at * 100}%`,
                background:
                  'linear-gradient(180deg, rgba(76,60,90,0) 0%, rgba(76,60,90,0.055) 46%, rgba(76,60,90,0.17) 49.4%, rgba(255,255,255,0.85) 50.6%, rgba(255,255,255,0.4) 54%, rgba(255,255,255,0) 62%)',
              }}
            />
          ))}
        </motion.span>

        {/* reads the mouse, in the paper's own coordinates */}
        <span
          className="absolute inset-0 z-10 block"
          style={{ transform: 'translateZ(2px)' }}
          onPointerMove={(e) => {
            if (e.pointerType !== 'mouse') return
            x.set(e.nativeEvent.offsetX)
            y.set(e.nativeEvent.offsetY)
            setReading(open.get() > 0.97)
          }}
          onPointerLeave={() => setReading(false)}
        />
        <AnimatePresence>
          {reading && size.w > 0 && (
            <motion.span
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="pointer-events-none absolute left-0 top-0 z-20 block rounded-full"
              style={{
                x: lensX,
                y: lensY,
                z: 3,
                width: LENS,
                height: LENS,
                backgroundColor: '#FAFAFB',
                backgroundImage: `url(${LETTER.image})`,
                backgroundRepeat: 'no-repeat',
                backgroundSize: `${size.w * ZOOM}px ${size.h * ZOOM}px`,
                backgroundPosition,
                boxShadow:
                  '0 0 0 4px #FFFFFF, 0 0 0 6px rgba(124,58,237,0.6), 0 22px 48px rgba(76,29,149,0.32), inset 0 0 26px rgba(76,29,149,0.16)',
              }}
            />
          )}
        </AnimatePresence>
      </motion.span>
    </button>
  )
}

export default function AmbassadorLetter() {
  const paper = useRef<HTMLDivElement>(null)
  const quote = useRef<HTMLQuoteElement>(null)
  const [reading, setReading] = useState(false)
  const still = useStill()

  // it starts to open once the folded sheet itself is in view, and is flat before it reaches the top
  const { scrollYProgress } = useScroll({ target: paper, offset: ['start 0.74', 'start 0.2'] })
  const { scrollYProgress: read } = useScroll({ target: quote, offset: ['start 0.92', 'end 0.6'] })
  const opening = useSpring(scrollYProgress, { stiffness: 110, damping: 26, mass: 0.4 })
  const finished = useMotionValue(1)

  return (
    <div className="relative mx-auto max-w-6xl px-6">
      <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,10fr)_minmax(0,11fr)] lg:gap-20">
        <div ref={paper}>
          <LetterSheet open={still ? finished : opening} onRead={() => setReading(true)} />
        </div>

        <figure>
          <div className="flex items-center gap-4">
            <img
              src="/embassy/royal-thai-embassy.png"
              alt="Emblem of the Royal Thai Embassy, Abu Dhabi"
              className="h-14 w-auto shrink-0"
              loading="lazy"
            />
            <p className="text-sm leading-snug" style={{ color: 'var(--text-muted)' }}>
              <span className="block font-bold" style={{ color: 'var(--text)' }}>
                Royal Thai Embassy, Abu Dhabi
              </span>
              Official letter of appreciation, {LETTER.date}
            </p>
          </div>

          <blockquote
            ref={quote}
            className={`${letterSerif.className} mt-7 text-[clamp(1.6rem,2.85vw,2.45rem)] leading-[1.28]`}
            style={{ color: 'var(--text)', textWrap: 'pretty' } as React.CSSProperties}
          >
            <LitWords text={`“${QUOTES.home}”`} progress={still ? finished : read} />
          </blockquote>

          <figcaption className="mt-6 text-[15px] leading-snug" style={{ color: 'var(--text-muted)' }}>
            <span className="block font-bold" style={{ color: 'var(--text)' }}>
              {LETTER.name}
            </span>
            {LETTER.title}
          </figcaption>

          <p className="mt-6 border-t pt-5 text-[15px]" style={{ borderColor: 'rgba(124,58,237,0.16)', color: 'var(--text-muted)' }}>
            For <b style={{ color: 'var(--text)' }}>Marhaba Thailand</b> at Reem Mall, 11 and 12 September 2026, which
            welcomed <b style={{ color: 'var(--text)' }}>more than 10,000 visitors</b>.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setReading(true)}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full border-0 px-6 text-[15px] font-semibold text-white transition-transform duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
              style={{ background: 'var(--primary)', boxShadow: '0 10px 26px rgba(124,58,237,0.26)' }}
            >
              <Search className="h-4 w-4" />
              Read the letter
            </button>
            <Link
              href="/work#marhaba-thailand"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full border bg-white/80 px-6 text-[15px] font-semibold no-underline transition-colors duration-200 hover:bg-white"
              style={{ borderColor: 'rgba(124,58,237,0.24)', color: 'var(--text)' }}
            >
              See the project
              <ArrowRight className="h-4 w-4" style={{ color: 'var(--primary)' }} />
            </Link>
          </div>
        </figure>
      </div>

      <LetterDialog open={reading} onClose={() => setReading(false)} />
    </div>
  )
}
