import { CHANGELOG_DATA } from './changelog';

/**
 * Portfolio headline statistics rendered as public claims.
 *
 * Each value must be independently verifiable, because a reviewer can and will check it.
 * Verified against the live GitHub API and demo endpoints on 2026-12-19:
 *   - publicRepos: 14 — the account's `public_repos` field.
 *   - aiProjects: 7 — active public AI/ML/Agent repos (MarketMatch-AI,
 *     bank-churn-prediction-studio, CNN-STREAMLIT, jarvis-realtime-assistant,
 *     fitness-platform-architecture, trendsprout, antigravity-starforge-mcp);
 *     excludes rule-based RoleRadar, mini-redis, portfolio, profile, .github,
 *     and archived agy-forge.
 *   - verifiedDeployments: 10 — public live demos probed 2026-12-19:
 *     portfolio Pages, roleradar, trendsprout, jarvis-assistant, skillverse-3d,
 *     fitness-coach, cnn-fashion-classifier, marketmatch-ai, inamigos-foundation
 *     (private repo, public site), and bank-churn-prediction-studio (Streamlit).
 *   - releasesCount: derived from CHANGELOG_DATA so it cannot drift from the changelog page.
 */
export const STATS = {
  yearsCoding: 3,
  publicRepos: 14,
  aiProjects: 7,
  flagshipCaseStudies: 5,
  verifiedDeployments: 10,
  releasesCount: CHANGELOG_DATA.length,
};
