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
  /** the article itself: a heading starts a section, everything else is a paragraph */
  body: { h?: L; p?: L }[]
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
    body: [
      {
        p: {
          en: 'A festival programme is not a page. It is a promise that whoever opens it on the day, standing in a mall with one bar of signal, will see what is happening in the next ten minutes on the stage they are nearest to.',
          ar: 'برنامج المهرجان ليس صفحة. إنه وعد بأن من يفتحه في اليوم نفسه، واقفاً في مركز تجاري بإشارة ضعيفة، سيرى ما يحدث خلال العشر دقائق القادمة على أقرب مسرح إليه.',
        },
      },
      {
        h: { en: 'The schedule changes, and that is normal', ar: 'البرنامج يتغيّر، وهذا طبيعي' },
        p: {
          en: 'We received the running order five times before opening. Each version moved sessions between stages and shifted times by minutes. So the site never held the schedule as page content. One file held it, every surface read from it, and a change was one edit and one deploy rather than four.',
          ar: 'استلمنا ترتيب الفقرات خمس مرات قبل الافتتاح. كل نسخة نقلت فقرات بين المسارح وغيّرت الأوقات بدقائق. لذلك لم يحتفظ الموقع بالبرنامج كمحتوى صفحة. ملف واحد احتفظ به، وكل الواجهات تقرأ منه، فصار التغيير تعديلاً واحداً ونشرة واحدة بدل أربعة.',
        },
      },
      {
        h: { en: 'The printed panels came from the same file', ar: 'اللوحات المطبوعة جاءت من الملف نفسه' },
        p: {
          en: 'The information panels at the venue, 45 by 115 centimetres each, were generated from that same schedule. A time could not disagree between the wall and the phone, because neither was typed twice.',
          ar: 'لوحات المعلومات في الموقع، بقياس ٤٥ في ١١٥ سنتيمتراً، وُلِّدت من البرنامج نفسه. لم يكن ممكناً أن يختلف وقت بين الجدار والهاتف، لأن أياً منهما لم يُكتب مرتين.',
        },
      },
      {
        h: { en: 'What we would do again', ar: 'ما سنكرّره' },
        p: {
          en: 'One source of truth, wallet passes instead of a printed ticket, and a QR on every panel that opens the stage you are standing in front of rather than the site’s front door.',
          ar: 'مصدر واحد للحقيقة، وبطاقات محفظة بدل التذكرة المطبوعة، ورمز استجابة على كل لوحة يفتح المسرح الذي تقف أمامه لا الصفحة الرئيسية.',
        },
      },
    ],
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
    body: [
      {
        p: {
          en: 'The question we are asked is almost always "can we use AI". The question worth asking is "which task is being done by hand, every day, by someone whose time is worth more than that".',
          ar: 'السؤال الذي يُطرح علينا غالباً هو «هل يمكننا استخدام الذكاء الاصطناعي». السؤال الذي يستحق الطرح هو «أي مهمة تُنجَز يدوياً، كل يوم، من شخص وقته أثمن من ذلك».',
        },
      },
      {
        h: { en: 'Start where the paper is', ar: 'ابدأ من حيث الورق' },
        p: {
          en: 'Document-heavy steps are where the first win usually sits: an inbox that has to be read and routed, a form that is retyped into a system, an approval that waits because nobody knows it arrived.',
          ar: 'الخطوات المثقلة بالمستندات هي موضع المكسب الأول عادةً: بريد يجب قراءته وتوجيهه، نموذج يُعاد إدخاله في نظام، موافقة تنتظر لأن أحداً لا يعلم أنها وصلت.',
        },
      },
      {
        h: { en: 'Measure the before', ar: 'قِس ما قبل' },
        p: {
          en: 'If you cannot say how long the task takes today, you will not be able to say whether it improved. We ask for a week of timings before we build anything.',
          ar: 'إن لم تستطع تحديد المدة التي تستغرقها المهمة اليوم، فلن تستطيع القول إنها تحسّنت. نطلب أسبوعاً من القياسات قبل أن نبني شيئاً.',
        },
      },
    ],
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
    body: [
      {
        p: {
          en: 'Every organisation we meet has a dashboard. Most of them have one nobody has opened since the week it was delivered.',
          ar: 'كل مؤسسة نلتقيها لديها لوحة متابعة. ومعظمها لديه لوحة لم يفتحها أحد منذ أسبوع تسليمها.',
        },
      },
      {
        h: { en: 'A number without a decision attached', ar: 'رقم بلا قرار مرتبط به' },
        p: {
          en: 'The test is simple. For each figure on the screen, name the decision it changes and the person who makes it. Figures that fail that test are decoration, and decoration is why nobody comes back.',
          ar: 'الاختبار بسيط. لكل رقم على الشاشة، سمِّ القرار الذي يغيّره والشخص الذي يتخذه. الأرقام التي ترسب في هذا الاختبار زينة، والزينة هي سبب عدم عودة أحد.',
        },
      },
      {
        h: { en: 'Build the report people already ask for', ar: 'ابنِ التقرير الذي يطلبه الناس أصلاً' },
        p: {
          en: 'The most-used dashboard we have built replaced a spreadsheet three managers were emailing each other every Sunday. We did not invent a need. We automated one that was already visible.',
          ar: 'أكثر لوحة متابعة استخداماً بنيناها حلّت محل جدول كان ثلاثة مديرين يتبادلونه بالبريد كل أحد. لم نخترع حاجة، بل أتمتنا حاجة كانت ظاهرة أصلاً.',
        },
      },
    ],
  },
]
