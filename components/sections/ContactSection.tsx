"use client"

import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, BriefcaseBusiness, Check, Coffee, Copy, Cpu, Handshake, Send } from 'lucide-react'
import { OWNER } from '@/lib/data'
import { copyToClipboard } from '@/lib/clipboard'
import WorldStill from '@/components/world/WorldStill'
import { btnOutline, btnPrimary, field, focusRing, pageWidth, pill, SectionHeading } from '@/components/redesign/ui'

// Spam check. Off until this key is set at build time, together with TURNSTILE_SECRET_KEY on the server.
const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || ''
const TURNSTILE_SCRIPT = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
// Longer than the server's own two 10-second limits, so its answer normally arrives first.
const SEND_TIMEOUT_MS = 25_000

type Turnstile = {
  render: (el: HTMLElement, options: Record<string, unknown>) => string
  reset: (id: string) => void
  remove: (id: string) => void
}
declare global {
  interface Window {
    turnstile?: Turnstile
  }
}

const SUBJECT_OPTIONS = [
  '💼 Job Opportunity',
  '🤝 Project Collaboration',
  '🤖 AI / ML Architecture',
  '☕ Casual Tech Chat',
]

// The full option text, emoji included, still goes into the email subject. Only the button shows an icon instead.
const SUBJECT_ICONS = [BriefcaseBusiness, Handshake, Cpu, Coffee]

const input = `${field} w-full rounded-[10px] px-4 py-3`
const inputLabel = 'mb-1.5 block text-xs font-medium text-body'

export default function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', subject: SUBJECT_OPTIONS[0], message: '' })
  const [gotcha, setGotcha] = useState('')
  const [copied, setCopied] = useState(false)
  const [draftCopied, setDraftCopied] = useState(false)
  const [status, setStatus] = useState<'idle' | 'sent'>('idle')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [turnstileToken, setTurnstileToken] = useState('')
  const [formTouched, setFormTouched] = useState(false)
  const turnstileBox = useRef<HTMLDivElement>(null)
  const turnstileId = useRef<string | null>(null)

  // Load the check only once someone starts the form, so other visitors never contact it.
  useEffect(() => {
    if (!TURNSTILE_SITE_KEY || !formTouched || status === 'sent') return
    const mount = () => {
      if (!window.turnstile || !turnstileBox.current || turnstileId.current) return
      turnstileId.current = window.turnstile.render(turnstileBox.current, {
        sitekey: TURNSTILE_SITE_KEY,
        theme: 'dark',
        callback: setTurnstileToken,
        'expired-callback': () => setTurnstileToken(''),
        'error-callback': () => setTurnstileToken(''),
      })
    }
    let script = document.querySelector<HTMLScriptElement>(`script[src="${TURNSTILE_SCRIPT}"]`)
    if (!script) {
      script = document.createElement('script')
      script.src = TURNSTILE_SCRIPT
      script.async = true
      document.head.appendChild(script)
    }
    script.addEventListener('load', mount)
    mount()
    return () => {
      script.removeEventListener('load', mount)
      if (turnstileId.current) window.turnstile?.remove(turnstileId.current)
      turnstileId.current = null
      setTurnstileToken('')
    }
  }, [formTouched, status])

  const handleCopyEmail = async () => {
    const ok = await copyToClipboard(OWNER.email)
    if (ok) {
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    }
  }

  const handleCopyDraft = async () => {
    const draftText = `To: ${OWNER.email}\nSubject: [${form.subject}] Message from ${form.name || 'Anonymous'}\nFrom: ${form.name || 'Anonymous'} <${form.email || 'not provided'}>\n\nMessage:\n${form.message || '(No message content)'}`
    const ok = await copyToClipboard(draftText)
    if (ok) {
      setDraftCopied(true)
      setTimeout(() => setDraftCopied(false), 3000)
    }
  }

  const handleMailtoFallback = () => {
    const mailtoUrl = `mailto:${OWNER.email}?subject=${encodeURIComponent(
      `[${form.subject}] Message from ${form.name}`
    )}&body=${encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nTopic: ${form.subject}\n\nMessage:\n${form.message}`
    )}`
    window.location.href = mailtoUrl
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        signal: AbortSignal.timeout(SEND_TIMEOUT_MS),
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          subject: form.subject,
          message: form.message,
          _gotcha: gotcha,
          turnstileToken,
        }),
      })
      let data: any = null
      try {
        data = await res.json()
      } catch {
        // Non-JSON response
      }

      if (!res.ok) {
        throw new Error(
          data?.error || `Unable to deliver message (HTTP ${res.status}). Please use the email client button below.`
        )
      }
      setStatus('sent')
    } catch (err: any) {
      // fetch() throws a TypeError ("Failed to fetch") when there is no connection.
      setError(
        err instanceof TypeError
          ? 'Your message was not sent, because this device seems to be offline. Your text is still here, so please try again.'
          : err.name === 'TimeoutError'
            ? 'There was no answer, so your message may not have been sent. Your text is still here. Please try again, or email me directly.'
            : err.message || 'Your message was not sent. Please try again, or email me directly.'
      )
    } finally {
      setLoading(false)
      // Tokens are single-use, so a retry needs a new one.
      if (turnstileId.current) window.turnstile?.reset(turnstileId.current)
      setTurnstileToken('')
    }
  }

  return (
    <section id="contact" className="relative z-10">
      {/* The globe has this part to itself: beside the text on wide windows, below it on tall ones. */}
      <div data-world-view data-world-stops="enter:0.86 top:1" className="relative isolate flex min-h-[78svh] overflow-hidden landscape:items-center">
        <WorldStill scene="output" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,rgb(var(--canvas-rgb)),transparent_16%,transparent_80%,rgb(var(--canvas-rgb)))]" />
        <div className={`${pageWidth} pt-20`}>
          <div className="landscape:max-w-[52%]">
            <SectionHeading
              large
              kicker="Open to AI/ML internships"
              title="Get in touch"
              sub="Have an internship, a project or a question? Email me or use the form."
            />
          </div>
        </div>
      </div>

      <div className="bg-[var(--bg-primary)]">
        <div className={`${pageWidth} grid items-start gap-10 pb-20 md:pb-28 lg:grid-cols-[1fr_1.1fr] lg:gap-16`}>
          <dl className="divide-y divide-border rounded-[14px] border border-border bg-card px-5 sm:px-6">
            <div className="grid grid-cols-[1fr_auto] items-center gap-x-4 py-4">
              <dt className="font-mono text-xs text-muted-foreground">Email</dt>
              <dd className="mt-1 break-all text-sm font-semibold text-ink sm:text-base">{OWNER.email}</dd>
              <dd className="col-start-2 row-span-2 row-start-1">
                <button type="button" onClick={handleCopyEmail} className={`${btnOutline} h-9 px-3 text-xs`}>
                  {copied ? <Check aria-hidden className="size-3.5" /> : <Copy aria-hidden className="size-3.5" />}
                  {copied ? 'Copied!' : 'Copy'}
                </button>
              </dd>
            </div>
            <div className="py-4">
              <dt className="font-mono text-xs text-muted-foreground">Location</dt>
              <dd className="mt-1 font-semibold text-ink">{OWNER.location}</dd>
              <dd className="mt-1 text-sm text-body">Timezone: IST (UTC+5:30) • Open to Remote & Hybrid</dd>
            </div>
            <div className="py-4">
              <dt className="font-mono text-xs text-muted-foreground">Profiles</dt>
              <dd className="mt-1.5 flex gap-6">
                {[['LinkedIn', OWNER.linkedin], ['GitHub', OWNER.github]].map(([name, href]) => (
                  <a key={name} href={href} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-1 rounded py-1 font-semibold text-ink transition-colors hover:text-primary ${focusRing}`}>
                    {name} <ArrowUpRight aria-hidden className="size-4" />
                  </a>
                ))}
              </dd>
            </div>
          </dl>

          <form
            onSubmit={handleSubmit}
            onFocus={() => setFormTouched(true)}
            className="space-y-5 rounded-[14px] border border-border bg-card p-5 sm:p-8"
          >
            {status === 'sent' ? (
              <div role="status" aria-live="polite" className="py-12 text-center">
                <Check aria-hidden className="mx-auto mb-4 size-10 text-primary" />
                <h3 className="mb-2 font-display text-2xl font-bold tracking-tight text-ink">Message sent</h3>
                <p className="mx-auto mb-5 max-w-md text-sm text-body">
                  Thank you. I read every message and will reply by email.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <button type="button" onClick={handleCopyDraft} className={btnPrimary}>
                    <Copy aria-hidden className="size-4" />
                    {draftCopied ? 'Copied!' : 'Copy a backup'}
                  </button>
                  <button type="button" onClick={() => setStatus('idle')} className={btnOutline}>
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              <>
                {/* Subject Selector */}
                <div>
                  <span id="contact-subject-label" className={inputLabel}>What would you like to discuss?</span>
                  <div role="group" aria-labelledby="contact-subject-label" className="flex flex-wrap gap-2">
                    {SUBJECT_OPTIONS.map((sub, i) => {
                      const Icon = SUBJECT_ICONS[i]
                      return (
                        <button
                          key={sub}
                          type="button"
                          onClick={() => setForm({ ...form, subject: sub })}
                          aria-pressed={form.subject === sub}
                          className={`${pill(form.subject === sub)} inline-flex items-center gap-1.5`}
                        >
                          <Icon aria-hidden className="size-3.5" />
                          {sub.slice(sub.indexOf(' ') + 1)}
                        </button>
                      )
                    })}
                  </div>
                </div>

                {/* Name & Email Row */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className={inputLabel}>Your Name</label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="e.g. Alex Morgan"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className={input}
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className={inputLabel}>Your Email</label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="alex@company.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className={input}
                    />
                  </div>
                </div>

                {/* Honeypot hidden input for spam bots */}
                <input
                  type="text"
                  name="_gotcha"
                  tabIndex={-1}
                  aria-hidden="true"
                  autoComplete="off"
                  value={gotcha}
                  onChange={(e) => setGotcha(e.target.value)}
                  style={{ display: 'none', position: 'absolute', left: '-9999px' }}
                />

                {/* Message Box */}
                <div>
                  <label htmlFor="contact-message" className={inputLabel}>Message</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    placeholder="Tell me about your project, team, or ideas..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className={`${input} block resize-none`}
                  />
                </div>

                {error && (
                  <div role="alert" aria-live="assertive" className="flex flex-col gap-2 rounded-[10px] border border-[var(--accent-critical-border)] p-3 text-sm text-[var(--accent-critical)]">
                    <p>{error}</p>
                    <button type="button" onClick={handleMailtoFallback} className={`self-start rounded font-semibold text-ink underline hover:text-primary ${focusRing}`}>
                      Email me instead
                    </button>
                  </div>
                )}

                {TURNSTILE_SITE_KEY && <div ref={turnstileBox} className="min-h-[65px]" />}

                {/* Dual Submit Buttons */}
                <div className="flex flex-col gap-3 pt-1 sm:flex-row">
                  <button type="submit" disabled={loading || (TURNSTILE_SITE_KEY !== '' && !turnstileToken)} className={`${btnPrimary} h-12 sm:flex-1 disabled:opacity-50`}>
                    {loading ? 'Sending...' : 'Send Message'}
                    <Send aria-hidden className="size-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyDraft}
                    className={`${btnOutline} h-12`}
                    title="Copy your message, to paste into an email or LinkedIn"
                  >
                    <Copy aria-hidden className="size-4" />
                    {draftCopied ? 'Draft Copied!' : 'Copy text'}
                  </button>
                </div>
              </>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}
