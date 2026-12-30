import Button from '@/components/kit/Button'
import MediaSlot from '@/components/kit/MediaSlot'
import Reveal from '@/components/motion/Reveal'
import { HOME } from '@/content/home'
import { UI } from '@/content/ui'
import { href, type Lang } from '@/lib/i18n'

/** One story in depth: the festival, which is the fullest thing we have built. */
export default function FeatureBand({ lang }: { lang: Lang }) {
  const f = HOME.feature
  return (
    <section className="section-y feat">
      <div className="container-w feat-grid">
        <Reveal className="feat-copy">
          <p className="eyebrow">{f.eyebrow[lang]}</p>
          <h2 className="feat-title">{f.title[lang]}</h2>
          <p className="lead muted feat-body">{f.body[lang]}</p>
          <dl className="feat-facts">
            {f.facts.map((fact) => (
              <div className="feat-fact" key={fact.k.en}>
                <dt>{fact.k[lang]}</dt>
                <dd>{fact.v[lang]}</dd>
              </div>
            ))}
          </dl>
          <div className="feat-cta">
            <Button href={href('/work/marhaba-thailand', lang)}>{UI.readCaseStudy[lang]}</Button>
            <Button href="/embassy" variant="outline">
              {f.openInvitation[lang]}
            </Button>
          </div>
        </Reveal>
        <Reveal className="feat-media" delay={120}>
          <MediaSlot id="F1" lang={lang} ratio="16/9" sizes="(min-width:900px) 52vw, 100vw" />
        </Reveal>
      </div>
    </section>
  )
}
