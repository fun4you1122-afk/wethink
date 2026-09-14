import type { L } from '@/lib/i18n'

/* ────────────────────────────────────────────────────────────
   The media manifest.

   Every photograph and film on the site is addressed from here by its
   slot, never hardcoded in a component. A slot with no `src` renders the
   brand placeholder at the right aspect ratio, so the layout is already
   finished and dropping a file in changes nothing but the picture.

   `interim` marks a file that is standing in for the founder's own
   material and should be replaced when hers arrives.
   ──────────────────────────────────────────────────────────── */

export type Ratio = '16/9' | '3/2' | '4/5' | '9/16' | '5/3'

export type Slot = {
  /** the slot name used in the plan and in the hand-over notes */
  id: string
  where: L
  ratio: Ratio
  src?: string
  /** portrait rendition, chosen in JS on phones */
  srcPortrait?: string
  poster?: string
  alt?: L
  caption?: L
  /** an id from content/events.ts, so a name and date are never typed twice */
  event?: string
  kind: 'photo' | 'film'
  interim?: boolean
}

export const MEDIA: Slot[] = [
  /* ── films ─────────────────────────────────────────────── */
  {
    id: 'V1',
    kind: 'film',
    ratio: '16/9',
    where: { en: 'Home, the hero', ar: 'الصفحة الرئيسية، الواجهة' },
    poster: '/images/wethink/event.jpg',
    interim: true,
    // 8 to 10s silent loop of the team at work and at events, 1.5 MB max
  },
  {
    id: 'V2',
    kind: 'film',
    ratio: '16/9',
    where: { en: 'Home, the closing film', ar: 'الصفحة الرئيسية، الفيلم الختامي' },
    poster: '/images/wethink/workshop.jpg',
    interim: true,
    // 20 to 40s, sound on click, captions
  },
  {
    id: 'F1',
    kind: 'film',
    ratio: '16/9',
    where: { en: 'Marhaba Thailand, the featured band', ar: 'مرحبا تايلاند، القسم المميّز' },
    poster: '/projects/marhaba/opening-hero.jpg',
  },

  /* ── the hero fallback, until the film exists ──────────── */
  {
    id: 'P0',
    kind: 'photo',
    ratio: '16/9',
    where: { en: 'Home, the hero frame', ar: 'الصفحة الرئيسية، إطار الواجهة' },
    src: '/images/wethink/event.jpg',
    alt: { en: 'The WeThink team at an event in Abu Dhabi', ar: 'فريق وي ثينك في فعالية بأبوظبي' },
    interim: true,
  },
  {
    id: 'P1',
    kind: 'photo',
    ratio: '4/5',
    where: { en: 'Home, who we are', ar: 'الصفحة الرئيسية، من نحن' },
    src: '/images/wethink/meeting.jpg',
    alt: { en: 'The WeThink team in a working session', ar: 'فريق وي ثينك في جلسة عمل' },
    interim: true,
  },

  /* ── the four chapters ─────────────────────────────────── */
  {
    id: 'E1',
    kind: 'photo',
    ratio: '3/2',
    where: { en: 'Home, where it starts', ar: 'الصفحة الرئيسية، من أين نبدأ' },
    src: '/images/wethink/meeting.jpg',
    interim: true,
  },
  {
    id: 'E2',
    kind: 'photo',
    ratio: '3/2',
    where: { en: 'Home, how we scope', ar: 'الصفحة الرئيسية، كيف نحدّد النطاق' },
    src: '/images/wethink/workshop.jpg',
    interim: true,
  },
  {
    id: 'E3',
    kind: 'photo',
    ratio: '3/2',
    where: { en: 'Home, handover', ar: 'الصفحة الرئيسية، التسليم' },
    src: '/images/wethink/office.jpg',
    interim: true,
  },
  {
    id: 'E4',
    kind: 'photo',
    ratio: '3/2',
    where: { en: 'Home, delivery', ar: 'الصفحة الرئيسية، التنفيذ' },
    src: '/images/wethink/event.jpg',
    interim: true,
  },
]

/** The magazine: real event photographs, one per card, flipped to show the event. */
export const MAGAZINE: Slot[] = [
  { id: 'M1', kind: 'photo', ratio: '3/2', src: '/projects/marhaba/opening-hero.jpg', event: 'marhaba-2026', where: { en: 'Magazine', ar: 'المجلة' } },
  { id: 'M2', kind: 'photo', ratio: '3/2', src: '/embassy/thailand-hero.jpg', event: 'marhaba-2026', where: { en: 'Magazine', ar: 'المجلة' } },
  { id: 'M3', kind: 'photo', ratio: '3/2', src: '/projects/marhaba/invitation-desktop.jpg', event: 'marhaba-2026', where: { en: 'Magazine', ar: 'المجلة' } },
  { id: 'M4', kind: 'photo', ratio: '3/2', src: '/projects/marhaba/programme-live.jpg', event: 'marhaba-2026', where: { en: 'Magazine', ar: 'المجلة' } },
  { id: 'M5', kind: 'photo', ratio: '3/2', src: '/projects/marhaba/programme-schedule.jpg', event: 'marhaba-2026', where: { en: 'Magazine', ar: 'المجلة' } },
  { id: 'M6', kind: 'photo', ratio: '3/2', src: '/projects/marhaba/invitation-highlights.jpg', event: 'marhaba-2026', where: { en: 'Magazine', ar: 'المجلة' } },
  { id: 'M7', kind: 'photo', ratio: '3/2', src: '/projects/marhaba/invitation-phone.jpg', event: 'marhaba-2026', where: { en: 'Magazine', ar: 'المجلة' } },
  { id: 'M8', kind: 'photo', ratio: '3/2', src: '/projects/marhaba/programme-desktop.jpg', event: 'marhaba-2026', where: { en: 'Magazine', ar: 'المجلة' } },
  { id: 'M9', kind: 'photo', ratio: '3/2', src: '/images/wethink/event.jpg', interim: true, where: { en: 'Magazine', ar: 'المجلة' } },
  { id: 'M10', kind: 'photo', ratio: '3/2', src: '/images/wethink/workshop.jpg', interim: true, where: { en: 'Magazine', ar: 'المجلة' } },
  { id: 'M11', kind: 'photo', ratio: '3/2', src: '/images/wethink/meeting.jpg', interim: true, where: { en: 'Magazine', ar: 'المجلة' } },
  { id: 'M12', kind: 'photo', ratio: '3/2', src: '/images/wethink/office.jpg', interim: true, where: { en: 'Magazine', ar: 'المجلة' } },
]

export function slot(id: string): Slot | undefined {
  return [...MEDIA, ...MAGAZINE].find((s) => s.id === id)
}

/** Every slot still waiting on a file, for the hand-over note. */
export function pendingSlots(): Slot[] {
  return [...MEDIA, ...MAGAZINE].filter((s) => !s.src || s.interim)
}
