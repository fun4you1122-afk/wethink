import type { Metadata } from 'next'
import Link from 'next/link'
import LegalPage from '@/components/LegalPage'

export const metadata: Metadata = {
  title: 'Cookie Policy | WeThink',
  description: 'wethink.ae sets no cookies. This page lists the little that is kept on your own device, and why.',
  alternates: { canonical: '/cookies' },
  openGraph: {
    title: 'Cookie Policy | WeThink',
    description: 'wethink.ae sets no cookies. See what is kept on your own device, and why.',
    url: '/cookies',
    images: ['/opengraph-image.png'],
  },
}

/* Every key the website writes to the visitor's browser. Add a row when a page
   starts to keep something new. */
const KEPT = [
  {
    name: 'wt:marhaba:signature',
    where: 'Marhaba Thailand pages',
    why: 'Remembers that the opening animation has played, so it doesn’t play again.',
    until: 'You close the tab',
  },
  {
    name: 'wt:marhaba:ticket',
    where: 'VIP invitation',
    why: 'Keeps the name on your ticket after you register, so it’s there when you come back.',
    until: 'You clear your browser’s data',
  },
  {
    name: 'wt:marhaba:wishes',
    where: 'Marhaba Thailand pages',
    why: 'Keeps the wishes you wrote, so you can see them again.',
    until: 'You clear your browser’s data',
  },
  {
    name: 'chunk-reloaded',
    where: 'Any page, rarely',
    why: 'Reloads the page once if we updated the website while you were on it.',
    until: 'You close the tab',
  },
]

export default function CookiesPage() {
  return (
    <LegalPage
      path="/cookies"
      title="Cookie"
      accent="Policy"
      lead="Cookies are small files a website leaves in your browser. This one leaves none."
      updated="30 December 2026"
      inShort={[
        'This website sets no cookies, which is why it doesn’t ask you to accept any.',
        'A few pages keep a small note on your own device so they work as you left them. It isn’t sent to us.',
        'Instagram loads only after you press play on a film, and may then set its own cookies.',
      ]}
    >
      <h2>What is kept on your device</h2>
      <p>
        These notes stay in your browser. They don’t follow you to other websites, and we can’t read
        them from here.
      </p>
      <div className="mt-5 space-y-3">
        {KEPT.map((item) => (
          <dl key={item.name} className="rounded-2xl border border-violet-500/15 bg-violet-50/50 p-5">
            <dt className="break-words font-mono text-sm font-semibold text-violet-800">{item.name}</dt>
            <dd className="mt-2">{item.why}</dd>
            <dd className="mt-3 flex flex-col gap-x-8 gap-y-1 text-sm sm:flex-row">
              <span>
                <strong>Where:</strong> {item.where}
              </span>
              <span>
                <strong>Until:</strong> {item.until}
              </span>
            </dd>
          </dl>
        ))}
      </div>

      <h2>Other companies</h2>
      <ul>
        <li>
          <strong>Instagram.</strong> Some films are played by Instagram, which belongs to Meta. Nothing
          loads from it until you press play.
        </li>
        <li>
          <strong>Google Forms.</strong> When you send an event registration, it goes to Google, which
          may set its own cookies.
        </li>
        <li>
          <strong>Links.</strong> WhatsApp, LinkedIn, Facebook, Google Maps and other websites set their
          own cookies when you open them.
        </li>
      </ul>

      <h2>Your choice</h2>
      <p>
        You can clear what is kept on your device at any time in your browser’s settings. The website
        keeps working.
      </p>
      <p>
        If we ever add cookies that the website doesn’t strictly need, we’ll ask you first and update this
        page. What we do with the details you send us is in our <Link href="/privacy">Privacy Policy</Link>.
      </p>
    </LegalPage>
  )
}
