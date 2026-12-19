'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'
import dynamic from 'next/dynamic'
import { usePathname } from 'next/navigation'
import type { StudioTheme } from './types'
import { SafeWebGL } from '../SafeWebGL'
import { getSavedPerformanceMode, type PerformanceMode } from '@/lib/performance'

// Dynamic load of Three.js canvas
const SwissStudioCanvas = dynamic(() => import('./SwissStudioCanvas'), {
  ssr: false,
})

interface SwissStudioContextValue {
  studioTheme: StudioTheme
  setStudioTheme: (theme: StudioTheme) => void
  isXRay: boolean
  setIsXRay: (xray: boolean | ((prev: boolean) => boolean)) => void
  explodeProgress: number
  setExplodeProgress: (p: number) => void
}

const SwissStudioContext = createContext<SwissStudioContextValue>({
  studioTheme: 'cream',
  setStudioTheme: () => {},
  isXRay: false,
  setIsXRay: () => {},
  explodeProgress: 0,
  setExplodeProgress: () => {},
})

export const useSwissStudio = () => useContext(SwissStudioContext)

export function SwissStudioProvider({ children }: { children: React.ReactNode }) {
  const [studioTheme, setStudioTheme] = useState<StudioTheme>('cream')
  const [isXRay, setIsXRay] = useState(false)
  const [explodeProgress, setExplodeProgress] = useState(0)

  return (
    <SwissStudioContext.Provider
      value={{
        studioTheme,
        setStudioTheme,
        isXRay,
        setIsXRay,
        explodeProgress,
        setExplodeProgress,
      }}
    >
      {children}
    </SwissStudioContext.Provider>
  )
}

export function SwissUniversalBackground() {
  const pathname = usePathname()
  const { studioTheme, isXRay, explodeProgress } = useSwissStudio()
  const [isMounted, setIsMounted] = useState(false)
  const [mode, setMode] = useState<PerformanceMode>('immersive')
  const [docVisible, setDocVisible] = useState(true)

  useEffect(() => {
    setIsMounted(true)
    setMode(getSavedPerformanceMode())
    setDocVisible(!document.hidden)
    const onMode = (e: Event) => {
      const next = (e as CustomEvent<PerformanceMode>).detail
      if (next) setMode(next)
    }
    const onVisibility = () => setDocVisible(!document.hidden)
    window.addEventListener('performance-mode-change', onMode)
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      window.removeEventListener('performance-mode-change', onMode)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  if (!isMounted) return null

  const isHome = pathname === '/'
  // On homepage, HeroSection directly hosts the primary interactive 3D canvas
  if (isHome) return null

  const isDark = studioTheme === 'darkroom'
  // Static stand-in for low-bandwidth mode and for browsers without WebGL.
  const fallback = (
    <div
      className={`absolute inset-0 ${
        isDark
          ? 'bg-[radial-gradient(ellipse_60%_50%_at_50%_45%,#1C1F26,#0D0E11_70%)]'
          : 'bg-[radial-gradient(ellipse_60%_50%_at_50%_45%,#FDFBF7,#F4F0E8_70%)]'
      }`}
    />
  )

  return (
    <div
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none print:hidden"
      aria-hidden="true"
    >
      {/* 3D WebGL Studio Cyclorama */}
      {mode === 'low-bandwidth' ? (
        fallback
      ) : (
        <SafeWebGL fallback={fallback}>
          <SwissStudioCanvas
            explodeProgress={0.05}
            isXRay={isXRay}
            studioTheme={studioTheme}
            quality={mode === 'balanced' ? 'light' : 'full'}
            paused={!docVisible}
          />
        </SafeWebGL>
      )}

      {/* Atmospheric Contrast Scrim for secondary pages */}
      {!isHome && (
        <div
          className={`absolute inset-0 backdrop-blur-[2px] transition-colors duration-500 ${
            isDark ? 'bg-[#0D0E11]/75' : 'bg-[#F4F0E8]/70'
          }`}
        />
      )}
    </div>
  )
}

export default SwissUniversalBackground
