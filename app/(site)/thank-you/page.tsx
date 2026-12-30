import type { Metadata } from 'next'
import ThankYou from '@/components/pages/ThankYou'

export const metadata: Metadata = { title: 'Thank you', robots: { index: false, follow: false } }

export default function Page() {
  return <ThankYou lang="en" />
}
