import { EDUCATION, CERTIFICATIONS, VOLUNTEERING } from '@/lib/data'
import { card, homeSection, Reveal, SectionHeading } from '@/components/redesign/ui'

const label = 'font-mono text-xs text-muted-foreground'

export default function EducationSection() {
  return (
    <section id="education" className={homeSection}>
      <SectionHeading large title="Education" />

      <Reveal className="grid gap-5 lg:grid-cols-2">
        {EDUCATION.map((edu) => (
          <div key={edu.degree} className={`${card} p-6 sm:p-7`}>
            <p className={label}>{edu.period}</p>
            <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-balance text-ink sm:text-2xl">{edu.degree}</h3>
            <p className="mt-1.5 text-body">{edu.institution}</p>
            <p className="mt-3 text-sm text-body">{edu.grade}</p>
          </div>
        ))}

        <div className={`${card} p-6 sm:p-7`}>
          <h3 className={label}>Certifications</h3>
          <ul className="mt-2 divide-y divide-border">
            {CERTIFICATIONS.map((cert) => (
              <li key={cert.name} className="py-3">
                <span className="font-semibold text-ink">{cert.name}</span>
                <span className="mt-0.5 block text-sm text-muted-foreground">{cert.issuer}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className={`${card} p-6 sm:p-7`}>
          <h3 className={label}>Volunteering</h3>
          {VOLUNTEERING.map((vol) => (
            <div key={vol.role} className="mt-3">
              <p className="font-semibold text-ink">{vol.role}</p>
              <p className="mt-0.5 text-sm text-muted-foreground">{vol.org}</p>
              <p className="mt-2 text-sm leading-relaxed text-body">{vol.description}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  )
}
