import type { Metadata } from 'next'
import DocumentPage from '@/components/pages/Document'
import { COOKIES } from '@/content/legal'
import { pageMetadata } from '@/lib/metadata'

export const metadata: Metadata = pageMetadata('en', '/cookies', 'Cookies', COOKIES.title.en)

export default function Page() {
  return <DocumentPage lang="en" doc={COOKIES} />
}
