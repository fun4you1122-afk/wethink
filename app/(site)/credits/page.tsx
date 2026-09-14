import type { Metadata } from 'next'
import DocumentPage from '@/components/pages/Document'
import { pageMetadata } from '@/lib/metadata'

export const metadata: Metadata = {
  ...pageMetadata('en', '/credits', 'Credits', 'Photography and asset credits.'),
  robots: { index: false, follow: true },
}

const DOC = {
  title: { en: 'Credits', ar: 'شكر وتقدير' },
  intro: {
    en: 'Where the pictures on this site come from.',
    ar: 'من أين تأتي الصور في هذا الموقع.',
  },
  updated: '2026-09-14',
  body: [
    {
      p: {
        en: 'Photographs of the WeThink team, our clients and our events are our own. Where a stand-in image is still in place while the real photograph is being taken, the slot on the page says so.',
        ar: 'صور فريق وي ثينك وعملائنا وفعالياتنا من إنتاجنا. وحيث لا تزال صورة مؤقّتة في مكانها ريثما تُلتقط الصورة الحقيقية، تذكر الخانة ذلك في الصفحة.',
      },
    },
    {
      h: { en: 'Client marks', ar: 'علامات العملاء' },
      p: {
        en: 'Client logos are the property of their owners and appear here with permission.',
        ar: 'شعارات العملاء ملك لأصحابها وتظهر هنا بإذنهم.',
      },
    },
    {
      h: { en: 'Typefaces', ar: 'الخطوط' },
      p: {
        en: 'Archivo and IBM Plex Sans Arabic, both under the SIL Open Font License.',
        ar: 'خطّا أرشيفو وIBM Plex Sans Arabic، وكلاهما بترخيص SIL المفتوح للخطوط.',
      },
    },
  ],
}

export default function Page() {
  return <DocumentPage lang="en" doc={DOC} />
}
