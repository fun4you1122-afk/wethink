import { SERVICE_LINES, type ServiceLine } from '@/lib/services'
import type { L, LList, Lang } from '@/lib/i18n'

/* ────────────────────────────────────────────────────────────
   The five lines of work, for the website.

   lib/services.ts stays the single source of the English names, because
   the printed business cards and the company profile read from it. This
   file wraps it: a URL slug, the Arabic, and the media slot each line
   uses. Renaming a line still happens in one place.
   ──────────────────────────────────────────────────────────── */

export type ServicePage = ServiceLine & {
  slug: string
  /** the media slot on the home page split and the service banner */
  slot: string
  title_ar: string
  short_ar: string
  summary_ar: string
  covers_ar: string[]
  /** one sentence, how we describe the line when it has room to breathe */
  proposition: L
  outcome: L
}

const AR: Record<number, Omit<ServicePage, keyof ServiceLine | 'slug' | 'slot' | 'proposition' | 'outcome'>> = {
  1: {
    title_ar: 'التحوّل الرقمي والذكاء الاصطناعي',
    short_ar: 'الحلول الرقمية والذكاء الاصطناعي',
    summary_ar:
      'تحديث العمليات بذكاء اصطناعي وأتمتة وحلول رقمية عملية ترفع الكفاءة وسرعة الاستجابة وجودة الخدمة.',
    covers_ar: [
      'أتمتة سير العمل',
      'مساعدون بالذكاء الاصطناعي',
      'دعم عملاء ذكي',
      'أتمتة المستندات',
      'رقمنة الإجراءات',
      'تكامل الأنظمة',
    ],
  },
  2: {
    title_ar: 'تحليل البيانات وذكاء القرار',
    short_ar: 'البيانات والتحليلات',
    summary_ar: 'تحويل المعلومات إلى رؤية أوضح للأداء وقرارات أفضل.',
    covers_ar: [
      'تحليل البيانات',
      'لوحات المتابعة الإدارية',
      'أطر مؤشرات الأداء',
      'تقارير الأداء',
      'تصوير البيانات',
      'أدوات دعم القرار',
    ],
  },
  3: {
    title_ar: 'أنظمة الأعمال والمنصّات الرقمية',
    short_ar: 'المواقع والأنظمة',
    summary_ar: 'تمكين تنفيذ موثوق عبر أنظمة ومنصّات وخدمات رقمية قابلة للتوسّع.',
    covers_ar: [
      'أنظمة تخطيط الموارد وإدارة العملاء',
      'تطبيقات مخصّصة',
      'مواقع وبوّابات إلكترونية',
      'منصّات الحجز',
      'أنظمة داخلية',
      'تصميم الخدمات الرقمية',
    ],
  },
  4: {
    title_ar: 'الاستراتيجية والتحوّل وتحسين الأداء',
    short_ar: 'الاستشارات المؤسسية',
    summary_ar: 'تحديد الاتجاه وترتيب الأولويات وتحويل الرؤية إلى خطة قابلة للتنفيذ.',
    covers_ar: [
      'الاستراتيجية الرقمية',
      'مراجعة الإجراءات',
      'تحسين التشغيل',
      'دراسات الجدوى',
      'تخطيط التحوّل',
      'خرائط طريق الحلول',
    ],
  },
  5: {
    title_ar: 'العلامة والفعاليات والإعلام',
    short_ar: 'العلامة والفعاليات',
    summary_ar: 'تعزيز التواصل والتفاعل عبر كل نقاط التقاء الجمهور المهني.',
    covers_ar: [
      'الهوية المؤسسية',
      'الفعاليات الرسمية والمؤسسية',
      'تجارب الفعاليات الرقمية',
      'تسجيل الحضور',
      'التصوير الفوتوغرافي والمرئي',
      'الإنتاج الإعلامي',
    ],
  },
}

const EXTRA: Record<number, { slug: string; slot: string; proposition: L; outcome: L }> = {
  1: {
    slug: 'ai-digital-solutions',
    slot: 'S1',
    proposition: {
      en: 'We help organisations modernise operations by applying AI, automation and digital technologies to real operational and service needs.',
      ar: 'نساعد المؤسسات على تحديث عملياتها بتطبيق الذكاء الاصطناعي والأتمتة والتقنيات الرقمية على احتياجات تشغيلية وخدمية حقيقية.',
    },
    outcome: {
      en: 'Practical, scalable technology aligned with organisational priorities.',
      ar: 'تقنية عملية قابلة للتوسّع ومتوافقة مع أولويات المؤسسة.',
    },
  },
  2: {
    slug: 'data-analytics',
    slot: 'S2',
    proposition: {
      en: 'We turn data into clear, actionable intelligence that supports better decisions at every level.',
      ar: 'نحوّل البيانات إلى معلومات واضحة قابلة للتنفيذ تدعم قرارات أفضل على كل المستويات.',
    },
    outcome: {
      en: 'Clearer performance visibility, faster access to information and evidence-based decisions.',
      ar: 'رؤية أوضح للأداء ووصول أسرع للمعلومة وقرارات مبنيّة على الدليل.',
    },
  },
  3: {
    slug: 'websites-systems',
    slot: 'S3',
    proposition: {
      en: 'We design, implement and integrate the systems and digital platforms that support core operations and digital services.',
      ar: 'نصمّم وننفّذ ونكامل الأنظمة والمنصّات الرقمية التي تسند العمليات الأساسية والخدمات الرقمية.',
    },
    outcome: {
      en: 'Reliable, usable and scalable solutions shaped around requirements and users.',
      ar: 'حلول موثوقة وسهلة الاستخدام وقابلة للتوسّع، مصمَّمة حول المتطلبات والمستخدمين.',
    },
  },
  4: {
    slug: 'business-consulting',
    slot: 'S4',
    proposition: {
      en: 'We help organisations define the right direction before investing in implementation.',
      ar: 'نساعد المؤسسات على تحديد الاتجاه الصحيح قبل الاستثمار في التنفيذ.',
    },
    outcome: {
      en: 'A priority list and a practical plan, not a study that sits on a shelf.',
      ar: 'قائمة أولويات وخطة عملية، لا دراسة تبقى على الرف.',
    },
  },
  5: {
    slug: 'branding-events',
    slot: 'S5',
    proposition: {
      en: 'We help organisations communicate clearly, present themselves professionally and engage audiences consistently.',
      ar: 'نساعد المؤسسات على التواصل بوضوح وتقديم نفسها باحترافية والتفاعل مع جمهورها باتساق.',
    },
    outcome: {
      en: 'Professional, consistent audience touchpoints across every engagement.',
      ar: 'نقاط التقاء احترافية ومتّسقة مع الجمهور في كل مشاركة.',
    },
  },
}

export const SERVICES: ServicePage[] = SERVICE_LINES.map((line) => ({
  ...line,
  ...AR[line.id],
  ...EXTRA[line.id],
}))

export function serviceBySlug(slug: string): ServicePage | undefined {
  return SERVICES.find((s) => s.slug === slug)
}

/* the language-aware readers, so a component never reaches for _ar itself */
export const serviceTitle = (s: ServicePage, lang: Lang) => (lang === 'ar' ? s.title_ar : s.title)
export const serviceShort = (s: ServicePage, lang: Lang) => (lang === 'ar' ? s.short_ar : s.short)
export const serviceSummary = (s: ServicePage, lang: Lang) => (lang === 'ar' ? s.summary_ar : s.summary)
export const serviceCovers = (s: ServicePage, lang: Lang) => (lang === 'ar' ? s.covers_ar : s.covers)

export type { L, LList }
