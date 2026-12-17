'use client'

import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Bot, X } from 'lucide-react'
import { focusRing } from '@/components/redesign/styles'
import { trackEvent } from '@/lib/analytics'
import { CompanionActions, greeting } from './CompanionActions'

const SHEET_ID = 'companion-sheet'

/** No-WebGL guide for phones and low-bandwidth mode: a button that opens a bottom sheet of quick links. */
export default function CompanionLite() {
  const reduce = useReducedMotion()
  const [open, setOpen] = useState(false)
  const [message, setMessage] = useState('')
  const buttonRef = useRef<HTMLButtonElement>(null)
  const sheetRef = useRef<HTMLDivElement>(null)

  const close = () => {
    setOpen(false)
    buttonRef.current?.focus()
  }

  // Focus the sheet, trap Tab inside it, close on Esc.
  useEffect(() => {
    if (!open) return
    const sheet = sheetRef.current
    const focusables = () =>
      Array.from(sheet?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])') ?? [])
    focusables()[0]?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        setOpen(false)
        buttonRef.current?.focus()
        return
      }
      if (e.key !== 'Tab') return
      const items = focusables()
      if (items.length === 0) return
      const first = items[0]
      const last = items[items.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        aria-label="Open robot guide"
        aria-expanded={open}
        aria-controls={SHEET_ID}
        onClick={() => {
          setMessage(greeting())
          setOpen(true)
          trackEvent('cyberbot_interact', { action: 'open_lite' })
        }}
        className={`no-print fixed bottom-5 right-5 z-40 inline-flex size-12 items-center justify-center rounded-full border border-primary/40 bg-popover/95 text-primary shadow-lg shadow-black/25 transition-colors hover:border-primary ${focusRing}`}
      >
        <Bot className="size-5" aria-hidden />
      </button>

      <AnimatePresence>
        {open && (
          <div className="no-print fixed inset-0 z-50">
            <motion.div
              className="absolute inset-0 bg-[var(--overlay-scrim)] backdrop-blur-sm"
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={close}
              aria-hidden
            />
            <motion.div
              ref={sheetRef}
              id={SHEET_ID}
              role="dialog"
              aria-modal="true"
              aria-labelledby={`${SHEET_ID}-title`}
              initial={reduce ? false : { y: '100%' }}
              animate={{ y: 0 }}
              exit={reduce ? { opacity: 0 } : { y: '100%' }}
              transition={{ type: 'spring', stiffness: 380, damping: 34 }}
              className="absolute inset-x-0 bottom-0 rounded-t-2xl border-t border-primary/40 bg-popover p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] shadow-2xl shadow-black/40"
            >
              <div className="mb-3 flex items-center justify-between gap-2">
                <h2 id={`${SHEET_ID}-title`} className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-primary">
                  <Bot className="size-4" aria-hidden />
                  Robot guide
                </h2>
                <button
                  type="button"
                  onClick={close}
                  aria-label="Close robot guide"
                  className={`inline-flex size-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-ink ${focusRing}`}
                >
                  <X className="size-4" aria-hidden />
                </button>
              </div>
              <p className="mb-4 text-sm leading-relaxed text-ink">{message}</p>
              <CompanionActions onPick={() => setOpen(false)} />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  )
}
