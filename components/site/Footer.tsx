import Link from 'next/link'
import WMark from '@/components/kit/WMark'
import MotionToggle from './MotionToggle'
import LangSwitch from './LangSwitch'
import { COMPANY, LEGAL_NAV, NAV, POSITIONING } from '@/content/company'
import { UI } from '@/content/ui'
import { SERVICES, serviceShort } from '@/content/services'
import { href, type Lang } from '@/lib/i18n'

export default function Footer({ lang }: { lang: Lang }) {
  const year = 2026
  return (
    <footer className="foot">
      <div className="container-w">
        <div className="foot-top">
          <div className="foot-brand">
            <Link href={href('/', lang)} className="foot-mark" aria-label="WeThink">
              <WMark size={38} />
              <span>WeThink</span>
            </Link>
            <p className="foot-pos">{POSITIONING[lang]}</p>
          </div>

          <nav className="foot-col" aria-label={lang === 'ar' ? 'الشركة' : 'Company'}>
            <h2 className="foot-h">{lang === 'ar' ? 'الشركة' : 'Company'}</h2>
            {NAV.map((item) => (
              <Link key={item.path} href={href(item.path, lang)}>
                {item.label[lang]}
              </Link>
            ))}
            <a href={COMPANY.profilePdfDownload}>{UI.downloadProfile[lang]}</a>
          </nav>

          <nav className="foot-col" aria-label={lang === 'ar' ? 'الخدمات' : 'Services'}>
            <h2 className="foot-h">{lang === 'ar' ? 'الخدمات' : 'Services'}</h2>
            {SERVICES.map((s) => (
              <Link key={s.slug} href={href(`/services/${s.slug}`, lang)}>
                {serviceShort(s, lang)}
              </Link>
            ))}
          </nav>

          <div className="foot-col">
            <h2 className="foot-h">{lang === 'ar' ? 'تواصل' : 'Contact'}</h2>
            <a href={COMPANY.address.maps} target="_blank" rel="noopener noreferrer">
              {COMPANY.address.short[lang]}
            </a>
            <a href={COMPANY.phoneHref}>{COMPANY.phone}</a>
            <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
            <a href={COMPANY.whatsapp} target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>
            <a href={COMPANY.social.instagram} target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
            <a href={COMPANY.social.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          </div>
        </div>

        <div className="foot-bottom">
          <p className="foot-legal">
            © {year} {COMPANY.legal[lang]} · {COMPANY.address.full[lang]}
          </p>
          <div className="foot-utils">
            {LEGAL_NAV.map((item) => (
              <Link key={item.path} href={href(item.path, lang)}>
                {item.label[lang]}
              </Link>
            ))}
            <MotionToggle lang={lang} />
            <LangSwitch lang={lang} />
          </div>
        </div>
      </div>
    </footer>
  )
}
