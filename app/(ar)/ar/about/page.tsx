import type { Metadata } from 'next'
import About from '@/components/pages/About'
import { pageMetadata } from '@/lib/metadata'
import { POSITIONING } from '@/content/company'

export const metadata: Metadata = pageMetadata('ar', '/about', 'من نحن', POSITIONING.ar)

export default function Page() {
  return <About lang="ar" />
}
