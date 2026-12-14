import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { ComponentShowcase } from '@/components/lab/ComponentShowcase'

export const metadata: Metadata = {
  title: 'Component lab | Durgesh Dutt Sinha',
  description: 'Starter components from the shadcn registries used by this portfolio.',
  alternates: { canonical: '/lab/components' },
  robots: { index: false, follow: true },
}

export default function ComponentLabPage() {
  return (
    <main id="main-content" className="min-h-screen bg-background px-4 py-12 text-foreground sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl space-y-8">
        <Link
          href="/lab"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to the lab</span>
        </Link>
        <header className="space-y-2">
          <h1 className="text-3xl font-bold">Component lab</h1>
          <p className="text-muted-foreground">
            One starter item from each component library installed through the shadcn CLI. Not linked from the main
            navigation and not indexed.
          </p>
        </header>
        <ComponentShowcase />
      </div>
    </main>
  )
}
