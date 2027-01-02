"use client"

import React, { Component, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { useReducedMotion } from 'framer-motion'
import { usePathname } from 'next/navigation'
import { Bot, EyeOff, Sparkles, Volume2, VolumeX } from 'lucide-react'
import CyberBotModel from './CyberBotModel'
import RobotModel, { type Gesture } from './RobotModel'
import SpeechBubble, { BUBBLE_ID } from './SpeechBubble'
import { CompanionActions, SECTION_TIPS, TIPS, chipButton, greeting } from './CompanionActions'
import { focusRing } from '@/components/redesign/styles'
import { trackEvent } from '@/lib/analytics'
import { RUNNING_EVENT } from '@/lib/world-motion'

type MotionMode = 'dock' | 'roam' | 'follow'
const MODE_LABEL: Record<MotionMode, string> = { dock: 'Docked', roam: 'Roaming', follow: 'Following' }
const NEXT_MODE: Record<MotionMode, MotionMode> = { dock: 'roam', roam: 'follow', follow: 'dock' }
const TIP_GESTURES: Gesture[] = ['Yes', 'ThumbsUp', 'Jump', 'Wave']
const HIDDEN_KEY = 'cyberbot_hidden'
const MUTED_KEY = 'cyberbot_muted'
const GREETED_KEY = 'cyberbot_greeted'
const BOX_W = 148
const BOX_H = 188

/** If the model file can't load, fall back to the original hand-built CyberBot. */
class ModelBoundary extends Component<{ fallback: React.ReactNode; children: React.ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}

const pillBtn = `pointer-events-auto inline-flex items-center gap-1.5 rounded-full border border-primary/40 bg-popover/95 px-2.5 py-1 font-mono text-[11px] font-semibold text-ink shadow-lg shadow-black/20 transition-colors hover:border-primary ${focusRing}`

export default function RoamingCompanion3D() {
  const reduceMotion = useReducedMotion() ?? false
  const pathname = usePathname()
  const [ready, setReady] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [muted, setMuted] = useState(false)
  const [mode, setMode] = useState<MotionMode>('dock')
  const [bubbleOpen, setBubbleOpen] = useState(false)
  const [message, setMessage] = useState('')
  const [align, setAlign] = useState<'left' | 'right' | 'center'>('left')
  const [hovered, setHovered] = useState(false)
  const [gesture, setGesture] = useState<{ name: Gesture; id: number } | null>(null)
  const [docVisible, setDocVisible] = useState(true)
  const [worldRunning, setWorldRunning] = useState(false)

  const containerRef = useRef<HTMLDivElement>(null)
  const robotBtnRef = useRef<HTMLButtonElement>(null)
  const restoreBtnRef = useRef<HTMLButtonElement>(null)
  const pos = useRef({ x: 0, y: 0 })
  const waypoint = useRef({ x: 0, y: 0 })
  const mouse = useRef({ x: 0, y: 0 })
  const pointer = useRef({ x: 0, y: 0 })
  const drag = useRef<{ dx: number; dy: number; x0: number; y0: number; moved: boolean } | null>(null)
  const suppressClick = useRef(false)
  const pinned = useRef(false)
  const sectionTip = useRef<string | null>(null)
  const tipIndex = useRef(-1)
  const gestureId = useRef(0)
  const audio = useRef<AudioContext | null>(null)
  const mutedRef = useRef(false)
  mutedRef.current = muted
  const alignRef = useRef(align)
  const focusRestore = useRef(false)

  const play = useCallback((name: Gesture) => setGesture({ name, id: ++gestureId.current }), [])

  // Short synthesized chime. One shared AudioContext; browsers cap how many can exist.
  const chirp = useCallback((f1 = 520, f2 = 880) => {
    if (mutedRef.current) return
    try {
      const Ctx = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
      if (!Ctx) return
      const ctx = (audio.current ??= new Ctx())
      if (ctx.state === 'suspended') ctx.resume().catch(() => {})
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(f1, ctx.currentTime)
      osc.frequency.exponentialRampToValueAtTime(f2, ctx.currentTime + 0.12)
      gain.gain.setValueAtTime(0.08, ctx.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.22)
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start()
      osc.stop(ctx.currentTime + 0.22)
    } catch {
      // Autoplay policy can block audio; stay silent.
    }
  }, [])

  // Saved preferences, dock position, one greeting per session.
  useEffect(() => {
    setHidden(localStorage.getItem(HIDDEN_KEY) === 'true')
    setMuted(localStorage.getItem(MUTED_KEY) === 'true')
    const start = { x: window.innerWidth - BOX_W - 32, y: window.innerHeight - BOX_H - 36 }
    pos.current = { ...start }
    waypoint.current = { ...start }
    setReady(true)

    let closeTimer: ReturnType<typeof setTimeout> | undefined
    const closeGreeting = () => {
      if (!pinned.current) setBubbleOpen(false)
    }
    // The robot can load after the visitor has scrolled on. Then the greeting would open over the content, so skip it.
    const atTop = window.scrollY < window.innerHeight / 2
    if (atTop && !sessionStorage.getItem(GREETED_KEY) && localStorage.getItem(HIDDEN_KEY) !== 'true') {
      sessionStorage.setItem(GREETED_KEY, '1')
      setMessage(greeting())
      setBubbleOpen(true)
      play('Wave')
      closeTimer = setTimeout(closeGreeting, 8000)
      // Once the visitor scrolls, the greeting would cover the project buttons.
      window.addEventListener('scroll', closeGreeting, { once: true, passive: true })
    }

    const onMute = (e: Event) => {
      const detail = (e as CustomEvent<{ muted: boolean }>).detail
      setMuted(typeof detail?.muted === 'boolean' ? detail.muted : localStorage.getItem(MUTED_KEY) === 'true')
    }
    const onVisibility = () => setDocVisible(!document.hidden)
    const onWorld = (e: Event) => setWorldRunning((e as CustomEvent<boolean>).detail)
    window.addEventListener(RUNNING_EVENT, onWorld)
    window.addEventListener('cyberbot-mute-toggle', onMute)
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      clearTimeout(closeTimer)
      window.removeEventListener('scroll', closeGreeting)
      window.removeEventListener('cyberbot-mute-toggle', onMute)
      window.removeEventListener(RUNNING_EVENT, onWorld)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [play])

  // Section-aware line for the next time the bubble opens. Re-observed on every route.
  useEffect(() => {
    sectionTip.current = null
    const sections = Object.keys(SECTION_TIPS)
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)
    if (sections.length === 0) return
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) sectionTip.current = SECTION_TIPS[entry.target.id] ?? null
        }
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    sections.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [pathname])

  // Pointer tracking and dragging.
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      mouse.current = { x: e.clientX, y: e.clientY }
      const d = drag.current
      if (!d) return
      if (!d.moved && Math.hypot(e.clientX - d.x0, e.clientY - d.y0) > 4) d.moved = true
      if (d.moved) {
        pos.current = {
          x: Math.max(16, Math.min(window.innerWidth - BOX_W - 16, e.clientX - d.dx)),
          y: Math.max(64, Math.min(window.innerHeight - BOX_H - 16, e.clientY - d.dy)),
        }
      }
    }
    const onUp = () => {
      const d = drag.current
      if (!d) return
      drag.current = null
      if (d.moved) {
        suppressClick.current = true
        chirp(440, 660)
      }
    }
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
    }
  }, [chirp])

  // Movement loop: writes the transform directly; React state only changes when the bubble side flips.
  useEffect(() => {
    if (!ready || hidden) return
    const active: MotionMode = reduceMotion ? 'dock' : mode
    let lastWaypoint = performance.now()
    let frame = 0
    let written = { x: NaN, y: NaN }

    const tick = (now: number) => {
      const w = window.innerWidth
      const h = window.innerHeight
      const minX = 16
      const maxX = w - BOX_W - 16
      const minY = 80
      const maxY = h - BOX_H - 16
      const p = pos.current

      if (!drag.current?.moved) {
        let tx = p.x
        let ty = p.y
        let ease = 0.08
        if (active === 'dock') {
          tx = w - BOX_W - 32
          ty = h - BOX_H - 36
          if (reduceMotion) ease = 1
        } else if (active === 'roam' && !hovered) {
          if (now - lastWaypoint > 5000) {
            waypoint.current = { x: minX + Math.random() * (maxX - minX), y: minY + Math.random() * (maxY - minY) }
            lastWaypoint = now
          }
          tx = waypoint.current.x
          ty = waypoint.current.y
          ease = 0.016
        } else if (active === 'follow' && !hovered) {
          tx = Math.max(minX, Math.min(maxX, mouse.current.x + 60))
          ty = Math.max(minY, Math.min(maxY, mouse.current.y - 120))
          ease = 0.04
        }
        // Snap once close, so a docked robot truly stops instead of creeping by sub-pixels forever.
        p.x = Math.abs(tx - p.x) < 0.5 ? tx : p.x + (tx - p.x) * ease
        p.y = Math.abs(ty - p.y) < 0.5 ? ty : p.y + (ty - p.y) * ease
      }

      pointer.current = {
        x: (mouse.current.x - (p.x + BOX_W / 2)) / (w / 2),
        y: (mouse.current.y - (p.y + BOX_H / 3)) / (h / 2),
      }

      const nextAlign = p.x > w - 360 ? 'left' : p.x < 320 ? 'right' : 'center'
      if (nextAlign !== alignRef.current) {
        alignRef.current = nextAlign
        setAlign(nextAlign)
      }

      if (containerRef.current && (p.x !== written.x || p.y !== written.y)) {
        written = { x: p.x, y: p.y }
        containerRef.current.style.transform = `translate3d(${p.x}px, ${p.y}px, 0)`
      }
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [ready, hidden, mode, hovered, reduceMotion])

  const closeBubble = useCallback(() => {
    setBubbleOpen(false)
    if (document.getElementById(BUBBLE_ID)?.contains(document.activeElement)) robotBtnRef.current?.focus()
  }, [])

  // Esc closes the bubble from anywhere.
  useEffect(() => {
    if (!bubbleOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeBubble()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [bubbleOpen, closeBubble])

  // Keep keyboard focus in a sensible place when hiding / showing.
  useEffect(() => {
    if (!focusRestore.current) return
    focusRestore.current = false
    ;(hidden ? restoreBtnRef : robotBtnRef).current?.focus()
  }, [hidden])

  const onRobotClick = () => {
    if (suppressClick.current) {
      suppressClick.current = false
      return
    }
    pinned.current = true
    if (bubbleOpen) {
      setBubbleOpen(false)
      return
    }
    setMessage(sectionTip.current ?? greeting())
    setBubbleOpen(true)
    play('Wave')
    chirp(600, 1000)
    trackEvent('cyberbot_interact', { action: 'open' })
  }

  const nextTip = () => {
    pinned.current = true
    tipIndex.current = (tipIndex.current + 1) % TIPS.length
    setMessage(TIPS[tipIndex.current])
    // Every fifth tip is a little dance.
    play((tipIndex.current + 1) % 5 === 0 ? 'Dance' : TIP_GESTURES[tipIndex.current % TIP_GESTURES.length])
    chirp(520, 980)
    trackEvent('cyberbot_interact', { action: 'next_tip', line_index: tipIndex.current })
  }

  const hide = () => {
    focusRestore.current = true
    setBubbleOpen(false)
    setHidden(true)
    localStorage.setItem(HIDDEN_KEY, 'true')
    trackEvent('cyberbot_interact', { action: 'hide' })
  }

  const show = () => {
    focusRestore.current = true
    setHidden(false)
    localStorage.removeItem(HIDDEN_KEY)
    trackEvent('cyberbot_interact', { action: 'show' })
  }

  const toggleMute = () => {
    const next = !muted
    setMuted(next)
    mutedRef.current = next
    localStorage.setItem(MUTED_KEY, String(next))
    if (!next) chirp(600, 950)
  }

  if (!ready) return null

  if (hidden) {
    return (
      <button
        ref={restoreBtnRef}
        type="button"
        onClick={show}
        aria-label="Show robot guide"
        className={`no-print fixed bottom-5 right-5 z-40 inline-flex size-11 items-center justify-center rounded-full border border-primary/40 bg-popover/95 text-primary shadow-lg shadow-black/20 transition-colors hover:border-primary ${focusRing}`}
      >
        <Bot className="size-5" aria-hidden />
      </button>
    )
  }

  return (
    <div className="no-print pointer-events-none fixed inset-0 z-40">
      {/* Any touch or focus inside means the visitor is using it: stop the greeting from auto-closing. */}
      <div
        ref={containerRef}
        className="absolute left-0 top-0 will-change-transform"
        style={{ width: BOX_W, height: BOX_H }}
        onPointerDownCapture={() => (pinned.current = true)}
        onFocusCapture={() => (pinned.current = true)}
      >

        <button
          ref={robotBtnRef}
          type="button"
          aria-label="Robot guide"
          aria-expanded={bubbleOpen}
          aria-controls={BUBBLE_ID}
          onClick={onRobotClick}
          onPointerDown={(e) => {
            if (e.button !== 0) return
            drag.current = { dx: e.clientX - pos.current.x, dy: e.clientY - pos.current.y, x0: e.clientX, y0: e.clientY, moved: false }
          }}
          onPointerEnter={() => setHovered(true)}
          onPointerLeave={() => setHovered(false)}
          style={{ touchAction: 'none' }}
          className={`pointer-events-auto block size-full cursor-grab select-none rounded-[14px] transition-[filter] duration-300 active:cursor-grabbing ${
            hovered ? 'drop-shadow-[0_0_14px_var(--primary)]' : 'drop-shadow-[0_0_14px_rgba(0,0,0,0.35)]'
          } ${focusRing}`}
        >
          <Canvas
            camera={{ position: [0, 0, 3.2], fov: 45 }}
            dpr={[1, 1.5]}
            // Two moving 3D scenes at once are too much for many laptops: the robot holds still while
            // the home page scene is moving, unless it is talking or the visitor points at it.
            frameloop={!docVisible ? 'never' : worldRunning && !hovered && !bubbleOpen ? 'demand' : 'always'}
            gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
            // The button owns every pointer event; skip R3F's per-move raycast against skinned meshes.
            style={{ pointerEvents: 'none' }}
            aria-hidden
          >
            <ModelBoundary
              fallback={
                <CyberBotModel
                  isHovered={hovered}
                  isSpinning={false}
                  spinProgress={0}
                  mousePos={pointer.current}
                  mood={hovered ? 'happy' : 'normal'}
                />
              }
            >
              <Suspense fallback={null}>
                <RobotModel
                  gesture={gesture}
                  expression={hovered ? 'Surprised' : null}
                  pointer={pointer}
                  reducedMotion={reduceMotion}
                />
              </Suspense>
            </ModelBoundary>
          </Canvas>
        </button>

        <SpeechBubble message={message} visible={bubbleOpen} align={align} onDismiss={closeBubble}>
          <CompanionActions onPick={() => play('ThumbsUp')}>
            <li>
              <button type="button" onClick={nextTip} className={chipButton}>
                <Sparkles className="size-3.5" aria-hidden />
                Next tip
              </button>
            </li>
            <li>
              <button type="button" onClick={hide} className={chipButton}>
                <EyeOff className="size-3.5" aria-hidden />
                Hide robot
              </button>
            </li>
          </CompanionActions>
        </SpeechBubble>

        <div className="absolute -bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap">
          {!reduceMotion && (
            <button
              type="button"
              onClick={() => {
                setMode((m) => NEXT_MODE[m])
                chirp(550, 750)
              }}
              className={pillBtn}
            >
              <span className="sr-only">Movement mode: </span>
              <span className="size-1.5 rounded-full bg-primary" aria-hidden />
              {MODE_LABEL[mode]}
            </button>
          )}
          <button
            type="button"
            onClick={toggleMute}
            aria-pressed={muted}
            aria-label="Mute robot sounds"
            className={pillBtn}
          >
            {muted ? <VolumeX className="size-3.5" aria-hidden /> : <Volume2 className="size-3.5" aria-hidden />}
          </button>
        </div>
      </div>
    </div>
  )
}
