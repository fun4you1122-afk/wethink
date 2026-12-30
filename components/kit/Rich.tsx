/**
 * A heading that may carry one highlighted word.
 *
 * The copy files mark it with <em>, which is the only markup allowed in a
 * string, so it is parsed here rather than rendered as HTML: nothing from
 * the content files can inject anything else into the page.
 */
export default function Rich({ text }: { text: string }) {
  const parts = text.split(/<em>(.*?)<\/em>/g)
  return (
    <>
      {parts.map((part, i) => (i % 2 === 1 ? <em key={i}>{part}</em> : part))}
    </>
  )
}
