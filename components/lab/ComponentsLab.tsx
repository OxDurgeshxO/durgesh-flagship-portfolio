'use client'

import { useRef, useState, type ReactNode } from 'react'
import dynamic from 'next/dynamic'
import Link from 'next/link'
import { MotionConfig, useReducedMotion } from 'motion/react'

import { SafeWebGL } from '@/components/3d/SafeWebGL'
import { Safari } from '@/components/ui/safari-browser'
import { AiTokenCounter } from '@/components/gsap/ai-token-counter'
import ButtonBackgroundShine from '@/components/btn-bg-shine'
import {
  DynamicContainer,
  DynamicDescription,
  DynamicDiv,
  DynamicIsland,
  DynamicIslandProvider,
  DynamicTitle,
  useDynamicIslandSize,
  type SizePresets,
} from '@/components/ui/dynamic-island'
import CtaCentered from '@/components/smoothui/cta-1'
import PageBackdrop from '@/components/redesign/PageBackdrop'

// WebGL components never render on the server (static export) and load only in the browser.
const ParticleField = dynamic(
  () => import('@/components/ui/particle-field').then((m) => m.ParticleField),
  { ssr: false },
)
const GodRaysHero = dynamic(
  () => import('@/components/god-rays-hero').then((m) => m.GodRaysHero),
  { ssr: false },
)

function Demo({ id, title, source, children }: { id: string; title: string; source: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="rounded-[10px] border border-border bg-card/50 p-6">
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
        <h2 id={id} className="font-display text-xl text-foreground">
          {title}
        </h2>
        <code className="text-xs text-muted-foreground">{source}</code>
      </div>
      {children}
    </section>
  )
}

function WebGLFallback({ label }: { label: string }) {
  return (
    <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(ellipse_70%_70%_at_50%_40%,rgba(168,85,247,0.18),rgba(11,9,20,0))]">
      <p className="text-sm text-muted-foreground">{label}: WebGL is unavailable, showing a static preview.</p>
    </div>
  )
}

const ISLAND_SIZES: { size: SizePresets; label: string }[] = [
  { size: 'default', label: 'Default' },
  { size: 'compact', label: 'Compact' },
  { size: 'large', label: 'Large' },
  { size: 'tall', label: 'Tall' },
]

function IslandDemo() {
  const { state, setSize } = useDynamicIslandSize()
  return (
    <div className="flex flex-col items-center gap-6">
      <div className="relative h-56 w-full">
        <DynamicIsland id="lab-dynamic-island">
          <DynamicContainer className="flex h-full w-full items-center justify-center">
            <DynamicDiv className="flex flex-col items-center px-4 text-center">
              <DynamicTitle className="text-lg font-semibold text-white">Build passing</DynamicTitle>
              {state.size !== 'default' && state.size !== 'compact' ? (
                <DynamicDescription className="text-sm text-white/70">
                  verify, typecheck and a11y checks all green.
                </DynamicDescription>
              ) : null}
            </DynamicDiv>
          </DynamicContainer>
        </DynamicIsland>
      </div>
      <div role="group" aria-label="Island size" className="flex flex-wrap justify-center gap-2">
        {ISLAND_SIZES.map(({ size, label }) => (
          <button
            key={size}
            type="button"
            aria-pressed={state.size === size}
            onClick={() => setSize(size)}
            className="rounded-md border border-border px-3 py-1.5 text-sm text-foreground hover:bg-accent aria-pressed:bg-primary aria-pressed:text-primary-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  )
}

function TokenDemo() {
  const sourceRef = useRef<HTMLButtonElement>(null)
  const [tokens, setTokens] = useState(1200)
  return (
    <div className="flex flex-wrap items-center gap-6">
      <button
        ref={sourceRef}
        type="button"
        onClick={() => setTokens((t) => t + 128)}
        className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      >
        Send prompt (+128 tokens)
      </button>
      <div className="flex items-center gap-2 text-foreground" aria-live="polite">
        <span className="text-sm text-muted-foreground">Tokens used:</span>
        <AiTokenCounter
          sourceRef={sourceRef}
          token={tokens}
          className="font-mono text-2xl font-bold tabular-nums"
          flyingClassName="font-mono text-sm text-primary"
        />
      </div>
    </div>
  )
}

export function ComponentsLab({ children }: { children?: ReactNode }) {
  const reduceMotion = useReducedMotion() ?? false

  return (
    // reducedMotion="user" makes every motion/react animation below honour prefers-reduced-motion.
    <MotionConfig reducedMotion="user">
      <main id="main-content" className="relative isolate mx-auto max-w-5xl space-y-10 px-6 py-16 text-foreground">
        <PageBackdrop />
        <header className="space-y-3">
          <Link href="/lab" className="text-sm text-muted-foreground underline-offset-4 hover:underline">
            ← Back to the AI Lab
          </Link>
          <h1 className="font-display text-3xl sm:text-4xl">Component Lab</h1>
          <p className="max-w-2xl text-body">
            One starter item from each shadcn registry, ported to Tailwind 3. Animations pause when your system asks for
            reduced motion, and WebGL demos fall back to a static preview.
          </p>
        </header>

        <Demo id="demo-particle-field" title="Particle field" source="@threecn/particle-field">
          <div className="h-80 overflow-hidden rounded-lg bg-background">
            <SafeWebGL fallback={<WebGLFallback label="Particle field" />}>
              <ParticleField speed={reduceMotion ? 0 : 0.3} />
            </SafeWebGL>
          </div>
        </Demo>

        <Demo id="demo-god-rays" title="God rays hero" source="@shaderscn/god-rays-hero">
          <div className="overflow-hidden rounded-lg">
            <GodRaysHero speed={reduceMotion ? 0 : 0.75} className="min-h-[480px]" />
          </div>
        </Demo>

        <Demo id="demo-safari" title="Safari browser frame" source="@eldoraui/safari-browser">
          <Safari
            url="durgesh.dev"
            src="/live-portfolio-screen.png"
            className="h-auto w-full"
            role="img"
            aria-label="Portfolio homepage shown inside a Safari browser frame"
          />
        </Demo>

        <Demo id="demo-token-counter" title="AI token counter" source="@paceui-gsap/ai-token-counter">
          <TokenDemo />
        </Demo>

        <Demo id="demo-btn-shine" title="Background shine button" source="@ui-layouts/btn-bg-shine">
          <div className="flex justify-center">
            <ButtonBackgroundShine />
          </div>
        </Demo>

        <Demo id="demo-dynamic-island" title="Dynamic island" source="@cult-ui/dynamic-island">
          <DynamicIslandProvider initialSize="default">
            <IslandDemo />
          </DynamicIslandProvider>
        </Demo>

        <Demo id="demo-cta" title="Centered CTA" source="@smoothui/cta-1">
          <div className="overflow-hidden rounded-lg">
            <CtaCentered />
          </div>
        </Demo>

        {children}
      </main>
    </MotionConfig>
  )
}
