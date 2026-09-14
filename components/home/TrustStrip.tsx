import Image from 'next/image'
import { CLIENT_MARKS } from '@/content/work'
import { UI } from '@/content/ui'
import type { Lang } from '@/lib/i18n'

/**
 * Proof in the first scroll, pulled up over the hero frame so it is read
 * as part of the arrival rather than as a band further down.
 */
export default function TrustStrip({ lang }: { lang: Lang }) {
  const marks = [...CLIENT_MARKS, ...CLIENT_MARKS]
  return (
    <section className="trust">
      <div className="container-w">
        <div className="trust-card">
          <p className="eyebrow trust-label">{UI.eyebrow.clients[lang]}</p>
          <div className="trust-track" role="list">
            <div className="trust-run">
              {marks.map((m, i) => (
                <span className="trust-mark" role="listitem" key={`${m.logo}-${i}`} aria-hidden={i >= CLIENT_MARKS.length}>
                  <Image src={m.logo} alt={i < CLIENT_MARKS.length ? m.name[lang] : ''} width={150} height={90} />
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
