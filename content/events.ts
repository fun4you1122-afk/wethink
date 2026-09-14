import type { L } from '@/lib/i18n'

/* Real events only. The magazine backs, the presence grid and the
   announcement pill all read from here, so a name or a date is written
   once. Nothing is invented: the list grows as the founder supplies it. */

export type EventItem = {
  id: string
  name: L
  venue: L
  /** ISO, the first day */
  date: string
  /** what WeThink did */
  role: L
  /** shown in the announcement pill until this date */
  until?: string
  href?: string
}

export const EVENTS: EventItem[] = [
  {
    id: 'marhaba-2026',
    name: { en: 'Marhaba Thailand', ar: 'مرحبا تايلاند' },
    venue: { en: 'Reem Mall, Abu Dhabi', ar: 'ريم مول، أبوظبي' },
    date: '2026-09-11',
    role: {
      en: 'Invitation site, live programme, wallet passes, printed panels and the stand',
      ar: 'موقع الدعوة والبرنامج المباشر وبطاقات المحفظة واللوحات المطبوعة والمنصّة',
    },
    until: '2026-10-31',
    href: '/work/marhaba-thailand',
  },
]

export function eventById(id?: string) {
  return id ? EVENTS.find((e) => e.id === id) : undefined
}

/** The one item the announcement pill shows, or nothing. */
export function currentAnnouncement(now: Date): EventItem | undefined {
  return EVENTS.find((e) => e.until && new Date(e.until) >= now)
}
