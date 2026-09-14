import { Archivo, IBM_Plex_Sans_Arabic } from 'next/font/google'

/* ────────────────────────────────────────────────────────────
   Two faces, one voice.

   Archivo carries the Latin: one family, two widths, which is how the
   site gets a display voice and a text voice without a second download.
   IBM Plex Sans Arabic carries the Arabic, because Archivo has no Arabic
   and a substituted system face is the fastest way to make an Arabic page
   look like an afterthought.

   Both are served by next/font, so there is no render-blocking request to
   a font host and no flash of the fallback.
   ──────────────────────────────────────────────────────────── */

export const latin = Archivo({
  subsets: ['latin'],
  /* the width axis is what gives the display voice; the weight axis comes
     with the variable file, so listing static weights would turn it off */
  axes: ['wdth'],
  variable: '--font-latin',
  display: 'swap',
})

export const arabic = IBM_Plex_Sans_Arabic({
  subsets: ['arabic', 'latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-arabic',
  display: 'swap',
})

export const fontVars = `${latin.variable} ${arabic.variable}`
