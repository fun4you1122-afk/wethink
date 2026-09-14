import type { L } from '@/lib/i18n'

/* Interface strings: anything a control says, in both languages.
   Copy that belongs to a page lives with that page's content file. */

export const UI = {
  startConversation: { en: 'Start a conversation', ar: 'ابدأ محادثة' } satisfies L,
  companyProfile: { en: 'Company profile', ar: 'ملف الشركة' } satisfies L,
  downloadProfile: { en: 'Download the profile', ar: 'تحميل ملف الشركة' } satisfies L,
  talkToUs: { en: 'Talk to us', ar: 'تحدّث إلينا' } satisfies L,
  seeAllServices: { en: 'See all services', ar: 'كل الخدمات' } satisfies L,
  allWork: { en: 'All work', ar: 'كل الأعمال' } satisfies L,
  readTheCase: { en: 'Read the case', ar: 'اقرأ الحالة' } satisfies L,
  readCaseStudy: { en: 'Read the case study', ar: 'اقرأ دراسة الحالة' } satisfies L,
  allInsights: { en: 'All insights', ar: 'كل الرؤى' } satisfies L,
  aboutUs: { en: 'About us', ar: 'من نحن' } satisfies L,
  discoverMore: { en: 'Discover more', ar: 'اعرف المزيد' } satisfies L,
  getDirections: { en: 'Get directions', ar: 'الاتجاهات' } satisfies L,
  backToTop: { en: 'Back to top', ar: 'إلى الأعلى' } satisfies L,
  menu: { en: 'Menu', ar: 'القائمة' } satisfies L,
  close: { en: 'Close', ar: 'إغلاق' } satisfies L,
  reduceMotion: { en: 'Reduce motion', ar: 'تقليل الحركة' } satisfies L,
  play: { en: 'Play', ar: 'تشغيل' } satisfies L,
  pause: { en: 'Pause', ar: 'إيقاف' } satisfies L,
  openOn: { en: 'Open', ar: 'افتح' } satisfies L,
  drag: { en: 'Drag', ar: 'اسحب' } satisfies L,
  skipToContent: { en: 'Skip to content', ar: 'تخطَّ إلى المحتوى' } satisfies L,

  /* the enquiry form */
  form: {
    title: { en: 'Start a conversation', ar: 'ابدأ محادثة' } satisfies L,
    intro: {
      en: 'Tell us what you are trying to do. We answer within one working day.',
      ar: 'أخبرنا بما تريد إنجازه. نردّ خلال يوم عمل واحد.',
    } satisfies L,
    name: { en: 'Name', ar: 'الاسم' } satisfies L,
    organisation: { en: 'Organisation', ar: 'الجهة' } satisfies L,
    role: { en: 'Role', ar: 'المسمّى الوظيفي' } satisfies L,
    email: { en: 'Email', ar: 'البريد الإلكتروني' } satisfies L,
    phone: { en: 'Phone', ar: 'الهاتف' } satisfies L,
    subject: { en: 'What is this about', ar: 'موضوع الطلب' } satisfies L,
    message: { en: 'Message', ar: 'الرسالة' } satisfies L,
    consent: {
      en: 'You may contact me about this enquiry.',
      ar: 'أوافق على التواصل معي بخصوص هذا الطلب.',
    } satisfies L,
    send: { en: 'Send', ar: 'إرسال' } satisfies L,
    sending: { en: 'Sending', ar: 'جارٍ الإرسال' } satisfies L,
    sent: { en: 'Sent. We will come back to you within one working day.', ar: 'تم الإرسال. سنعود إليك خلال يوم عمل واحد.' } satisfies L,
    failed: {
      en: 'That did not send. Write to info@wethink.ae or message us on WhatsApp.',
      ar: 'تعذّر الإرسال. راسلنا على info@wethink.ae أو عبر واتساب.',
    } satisfies L,
    required: { en: 'This one is needed', ar: 'هذا الحقل مطلوب' } satisfies L,
    badEmail: { en: 'Check the email address', ar: 'تحقّق من البريد الإلكتروني' } satisfies L,
    joinUs: { en: 'Join us', ar: 'انضمّ إلينا' } satisfies L,
    somethingElse: { en: 'Something else', ar: 'موضوع آخر' } satisfies L,
  },

  /* labels that sit above a heading */
  eyebrow: {
    clients: { en: 'Clients and partners', ar: 'عملاء وشركاء' } satisfies L,
    featuredWork: { en: 'Featured work', ar: 'عمل مختار' } satisfies L,
    whatWeDo: { en: 'What we do', ar: 'ما نقدّمه' } satisfies L,
    howWeThink: { en: 'How we think', ar: 'كيف نفكّر' } satisfies L,
    inTheRoom: { en: 'In the room', ar: 'داخل العمل' } satisfies L,
    whereYouFindUs: { en: 'Where you will find us', ar: 'أين تجدنا' } satisfies L,
    latestThinking: { en: 'Latest thinking', ar: 'أحدث الرؤى' } satisfies L,
    whoWeAre: { en: 'Who we are', ar: 'من نحن' } satisfies L,
    companyProfile: { en: 'Company profile', ar: 'ملف الشركة' } satisfies L,
  },

  /* the media placeholder, so an empty slot still reads as deliberate */
  slot: {
    photo: { en: 'Photograph to come', ar: 'صورة قادمة' } satisfies L,
    film: { en: 'Film to come', ar: 'فيلم قادم' } satisfies L,
  },
}
