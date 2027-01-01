import type { Metadata } from 'next'
import { fetchGitHubRepos, GitHubRepo } from '@/lib/github'
import Navbar from '@/components/sections/Navbar'
import HeroV2 from '@/components/redesign/HeroV2'
import { PortfolioShell } from '@/components/PortfolioShell'
import ProofStrip from '@/components/sections/ProofStrip'
import AboutSection from '@/components/sections/AboutSection'
import ExperienceSection from '@/components/sections/ExperienceSection'
import EducationSection from '@/components/sections/EducationSection'
import FeaturedProjectsSection from '@/components/sections/FeaturedProjectsSection'
import ProjectsSection from '@/components/sections/ProjectsSection'
import ContactSection from '@/components/sections/ContactSection'
import Footer from '@/components/sections/Footer'
import ProjectTour from '@/components/redesign/ProjectTour'
import { SignalLine } from '@/components/redesign/ui'
import WorldStage from '@/components/world/WorldStage'

export const metadata: Metadata = {
  alternates: {
    canonical: '/',
  },
}

const GROUND = 'relative z-10 bg-[var(--bg-primary)]'

export default async function Home() {
  let repos: GitHubRepo[] = []

  try {
    repos = await fetchGitHubRepos()
  } catch {
    console.warn('GitHub API unavailable - using fallback data')
  }

  return (
    <PortfolioShell>
      {/* Skip link now lives in app/layout.tsx so every route gets one. */}
      <main id="main-content" className="relative min-h-screen overflow-x-clip">
        {/* One fixed 3D canvas. Transparent parts of the page show it, the solid ground covers it. */}
        <WorldStage />
        <Navbar />
        <HeroV2 />
        <div data-world-view data-world-stops="bottom:0.24" className="relative z-10 flex flex-col justify-end world:min-h-[170svh]">
          <ProofStrip />
        </div>

        <div id="projects" className="relative z-10">
          <ProjectTour />
          <div className={GROUND}>
            <FeaturedProjectsSection />
          </div>
        </div>

        <div className={GROUND}>
          <SignalLine />
          <ProjectsSection repos={repos} />
          <SignalLine />
          <AboutSection />
          <SignalLine />
          <ExperienceSection />
          <SignalLine />
          <EducationSection />
        </div>

        <ContactSection />
        <Footer />
      </main>
    </PortfolioShell>
  )
}
