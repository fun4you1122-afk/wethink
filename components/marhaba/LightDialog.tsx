'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, X } from 'lucide-react'

/**
 * A light, full-screen dialog, and the Instagram player that opens inside it.
 *
 * It is the browser's own <dialog>, so focus is held inside, Escape closes it
 * and focus goes back to the button that opened it, without any code for that
 * here. It covers the whole screen and does its own scrolling, which is what
 * stops the page behind it from moving.
 */
export function LightDialog({
  open,
  onClose,
  label,
  children,
  className = '',
  scene,
  leave = 0,
}: {
  open: boolean
  onClose: () => void
  label: string
  children: React.ReactNode
  className?: string
  /** something that plays over the whole first screen */
  scene?: React.ReactNode
  /** how long it takes to go, in milliseconds */
  leave?: number
}) {
  const ref = useRef<HTMLDialogElement>(null)
  const going = useRef(0)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) {
      window.clearTimeout(going.current)
      delete dialog.dataset.leaving
      dialog.showModal()
    }
    if (!open && dialog.open) dialog.close()
  }, [open])
  useEffect(() => () => window.clearTimeout(going.current), [])

  const close = () => {
    const dialog = ref.current
    if (!leave || !dialog || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return onClose()
    if (dialog.dataset.leaving) return
    dialog.dataset.leaving = 'true'
    going.current = window.setTimeout(onClose, leave)
  }

  return (
    <dialog
      ref={ref}
      aria-label={label}
      onClose={onClose}
      onCancel={(e) => {
        // the Escape key
        if (!leave) return
        e.preventDefault()
        close()
      }}
      onClick={(e) => {
        // anywhere outside the content closes it
        if (!(e.target as HTMLElement).closest('[data-dialog-body]')) close()
      }}
      data-lenis-prevent=""
      className={`light-dialog ${className}`}
    >
      {open && scene}
      {open && (
        <div className="light-dialog-room">
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="fixed right-4 top-4 z-10 flex h-12 w-12 items-center justify-center rounded-full border bg-white shadow-lg transition-transform duration-200 hover:scale-105 active:scale-95"
            style={{ borderColor: 'rgba(124,58,237,0.18)', color: 'var(--text)' }}
          >
            <X className="h-5 w-5" />
          </button>
          <div data-dialog-body="" className="relative w-full">
            {children}
          </div>
        </div>
      )}
    </dialog>
  )
}

/**
 * Plays one Instagram post in Instagram's own player.
 *
 * Nothing is loaded from Instagram until a visitor asks for the film, and the
 * film stays on the account that published it, with its name on show. If the
 * player is blocked where the visitor is, the link underneath still works.
 */
export function InstagramFilm({
  open,
  onClose,
  url,
  title,
  credit,
}: {
  open: boolean
  onClose: () => void
  url: string
  title: string
  credit: string
}) {
  const frame = useRef<HTMLIFrameElement>(null)
  const [height, setHeight] = useState<number | null>(null)

  // the player reports how tall it is once it has laid itself out
  useEffect(() => {
    if (!open) return
    setHeight(null)
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== 'https://www.instagram.com' || e.source !== frame.current?.contentWindow) return
      try {
        const message = typeof e.data === 'string' ? JSON.parse(e.data) : e.data
        const h = Number(message?.details?.height)
        if (message?.type === 'MEASURE' && h > 200 && h < 3000) setHeight(Math.ceil(h))
      } catch {
        // not a message for us
      }
    }
    window.addEventListener('message', onMessage)
    return () => window.removeEventListener('message', onMessage)
  }, [open])

  return (
    <LightDialog open={open} onClose={onClose} label={title}>
      <div className="mx-auto w-full max-w-[420px]">
        <div
          className="relative overflow-hidden rounded-3xl border bg-white"
          style={{ borderColor: 'rgba(124,58,237,0.14)', boxShadow: '0 30px 80px rgba(76,29,149,0.18)' }}
        >
          <div className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
            <span className="loader" />
          </div>
          <iframe
            ref={frame}
            src={`${url}embed/`}
            title={title}
            allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
            allowFullScreen
            scrolling="no"
            className="relative block w-full border-0"
            style={{ height: height ?? 'min(78svh, 820px)' }}
          />
        </div>
        <p className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-sm" style={{ color: 'var(--text-muted)' }}>
          <span>{credit}</span>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-semibold no-underline hover:underline"
            style={{ color: 'var(--primary)' }}
          >
            Open on Instagram
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </p>
      </div>
    </LightDialog>
  )
}
