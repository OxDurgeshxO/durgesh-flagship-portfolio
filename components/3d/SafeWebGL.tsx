'use client'

import React, { useEffect, useState } from 'react'

/** True when the browser can create a WebGL context (GPU off, blocklisted or headless browsers can't). */
export function canUseWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas')
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl')
    if (!gl) return false
    ;(gl as WebGLRenderingContext).getExtension('WEBGL_lose_context')?.loseContext()
    return true
  } catch {
    return false
  }
}

class WebGLErrorBoundary extends React.Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false }
  static getDerivedStateFromError() {
    return { hasError: true }
  }
  componentDidCatch(err: unknown) {
    console.warn('WebGL failed, showing static visual instead:', (err as Error)?.message || err)
  }
  render() {
    return this.state.hasError ? this.props.fallback : this.props.children
  }
}

/**
 * Mounts a 3D canvas only when WebGL is available, and swaps in `fallback`
 * if the canvas throws, so a missing GPU never reaches the app's error screen.
 */
export function SafeWebGL({
  children,
  fallback = null,
}: {
  children: React.ReactNode
  fallback?: React.ReactNode
}) {
  const [supported, setSupported] = useState<boolean | null>(null)

  useEffect(() => {
    setSupported(canUseWebGL())
  }, [])

  if (supported === null) return null
  if (!supported) return <>{fallback}</>
  return <WebGLErrorBoundary fallback={fallback}>{children}</WebGLErrorBoundary>
}
