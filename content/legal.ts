import type { Doc } from '@/components/pages/Document'
import { COMPANY } from './company'

/* ────────────────────────────────────────────────────────────
   The legal pages.

   Written against the UAE Personal Data Protection Law as a working
   draft. Every one of these goes to the company's lawyer before launch;
   nothing here should go live unreviewed.
   ──────────────────────────────────────────────────────────── */

const UPDATED = '2026-09-14'

export const PRIVACY: Doc = {
  title: { en: 'Privacy', ar: 'الخصوصية' },
  intro: {
    en: 'What this site collects, why, and how to have it removed.',
    ar: 'ما يجمعه هذا الموقع، ولماذا، وكيف يمكن حذفه.',
  },
  updated: UPDATED,
  body: [
    {
      p: {
        en: `This site is operated by ${COMPANY.legal.en}, ${COMPANY.address.full.en}. We are the controller of any personal data you send us through it.`,
        ar: `يُشغَّل هذا الموقع من ${COMPANY.legal.ar}، ${COMPANY.address.full.ar}. ونحن المتحكّم في أي بيانات شخصية ترسلها إلينا عبره.`,
      },
    },
    {
      h: { en: 'What we collect', ar: 'ما الذي نجمعه' },
      p: {
        en: 'Only what you type into the enquiry form: your name, organisation, role, email, phone number, the subject you choose and your message. We do not use advertising cookies and we do not sell anything to anyone.',
        ar: 'فقط ما تكتبه في نموذج التواصل: الاسم والجهة والمسمّى والبريد والهاتف وموضوع الطلب ورسالتك. لا نستخدم ملفات ارتباط إعلانية، ولا نبيع أي بيانات لأي جهة.',
      },
    },
    {
      h: { en: 'Why we hold it', ar: 'لماذا نحتفظ بها' },
      p: {
        en: 'To answer you, and to keep a record of the conversation if it becomes a project. We keep enquiries for two years and then delete them.',
        ar: 'للردّ عليك، ولحفظ سجلّ المحادثة إن تحوّلت إلى مشروع. نحتفظ بالطلبات لمدة سنتين ثم نحذفها.',
      },
    },
    {
      h: { en: 'Measurement', ar: 'القياس' },
      p: {
        en: 'We count page views and loading speed through our hosting provider. That measurement is aggregated, carries no cookie and does not identify you.',
        ar: 'نحصي مشاهدات الصفحات وسرعة التحميل عبر مزوّد الاستضافة. هذا القياس مُجمَّع ولا يحمل ملف ارتباط ولا يعرّف بك.',
      },
    },
    {
      h: { en: 'Your rights', ar: 'حقوقك' },
      p: {
        en: `You may ask what we hold about you, ask us to correct it, or ask us to delete it. Write to ${COMPANY.email} and we will answer within thirty days.`,
        ar: `يمكنك أن تسأل عمّا لدينا عنك، أو تطلب تصحيحه، أو تطلب حذفه. راسلنا على ${COMPANY.email} وسنردّ خلال ثلاثين يوماً.`,
      },
    },
  ],
}

export const TERMS: Doc = {
  title: { en: 'Terms', ar: 'الشروط' },
  updated: UPDATED,
  body: [
    {
      p: {
        en: 'This site describes what we do. It is not an offer, and nothing on it forms a contract. Work begins on a signed proposal.',
        ar: 'يعرض هذا الموقع ما نقوم به. وهو ليس عرضاً، ولا يشكّل أي محتوى فيه عقداً. يبدأ العمل بعرض موقّع.',
      },
    },
    {
      h: { en: 'The work shown', ar: 'الأعمال المعروضة' },
      p: {
        en: 'Client names and marks appear with their permission. Figures are published only where the client has confirmed them.',
        ar: 'تظهر أسماء العملاء وعلاماتهم بإذنهم. ولا تُنشر الأرقام إلا بعد اعتماد العميل لها.',
      },
    },
    {
      h: { en: 'Law', ar: 'القانون' },
      p: {
        en: 'These terms are governed by the laws of the United Arab Emirates and the Emirate of Abu Dhabi.',
        ar: 'تخضع هذه الشروط لقوانين دولة الإمارات العربية المتحدة وإمارة أبوظبي.',
      },
    },
  ],
}

export const COOKIES: Doc = {
  title: { en: 'Cookies', ar: 'ملفات الارتباط' },
  updated: UPDATED,
  body: [
    {
      p: {
        en: 'This site sets no advertising or tracking cookies, which is why it shows no consent banner.',
        ar: 'لا يضع هذا الموقع أي ملفات ارتباط إعلانية أو تتبّعية، ولهذا لا يعرض شريط موافقة.',
      },
    },
    {
      h: { en: 'What is stored on your device', ar: 'ما يُحفظ على جهازك' },
      p: {
        en: 'One preference, and only if you set it: whether you asked the site to reduce motion. It stays in your browser and is never sent to us.',
        ar: 'تفضيل واحد فقط، وفقط إن اخترته: ما إذا كنت قد طلبت تقليل الحركة. يبقى في متصفّحك ولا يُرسل إلينا أبداً.',
      },
    },
  ],
}
