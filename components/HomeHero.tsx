'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Search } from 'lucide-react'
import LogoMarquee from '@/components/LogoMarquee'
import { FluxCardDeck, WETHINK_CARDS } from '@/components/ui/flux-card-hero'
import WeWordmark from '@/components/WeWordmark'

/**
 * The hero: the rolling wordmark on a pale ground with soft colour blooms, the
 * positioning line, one input, a row of topics, then a fanned deck of cards
 * that cycles, and the moving logo strip along the foot.
 */

const ease = [0.16, 1, 0.3, 1] as const

/* Shortened from the five lines of work. The anchors these used to carry
   pointed at ids the services page does not have, so they all land on the
   section itself. */
const TOPICS = [
  { label: 'AI & Digital Solutions', href: '/services/ai-digital-solutions' },
  { label: 'Data & Analytics', href: '/services/data-analytics' },
  { label: 'Websites & Systems', href: '/services/websites-systems' },
  { label: 'Business Consulting', href: '/services/business-consulting' },
  { label: 'Branding & Events', href: '/services/branding-events' },
]

export default function HomeHero() {
  const [brief, setBrief] = useState('')

  const send = () => {
    const text = brief.trim()
      ? `Hello WeThink, I'd like to talk about: ${brief.trim()}`
      : 'Hello WeThink, I would like to discuss a project.'
    window.open(
      `https://wa.me/971503125078?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer',
    )
  }

  return (
    <section
      id="home"
      className="relative isolate flex w-full flex-col overflow-hidden"
      style={{ background: 'var(--bg)' }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background: [
            'radial-gradient(46% 42% at 78% 22%, rgba(236,170,220,0.55) 0%, rgba(236,170,220,0) 70%)',
            'radial-gradient(44% 40% at 16% 68%, rgba(120,110,245,0.42) 0%, rgba(120,110,245,0) 70%)',
            'radial-gradient(38% 34% at 62% 84%, rgba(167,139,250,0.30) 0%, rgba(167,139,250,0) 72%)',
            'radial-gradient(50% 44% at 40% 8%, rgba(255,255,255,0.85) 0%, rgba(255,255,255,0) 70%)',
          ].join(','),
        }}
      />

      <div className="mx-auto flex w-full max-w-7xl flex-col justify-center px-6 pb-14 pt-32 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease }}
          className="text-[clamp(3rem,9vw,7rem)] font-bold leading-[1.02] tracking-tight"
        >
          <WeWordmark />
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.9, ease }}
          className="mx-auto mt-7 max-w-2xl text-[17px] leading-relaxed md:text-[19px]"
          style={{ color: 'var(--text-muted)' }}
        >
          Information technology and consulting for government entities,
          embassies and private organisations across the UAE, from Abu Dhabi.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.18, duration: 0.9, ease }}
          className="mx-auto mt-10 w-full max-w-2xl"
        >
          <div
            className="flex flex-col gap-2 rounded-3xl bg-white/85 p-2 shadow-[0_16px_44px_-12px_rgba(55,20,90,0.22)] backdrop-blur-sm sm:flex-row sm:items-center sm:rounded-full sm:pl-6"
            style={{ border: '1px solid rgba(233,216,253,0.9)' }}
          >
            <div className="flex min-w-0 flex-1 items-center gap-2 pl-3 sm:pl-0">
              <Search className="h-[18px] w-[18px] shrink-0" style={{ color: 'var(--text-muted)' }} />
              <input
                value={brief}
                onChange={(e) => setBrief(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && send()}
                placeholder="Tell us what you need"
                aria-label="Tell us what you need"
                className="min-w-0 flex-1 bg-transparent py-3 text-[16px] outline-none placeholder:text-[#6b7280]"
                style={{ color: 'var(--text)' }}
              />
            </div>
            <button
              type="button"
              onClick={send}
              className="w-full shrink-0 rounded-full bg-[#1a1523] px-7 py-3.5 text-[14.5px] font-semibold text-white transition-transform hover:scale-[1.02] active:scale-[0.99] sm:w-auto"
            >
              Get Started
            </button>
          </div>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {TOPICS.map((t) => (
              <a
                key={t.label}
                href={t.href}
                className="rounded-full bg-white/80 px-6 py-2.5 text-[14px] font-medium no-underline shadow-[0_8px_22px_-10px_rgba(55,20,90,0.22)] transition-colors hover:bg-white"
                style={{ color: 'var(--text)', border: '1px solid rgba(233,216,253,0.9)' }}
              >
                {t.label}
              </a>
            ))}
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 1, ease }}
        className="relative z-10 mx-auto w-full max-w-3xl px-6 pb-14"
      >
        <FluxCardDeck cards={WETHINK_CARDS} />
      </motion.div>

      <div className="relative z-10 w-full pb-14">
        <LogoMarquee />
      </div>
    </section>
  )
}
