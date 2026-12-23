# Security Policy

## Reporting a Vulnerability

If you discover a potential security vulnerability within this repository, please do not open a public issue. Instead, please disclose it responsibly:

- **Security Contact**: [durgeshdsinha@gmail.com](mailto:durgeshdsinha@gmail.com)
- **Response Target**: Within 48 hours

Please include a comprehensive summary of the vulnerability, reproduction steps, and any proof-of-concept code.

---

## Architectural Security Principles

This portfolio adheres strictly to defense-in-depth principles:

1. **Zero Client Secrets**:
   - No private API keys or access tokens are bundled or exposed in client JavaScript.
   - All external dispatch mechanisms (such as email delivery via Resend) operate exclusively through serverless Edge API routes.

2. **Ephemeral Edge Processing & Zero State Retention**:
   - The interactive AI Lab runs all mathematical and heuristic routines (joint-angle kinematics, ATS NLP token scoring, K-Means PCA clustering) client-side or in ephemeral Edge memory.
   - User inputs (resumes, video camera frames, cluster datasets) are never written to disk, stored in persistent databases, or used for model retraining.

3. **Privacy by Design**:
   - The site never asks for the camera or microphone, and `public/_headers` blocks both.

4. **Input Sanitization & Rate Limiting**:
   - Payloads to `/api/contact` are checked for size, length and type.
   - A KV-backed limiter allows about 5 requests per minute per IP address. If the counter cannot run, the request is refused.
   - Optional Cloudflare Turnstile check, on when `TURNSTILE_SECRET_KEY` and `NEXT_PUBLIC_TURNSTILE_SITE_KEY` are set.
   - Honeypot field traps are active and protect the contact form against automated abuse.

5. **Supply Chain & Dependency Hardening**:
   - Dependencies are tracked with exact lockfiles (`package-lock.json`).
   - GitHub Actions CI executes automated dependency reviews and CodeQL static application security testing (SAST).

---

## Dependency Advisories

No advisories are currently accepted. `npm run audit` fails CI on any high or critical advisory in a production dependency.
