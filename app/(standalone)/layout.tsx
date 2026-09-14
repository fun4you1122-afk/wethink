import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import '../globals.css'
import SmoothScroll from '@/components/SmoothScroll'
import GlobalOverlays from '@/components/GlobalOverlays'

/**
 * The root layout for the pieces that are not the marketing site: the
 * digital business cards and the Royal Thai Embassy invitation.
 *
 * These are deliberately frozen. Printed QR codes on the festival panels,
 * the standee and the business cards point at these URLs, and the wallet
 * passes are issued against them, so this reproduces exactly what they
 * were served before the site was rebuilt around them. Route groups do
 * not appear in URLs, so /card and /embassy are untouched.
 */

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL('https://www.wethink.ae'),
  title: 'WeThink',
  description: 'WeThink Information Technology & Consulting, Abu Dhabi.',
}

export default function StandaloneLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <GlobalOverlays />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  )
}
