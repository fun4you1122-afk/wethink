import localFont from 'next/font/local'

/**
 * The serif for the Ambassador's words: Source Serif 4, Latin letters only,
 * under the SIL Open Font License.
 *
 * It is a file here rather than a download from Google at build time, because
 * Google now and then answers with an address Next.js cannot read, and the whole
 * build fails. The site's own font-serif class has no effect: it writes the
 * font's name without quotes, and browsers reject a name ending in a number.
 */
export const letterSerif = localFont({
  src: './source-serif-4.woff2',
  weight: '200 900',
  display: 'swap',
  preload: false,
  fallback: ['Georgia', 'serif'],
})
