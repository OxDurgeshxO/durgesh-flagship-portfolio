import type { Metadata } from 'next'
import { ComponentsLab } from '@/components/lab/ComponentsLab'

export const metadata: Metadata = {
  title: 'Component Lab | Registry starter items',
  description: 'Internal demo page for shadcn registry components (threecn, shaderscn, eldoraui, paceui-gsap, ui-layouts, cult-ui, smoothui).',
  alternates: { canonical: '/lab/components' },
  robots: { index: false, follow: false },
}

export default function ComponentsLabPage() {
  return <ComponentsLab />
}
