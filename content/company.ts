import type { L, LList } from '@/lib/i18n'

/* ────────────────────────────────────────────────────────────
   Every fact about the company, in one file, in both languages.

   Nothing here is repeated in a component. If the address changes it
   changes once. The address follows the printed business cards and the
   festival panels (Makers District, Reem Island); the old site said
   "Pixel, Al Reem Island", which is still awaiting the founder's word.
   ──────────────────────────────────────────────────────────── */

export const COMPANY = {
  name: 'WeThink',
  legal: {
    en: 'WeThink Information Technology & Consulting',
    ar: 'وي ثينك لتقنية المعلومات والاستشارات',
  } satisfies L,
  slogan: { en: 'Think · Plan · Grow', ar: 'فكّر · خطّط · انمُ' } satisfies L,
  line: { en: 'Let’s build what works better.', ar: 'لنبنِ ما يعمل بشكل أفضل.' } satisfies L,
  founded: '2019',

  address: {
    short: { en: 'Makers District, Reem Island', ar: 'ميكرز ديستريكت، جزيرة الريم' } satisfies L,
    full: {
      en: 'Makers District, Reem Island, Abu Dhabi, United Arab Emirates',
      ar: 'ميكرز ديستريكت، جزيرة الريم، أبوظبي، الإمارات العربية المتحدة',
    } satisfies L,
    city: { en: 'Abu Dhabi', ar: 'أبوظبي' } satisfies L,
    maps: 'https://maps.google.com/?q=Makers+District+Reem+Island+Abu+Dhabi',
  },

  phone: '+971 50 312 5078',
  phoneHref: 'tel:+971503125078',
  whatsapp: 'https://wa.me/971503125078',
  email: 'info@wethink.ae',
  site: 'wethink.ae',

  social: {
    instagram: 'https://www.instagram.com/wethink.ae/',
    /* the company page URL replaces the founder's profile once she supplies it */
    linkedin: 'https://www.linkedin.com/in/rasha-aljalam-74a6b4188/',
  },

  /* the published profile. The bare path is what the printed QR codes carry;
     the version marker exists only so a click never serves a cached copy. */
  profilePdf: '/WeThink-Company-Profile.pdf',
  profilePdfDownload: '/WeThink-Company-Profile.pdf?download=1&v=2',
}

export const POSITIONING = {
  en: 'Information technology and consulting for government entities, embassies and private organisations across the UAE, from Abu Dhabi.',
  ar: 'تقنية معلومات واستشارات للجهات الحكومية والسفارات والمؤسسات الخاصة في دولة الإمارات، من أبوظبي.',
} satisfies L

export const CREDENTIALS = {
  lead: {
    en: 'We work with government entities, embassies and private organisations across the United Arab Emirates.',
    ar: 'نعمل مع جهات حكومية وسفارات ومؤسسات خاصة في مختلف أنحاء دولة الإمارات العربية المتحدة.',
  } satisfies L,
  sub: {
    en: 'Official events, national programmes and the systems behind them, delivered to institutional standards of accuracy, presentation and confidentiality.',
    ar: 'فعاليات رسمية وبرامج وطنية والأنظمة التي تقف خلفها، بمعايير مؤسسية في الدقة والعرض والسرية.',
  } satisfies L,
}

export const TEAM = [
  {
    id: 'rasha',
    name: { en: 'Rasha Aljalam', ar: 'رشا الجلم' } satisfies L,
    role: { en: 'Chief Executive Officer and Founder', ar: 'الرئيسة التنفيذية والمؤسِّسة' } satisfies L,
    bio: {
      en: 'Founded WeThink in Abu Dhabi in 2019 and leads every engagement from the first conversation to handover.',
      ar: 'أسّست وي ثينك في أبوظبي عام ٢٠١٩، وتقود كل مشروع من أول محادثة حتى التسليم.',
    } satisfies L,
    photo: '/ceo.jpg',
  },
  {
    id: 'ahmad',
    name: { en: 'Ahmad Saeed', ar: 'أحمد سعيد' } satisfies L,
    role: { en: 'Co-Founder', ar: 'الشريك المؤسِّس' } satisfies L,
    bio: {
      en: 'Runs delivery across systems, data and the platforms clients hand to their own teams.',
      ar: 'يقود التنفيذ في الأنظمة والبيانات والمنصّات التي يسلّمها العملاء لفرقهم.',
    } satisfies L,
    photo: '/ahmad-saeed.jpg',
  },
]

/** Figures we can stand behind. Nothing here is estimated. */
export const FIGURES: { value: string; label: L; note: L }[] = [
  {
    value: '2019',
    label: { en: 'Founded', ar: 'التأسيس' },
    note: { en: 'In Abu Dhabi, on Reem Island', ar: 'في أبوظبي، بجزيرة الريم' },
  },
  {
    value: '18+',
    label: { en: 'Clients', ar: 'عميل' },
    note: {
      en: 'Across the UAE and the Gulf',
      ar: 'في دولة الإمارات ودول الخليج',
    },
  },
  {
    value: '5',
    label: { en: 'Lines of work', ar: 'خطوط عمل' },
    note: { en: 'One team, on Reem Island', ar: 'فريق واحد، في جزيرة الريم' },
  },
]

export const NAV: { path: string; label: L }[] = [
  { path: '/services', label: { en: 'Services', ar: 'الخدمات' } },
  { path: '/work', label: { en: 'Work', ar: 'أعمالنا' } },
  { path: '/about', label: { en: 'About', ar: 'من نحن' } },
  { path: '/blog', label: { en: 'Insights', ar: 'رؤى' } },
  { path: '/company-profile', label: { en: 'Company profile', ar: 'ملف الشركة' } },
  { path: '/contact', label: { en: 'Contact', ar: 'تواصل معنا' } },
]

export const LEGAL_NAV: { path: string; label: L }[] = [
  { path: '/privacy', label: { en: 'Privacy', ar: 'الخصوصية' } },
  { path: '/terms', label: { en: 'Terms', ar: 'الشروط' } },
  { path: '/cookies', label: { en: 'Cookies', ar: 'ملفات الارتباط' } },
]

export type { L, LList }
