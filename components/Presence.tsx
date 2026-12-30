'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useMotionTemplate, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { ArrowUpRight, Pause, Play } from 'lucide-react'
import { InstagramFilm } from '@/components/marhaba/LightDialog'
import { POSTS } from '@/components/marhaba/content'
import { Tilt } from '@/components/marhaba/motion'

/*
  ADMIN GUIDE — how to add an event:

  This section once held stock footage captioned as events we had attended, so
  only our own photos and videos belong here, or a film the host published.

  1. Drop the files into  public/presence/
     A still (.jpg) is always needed. A short silent loop (.mp4) is optional.
  2. Add an entry to EVENTS, newest first. `video` plays muted while its card is
     on screen. `post` links to the original on Instagram. `film: true` plays
     that post in a window on this page instead, for films other people made.
  With no entries the section leaves the page by itself.
*/

type EventItem = {
  title: string
  kind: 'Festival' | 'Exhibition' | 'Panel' | 'Conference' | 'Workshop' | 'Meetup'
  place: string
  date: string
  image: string
  alt: string
  video?: string
  post: string
  film?: boolean
  credit?: string
}

const EVENTS: EventItem[] = [
  {
    title: 'AI Everything Abu Dhabi',
    kind: 'Exhibition',
    place: 'ADNEC Centre, Abu Dhabi',
    date: '6 October 2026',
    image: '/presence/ai-everything.jpg',
    alt: 'Speaking beside the large Ai sign at the entrance to the exhibition',
    video: '/presence/ai-everything.mp4',
    post: POSTS.aiEverything,
  },
  {
    title: 'Marhaba Thailand',
    kind: 'Festival',
    place: 'Reem Mall, Abu Dhabi',
    date: '11 and 12 September 2026',
    image: '/marhaba/partners-wall.webp',
    alt: 'The festival’s partners’ wall, with the WeThink logo beside Amazing Thailand, PTT and PTTEP',
    post: POSTS.film,
    film: true,
    credit: 'Film by the Royal Thai Embassy, Abu Dhabi',
  },
  {
    title: 'Women, Wealth & Ownership',
    kind: 'Panel',
    place: 'Hub71, Abu Dhabi',
    date: '21 August 2026',
    image: '/presence/women-wealth-ownership.jpg',
    alt: 'Four speakers on stage in front of the panel’s title slide',
    video: '/presence/women-wealth-ownership.mp4',
    post: POSTS.womensDay,
  },
]

/** text and ground for each kind, all readable on the light card */
const KIND: Record<EventItem['kind'], [string, string]> = {
  Festival: ['#03606D', '#DDF3F5'],
  Exhibition: ['#6D28D9', '#EFE7FD'],
  Panel: ['#9D174D', '#FCE4EE'],
  Conference: ['#1D4ED8', '#E2EAFD'],
  Workshop: ['#047857', '#DDF5EA'],
  Meetup: ['#9A5B00', '#FDF0D5'],
}

/** A muted loop that plays only while it can be seen, and stays paused if asked. */
function Loop({ item }: { item: EventItem }) {
  const video = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const held = useRef(false)

  useEffect(() => {
    const el = video.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) held.current = true
    const watch = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !held.current) el.play().catch(() => {})
        else el.pause()
      },
      { threshold: 0.35 },
    )
    watch.observe(el)
    return () => watch.disconnect()
  }, [])

  const toggle = () => {
    const el = video.current
    if (!el) return
    held.current = !el.paused
    if (el.paused) el.play().catch(() => {})
    else el.pause()
  }

  return (
    <>
      <video
        ref={video}
        src={item.video}
        poster={item.image}
        muted
        loop
        playsInline
        preload="none"
        aria-label={item.alt}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={`${playing ? 'Pause' : 'Play'} the ${item.title} video`}
        className="absolute bottom-3 right-3 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white bg-white/90 shadow-lg transition-transform duration-200 hover:scale-105 active:scale-95"
        style={{ color: 'var(--primary)' }}
      >
        {playing ? <Pause className="h-4 w-4 fill-current" /> : <Play className="ml-0.5 h-4 w-4 fill-current" />}
      </button>
    </>
  )
}

function EventCard({
  item,
  index,
  progress,
  onFilm,
}: {
  item: EventItem
  index: number
  progress: MotionValue<number>
  onFilm: () => void
}) {
  // on wide screens the three columns travel at their own speeds
  const reach = [34, 92, 58][index % 3]
  const travel = useTransform(progress, [0, 1], [reach, -reach])
  const y = useMotionTemplate`calc(var(--drift) * ${travel}px)`
  const [ink, ground] = KIND[item.kind]

  return (
    <motion.li className="w-[78vw] max-w-[330px] shrink-0 snap-center md:w-auto md:max-w-none md:shrink" style={{ y }}>
      <Tilt className="h-full" max={5}>
        <article
          className="flex h-full flex-col rounded-[1.75rem] border bg-white p-3"
          style={{ borderColor: 'rgba(124,58,237,0.14)', boxShadow: '0 24px 60px rgba(76,29,149,0.11)' }}
        >
          <div className="relative overflow-hidden rounded-[1.15rem]" style={{ aspectRatio: '3 / 4', background: ground }}>
            {item.video ? (
              <Loop item={item} />
            ) : (
              <img src={item.image} alt={item.alt} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
            )}
            {item.film && (
              <button
                type="button"
                onClick={onFilm}
                aria-label={`Play the ${item.title} film`}
                className="group absolute inset-0 flex items-center justify-center"
              >
                <span
                  className="flex h-[72px] w-[72px] items-center justify-center rounded-full border-4 border-white text-white transition-transform duration-300 group-hover:scale-110"
                  style={{ background: 'var(--primary)', boxShadow: '0 18px 40px rgba(76,29,149,0.36)' }}
                >
                  <Play className="ml-1 h-7 w-7 fill-current" />
                </span>
              </button>
            )}
          </div>

          <div className="flex flex-1 flex-col px-3 pb-3 pt-5">
            <span
              className="self-start rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em]"
              style={{ color: ink, background: ground }}
            >
              {item.kind}
            </span>
            <h3 className="mt-3 text-xl font-bold leading-snug" style={{ color: 'var(--text)' }}>
              {item.title}
            </h3>
            <p className="mt-1.5 text-[15px] leading-snug" style={{ color: 'var(--text-muted)' }}>
              {item.place}
              <br />
              {item.date}
            </p>
            {item.film ? (
              <p className="mt-4 text-[13.5px]" style={{ color: 'var(--text-muted)' }}>
                {item.credit}
              </p>
            ) : (
              <a
                href={item.post}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex min-h-[32px] items-center gap-1 self-start text-[14px] font-semibold no-underline hover:underline"
                style={{ color: 'var(--primary)' }}
              >
                Watch with sound on Instagram
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
          </div>
        </article>
      </Tilt>
    </motion.li>
  )
}

export default function Presence() {
  const headingRef = useRef<HTMLDivElement>(null)
  const inView = useInView(headingRef, { once: true, margin: '-80px' })
  const row = useRef<HTMLUListElement>(null)
  const { scrollYProgress } = useScroll({ target: row, offset: ['start end', 'end start'] })
  const [film, setFilm] = useState<EventItem | null>(null)

  if (EVENTS.length === 0) return null

  return (
    <section id="presence" className="section-padding relative overflow-hidden" style={{ background: 'var(--bg)' }}>
      <div className="orb w-[450px] h-[450px] bg-violet-900/20 opacity-25 top-[-80px] left-[-180px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6">
        <div ref={headingRef} className="text-center mb-14 md:mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="section-label mx-auto">Our Presence</span>
          </motion.div>
          <h2 className="text-4xl md:text-6xl font-black mt-3">
            <span style={{ color: 'var(--text)' }}>Where You&apos;ll </span>
            <span className="gradient-text">Find Us</span>
          </h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-4 text-lg max-w-2xl mx-auto"
            style={{ color: 'var(--text-muted)' }}
          >
            Festivals, exhibitions and panels around Abu Dhabi.
          </motion.p>
        </div>

        <ul
          ref={row}
          className="presence-row -mx-6 flex list-none snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-12 md:mx-0 md:grid md:grid-cols-3 md:gap-7 md:overflow-visible md:px-0 md:pb-24"
        >
          {EVENTS.map((item, i) => (
            <EventCard key={item.title} item={item} index={i} progress={scrollYProgress} onFilm={() => setFilm(item)} />
          ))}
        </ul>
      </div>

      <InstagramFilm
        open={film !== null}
        onClose={() => setFilm(null)}
        url={film?.post ?? POSTS.film}
        title={film ? `${film.title}, ${film.date}` : ''}
        credit={film?.credit ?? ''}
      />
    </section>
  )
}
