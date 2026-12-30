import { Inter } from 'next/font/google'
import { fontVars } from '@/lib/fonts'
import { DIR, HTML_LANG, type Lang } from '@/lib/i18n'
import { UI } from '@/content/ui'
import Navbar from '@/components/site/Navbar'
import Footer from '@/components/site/Footer'
import SmoothScroll from '@/components/SmoothScroll'
import GlobalOverlays from '@/components/GlobalOverlays'
import LandOnSection from '@/components/LandOnSection'
import '@/app/globals.css'
import '@/app/site.css'

/**
 * The document for both languages.
 *
 * English and Arabic are separate root layouts because `dir` belongs on
 * <html> and cannot be changed after the document is built. Everything
 * below that line is shared, so a section is written once and reads
 * correctly in both directions through logical properties.
 */
const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })

export default function SiteShell({
  lang,
  children,
}: {
  lang: Lang
  children: React.ReactNode
}) {
  return (
    <html lang={HTML_LANG[lang]} dir={DIR[lang]} className={`${fontVars} ${inter.variable}`}>
      <head>
        {/* The motion preference is known before the first paint, so a
            visitor who turned motion off never sees a frame of it. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var m=localStorage.getItem('wt-motion');if(m==='reduce'||(m!=='full'&&matchMedia('(prefers-reduced-motion: reduce)').matches)){document.documentElement.setAttribute('data-motion','reduce')}}catch(e){}`,
          }}
        />
      </head>
      <body>
        <a href="#main" className="skip">
          {UI.skipToContent[lang]}
        </a>
        <LandOnSection />
        <GlobalOverlays />
        <Navbar lang={lang} />
        <SmoothScroll>
          <main id="main">{children}</main>
          <Footer lang={lang} />
        </SmoothScroll>
      </body>
    </html>
  )
}
