import type { Metadata } from 'next'
import Contact from '@/components/pages/Contact'
import { pageMetadata } from '@/lib/metadata'
import { POSITIONING } from '@/content/company'

export const metadata: Metadata = pageMetadata('en', '/contact', 'Contact', POSITIONING.en)

export default function Page() {
  return <Contact lang="en" />
}
