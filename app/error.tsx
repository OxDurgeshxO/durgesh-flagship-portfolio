'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import Navbar from '@/components/sections/Navbar'
import Footer from '@/components/sections/Footer'
import PageBackdrop from '@/components/redesign/PageBackdrop'
import { btnOutline, btnPrimary, eyebrow } from '@/components/redesign/ui'
import { AlertTriangle, RefreshCw, Home } from 'lucide-react'

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error('Unhandled interface fault occurred', error?.digest || 'no-digest')
  }, [error])

  return (
    <div className="relative isolate flex min-h-screen flex-col text-ink">
      <PageBackdrop />
      <Navbar />
      <main id="main-content" className="flex-1 flex items-center justify-center px-6 relative">
        <div className="max-w-lg w-full text-center py-16">
          <div className={`${eyebrow} mb-6`}>
            <AlertTriangle aria-hidden className="size-4" />
            <span>Operational Circuit Breaker</span>
          </div>

          <h1 className="mb-3 font-display text-3xl font-bold tracking-tight text-ink md:text-4xl">
            An Unexpected Error Occurred
          </h1>

          <p className="text-muted-foreground text-sm md:text-base leading-relaxed mb-8">
            The application safely trapped an unhandled execution fault to safeguard your session. You can retry rendering or return home.
          </p>

          <div className="flex flex-wrap gap-3.5 justify-center items-center">
            <button
              onClick={() => reset()}
              className={btnPrimary}
            >
              <RefreshCw className="size-4" />
              <span>Try Again</span>
            </button>

            <Link
              href="/"
              className={btnOutline}
            >
              <Home className="size-4" />
              <span>Return Home</span>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
