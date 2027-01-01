import * as THREE from 'three'
import { World, type Palette, type Project, type Tier } from './world'
import type { PerformanceMode } from '@/lib/performance'

export interface MountOptions {
  canvas: HTMLCanvasElement
  tier: Tier
  palette: Palette
  projects: Project[]
  headline: string[]
  displayFont: string
  monoFont: string
  /** Every scene has been drawn once, so the canvas can fade in without stutter later. */
  onReady: () => void
  /** True while frames are being drawn, so other canvases can rest. */
  onRunning: (running: boolean) => void
  /** Which project faces the camera, -1 when none does. */
  onActive: (index: number) => void
  /** 3D cannot run or is too slow here: show the still page. */
  onGiveUp: (reason: string) => void
}

/** null means: show the still page. The visitor's own "Play 3D" skips the connection check. */
export function pickTier(mode: PerformanceMode, chosen: boolean): Tier | null {
  const nav = navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string }; deviceMemory?: number }
  // "3g" is not a reason to stop: Chrome reports it for many ordinary connections.
  if (!chosen && (nav.connection?.saveData || /2g/.test(nav.connection?.effectiveType ?? ''))) return null
  const probe = document.createElement('canvas').getContext('webgl2', { failIfMajorPerformanceCaveat: true })
  if (!probe) return null
  // Some browsers accept the flag above and still draw 3D on the processor, which makes scrolling crawl.
  const info = probe.getExtension('WEBGL_debug_renderer_info')
  const gpu = String(probe.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : probe.RENDERER))
  probe.getExtension('WEBGL_lose_context')?.loseContext()
  if (/swiftshader|llvmpipe|softpipe|software|basic render/i.test(gpu)) return null
  const weak = matchMedia('(pointer: coarse)').matches || (nav.deviceMemory ?? 8) < 4 || navigator.hardwareConcurrency < 4
  return mode === 'balanced' || weak ? 'mid' : 'high'
}

/**
 * The page's own sections place the camera. An element with data-world-stops="top:0.38" says:
 * when my top reaches the top of the window, the camera is at 0.38. "bottom" means its bottom edge meets the
 * bottom of the window, "enter" means its top edge appears there. Between two stops the camera moves evenly.
 * Elements with data-world-view are the ones that let the canvas show through.
 */
function readPage() {
  const vh = innerHeight
  const box = (el: Element) => { const r = el.getBoundingClientRect(); return { top: r.top + scrollY, bottom: r.bottom + scrollY } }
  const max = document.documentElement.scrollHeight - vh
  const stops = [...document.querySelectorAll<HTMLElement>('[data-world-stops]')].flatMap((el) => {
    const { top, bottom } = box(el)
    return el.dataset.worldStops!.split(' ').map((stop) => {
      const [edge, p] = stop.split(':')
      return { y: Math.min(max, edge === 'top' ? top : edge === 'bottom' ? bottom - vh : top - vh), p: Number(p) }
    })
  }).sort((a, b) => a.y - b.y || a.p - b.p)
  const views = [...document.querySelectorAll('[data-world-view]')].map(box).filter((v) => v.bottom > v.top)
  return { stops, views }
}

function progressAt(stops: { y: number; p: number }[], y: number) {
  const next = stops.findIndex((s) => s.y > y)
  if (next === 0) return stops[0].p
  if (next < 0) return stops.at(-1)?.p ?? 0
  const a = stops[next - 1], b = stops[next]
  return a.p + ((b.p - a.p) * (y - a.y)) / (b.y - a.y)
}

const SLOW_FRAME_MS = 28 // under about 36 frames per second
const SLOW_LIMIT_MS = 3000
const MIN_RATIO = 0.75
/** One point inside each scene: drawing them up front compiles their shaders before the visitor arrives. */
const WARM_UP = [0.2, 0.5, 0.9, 0]

export function mountWorld(o: MountOptions): () => void {
  let renderer: THREE.WebGLRenderer
  try {
    renderer = new THREE.WebGLRenderer({ canvas: o.canvas, antialias: false, stencil: false, depth: false, powerPreference: 'high-performance' })
  } catch {
    o.onGiveUp('no-webgl')
    return () => {}
  }

  let ratio = Math.min(devicePixelRatio, o.tier === 'high' ? 1.5 : 1.25)
  renderer.setPixelRatio(ratio)
  const size = () => ({ width: innerWidth, height: o.canvas.clientHeight || innerHeight })
  const world = new World({
    renderer, tier: o.tier, palette: o.palette, headline: o.headline, projects: o.projects,
    displayFont: o.displayFont, monoFont: o.monoFont, ...size(),
    makeCanvas: (w, h) => Object.assign(document.createElement('canvas'), { width: w, height: h }),
  })
  const resize = () => {
    const s = size()
    renderer.setSize(s.width, s.height, false)
    world.resize(s.width, s.height)
  }
  resize()

  const pointer = { x: 0, y: 0, tx: 0, ty: 0 }
  const onMove = (e: PointerEvent) => {
    pointer.tx = (e.clientX / innerWidth) * 2 - 1
    pointer.ty = 1 - (e.clientY / innerHeight) * 2
  }
  if (o.tier === 'high') addEventListener('pointermove', onMove, { passive: true })

  let page = readPage()
  const layout = new ResizeObserver(() => { page = readPage() })
  layout.observe(document.body)
  let p = progressAt(page.stops, scrollY), active = -2
  let frame = 0, last = 0, warm = 0, slowMs = 0, grace = 1500, running: boolean | null = null, dead = false
  const setRunning = (next: boolean) => { if (next !== running) o.onRunning((running = next)) }

  const tick = (now: number) => {
    frame = requestAnimationFrame(tick)
    const ms = last ? now - last : 16
    last = now
    const target = progressAt(page.stops, scrollY)
    // Nothing is drawn while ordinary sections cover the canvas.
    if (!page.views.some((v) => v.top < scrollY + innerHeight && v.bottom > scrollY)) { setRunning(false); p = target; return }
    setRunning(true)
    const facing = world.activeProject(target)
    if (facing !== active) o.onActive((active = facing))

    if (warm < WARM_UP.length) {
      world.update(WARM_UP[warm++], now / 1000)
      world.render(0)
      if (warm === WARM_UP.length) o.onReady()
      return
    }

    const dt = Math.min(ms, 100) / 1000
    // The page scrolls natively; only the camera is smoothed.
    p += (target - p) * (1 - Math.exp(-dt * 7))
    pointer.x += (pointer.tx - pointer.x) * Math.min(1, dt * 4)
    pointer.y += (pointer.ty - pointer.y) * Math.min(1, dt * 4)
    world.update(p, now / 1000, pointer)
    world.render(dt)

    // Governor, in seconds so very slow devices get help quickly: lower the resolution, then give up.
    if (grace > 0) { grace -= ms; return }
    slowMs = ms > SLOW_FRAME_MS ? slowMs + ms : Math.max(0, slowMs - ms)
    if (slowMs < SLOW_LIMIT_MS) return
    slowMs = 0
    grace = 500
    if (ratio <= MIN_RATIO) { destroy(); o.onGiveUp('too-slow'); return }
    ratio = ms > 80 ? MIN_RATIO : Math.max(MIN_RATIO, ratio - 0.35)
    renderer.setPixelRatio(ratio)
    resize()
  }
  frame = requestAnimationFrame(tick)

  // Time spent in a hidden tab is not a slow frame.
  const onVisible = () => { last = 0; slowMs = 0; grace = 500 }
  document.addEventListener('visibilitychange', onVisible)
  const onLost = (e: Event) => { e.preventDefault(); destroy(); o.onGiveUp('context-lost') }
  o.canvas.addEventListener('webglcontextlost', onLost)
  // Phones change height when the address bar hides. Only react to a new width there.
  let lastW = innerWidth
  const onResize = () => {
    page = readPage()
    if (matchMedia('(pointer: coarse)').matches && innerWidth === lastW) return
    lastW = innerWidth
    resize()
  }
  addEventListener('resize', onResize)

  function destroy() {
    if (dead) return
    dead = true
    cancelAnimationFrame(frame)
    layout.disconnect()
    removeEventListener('pointermove', onMove)
    removeEventListener('resize', onResize)
    document.removeEventListener('visibilitychange', onVisible)
    o.canvas.removeEventListener('webglcontextlost', onLost)
    setRunning(false)
    world.dispose()
    renderer.dispose()
  }
  return destroy
}
