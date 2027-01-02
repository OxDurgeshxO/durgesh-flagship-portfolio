/** A real screenshot of the project's live demo, 960x600. One file per case study slug in public/images/projects. */
export default function ProjectShot({ slug, title, eager = false, className = '' }: { slug: string; title: string; eager?: boolean; className?: string }) {
  return (
    <img
      src={`/images/projects/${slug === 'fitness-platform' ? 'fittrack' : slug}.webp`}
      alt={`Screenshot of the ${title} demo`}
      width={960}
      height={600}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      className={`h-auto w-full rounded-[10px] border border-border ${className}`}
    />
  )
}
