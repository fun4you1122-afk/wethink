import type { Metadata } from 'next'
import ServicesHub from '@/components/pages/ServicesHub'
import { pageMetadata } from '@/lib/metadata'
import { POSITIONING } from '@/content/company'

export const metadata: Metadata = pageMetadata('ar', '/services', 'الخدمات', POSITIONING.ar)

export default function Page() {
  return <ServicesHub lang="ar" />
}
