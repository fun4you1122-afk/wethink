import type { Metadata } from 'next'
import ThankYou from '@/components/pages/ThankYou'

export const metadata: Metadata = { title: 'شكراً لك', robots: { index: false, follow: false } }

export default function Page() {
  return <ThankYou lang="ar" />
}
