import type { Lang } from '@/lib/i18n'

/** The chapter break: the brand line, moving, with a rule between words. */
export default function WordMarquee({ text, lang }: { text: string; lang: Lang }) {
  const run = Array.from({ length: 6 }, (_, i) => i)
  return (
    <div className="marq" aria-label={text}>
      <div className="marq-track">
        {run.map((i) => (
          <span className="marq-item" key={i} aria-hidden={i > 0}>
            {text}
            <i className="marq-dash" aria-hidden="true" />
          </span>
        ))}
      </div>
    </div>
  )
}
