"use client"
import { STATS } from '@/lib/stats';
import { OWNER } from '@/lib/data'
import { motion } from 'framer-motion'

export default function AboutSection() {
  const stats = [
    { label: 'Public Repos', value: STATS.publicRepos },
    { label: 'Live Deployments', value: STATS.verifiedDeployments },
    { label: 'Years Coding', value: STATS.yearsCoding },
    { label: 'AI Projects', value: STATS.aiProjects },
  ]

  return (
    <section id="about" className="section-padding max-w-7xl mx-auto">
      <div className="mx-auto max-w-4xl">
        {/* Info */}
        <motion.div initial={{ x: 25 }} whileInView={{ x:0 }}
          viewport={{ once:true }} transition={{ duration:0.7 }}>
          <p className="mb-4 inline-block rounded-full border border-primary/40 bg-primary/10 px-3.5 py-1 text-sm font-medium text-primary">Open to opportunities</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-2 text-ink">About <span className="gradient-text">Me</span></h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[var(--space-cyan,#79dce8)] via-[var(--gradient-start)] to-[var(--gradient-end)] rounded mb-6" />
          <p className="text-body leading-relaxed mb-6">
            I am an AIML Engineer and Full-Stack Architect completing my Master of Computer Applications (AIML) at Sri Balaji University, Pune. As an AI Program Fellow at UNLOX® and Be10x AI Cohort Member, I build autonomous agents, computer vision projects and resilient full-stack platforms with failover architecture.
          </p>
          <div className="flex flex-wrap gap-3 mb-8">
            {['🤖 AI Engineering', '⚡ Prompt Engineering', '🏗️ System Architecture', '☁️ AWS ML', '💻 Full-Stack Dev'].map(tag => (
              <span key={tag} className="glass px-3.5 py-1 rounded-full text-xs sm:text-sm text-ink border border-[var(--space-cyan,#79dce8)]/25 hover:border-[var(--space-cyan,#79dce8)]/60 transition-colors shadow-sm">{tag}</span>
            ))}
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {stats.map(s => (
              <div key={s.label} className="glass rounded-xl p-4 text-center border border-[var(--space-cyan,#79dce8)]/20 hover:border-[var(--space-cyan,#79dce8)]/40 transition-colors shadow-lg shadow-black/20">
                <div className="text-2xl font-bold gradient-text">{s.value}</div>
                <div className="text-muted-foreground text-xs mt-1">{s.label}</div>
              </div>
            ))}
          </div>
          <div className="flex gap-4">
            <a href={OWNER.linkedin} target="_blank" rel="noopener noreferrer"
              className="flex-1 text-center py-3 bg-[#0A66C2] text-white rounded-xl text-sm font-semibold hover:bg-[#004182] transition-all shadow-md">
              LinkedIn ↗
            </a>
            <a href={OWNER.github} target="_blank" rel="noopener noreferrer"
              className="flex-1 text-center py-3 glass border border-[var(--space-cyan,#79dce8)]/40 text-[var(--space-cyan,#79dce8)] rounded-xl text-sm font-semibold hover:bg-[var(--space-cyan,#79dce8)]/10 transition-all shadow-md">
              GitHub ↗
            </a>
            <a href={`mailto:${OWNER.email}`}
              className="flex-1 text-center py-3 glass border border-border text-body rounded-xl text-sm font-semibold hover:bg-white/5 transition-all shadow-md">
              Email ↗
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
