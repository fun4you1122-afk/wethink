import type { Metadata } from 'next'
import SiteShell from '@/components/site/SiteShell'
import { siteMetadata } from '@/lib/metadata'

export const metadata: Metadata = siteMetadata('ar')

export default function ArabicLayout({ children }: { children: React.ReactNode }) {
  return <SiteShell lang="ar">{children}</SiteShell>
}
