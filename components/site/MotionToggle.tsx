'use client'

import { useEffect, useState } from 'react'
import { UI } from '@/content/ui'
import type { Lang } from '@/lib/i18n'

/**
 * Most people never find the operating system's reduce-motion setting, so
 * the site offers its own. It writes the same flag the pre-paint script
 * reads, which is what every animated component keys off.
 */
export default function MotionToggle({ lang }: { lang: Lang }) {
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    setReduced(document.documentElement.getAttribute('data-motion') === 'reduce')
  }, [])

  const toggle = () => {
    const next = !reduced
    setReduced(next)
    document.documentElement.setAttribute('data-motion', next ? 'reduce' : 'full')
    try {
      localStorage.setItem('wt-motion', next ? 'reduce' : 'full')
    } catch {
      /* private mode: the preference simply lasts the visit */
    }
  }

  return (
    <button type="button" className="foot-toggle" onClick={toggle} aria-pressed={reduced}>
      <span className={`foot-toggle-dot ${reduced ? 'on' : ''}`.trim()} aria-hidden="true" />
      {UI.reduceMotion[lang]}
    </button>
  )
}
