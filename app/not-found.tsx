import Link from 'next/link'
import Navbar from '@/components/sections/Navbar'
import Footer from '@/components/sections/Footer'
import { ArrowRight, Briefcase, FileText, FlaskConical, Home } from 'lucide-react'
import PageBackdrop from '@/components/redesign/PageBackdrop'
import { btnOutline, cardLift, ctaShine, eyebrow, focusRing, PulseDot } from '@/components/redesign/ui'

const SUGGESTIONS = [
  { href: '/recruiter', label: 'Recruiter Fast Track', sub: 'One-page candidate overview', icon: Briefcase },
  { href: '/lab', label: 'Interactive AI Lab', sub: 'Run the ML demos in your browser', icon: FlaskConical },
  { href: '/work/roleradar', label: 'Flagship case study', sub: 'RoleRadar architecture deep dive', icon: FileText },
]

export default function NotFound() {
  return (
    <div className="relative isolate min-h-screen bg-transparent text-ink flex flex-col selection:bg-primary/30 selection:text-ink">
      <PageBackdrop />
      <Navbar />
      <main id="main-content" className="relative flex flex-1 items-center justify-center px-6">
        <div className="w-full max-w-2xl py-24 text-center">
          <span className={`${eyebrow} mb-8`}>
            <PulseDot />
            Error 404 &middot; Missing Route
          </span>

          <h1 className="mb-4 font-display text-7xl font-black tracking-tight md:text-9xl">
            <span className="gradient-text">404</span>
          </h1>

          <h2 className="mb-3 font-display text-2xl font-bold text-ink md:text-3xl">Page Not Located</h2>

          <p className="mx-auto mb-10 max-w-xl text-base leading-relaxed text-body">
            The requested address does not exist on this portfolio or has migrated to a consolidated flagship case study.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link href="/" className={ctaShine}>
              <Home aria-hidden className="size-4" />
              Return to Homepage
            </Link>
            <Link href="/resume" className={btnOutline}>
              <FileText aria-hidden className="size-4 text-primary" />
              View Official Resume
            </Link>
          </div>

          <nav aria-label="Popular pages" className="mt-14">
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">Or try one of these</p>
            <ul className="grid gap-3 text-left sm:grid-cols-3">
              {SUGGESTIONS.map((s) => (
                <li key={s.href}>
                  <Link href={s.href} className={`${cardLift} ${focusRing} group flex h-full flex-col gap-2 p-4`}>
                    <s.icon aria-hidden className="size-4 text-primary" />
                    <span className="flex items-center justify-between text-sm font-bold text-ink transition-colors group-hover:text-primary">
                      {s.label}
                      <ArrowRight aria-hidden className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                    <span className="text-xs text-muted-foreground">{s.sub}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </main>
      <Footer />
    </div>
  )
}
