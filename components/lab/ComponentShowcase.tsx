'use client'

import { useState } from 'react'
import { Boxes, Code2, Gauge, Sparkles } from 'lucide-react'

import SplitText from '@/components/SplitText'
import { BentoCard, BentoGrid } from '@/components/ui/bento-grid'
import { Timeline } from '@/components/ui/timeline'
import { StarsBackground } from '@/components/animate-ui/components/backgrounds/stars'
import { TextEffect } from '@/components/ui/text-effect'
import ActionSearchBar, { type CommandItem } from '@/components/kokonutui/action-search-bar'
import { GithubIcon } from '@/components/ui/github'
import {
  CodeBlock,
  CodeBlockBody,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockFilename,
  CodeBlockFiles,
  CodeBlockHeader,
  CodeBlockItem,
} from '@/components/kibo-ui/code-block'
import { Hero1 } from '@/components/hero1'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'

function Demo({ source, title, children }: { source: string; title: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={`demo-${source}`} className="space-y-4 rounded-[10px] border border-border bg-card/50 p-6">
      <header className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 id={`demo-${source}`} className="text-lg font-semibold text-foreground">
          {title}
        </h2>
        <span className="font-mono text-xs text-muted-foreground">{source}</span>
      </header>
      {children}
    </section>
  )
}

const commandItems: CommandItem[] = [
  { id: 'work', label: 'View case studies', group: 'Pages', href: '/work' },
  { id: 'lab', label: 'Open the AI lab', group: 'Pages', href: '/lab' },
  { id: 'resume', label: 'Download resume', group: 'Actions', href: '/resume.pdf' },
]

const codeSample = [
  {
    language: 'tsx',
    filename: 'install.sh',
    code: 'npx shadcn@latest add @magicui/bento-grid\nnpx shadcn@latest add @react-bits/SplitText-TS-TW',
  },
]

export function ComponentShowcase() {
  const [open, setOpen] = useState(false)

  return (
    <TooltipProvider>
      <div className="space-y-8">
        <Demo source="@react-bits/SplitText-TS-TW" title="Split text">
          <SplitText text="Creative technologist" tag="h3" className="text-3xl font-bold text-foreground" trigger="view" />
        </Demo>

        <Demo source="@motion-primitives/text-effect" title="Text effect">
          <TextEffect per="word" preset="fade-in-blur" className="text-xl text-foreground">
            Edge ML, computer vision and motion design.
          </TextEffect>
        </Demo>

        <Demo source="@magicui/bento-grid" title="Bento grid">
          <BentoGrid className="auto-rows-[14rem] grid-cols-1 md:grid-cols-3">
            <BentoCard
              name="Projects"
              description="Case studies with live demos."
              Icon={Boxes}
              href="/work"
              cta="See work"
              className="md:col-span-2"
              background={<div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-transparent" />}
            />
            <BentoCard
              name="Performance"
              description="Core Web Vitals budget."
              Icon={Gauge}
              href="/performance"
              cta="See numbers"
              className="md:col-span-1"
              background={<div className="absolute inset-0 bg-gradient-to-br from-rose-500/20 to-transparent" />}
            />
          </BentoGrid>
        </Demo>

        <Demo source="@animate-ui/components-backgrounds-stars" title="Stars background">
          <StarsBackground className="relative flex h-56 items-center justify-center overflow-hidden rounded-lg">
            <p className="relative z-10 text-lg font-medium text-white">Move the pointer over the stars</p>
          </StarsBackground>
        </Demo>

        <Demo source="@aceternity/timeline" title="Timeline">
          <div className="overflow-hidden rounded-lg pt-6">
            <Timeline
              data={[
                { title: '2026', content: <p className="text-sm text-muted-foreground">Flagship portfolio v2.</p> },
                { title: '2025', content: <p className="text-sm text-muted-foreground">RoleRadar and FitTrack.</p> },
              ]}
            />
          </div>
        </Demo>

        <Demo source="@kokonutui/action-search-bar" title="Action search bar">
          <ActionSearchBar items={commandItems} label="Search the site" placeholder="Jump to…" />
        </Demo>

        <Demo source="@lucide-animated/github" title="Animated icon">
          <div className="flex items-center gap-3 text-foreground">
            <GithubIcon size={28} aria-hidden="true" />
            <span className="text-sm text-muted-foreground">Hover the icon</span>
          </div>
        </Demo>

        <Demo source="@kibo-ui/code-block" title="Code block">
          <CodeBlock data={codeSample} defaultValue={codeSample[0].language}>
            <CodeBlockHeader>
              <CodeBlockFiles>
                {(item) => (
                  <CodeBlockFilename key={item.language} value={item.language}>
                    {item.filename}
                  </CodeBlockFilename>
                )}
              </CodeBlockFiles>
              <CodeBlockCopyButton aria-label="Copy code" />
            </CodeBlockHeader>
            <CodeBlockBody>
              {(item) => (
                <CodeBlockItem key={item.language} value={item.language}>
                  <CodeBlockContent language="bash">{item.code}</CodeBlockContent>
                </CodeBlockItem>
              )}
            </CodeBlockBody>
          </CodeBlock>
        </Demo>

        <Demo source="shadcn/ui dialog + tooltip" title="Dialog and tooltip">
          <div className="flex gap-3">
            <Dialog open={open} onOpenChange={setOpen}>
              <DialogTrigger asChild>
                <Button>Open dialog</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>shadcn/ui dialog</DialogTitle>
                  <DialogDescription>Radix-based, keyboard and screen reader friendly.</DialogDescription>
                </DialogHeader>
              </DialogContent>
            </Dialog>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="outline" aria-label="About this demo">
                  <Sparkles className="h-4 w-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Tooltip from shadcn/ui</TooltipContent>
            </Tooltip>
          </div>
        </Demo>

        <Demo source="@shadcnblocks/hero1" title="Hero section">
          <Hero1
            className="py-8"
            badge={{ text: 'Open to roles', announcement: 'See the resume' }}
            heading="Durgesh Dutt Sinha"
            description="Edge ML and computer vision engineer."
            buttons={{ primary: { text: 'See work', url: '/work' }, secondary: { text: 'Resume', url: '/resume' } }}
            image={{ src: '/live-portfolio-screen.png', alt: 'Portfolio home page' }}
          />
        </Demo>

        <p className="flex items-center gap-2 text-xs text-muted-foreground">
          <Code2 className="h-4 w-4" aria-hidden="true" />
          Add more with <code>npx shadcn@latest add @registry/item</code>; registries are listed in components.json.
        </p>
      </div>
    </TooltipProvider>
  )
}
