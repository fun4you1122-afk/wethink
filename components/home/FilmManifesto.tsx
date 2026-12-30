import MediaSlot from '@/components/kit/MediaSlot'
import Button from '@/components/kit/Button'
import Reveal from '@/components/motion/Reveal'
import { COMPANY } from '@/content/company'
import { UI } from '@/content/ui'
import { href, type Lang } from '@/lib/i18n'

/**
 * The close.
 *
 * One line and one film. The slot is visible rather than hidden while the
 * film is still to be shot, so the page shows where it goes and the
 * founder can see what she is filming for.
 */
export default function FilmManifesto({ lang }: { lang: Lang }) {
  return (
    <section className="section-y film">
      <div className="container-w">
        <Reveal>
          <h2 className="film-line">
            {lang === 'ar' ? (
              <>
                لنبنِ ما يعمل <em>بشكل أفضل</em>.
              </>
            ) : (
              <>
                Let’s build what works <em>better</em>.
              </>
            )}
          </h2>
        </Reveal>
        <Reveal className="film-frame" delay={100}>
          <MediaSlot id="V2" lang={lang} ratio="16/9" sizes="(min-width:1200px) 1136px, 100vw" />
        </Reveal>
        <div className="film-cta">
          <Button href={href('/about', lang)} variant="arrow">
            {UI.aboutUs[lang]}
          </Button>
        </div>
      </div>
    </section>
  )
}
