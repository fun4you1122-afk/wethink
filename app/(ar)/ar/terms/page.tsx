import type { Metadata } from 'next'
import DocumentPage from '@/components/pages/Document'
import { TERMS } from '@/content/legal'
import { pageMetadata } from '@/lib/metadata'

export const metadata: Metadata = pageMetadata('ar', '/terms', 'الشروط', TERMS.title.ar)

export default function Page() {
  return <DocumentPage lang="ar" doc={TERMS} />
}
