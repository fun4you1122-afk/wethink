import type { L } from '@/lib/i18n'

/* The home page, section by section, in both languages. */

export const HOME = {
  hero: {
    sub: {
      en: 'Information technology and consulting for government entities, embassies and private organisations across the UAE, from Abu Dhabi.',
      ar: 'تقنية معلومات واستشارات للجهات الحكومية والسفارات والمؤسسات الخاصة في دولة الإمارات، من أبوظبي.',
    } satisfies L,
  },

  work: {
    title: { en: 'Work you can <em>look up</em>', ar: 'أعمال <em>يمكنك التحقّق</em> منها' } satisfies L,
    note: {
      en: 'Named clients, named venues, and the systems still running behind them.',
      ar: 'عملاء بأسمائهم، وأماكن بأسمائها، وأنظمة ما زالت تعمل خلفها.',
    } satisfies L,
  },

  whoWeAre: {
    statement: {
      en: 'We are WeThink. Born in Abu Dhabi in 2019, on Reem Island. We plan before we build, and we hand over what works.',
      ar: 'نحن وي ثينك. وُلدنا في أبوظبي عام ٢٠١٩، في جزيرة الريم. نخطّط قبل أن نبني، ونسلّم ما يعمل فعلاً.',
    } satisfies L,
    body: {
      en: 'A small team that takes on the work a large firm would split across four suppliers: the strategy, the system, the data behind it and the way it is presented to the public.',
      ar: 'فريق صغير يتولّى ما تقسّمه الشركات الكبيرة على أربعة موردين: الاستراتيجية، والنظام، والبيانات خلفه، وطريقة تقديمه للجمهور.',
    } satisfies L,
  },

  numbers: {
    title: { en: 'Where we stand', ar: 'أين نقف' } satisfies L,
  },

  feature: {
    eyebrow: { en: 'Featured work', ar: 'عمل مختار' } satisfies L,
    title: { en: 'Marhaba Thailand at Reem Mall', ar: 'مرحبا تايلاند في ريم مول' } satisfies L,
    body: {
      en: 'For the Royal Thai Embassy we built the invitation site, a live three-track programme, Apple and Google wallet passes, the printed information panels and the stand. Two days at Reem Mall, on 11 and 12 September 2026.',
      ar: 'لسفارة تايلاند الملكية بنينا موقع الدعوة، وبرنامجاً مباشراً بثلاثة مسارات، وبطاقات محفظة لأبل وجوجل، واللوحات الإرشادية المطبوعة والمنصّة. يومان في ريم مول، ١١ و١٢ سبتمبر ٢٠٢٦.',
    } satisfies L,
    facts: [
      { k: { en: 'Client', ar: 'العميل' }, v: { en: 'Royal Thai Embassy', ar: 'سفارة تايلاند الملكية' } },
      { k: { en: 'Venue', ar: 'المكان' }, v: { en: 'Reem Mall, Abu Dhabi', ar: 'ريم مول، أبوظبي' } },
      { k: { en: 'Days', ar: 'الأيام' }, v: { en: 'Two', ar: 'يومان' } },
      { k: { en: 'Tracks', ar: 'المسارات' }, v: { en: 'Three', ar: 'ثلاثة' } },
    ],
    openInvitation: { en: 'Open the invitation', ar: 'افتح الدعوة' } satisfies L,
  },

  services: {
    title: { en: 'Five lines of <em>work</em>', ar: '<em>خمسة</em> خطوط عمل' } satisfies L,
    note: {
      en: 'One team covers all five, which is why they fit together rather than merely coexist.',
      ar: 'فريق واحد يغطّيها جميعاً، ولهذا تتكامل بدل أن تتجاور فحسب.',
    } satisfies L,
  },

  think: {
    title: { en: 'How we <em>think</em>', ar: 'كيف <em>نفكّر</em>' } satisfies L,
    panels: [
      {
        k: { en: 'Think', ar: 'فكّر' },
        v: {
          en: 'Questions before answers. We spend the first week understanding what actually happens, not what the process document says happens.',
          ar: 'الأسئلة قبل الأجوبة. نقضي الأسبوع الأول في فهم ما يحدث فعلاً، لا ما تقوله وثيقة الإجراءات.',
        },
      },
      {
        k: { en: 'Plan', ar: 'خطّط' },
        v: {
          en: 'The plan is the first deliverable. You should be able to cancel after it and still be better off than before you called.',
          ar: 'الخطة هي أول ما نسلّمه. ينبغي أن تستطيع التوقّف بعدها وتبقى في موقع أفضل ممّا كنت.',
        },
      },
      {
        k: { en: 'Grow', ar: 'انمُ' },
        v: {
          en: 'Your team runs it after we leave. A system nobody in the building can operate is not delivered, it is parked.',
          ar: 'فريقك يشغّله بعد أن نغادر. النظام الذي لا يستطيع أحد في المبنى تشغيله ليس مسلَّماً، بل متروكاً.',
        },
      },
      {
        k: { en: 'Built here', ar: 'مبنيّ هنا' },
        v: {
          en: 'On Reem Island, in Abu Dhabi. Close enough to be in the room on the day it matters.',
          ar: 'في جزيرة الريم بأبوظبي. قريبون بما يكفي لنكون حاضرين في اليوم الذي يهمّ.',
        },
      },
    ],
  },

  chapters: {
    title: { en: 'In the <em>room</em>', ar: '<em>داخل</em> العمل' } satisfies L,
    items: [
      {
        slot: 'E1',
        k: { en: 'Where it starts', ar: 'من أين نبدأ' },
        v: {
          en: 'One conversation about what is actually slowing you down, with the people who live with it.',
          ar: 'محادثة واحدة عمّا يعطّلك فعلاً، مع من يتعايشون معه يومياً.',
        },
      },
      {
        slot: 'E2',
        k: { en: 'How we scope', ar: 'كيف نحدّد النطاق' },
        v: {
          en: 'A written plan with priorities, a sequence and a number, before anyone writes a line of code.',
          ar: 'خطة مكتوبة بأولويات وتسلسل ورقم، قبل أن يكتب أحد سطراً واحداً من الشيفرة.',
        },
      },
      {
        slot: 'E3',
        k: { en: 'Delivery', ar: 'التنفيذ' },
        v: {
          en: 'Built in the open, reviewed as it goes, and tested against the day it has to work.',
          ar: 'نبني بشفافية، ونراجع أولاً بأول، ونختبر مقابل اليوم الذي يجب أن يعمل فيه.',
        },
      },
      {
        slot: 'E4',
        k: { en: 'Handover', ar: 'التسليم' },
        v: {
          en: 'Your team is trained on it, the documents are written, and the thing keeps running without us.',
          ar: 'يُدرَّب فريقك عليه، وتُكتب الوثائق، ويستمر العمل من دوننا.',
        },
      },
    ],
  },

  magazine: {
    title: { en: 'Where you will <em>find us</em>', ar: 'أين <em>تجدنا</em>' } satisfies L,
    note: {
      en: 'Official events, launches and the days the work meets the public.',
      ar: 'فعاليات رسمية وإطلاقات وأيام يلتقي فيها العمل بالجمهور.',
    } satisfies L,
  },

  insights: {
    title: { en: 'Latest <em>thinking</em>', ar: 'أحدث <em>الرؤى</em>' } satisfies L,
  },

  contact: {
    title: { en: 'Talk to <em>us</em>', ar: '<em>تحدّث</em> إلينا' } satisfies L,
    note: {
      en: 'Tell us what you are trying to do. We answer within one working day.',
      ar: 'أخبرنا بما تريد إنجازه. نردّ خلال يوم عمل واحد.',
    } satisfies L,
  },
}
