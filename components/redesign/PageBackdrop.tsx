/**
 * Shared backdrop for every non-home route: the hero's light rays as static CSS
 * (no WebGL, so ATS/print routes stay light), a faint grid and a vignette.
 * Colours come from the active theme tokens. Parent needs `relative isolate`.
 */
export default function PageBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[var(--bg-primary)] print:hidden">
      {/* Rays fanning down from the top centre */}
      <div className="absolute inset-x-0 -top-1/4 h-[85vh] bg-[repeating-conic-gradient(from_160deg_at_50%_0%,rgb(var(--gradient-start-rgb)/0.10)_0deg,transparent_4deg,transparent_9deg,rgb(var(--gradient-end-rgb)/0.07)_12deg,transparent_16deg)] [mask-image:radial-gradient(ellipse_60%_75%_at_50%_0%,black,transparent_75%)]" />
      {/* Bloom */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_45%_at_50%_-10%,rgb(var(--gradient-start-rgb)/0.22),transparent_70%),radial-gradient(ellipse_35%_30%_at_85%_5%,rgb(var(--gradient-end-rgb)/0.12),transparent_70%)]" />
      {/* Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgb(var(--ink-rgb)/0.035)_1px,transparent_1px),linear-gradient(90deg,rgb(var(--ink-rgb)/0.035)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_80%_60%_at_50%_0%,black,transparent_80%)]" />
      {/* Fade to page colour at the bottom */}
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[var(--bg-primary)] to-transparent" />
    </div>
  )
}
