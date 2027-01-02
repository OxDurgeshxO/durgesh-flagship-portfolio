"use client"
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { EXPERIENCE } from '@/lib/data'
import { btnOutline, homeSection, Reveal, SectionHeading } from '@/components/redesign/ui'

export default function ExperienceSection() {
  return (
    <section id="experience" className={homeSection}>
      <SectionHeading large title="Experience" />

      <div className="relative pl-7 sm:pl-10">
        <span aria-hidden className="absolute inset-y-0 left-0 w-px bg-border" />
        {/* The signal runs down the line once. */}
        <motion.span
          aria-hidden
          className="absolute inset-y-0 left-0 w-px origin-top bg-primary"
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, ease: 'easeOut' }}
        />
        <ol className="space-y-10 md:space-y-14">
          {EXPERIENCE.map((exp) => (
            <li key={`${exp.company} ${exp.period}`} className="relative">
              <span aria-hidden className="absolute -left-[33px] top-2.5 size-[11px] rounded-full border-2 border-primary bg-[var(--bg-primary)] sm:-left-[45px]" />
              <Reveal className="grid gap-4 lg:grid-cols-[1fr_1.7fr] lg:gap-12">
                <div>
                  <h3 className="font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">{exp.role}</h3>
                  <p className="mt-1 font-medium text-primary">{exp.company}</p>
                  <p className="mt-3 font-mono text-xs text-muted-foreground">{exp.period}</p>
                  <p className="mt-1 font-mono text-xs text-muted-foreground">{exp.location}</p>
                </div>
                <div>
                  <ul className="space-y-3">
                    {exp.points.map((pt) => (
                      <li key={pt} className="flex gap-3 leading-relaxed text-body">
                        <span aria-hidden className="mt-3 h-px w-3 shrink-0 bg-border-strong" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                  {exp.link && (
                    <a href={exp.link} target="_blank" rel="noopener noreferrer" className={`${btnOutline} mt-5`}>
                      Open the website <ArrowUpRight aria-hidden className="size-4" />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  )}
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
