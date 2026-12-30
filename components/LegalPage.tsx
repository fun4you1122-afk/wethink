import type { ReactNode } from 'react'
import Link from 'next/link'

const PAGES = [
  { href: '/privacy', label: 'Privacy Policy' },
  { href: '/terms', label: 'Terms of Service' },
  { href: '/cookies', label: 'Cookie Policy' },
]

/** The frame the Privacy Policy, the Terms and the Cookie Policy share. */
export default function LegalPage({
  path,
  title,
  accent,
  lead,
  updated,
  inShort,
  children,
}: {
  path: string
  title: string
  accent: string
  lead: string
  updated: string
  inShort: string[]
  children: ReactNode
}) {
  return (
    <section className="relative overflow-hidden px-4 pb-28 pt-40 sm:px-6 sm:pt-44">
      <div className="orb right-[-220px] top-[-80px] h-[520px] w-[520px] bg-violet-300 opacity-40" />
      <div className="orb left-[-240px] top-[320px] h-[460px] w-[460px] bg-teal-200 opacity-40" />

      <div className="relative mx-auto max-w-3xl">
        <header className="text-center">
          <h1 className="text-4xl font-black md:text-6xl" style={{ color: 'var(--text)' }}>
            {title} <span className="gradient-text">{accent}</span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-balance text-lg leading-relaxed text-gray-600">{lead}</p>
          <p className="mt-3 text-sm text-gray-600">Last updated {updated}</p>
        </header>

        <nav aria-label="Legal pages" className="mt-8 flex flex-wrap justify-center gap-2">
          {PAGES.map((page) => (
            <Link
              key={page.href}
              href={page.href}
              aria-current={page.href === path ? 'page' : undefined}
              className="rounded-full border border-violet-500/20 bg-white/80 px-4 py-2.5 text-sm font-semibold text-violet-800 transition-colors hover:border-violet-500/50 aria-[current=page]:border-violet-600 aria-[current=page]:bg-violet-600 aria-[current=page]:text-white"
            >
              {page.label}
            </Link>
          ))}
        </nav>

        <div className="mt-10 overflow-hidden rounded-[1.75rem] border border-violet-500/15 bg-white shadow-[0_24px_70px_-24px_rgba(76,29,149,0.25)]">
          <div className="border-b border-violet-500/10 bg-violet-50 px-6 py-7 sm:px-10">
            <h2 className="text-sm font-bold uppercase tracking-[0.14em] text-violet-800">In short</h2>
            <ul className="mt-4 space-y-3">
              {inShort.map((point) => (
                <li key={point} className="flex gap-3 leading-relaxed" style={{ color: 'var(--text)' }}>
                  <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="mt-1 h-5 w-5 flex-shrink-0 text-violet-600">
                    <path d="M4.5 10.5l3.5 3.5 7.5-8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <div className="px-6 pb-12 pt-2 leading-relaxed text-gray-600 sm:px-10 [&_a]:font-medium [&_a]:text-violet-700 [&_a]:underline [&_a]:underline-offset-2 [&_h2]:mb-3 [&_h2]:mt-10 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-gray-700 [&_li]:pl-1 [&_p+p]:mt-3 [&_strong]:font-semibold [&_strong]:text-gray-700 [&_ul+p]:mt-3 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:space-y-2.5 [&_ul]:pl-5 [&_li]:marker:text-violet-500">
            {children}
          </div>
        </div>
      </div>
    </section>
  )
}
