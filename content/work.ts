import type { L } from '@/lib/i18n'

/* The work, by name. Nothing here is a placeholder client, and no figure
   appears until the founder has confirmed it verbatim. */

export type CaseItem = {
  slug: string
  client: L
  title: L
  summary: L
  /** ids from content/services.ts */
  lines: number[]
  year: string
  place: L
  image?: string
  logo?: string
  /** confirmed outcomes only; an empty list ships as a description */
  outcomes: { value: string; label: L }[]
}

export const WORK: CaseItem[] = [
  {
    slug: 'marhaba-thailand',
    client: { en: 'Royal Thai Embassy', ar: 'سفارة تايلاند الملكية' },
    title: { en: 'Marhaba Thailand at Reem Mall', ar: 'مرحبا تايلاند في ريم مول' },
    summary: {
      en: 'An invitation site, a live three-track programme, wallet passes, printed panels and the stand for a two-day national festival.',
      ar: 'موقع دعوة وبرنامج مباشر بثلاثة مسارات وبطاقات محفظة ولوحات مطبوعة ومنصّة، لمهرجان وطني على مدى يومين.',
    },
    lines: [3, 5],
    year: '2026',
    place: { en: 'Reem Mall, Abu Dhabi', ar: 'ريم مول، أبوظبي' },
    image: '/projects/marhaba/opening-hero.jpg',
    logo: '/embassy/royal-thai-embassy.png',
    outcomes: [],
  },
  {
    slug: 'albina-alareeq',
    client: { en: 'Albina Alareeq Contracting', ar: 'ألبينا العريق للمقاولات' },
    title: { en: 'Tender to site, in one place', ar: 'من المناقصة إلى الموقع، في مكان واحد' },
    summary: {
      en: 'A single system for tenders, job sites and reporting, replacing the spreadsheets each department kept on its own.',
      ar: 'نظام واحد للمناقصات ومواقع العمل والتقارير، بدل الجداول التي كان كل قسم يحتفظ بها لنفسه.',
    },
    lines: [3, 2],
    year: '2025',
    place: { en: 'Abu Dhabi', ar: 'أبوظبي' },
    logo: '/logos/albina-alareeq.png',
    outcomes: [],
  },
  {
    slug: 'nabe-eldiyafa',
    client: { en: 'Nabe Eldiyafa Aldimashqi', ar: 'نبع الضيافة الدمشقي' },
    title: { en: 'A Damascene kitchen, online', ar: 'مطبخ دمشقي، على الإنترنت' },
    summary: {
      en: 'Brand, photography and the booking and ordering platform behind a restaurant that had been running on phone calls.',
      ar: 'هوية وتصوير ومنصّة حجز وطلب لمطعم كان يدار بالمكالمات الهاتفية.',
    },
    lines: [5, 3],
    year: '2025',
    place: { en: 'Abu Dhabi', ar: 'أبوظبي' },
    logo: '/logos/nabe-eldiyafa.png',
    outcomes: [],
  },
]

/**
 * Client marks for the trust strip.
 *
 * Only marks supplied on a transparent or white ground are here. The rest
 * of public/logos are flattened onto their own coloured backgrounds, so on
 * a white card they read as boxes rather than as logos; they return the
 * day a proper file arrives. Every one of these still needs the client's
 * written permission before launch.
 */
export const CLIENT_MARKS: { name: L; logo: string }[] = [
  { name: { en: 'Royal Thai Embassy', ar: 'سفارة تايلاند الملكية' }, logo: '/embassy/royal-thai-embassy.png' },
  { name: { en: 'Reem Mall', ar: 'ريم مول' }, logo: '/embassy/reem-mall.png' },
  { name: { en: 'Albina Alareeq Contracting', ar: 'ألبينا العريق للمقاولات' }, logo: '/logos/albina-alareeq.png' },
  { name: { en: 'Nabe Eldiyafa Aldimashqi', ar: 'نبع الضيافة الدمشقي' }, logo: '/logos/nabe-eldiyafa.png' },
  { name: { en: 'Diamond Events', ar: 'دايموند إيفنتس' }, logo: '/logos/diamond-events.png' },
]
