/**
 * A picture of a 3D scene, for everyone who does not get the moving one (motion switched off, lite visuals, no graphics card)
 * and until the canvas is ready. The top layer gives it the active theme's hue. Parent needs `relative isolate`.
 */
export default function WorldStill({ scene, eager = false }: { scene: 'signal' | 'output'; eager?: boolean }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-20 overflow-hidden transition-opacity duration-700 world-on:opacity-0 print:hidden">
      <picture>
        <source media="(max-aspect-ratio: 1/1)" srcSet={`/images/world/${scene}-tall.webp`} />
        <img src={`/images/world/${scene}-wide.webp`} alt="" decoding="async" loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : 'auto'} className="size-full object-cover" />
      </picture>
      <div className="absolute inset-0 bg-primary mix-blend-hue" />
    </div>
  )
}
