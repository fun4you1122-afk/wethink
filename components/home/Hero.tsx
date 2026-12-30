import Link from 'next/link'
import Button from '@/components/kit/Button'
import MediaSlot from '@/components/kit/MediaSlot'
import Reveal from '@/components/motion/Reveal'
import AnnouncementPill from './AnnouncementPill'
import { COMPANY, CREDENTIALS } from '@/content/company'
import { HOME } from '@/content/home'
import { UI } from '@/content/ui'
import { href, type Lang } from '@/lib/i18n'

/**
 * The arrival.
 *
 * The wordmark and the sentence sit on paper above the film rather than
 * over it: a government buyer needs the sentence, and white type across a
 * full-bleed film reads as a dark hero, which is the one thing this site
 * does not do. The film is a picture, not a background.
 */
export default function Hero({ lang }: { lang: Lang }) {
  return (
    <section className="hero">
      <span className="bloom" aria-hidden="true" />
      <div className="container-w on-bloom">
        <p className="hero-eyebrow eyebrow">{COMPANY.slogan[lang]}</p>
        <h1 className="hero-title">
          {lang === 'ar' ? (
            <>
              نبني أعمالاً <em>أذكى</em>
              <br />
              وأكثر كفاءة
            </>
          ) : (
            <>
              Building <em>smarter</em>,
              <br />
              more efficient businesses
            </>
          )}
        </h1>
        <p className="hero-sub lead">{HOME.hero.sub[lang]}</p>

        <div className="hero-actions">
          <Button href={href('/contact', lang)}>{UI.startConversation[lang]}</Button>
          <Button href={COMPANY.profilePdf} variant="outline" external>
            {UI.companyProfile[lang]}
          </Button>
        </div>

        <div className="hero-creds">
          <p className="hero-creds-line">{CREDENTIALS.lead[lang]}</p>
          <p className="hero-creds-sub muted">{CREDENTIALS.sub[lang]}</p>
        </div>
      </div>

      <div className="container-w on-bloom">
        <Reveal className="hero-frame" y={18}>
          <AnnouncementPill lang={lang} />
          <MediaSlot id="P0" lang={lang} ratio="16/9" sizes="(min-width:1200px) 1136px, 100vw" priority />
        </Reveal>
      </div>
    </section>
  )
}
