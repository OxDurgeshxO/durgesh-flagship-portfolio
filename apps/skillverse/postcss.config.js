// Skillverse uses no PostCSS plugins. This file stops Vite from loading the
// portfolio root postcss.config.js (Tailwind), which breaks standalone builds
// such as Cloudflare Pages with root directory apps/skillverse.
export default { plugins: {} };
