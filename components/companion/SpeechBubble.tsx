"use client"

import React from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { X } from 'lucide-react'
import { focusRing } from '@/components/redesign/styles'

export const BUBBLE_ID = 'companion-bubble'

interface SpeechBubbleProps {
  message: string
  visible: boolean
  align?: 'left' | 'right' | 'center'
  onDismiss: () => void
  children?: React.ReactNode
}

const POSITION = {
  left: { box: 'bottom-[104%] right-0', tail: 'right-12' },
  right: { box: 'bottom-[104%] left-0', tail: 'left-12' },
  center: { box: 'bottom-[104%] left-1/2 -translate-x-1/2', tail: 'left-1/2 -translate-x-1/2' },
}

export default function SpeechBubble({ message, visible, align = 'left', onDismiss, children }: SpeechBubbleProps) {
  const reduce = useReducedMotion()
  const pos = POSITION[align]

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          id={BUBBLE_ID}
          role="region"
          aria-label="Robot assistant"
          initial={reduce ? false : { scale: 0.92, y: 10 }}
          animate={{ scale: 1, y: 0 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: 6 }}
          transition={{ type: 'spring', stiffness: 420, damping: 28 }}
          className={`absolute z-50 w-80 max-w-[calc(100vw-32px)] pointer-events-auto ${pos.box}`}
          onPointerDown={(e) => e.stopPropagation()}
        >
          <div className="relative rounded-[14px] border border-primary/40 bg-popover p-4 shadow-2xl shadow-black/30">
            <div className="mb-2 flex items-center justify-between gap-2 border-b border-border pb-2">
              <span className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-primary">
                <span className="size-2 rounded-full bg-primary motion-safe:animate-pulse" aria-hidden />
                Robot guide
              </span>
              <button
                type="button"
                onClick={onDismiss}
                aria-label="Close message"
                className={`inline-flex size-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-ink ${focusRing}`}
              >
                <X className="size-4" aria-hidden />
              </button>
            </div>

            <p className="mb-3 text-sm leading-relaxed text-ink" aria-live="polite">
              {message}
            </p>

            {children}

            <div className={`absolute -bottom-2 size-3.5 rotate-45 border-b border-r border-primary/40 bg-popover ${pos.tail}`} aria-hidden />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
