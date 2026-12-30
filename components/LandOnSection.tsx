'use client'

import { useEffect } from 'react'

declare global {
  interface Window {
    __visitorMoved?: boolean
  }
}

/** How long after loading the page can still move under the visitor, in ms. */
const SETTLE = 1500
/** Give up waiting for a load that never finishes. */
const LIMIT = 15000

const TAKE_OVER = ['wheel', 'touchstart', 'pointerdown', 'keydown'] as const

/** Runs with the first bytes of the page, before the rest of our code arrives. */
const WATCH = `${JSON.stringify(TAKE_OVER)}.forEach(function(e){addEventListener(e,function(){window.__visitorMoved=true},{once:true,passive:true})})`

/**
 * Opens a page at the section its address names, such as /#contact.
 *
 * "Get Started" on Work, About and Services opens Home at the contact form.
 * The browser used to glide there by itself, but the scroll effects measure
 * the page again once it has loaded, and that stopped the glide wherever it
 * happened to be. Visitors were left in the middle of Home, far from the form.
 *
 * globals.css now makes the browser jump instead of glide. This holds the
 * section in place while the page settles, and lets go for good as soon as
 * the visitor moves, even if that is before this code has loaded.
 */
export default function LandOnSection() {
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (!id || window.__visitorMoved) return

    // After Back or a reload the browser returns people to where they were
    const visit = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined
    if (visit && (visit.type === 'back_forward' || visit.type === 'reload')) return

    let frame = 0
    let until = performance.now() + LIMIT

    const onLoad = () => {
      until = Math.min(until, performance.now() + SETTLE)
    }
    const release = () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('load', onLoad)
      TAKE_OVER.forEach(name => window.removeEventListener(name, release))
    }
    const hold = () => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'instant', block: 'start' })
      if (performance.now() < until) frame = requestAnimationFrame(hold)
      else release()
    }

    if (document.readyState === 'complete') onLoad()
    else window.addEventListener('load', onLoad)
    TAKE_OVER.forEach(name => window.addEventListener(name, release, { passive: true }))
    hold()

    return release
  }, [])

  return <script dangerouslySetInnerHTML={{ __html: WATCH }} />
}
