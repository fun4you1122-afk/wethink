import { PageBanner } from '@/components/kit/blocks'
import EnquiryForm from '@/components/site/EnquiryForm'
import { COMPANY } from '@/content/company'
import { HOME } from '@/content/home'
import { UI } from '@/content/ui'
import type { Lang } from '@/lib/i18n'

export default function Contact({ lang }: { lang: Lang }) {
  const channels = [
    { label: 'WhatsApp', value: COMPANY.phone, href: COMPANY.whatsapp, external: true },
    { label: lang === 'ar' ? 'هاتف' : 'Phone', value: COMPANY.phone, href: COMPANY.phoneHref, external: false },
    { label: lang === 'ar' ? 'بريد' : 'Email', value: COMPANY.email, href: `mailto:${COMPANY.email}`, external: false },
    { label: lang === 'ar' ? 'المكتب' : 'Office', value: COMPANY.address.full[lang], href: COMPANY.address.maps, external: true },
  ]

  return (
    <div className="newkit">
      <PageBanner
        lang={lang}
        eyebrow={UI.startConversation[lang]}
        title={HOME.contact.title[lang]}
        intro={HOME.contact.note[lang]}
      />
      <section className="section-y contact-page">
        <div className="container-w contact-grid">
          <div>
            <ul className="channels">
              {channels.map((c) => (
                <li key={c.label}>
                  <a
                    href={c.href}
                    target={c.external ? '_blank' : undefined}
                    rel={c.external ? 'noopener noreferrer' : undefined}
                    className="channel"
                  >
                    <span className="channel-label">{c.label}</span>
                    <span className="channel-value">{c.value}</span>
                  </a>
                </li>
              ))}
            </ul>
            <a className="channel channel-pdf" href={COMPANY.profilePdfDownload}>
              <span className="channel-label">{UI.companyProfile[lang]}</span>
              <span className="channel-value">{UI.downloadProfile[lang]}</span>
            </a>
          </div>
          <EnquiryForm lang={lang} />
        </div>
      </section>
    </div>
  )
}
