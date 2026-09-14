import type { L } from '@/lib/i18n'

/* The three posts already on the site, kept at their original dates, plus
   the one written for the festival. Nothing is back-dated. */

export type Post = {
  slug: string
  title: L
  excerpt: L
  date: string
  updated?: string
  /** a line of work id from content/services.ts */
  line: number
  image?: string
}

export const POSTS: Post[] = [
  {
    slug: 'marhaba-thailand-behind-the-build',
    title: {
      en: 'What a national festival needs from a website',
      ar: 'ما الذي يحتاجه مهرجان وطني من موقع إلكتروني',
    },
    excerpt: {
      en: 'Three tracks, two days and a programme that changed the week before opening. What we built for the Royal Thai Embassy, and what we would build again.',
      ar: 'ثلاثة مسارات ويومان وبرنامج تغيّر قبل الافتتاح بأسبوع. ما بنيناه لسفارة تايلاند الملكية، وما سنبنيه مرة أخرى.',
    },
    date: '2026-09-14',
    line: 3,
    image: '/projects/marhaba/programme-live.jpg',
  },
  {
    slug: 'ai-that-earns-its-place',
    title: {
      en: 'AI that earns its place',
      ar: 'ذكاء اصطناعي يستحق مكانه',
    },
    excerpt: {
      en: 'Most organisations do not need a model. They need one process to stop being done by hand. Where to look first.',
      ar: 'معظم المؤسسات لا تحتاج نموذجاً. تحتاج إجراءً واحداً يتوقف عن أن يُنجَز يدوياً. من أين تبدأ.',
    },
    date: '2025-11-02',
    updated: '2026-09',
    line: 1,
  },
  {
    slug: 'dashboards-nobody-opens',
    title: {
      en: 'The dashboard nobody opens',
      ar: 'لوحة المتابعة التي لا يفتحها أحد',
    },
    excerpt: {
      en: 'A report is not a decision. How to tell, before you build one, whether a dashboard will change anything.',
      ar: 'التقرير ليس قراراً. كيف تعرف، قبل أن تبني، إن كانت لوحة المتابعة ستغيّر شيئاً.',
    },
    date: '2025-08-19',
    updated: '2026-09',
    line: 2,
  },
]
