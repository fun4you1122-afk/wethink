import Button from '@/components/kit/Button'
import MediaSlot from '@/components/kit/MediaSlot'
import Reveal from '@/components/motion/Reveal'
import { HOME } from '@/content/home'
import { UI } from '@/content/ui'
import { href, type Lang } from '@/lib/i18n'

export default function WhoWeAre({ lang }: { lang: Lang }) {
  return (
    <section className="section-y who">
      <span className="bloom bloom-warm" aria-hidden="true" />
      <div className="container-w who-grid on-bloom">
        <Reveal className="who-copy">
          <p className="eyebrow">{UI.eyebrow.whoWeAre[lang]}</p>
          <h2 className="who-statement">{HOME.whoWeAre.statement[lang]}</h2>
          <p className="lead muted who-body">{HOME.whoWeAre.body[lang]}</p>
          <div className="who-cta">
            <Button href={href('/about', lang)} variant="arrow">
              {UI.aboutUs[lang]}
            </Button>
          </div>
        </Reveal>
        <Reveal className="who-media" delay={120}>
          <MediaSlot id="P1" lang={lang} ratio="4/5" sizes="(min-width:900px) 40vw, 100vw" />
        </Reveal>
      </div>
    </section>
  )
}
