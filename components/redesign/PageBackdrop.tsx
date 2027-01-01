/**
 * Shared backdrop for every non-home route: near-black with one soft light from the top left, like the home scene's.
 * Static CSS, so ATS/print routes stay light. Parent needs `relative isolate`.
 */
export default function PageBackdrop() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 bg-[var(--bg-primary)] bg-[radial-gradient(ellipse_60%_70%_at_-5%_-10%,rgb(var(--primary-rgb)/0.13),transparent_70%)] print:hidden"
    />
  )
}
