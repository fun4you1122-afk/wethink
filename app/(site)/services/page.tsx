import type { Metadata } from 'next'
import ServicesHub from '@/components/pages/ServicesHub'
import { pageMetadata } from '@/lib/metadata'
import { POSITIONING } from '@/content/company'

export const metadata: Metadata = pageMetadata('en', '/services', 'Services', POSITIONING.en)

export default function Page() {
  return <ServicesHub lang="en" />
}
