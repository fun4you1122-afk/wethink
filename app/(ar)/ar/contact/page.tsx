import type { Metadata } from 'next'
import Contact from '@/components/pages/Contact'
import { pageMetadata } from '@/lib/metadata'
import { POSITIONING } from '@/content/company'

export const metadata: Metadata = pageMetadata('ar', '/contact', 'تواصل معنا', POSITIONING.ar)

export default function Page() {
  return <Contact lang="ar" />
}
