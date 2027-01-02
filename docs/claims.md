# Public Claims Registry & Evidence Tracking

This registry records every externally verifiable public claim, metric, repository reference, and count rendered across the portfolio UI. Unverifiable or simulated claims are explicitly labelled.

| Claim ID | Category | Claim Value | Display Surface | Evidence / Source | Status |
|---|---|---|---|---|---|
| CLM-01 | Stat | 14 Public Repos | `AboutSection`, `ProofStrip` | GitHub API `users/OxDurgeshxO` `public_repos = 14` (verified 2026-12-19; 12 active non-fork public excluding fork + archived `agy-forge`) | Grounded |
| CLM-02 | Stat | 10 Verified Live Deployments | `AboutSection`, `ProofStrip` | Probed 2026-12-19: `durgesh-portfolio.pages.dev`, 8 Cloudflare Workers (`roleradar`, `trendsprout`, `jarvis-assistant`, `skillverse-3d`, `fitness-coach`, `cnn-fashion-classifier`, `marketmatch-ai`, `inamigos-foundation`), and Bank Churn Streamlit app (9 HTTP 200, Streamlit 303 redirect) | Grounded |
| CLM-03 | Stat | 3 Years Coding Experience | `AboutSection` | Developer biographical record | Grounded |
| CLM-04 | Stat | 7 AI/ML & Agent Projects | `AboutSection`, `ProofStrip` | Active public repos: `MarketMatch-AI`, `bank-churn-prediction-studio`, `CNN-STREAMLIT`, `jarvis-realtime-assistant`, `fitness-platform-architecture`, `trendsprout`, `antigravity-starforge-mcp` (excludes rule-based `RoleRadar`) | Grounded (corrected from previously claimed 10) |
| CLM-05 | Release | v2.0.0 Release | `app/changelog/page.tsx` | ~~Semantic version in `package.json` / git tag `v2.0.0`~~ | NOT GROUNDED / REMOVED as a release claim — `git ls-remote --tags origin` returns nothing, so no `v2.0.0` tag exists. The string `2.0.0` exists only as the `package.json` version and the CHANGELOG heading; there is no tagged release |
| CLM-06 | Performance | <0.01 CLS (0.002) | `app/changelog/page.tsx` | Reported local/synthetic profile | NOT GROUNDED as "measured" — no committed artifact captures CLS. The only measured build figures are shared First Load JS 87.6 kB, home First Load JS 177 kB and 20 static pages |
| CLM-07 | Model Metric | 89.3% Accuracy | `CNN-STREAMLIT` Case Study | `model.evaluate` on the 10,000 Fashion-MNIST test images, recorded as 0.8929 in the original training notebook | Grounded |
| CLM-08 | Repo | OxDurgeshxO/RoleRadar | `lib/github-health.ts` | https://github.com/OxDurgeshxO/RoleRadar | Grounded |
| CLM-09 | Repo | OxDurgeshxO/MarketMatch-AI | `lib/github-health.ts` | https://github.com/OxDurgeshxO/MarketMatch-AI | Grounded |
| CLM-10 | Repo | OxDurgeshxO/fitness-platform-architecture | `lib/github-health.ts` | https://github.com/OxDurgeshxO/fitness-platform-architecture | Grounded |
| CLM-11 | Repo | OxDurgeshxO/jarvis-realtime-assistant | `lib/github-health.ts` | https://github.com/OxDurgeshxO/jarvis-realtime-assistant | Grounded |
| CLM-12 | Repo | OxDurgeshxO/bank-churn-prediction-studio | `lib/github-health.ts` | https://github.com/OxDurgeshxO/bank-churn-prediction-studio | Grounded |
| CLM-13 | Repo | OxDurgeshxO/CNN-STREAMLIT | `lib/github-health.ts` | https://github.com/OxDurgeshxO/CNN-STREAMLIT | Grounded |
| CLM-14 | Repo | OxDurgeshxO/durgesh-flagship-portfolio | `lib/github-health.ts` | https://github.com/OxDurgeshxO/durgesh-flagship-portfolio | Grounded |
| CLM-15 | AI Lab | Saved K=5 segment results | `components/lab/MarketMatchDemo.tsx` | MarketMatch-AI `outputs/Cluster_Business_Summary.csv`, trained on synthetic data | Grounded |
| CLM-16 | AI Lab | ATS Keyword Match Rule Engine | `lib/lab/resume-score.ts` | Deterministic taxonomy matching | Demonstration (labelled) |
| CLM-17 | Model Metric | ~3.5 ms Inference Time | `CNN-STREAMLIT` Case Study | Measured 2026-12-19: slowest median of three runs (2.9, 3.4, 3.5 ms; highest p95 6.5 ms, slowest first call 25 ms), 700 `predict_fashion` calls each over 7 sample images, using the live `app.py` and `model_weights.npz` in Pyodide 314.0.3 / Chromium 153 on an Intel Core Ultra 5 226V. Model forward pass only; excludes app startup, image resizing and chart drawing | Grounded |
| CLM-18 | Model Metric | 0.870 test ROC-AUC, 87.05% accuracy | Hero, `bank-churn` Case Study | bank-churn-prediction-studio README, model results table: Gradient Boosting on 2,000 held-out customers; `python churn_analysis.py` reproduces it | Grounded |
| CLM-19 | Model Metric | 96.0% match to true groups (adjusted Rand 0.90) | `marketmatch-ai` Case Study | MarketMatch-AI README, K=5 on the synthetic data, which records the group each customer was generated from | Grounded |
| CLM-20 | Repo | MIT license and passing main branch checks on six project repos | `lib/github-health.ts` | GitHub API, checked 2027-01-02 | Grounded |

---

**Audit note (2026-09-22):** Every row was re-checked against repository artifacts and live account facts. `Grounded` now requires either a measured build output or a reference that verifiably exists in the committed source. Rows whose stated evidence could not be substantiated are marked `Unverified`, and rows contradicted by evidence are marked `NOT GROUNDED`; neither may be rendered in the UI as a verified claim.
