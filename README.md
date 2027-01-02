# Durgesh Dutt Sinha — Flagship AI & Full-Stack Digital Portfolio

[![Live Production](https://img.shields.io/badge/Live-durgesh--portfolio.pages.dev-F38020?style=for-the-badge&logo=cloudflarepages&logoColor=white)](https://durgesh-portfolio.pages.dev/)
[![Version](https://img.shields.io/badge/Version-2.1.0-purple?style=for-the-badge)](CHANGELOG.md)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=for-the-badge)](LICENSE)
[![Next.js](https://img.shields.io/badge/Next.js-15.5.29-black?style=for-the-badge&logo=next.js)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org)

> 🚀 **Live Production Deployment**: **[https://durgesh-portfolio.pages.dev](https://durgesh-portfolio.pages.dev/)**  

### Live project demos

| Project | Live demo |
| :--- | :--- |
| RoleRadar | [roleradar.durgeshdsinha.workers.dev](https://roleradar.durgeshdsinha.workers.dev) |
| TrendSprout | [trendsprout.durgeshdsinha.workers.dev](https://trendsprout.durgeshdsinha.workers.dev) |
| J.A.R.V.I.S. | [jarvis-assistant.durgeshdsinha.workers.dev](https://jarvis-assistant.durgeshdsinha.workers.dev/) |
| Skillverse 3D (`apps/skillverse`) | [skillverse-3d.durgeshdsinha.workers.dev](https://skillverse-3d.durgeshdsinha.workers.dev/) |
| AI Fitness Coach | [fitness-coach.durgeshdsinha.workers.dev](https://fitness-coach.durgeshdsinha.workers.dev/) |
| CNN Fashion Classifier | [cnn-fashion-classifier.durgeshdsinha.workers.dev](https://cnn-fashion-classifier.durgeshdsinha.workers.dev/) |
| MarketMatch-AI | [marketmatch-ai.durgeshdsinha.workers.dev](https://marketmatch-ai.durgeshdsinha.workers.dev/) |
| Bank Churn Prediction Studio | [Streamlit app](https://bank-churn-prediction-studio-mrl8whyxpnhkyfvfwmtqwq.streamlit.app/) |
> ⚡ Engineered for **Cloudflare Pages Anycast CDN** with sub-second global edge delivery, interactive WebGL shaders and fallbacks that need no WebGL.  
> 📖 **Deep Technical Case Study**: Read the 3D GPU optimization analysis in [docs/CASE_STUDY_3D_CYBERBOT.md](docs/CASE_STUDY_3D_CYBERBOT.md) for WebGL shader pipeline design, batched buffer geometries, and zero-idle battery savings.

A portfolio of AI, machine learning and full-stack web projects.

<p align="center">
  <img src="public/og-image.png" alt="Durgesh Dutt Sinha AI/ML Flagship Portfolio" width="100%" />
</p>

---

## 🏛️ System Architecture

The portfolio is structured as a decoupled, zero-persistence static export served over Cloudflare's global edge network with serverless functions for dynamic telemetry:

```
┌────────────────────────────────────────────────────────────────────────┐
│                          User Browser Session                          │
│                                                                        │
│   ┌─────────────────────┐   ┌──────────────────┐   ┌────────────────┐  │
│   │  Three.js Canvas    │   │ Next.js 15 SSG   │   │  AI Lab demos  │  │
│   │  (WebGL / Shaders)  │   │ (App Router HTML)│   │  (Browser only)│  │
│   └──────────┬──────────┘   └────────┬─────────┘   └────────┬───────┘  │
│              │                       │                      │          │
│              │        WebGLErrorBoundary Fallback           │          │
│              └───────────────────────┼──────────────────────┘          │
└──────────────────────────────────────┼─────────────────────────────────┘
                                       │ HTTPS Anycast
                                       ▼
┌────────────────────────────────────────────────────────────────────────┐
│                       Cloudflare Pages Edge CDN                        │
│                                                                        │
│   ┌─────────────────────────────┐    ┌─────────────────────────────┐   │
│   │   Static Pre-rendered HTML  │    │  Cloudflare Edge Functions  │   │
│   │   (20 Prerendered Pages)    │    │  (/functions/api/contact)   │   │
│   └─────────────────────────────┘    └──────────────┬──────────────┘   │
│                                                     │                  │
│                         Rate limiting            ▼                    │
│                                      ┌─────────────────────────────┐   │
│                                      │ Cloudflare KV Namespace     │   │
│                                      │ (RATE_LIMIT)                │   │
│                                      └─────────────────────────────┘   │
└────────────────────────────────────────────────────────────────────────┘
```

---

## 🌟 Flagship Projects & Case Studies

| Flagship Platform | Category | Primary Challenge Solved | Production Stack | Case Study |
| :--- | :--- | :--- | :--- | :--- |
| **RoleRadar** | Career Tech | Rule-based resume-to-role matching with skill gaps and ATS checks | Next.js 16, TypeScript, Tailwind, Drizzle ORM | [Deep Dive](app/work/[slug]/page.tsx) |
| **FitTrack** | Fitness App (prototype) | Fitness app demo and a tested rep counting library. No pose detection yet | Next.js 16, React 19, TypeScript | [Deep Dive](app/work/[slug]/page.tsx) |
| **MarketMatch AI** | Unsupervised ML | RFM customer segmentation, K-Means (K=5), GMM, and DBSCAN clustering with 3D Plotly projections | Python, Streamlit (stlite on Cloudflare Workers), Scikit-Learn, Plotly | [Deep Dive](app/work/[slug]/page.tsx) |
| **Jarvis Voice Assistant** | Voice AI | Voice assistant with Iron Man HUD visual feedback and owner-only Gemini Live voice | React 19, Web Speech API, Gemini Live, FastAPI (local only) | [Deep Dive](app/work/[slug]/page.tsx) |
| **Fashion-MNIST CNN Classifier** | Deep Learning / Computer Vision | Apparel image classifier (89.3% test accuracy on 10,000 test images) running in the browser via stlite | TensorFlow/Keras, vectorized NumPy, Streamlit, Cloudflare Workers | [Deep Dive](app/work/[slug]/page.tsx) |

---

## 🧭 Application Routes & Navigation

| Route | Description | Technical Highlights |
| :--- | :--- | :--- |
| **[`/`](app/page.tsx)** | Cinematic 3D Flagship Home | Scroll-driven Three.js scene, still pictures without WebGL, Command HUD (`Ctrl+K`) |
| **[`/resume`](app/resume/page.tsx)** | Official HTML Resume | ATS-optimized typography, print CSS, verified PDF download |
| **[`/recruiter`](app/recruiter/page.tsx)** | Recruiter Fast-Track Profile | 0 WebGL overhead, executive summary, verified metrics |
| **[`/lab`](app/lab/page.tsx)** | AI Lab | Browser demos: resume keyword match, rep counting animation, customer segments, tokenizer |
| **[`/github-health`](app/github-health/page.tsx)** | GitHub Repository Telemetry | Static ecosystem health snapshot (as of 2026-09-21), commit activity, CI status |
| **[`/changelog`](app/changelog/page.tsx)** | Public Engineering Changelog | Problem-Implementation-Result records across all versions |
| **[`/performance`](app/performance/page.tsx)** | Performance Telemetry Center | Core Web Vitals telemetry (LCP, CLS, INP) and frame budget metrics |
| **[`/privacy`](app/privacy/page.tsx)** | Privacy & Zero-Persistence Center | Local-only camera processing and zero server persistence disclosure |

---

## 🛠️ Tech Stack Breakdown

- **Core Framework**: [Next.js 15 (App Router)](https://nextjs.org) with static HTML pre-rendering (`output: "export"`).
- **Languages & Types**: [TypeScript 5](https://www.typescriptlang.org) under strict mode.
- **Typography**: Self-hosted [Google Fonts](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) (`next/font/google` with Inter & JetBrains Mono).
- **Styling & Design System**: [Tailwind CSS 3](https://tailwindcss.com), curated HSL tokens, glassmorphism, responsive OLED dark default.
- **3D Graphics & Visuals**: [Three.js](https://threejs.org), [@react-three/fiber](https://docs.pmnd.rs/react-three-fiber), [@react-three/drei](https://github.com/pmndrs/drei).
- **Animation & Motion**: [Framer Motion 12](https://www.framer.com/motion/) with `html.a11y-reduced-motion` instant-rendering suppressors.
- **Edge Functions**: [Cloudflare Pages Functions](https://developers.cloudflare.com/pages/functions/) with a KV-backed rate limiter for the contact form.
- **Testing & Quality**: Node.js native test runner, [Playwright](https://playwright.dev), [@axe-core/playwright](https://github.com/dequelabs/axe-core-npm); a weekly Lighthouse workflow checks the live site.

---

## 💻 Local Development & Setup

### Prerequisites
- **Node.js**: `>= 20.0.0` (verified on Node v20/v22/v24)
- **npm**: `>= 10.0.0`
- **Git**: Modern Git client

### Step-by-Step Installation

```bash
# 1. Clone repository
git clone https://github.com/OxDurgeshxO/durgesh-flagship-portfolio.git
cd durgesh-flagship-portfolio

# 2. Work from the default branch (there is no `v2` branch and no release tag on the remote)
git checkout main

# 3. Install dependencies
npm install

# 4. Configure local environment variables
cp .env.example .env.local

# 5. Start local development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

---

## 🔑 Environment Variables Specification

Configure the following variables in `.env.local` (local dev) or Cloudflare Pages Dashboard (production):

| Variable Name | Required | Default / Example | Purpose |
| :--- | :--- | :--- | :--- |
| `NEXT_PUBLIC_SITE_URL` | Yes | `https://durgesh-portfolio.pages.dev` | Canonical URL for sitemaps, open-graph metadata, and schema.org |
| `NEXT_PUBLIC_GITHUB_USERNAME` | Yes | `OxDurgeshxO` | Target GitHub user for public repository telemetry |
| `GITHUB_TOKEN` | No | `ghp_...` (optional) | Increases GitHub API rate limit from 60 to 5,000 req/hr |
| `CONTACT_TO_EMAIL` | No | `durgeshdsinha@gmail.com` | Destination address for contact API submissions |
| `RESEND_API_KEY` | For the contact form | `re_...` | Sends contact messages by email. Without it the form shows an error and offers email instead |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | No | `""` | Turns on the Cloudflare Turnstile spam check in the contact form. Set it together with `TURNSTILE_SECRET_KEY` |
| `TURNSTILE_SECRET_KEY` | No | `""` | Server key for the spam check. Set both or neither, then redeploy |
| `NEXT_PUBLIC_ANALYTICS_ID` | No | `portfolio` (optional) | Optional privacy-friendly analytics identifier |
| `NEXT_PUBLIC_PHONE` | No | `""` | Optional phone contact; left blank by default for privacy |

---

## ⚡ Development & Quality Commands

| Command | Action |
| :--- | :--- |
| `npm run dev` | Launches local development server on port 3000 with hot reloading |
| `npm run build` | Compiles TypeScript and exports 20 pre-rendered static pages to `out/` |
| `npm run start` / `npm run preview` | Serves production build locally using static HTTP server (`npx serve out -l 3000`) |
| `npm run lint` | Executes ESLint against all components, pages, and scripts |
| `npm run typecheck` | Runs strict TypeScript compiler check (`tsc --noEmit`) |
| `npm test` | Runs the unit tests |
| `npm run check:links` | Builds a route map from the exported HTML in `out/`, resolves every internal link and `#anchor` against it, and validates external URL syntax. Exits non-zero on any broken internal link, unmatched anchor, or missing `out/` |
| `npm run test:e2e` | Executes full Playwright end-to-end test suite across desktop and mobile |
| `npm run test:a11y` | Executes automated Axe-core WCAG 2.1 AA accessibility audits |
| `npm run verify` | Unified quality gate: runs `lint` -> `typecheck` -> `build` -> `test` sequentially |
| `npm run audit` | Fails when a production dependency has a high or critical advisory |

---

## 🧪 Automated Testing & Verification Layer

All of these run in CI on every pull request (`.github/workflows/portfolio-quality.yml`), except Lighthouse:

1. **Unit tests (`npm test`)**: assets, content rules, routes, and the contact handler run against fake email and storage services.
2. **Browser tests (`npm run test:e2e`)**: main user journeys on desktop and mobile Chrome.
3. **Accessibility (`npm run test:a11y`)**: axe checks on 11 pages. Axe cannot judge text on gradients, so check those by hand.
4. **Lighthouse**: a weekly run against the live site that fails if the median performance score is below 0.70.

See [docs/testing.md](docs/testing.md) for the complete verification architecture and the 13 verified keyboard/screen-reader interaction flows.

---

## 🚀 Cloudflare Pages Deployment Runbook

The application is deployed using Cloudflare Pages with Git integration on branch `main` (there is no `v2` branch on the remote):

- **Framework Preset**: `Next.js (Static Export)`
- **Build Command**: `npm run build`
- **Build Output Directory**: `out`
- **Node.js Version**: `>= 20.0.0`, declared in `package.json` (`engines.node`). No `NODE_VERSION` environment variable is configured anywhere in the repository.
- **KV Namespace Binding**: `RATE_LIMIT`, set in `wrangler.toml`. If the counter cannot run, the contact form refuses the message and offers email instead.
- **Security Headers**: Automatically served from `public/_headers` (enforcing strict CSP, HSTS, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`).

See [docs/deployment.md](docs/deployment.md) for step-by-step provisioning and zero-downtime rollback procedures.

---

## 📊 Performance Evidence & Benchmarks

Speed is checked by the weekly Lighthouse workflow. Its reports are attached to each run. The bundle size of every page is printed by `npm run build`.

---

## 🛡️ Truth, Integrity & Security Disclosure

- **Claims Integrity**: All stated metrics, project roles, and technical achievements are recorded in [docs/claims.md](docs/claims.md) with an explicit evidence status (`Grounded`, `Unverified`, or `NOT GROUNDED`).
- **Security Policy & Risk Acceptance**: Documented in [SECURITY.md](SECURITY.md).

---

## 📄 License

This repository and its contents are released under the [MIT License](LICENSE).  
Copyright © 2026 Durgesh Dutt Sinha.
