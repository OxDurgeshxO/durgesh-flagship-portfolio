'use client'

import { useEffect, useState } from 'react'
import { GodRays } from '@paper-design/shaders-react'
import { SafeWebGL } from '@/components/3d/SafeWebGL'

type Palette = { bg: string; start: string; end: string }

/** Reads the active theme's tokens so the shader follows data-theme switches. */
function readPalette(): Palette {
  const s = getComputedStyle(document.documentElement)
  const v = (name: string, fallback: string) => s.getPropertyValue(name).trim() || fallback
  return {
    bg: v('--bg-primary', '#08090c'),
    start: v('--gradient-start', '#5eead4'),
    end: v('--gradient-end', '#7dd3fc'),
  }
}

/** Static stand-in: no GPU, lite mode, or before the canvas mounts. */
export function HeroRaysFallback() {
  return (
    <div
      aria-hidden
      className="absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_50%_-5%,rgb(var(--gradient-start-rgb)/0.28),transparent_70%),radial-gradient(ellipse_40%_35%_at_80%_10%,rgb(var(--gradient-end-rgb)/0.16),transparent_70%)]"
    />
  )
}

// Render size caps. Without them the shader draws at 2x DPR even on 1x screens (2560x1440 at 720p),
// which software-GL machines can't keep up with.
const MAX_PIXELS = { full: 1920 * 1440, light: 1280 * 720 }

/** `light` (balanced mode) caps the canvas near 720p; pass speed 0 there to draw one still frame. */
export default function HeroRays({ speed, lite, light = false }: { speed: number; lite: boolean; light?: boolean }) {
  const [palette, setPalette] = useState<Palette | null>(null)

  useEffect(() => {
    setPalette(readPalette())
    const obs = new MutationObserver(() => setPalette(readPalette()))
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'class'] })
    return () => obs.disconnect()
  }, [])

  if (lite || !palette) return <HeroRaysFallback />

  return (
    <SafeWebGL fallback={<HeroRaysFallback />}>
      <GodRays
        aria-hidden
        className="absolute inset-0 size-full"
        offsetX={0}
        offsetY={-0.6}
        colorBack={palette.bg}
        colorBloom={palette.start}
        // 8-digit hex: token colour + alpha, so rays stay subtle behind text.
        colors={[`${palette.start}55`, `${palette.end}aa`, '#ffffff', `${palette.start}cc`]}
        density={0.28}
        spotty={0.3}
        midIntensity={0.35}
        midSize={0.2}
        intensity={0.7}
        bloom={0.35}
        speed={speed}
        minPixelRatio={1}
        maxPixelCount={light ? MAX_PIXELS.light : MAX_PIXELS.full}
      />
    </SafeWebGL>
  )
}
