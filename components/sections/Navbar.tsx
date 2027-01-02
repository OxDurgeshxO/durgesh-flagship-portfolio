"use client"
import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { OWNER } from '@/lib/data'
import { Accessibility, Activity, ArrowUpRight, Briefcase, FileText, FlaskConical, Menu, Search, X } from 'lucide-react'
import ThemeControl from '@/components/ThemeControl'
import { focusRing, iconBtn } from '@/components/redesign/styles'

const NAV_LINKS = ['Projects', 'About', 'Experience', 'Education', 'Contact']
const PAGE_LINKS = [
  { href: '/lab', label: 'AI Lab', title: 'Interactive AI Engineering Lab', Icon: FlaskConical },
  { href: '/recruiter', label: 'For recruiters', title: 'One page for recruiters', Icon: Briefcase },
  { href: '/resume', label: 'Résumé', title: 'Résumé', Icon: FileText },
]
const barLink = `rounded-lg px-2.5 py-1.5 text-sm transition-colors ${focusRing}`
const menuLink = `flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm text-body ${focusRing}`

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  // The accessibility panel is part of the home page shell, so only the home page menu offers it.
  const isHome = usePathname() === '/'
  const barRef = useRef<HTMLDivElement>(null)
  const menuButton = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      // Section scroll spy
      const sections = NAV_LINKS.map((link) => link.toLowerCase())
      let current = ''
      for (const id of sections) {
        const el = document.getElementById(id)
        if (el) {
          const rect = el.getBoundingClientRect()
          if (rect.top <= 200 && rect.bottom >= 200) {
            current = id
            break
          }
        }
      }
      setActiveSection(current)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        menuButton.current?.focus()
      }
    }
    const handleOutside = (e: PointerEvent) => {
      if (!barRef.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('keydown', handleKeyDown)
    document.addEventListener('pointerdown', handleOutside)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('pointerdown', handleOutside)
    }
  }, [open])

  const triggerPalette = () => {
    window.dispatchEvent(new CustomEvent('open-command-palette'))
  }

  const openAccessibility = () => {
    setOpen(false)
    menuButton.current?.focus() // the panel gives focus back to this button when it closes
    window.dispatchEvent(new CustomEvent('open-accessibility-panel'))
  }

  return (
    <nav aria-label="Main" className="fixed inset-x-0 top-0 z-50 px-2 pt-2 sm:px-4 sm:pt-3 print:hidden">
      <div ref={barRef} className={`mx-auto max-w-[82rem] rounded-[14px] border border-border ${open ? 'bg-canvas' : 'bg-canvas/95'}`}>
        <div className="flex items-center justify-between gap-4 px-3 py-2 sm:px-4">
          <Link href="/" className={`flex items-center gap-1 rounded font-mono text-lg font-bold tracking-tight text-ink ${focusRing}`}>
            DDS
            <span aria-hidden className="size-1.5 rounded-full bg-primary" />
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden items-center gap-1 xl:flex">
            {NAV_LINKS.map((name) => {
              const isActive = activeSection === name.toLowerCase()
              return (
                <a
                  key={name}
                  // Absolute path + hash, not a bare `#section`. The Navbar also renders on
                  // /404.html and the error page, where a bare hash has no matching id and
                  // clicking a nav item did nothing. `/#section` resolves from any route.
                  href={`/#${name.toLowerCase()}`}
                  aria-current={isActive ? 'location' : undefined}
                  className={`${barLink} ${isActive ? 'text-primary' : 'text-body hover:text-ink'}`}
                >
                  {name}
                </a>
              )
            })}
            <span aria-hidden className="mx-2 h-4 w-px bg-border-strong" />
            {PAGE_LINKS.map(({ href, label, title }) => (
              <Link key={href} href={href} title={title} className={`${barLink} text-body hover:text-ink`}>
                {label}
              </Link>
            ))}
            <a href={OWNER.github} target="_blank" rel="noopener noreferrer" className={`${barLink} text-body hover:text-ink`}>
              GitHub
            </a>
          </div>

          <div className="hidden items-center gap-2 xl:flex">
            <button
              type="button"
              onClick={triggerPalette}
              className={`inline-flex h-8 items-center gap-2 rounded-lg border border-border px-2.5 text-xs text-body transition-colors hover:border-border-strong hover:text-ink ${focusRing}`}
              title="Open Command Palette (Ctrl+K / Cmd+K)"
              aria-label="Search Command Palette"
            >
              <Search aria-hidden className="size-3.5" />
              Search
              <kbd className="font-mono text-[10px] text-muted-foreground">Ctrl+K</kbd>
            </button>
            <ThemeControl />
          </div>

          {/* Mobile Header Controls */}
          <div className="flex items-center gap-2 xl:hidden">
            <button type="button" onClick={triggerPalette} aria-label="Open search command palette" className={iconBtn}>
              <Search aria-hidden className="size-4" />
            </button>
            <ThemeControl />
            <button
              ref={menuButton}
              type="button"
              onClick={() => setOpen(!open)}
              aria-label="Toggle navigation menu"
              aria-expanded={open}
              aria-controls={open ? 'mobile-nav-menu' : undefined}
              className={iconBtn}
            >
              {open ? <X aria-hidden className="size-4" /> : <Menu aria-hidden className="size-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Menu */}
        {open && (
          <div id="mobile-nav-menu" className="max-h-[calc(100svh-5rem)] overflow-y-auto border-t border-border px-3 pb-3 pt-2 xl:hidden">
            {NAV_LINKS.map((name) => {
              const isActive = activeSection === name.toLowerCase()
              return (
                <a
                  key={name}
                  href={`/#${name.toLowerCase()}`}
                  onClick={() => setOpen(false)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`block rounded-lg px-3 py-2.5 font-display text-xl font-bold tracking-tight ${isActive ? 'text-primary' : 'text-ink'} ${focusRing}`}
                >
                  {name}
                </a>
              )
            })}
            <div className="mt-2 grid grid-cols-2 border-t border-border pt-2">
              {[...PAGE_LINKS, { href: '/github-health', label: 'Code Health', Icon: Activity }].map(({ href, label, Icon }) => (
                <Link key={href} href={href} onClick={() => setOpen(false)} className={menuLink}>
                  <Icon aria-hidden className="size-4 text-primary" />
                  {label}
                </Link>
              ))}
              {[['GitHub', OWNER.github], ['LinkedIn', OWNER.linkedin]].map(([name, href]) => (
                <a key={name} href={href} target="_blank" rel="noopener noreferrer" className={menuLink}>
                  <ArrowUpRight aria-hidden className="size-4 text-primary" />
                  {name}
                </a>
              ))}
              {isHome && (
                <button type="button" onClick={openAccessibility} className={menuLink}>
                  <Accessibility aria-hidden className="size-4 text-primary" />
                  Accessibility
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
