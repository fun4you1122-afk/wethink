import Reveal from '@/components/motion/Reveal'
import { FIGURES } from '@/content/company'
import { toArabicDigits, type Lang } from '@/lib/i18n'

/**
 * Three figures we can stand behind, set large in ruled rows. No estimate
 * and no round number without a source reaches this section.
 */
export default function ProofNumbers({ lang }: { lang: Lang }) {
  return (
    <section className="section-y numbers">
      <div className="container-w">
        {FIGURES.map((f, i) => (
          <Reveal className="num-row" key={f.value} delay={i * 90}>
            <span className="num-value">{lang === 'ar' ? toArabicDigits(f.value) : f.value}</span>
            <span className="num-text">
              <b>{f.label[lang]}</b>
              <span className="muted">{f.note[lang]}</span>
            </span>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
