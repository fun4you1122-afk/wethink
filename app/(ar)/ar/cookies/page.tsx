import type { Metadata } from 'next'
import DocumentPage from '@/components/pages/Document'
import { COOKIES } from '@/content/legal'
import { pageMetadata } from '@/lib/metadata'

export const metadata: Metadata = pageMetadata('ar', '/cookies', 'ملفات الارتباط', COOKIES.title.ar)

export default function Page() {
  return <DocumentPage lang="ar" doc={COOKIES} />
}
