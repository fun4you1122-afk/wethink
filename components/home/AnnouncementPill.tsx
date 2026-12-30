'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { EVENTS } from '@/content/events'
import { href, type Lang } from '@/lib/i18n'

/**
 * One line about what is happening now, or nothing at all.
 *
 * The window is compared against the visitor's clock rather than the build
 * date, so an event stops being "upcoming" on the day and not at the next
 * deploy.
 */
export default function AnnouncementPill({ lang }: { lang: Lang }) {
  const [item, setItem] = useState<(typeof EVENTS)[number] | null>(null)

  useEffect(() => {
    const now = new Date()
    const live = EVENTS.find((e) => e.until && new Date(e.until) >= now)
    setItem(live ?? null)
  }, [])

  if (!item) return null
  const body = `${item.name[lang]} · ${item.venue[lang]}`
  const inner = (
    <>
      <span className="pill-dot" aria-hidden="true" />
      {body}
    </>
  )

  return item.href ? (
    <Link href={href(item.href, lang)} className="pill">
      {inner}
    </Link>
  ) : (
    <span className="pill">{inner}</span>
  )
}
