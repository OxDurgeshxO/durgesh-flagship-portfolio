import { Blocks, Bot, BrainCircuit, ChartColumn, Cloud, CodeXml, Zap } from 'lucide-react'
import { EDUCATION, CERTIFICATIONS, VOLUNTEERING } from '@/lib/data'
import { card, chip, homeSection, Reveal, SectionHeading } from '@/components/redesign/ui'

const PILLARS = [
  { label: 'Autonomous AI Agents', Icon: Bot },
  { label: 'Deep Learning & CNNs', Icon: BrainCircuit },
  { label: 'System Architecture', Icon: Blocks },
  { label: 'Prompt Engineering & LLMs', Icon: Zap },
  { label: 'Cloud ML Pipelines (AWS)', Icon: Cloud },
  { label: 'Advanced Predictive Analytics', Icon: ChartColumn },
  { label: 'Distributed Systems', Icon: CodeXml },
]

const label = 'font-mono text-xs text-muted-foreground'

export default function EducationSection() {
  const mca = EDUCATION[0] // Master's Degree
  const bca = EDUCATION[1] // Bachelor's Degree

  return (
    <section id="education" className={homeSection}>
      <SectionHeading
        large
        kicker="Academic Pedigree & Credentials"
        title="Education & Academic Specialization"
        sub="Formal graduate and undergraduate computer science education combining rigorous Artificial Intelligence theory with production engineering."
      />

      {/* Master of Computer Applications (AIML) */}
      <Reveal className={`${card} grid gap-8 p-6 sm:p-8 lg:grid-cols-[1.5fr_1fr] lg:gap-14 lg:p-10`}>
        <div>
          <p className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs">
            <span className="text-primary">Current Graduate Degree • Active In Progress</span>
            <span className="text-muted-foreground">{mca.period}</span>
          </p>
          <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-balance text-ink sm:text-3xl">{mca.degree}</h3>
          <p className="mt-2 text-body">{mca.institution} • School of Computer Studies</p>
          <p className="mt-5 max-w-[62ch] text-pretty leading-relaxed text-body">
            Specialized Master&apos;s curriculum focused on engineering scalable AI systems, neural network modeling, and enterprise distributed computing. Applied coursework directly supports research and deployment of autonomous agent pipelines and deep learning web applications.
          </p>
        </div>
        <div>
          <h4 className={label}>Core Graduate Specialization Pillars</h4>
          <ul className="mt-2 divide-y divide-border">
            {PILLARS.map(({ label: name, Icon }) => (
              <li key={name} className="flex items-center gap-3 py-2.5 text-sm text-ink">
                <Icon aria-hidden className="size-4 text-primary" /> {name}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      <Reveal className="mt-5 grid gap-5 lg:grid-cols-3">
        {/* Bachelor of Computer Applications */}
        <div className={`${card} flex flex-col p-6 sm:p-7`}>
          <p className={`${label} flex flex-wrap justify-between gap-2`}>
            <span>Undergraduate Degree</span>
            <span>{bca.period}</span>
          </p>
          <h4 className="mt-3 font-display text-xl font-bold tracking-tight text-ink">{bca.degree}</h4>
          <p className="mt-1 text-sm text-body">{bca.institution}</p>
          <p className="mt-4 text-sm leading-relaxed text-body">
            Comprehensive undergraduate foundation in computer science principles, object-oriented design, algorithmic complexity, relational database management, and full-stack software development.
          </p>
          <ul aria-label="Subjects" className="mt-auto flex flex-wrap gap-2 pt-6">
            {['Data Structures', 'Algorithms', 'Full-Stack Dev', 'Python', 'TypeScript', 'SQL'].map((t) => (
              <li key={t} className={chip}>{t}</li>
            ))}
          </ul>
        </div>

        <div className={`${card} p-6 sm:p-7`}>
          <h4 className={label}>Industry Cloud &amp; ML Credentials</h4>
          <ul className="mt-2 divide-y divide-border">
            {CERTIFICATIONS.map((cert) => (
              <li key={cert.name} className="py-3.5">
                <h5 className="font-semibold text-ink">{cert.name}</h5>
                <p className="mt-0.5 text-sm text-muted-foreground">{cert.issuer}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className={`${card} p-6 sm:p-7`}>
          <h4 className={label}>Leadership &amp; Volunteering</h4>
          {VOLUNTEERING.map((vol) => (
            <div key={vol.role} className="mt-5">
              <div className="font-display text-xl font-bold tracking-tight text-ink">{vol.role}</div>
              <div className="mt-1 text-sm text-primary">{vol.org}</div>
              <p className="mt-4 text-sm leading-relaxed text-body">{vol.description}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  )
}
