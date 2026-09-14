import type { Metadata } from 'next'
import DocumentPage from '@/components/pages/Document'
import { PRIVACY } from '@/content/legal'
import { pageMetadata } from '@/lib/metadata'

export const metadata: Metadata = pageMetadata('ar', '/privacy', 'الخصوصية', PRIVACY.title.ar)

export default function Page() {
  return <DocumentPage lang="ar" doc={PRIVACY} />
}
