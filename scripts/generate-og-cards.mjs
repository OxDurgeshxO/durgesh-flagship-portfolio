// Renders the link-preview images (LinkedIn, X, Slack) as 2400x1260 PNGs.
// Run by hand after editing a card: node scripts/generate-og-cards.mjs
// Needs network for Google Fonts and the Playwright Chromium build.
// LinkedIn shows these about 465px wide, so keep copy short and type large.
// Copy must stay within content/projects/*.yaml (see do_not_claim).
import { mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import sharp from 'sharp';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OG_DIR = join(ROOT, 'public', 'images', 'og');
// Screenshots of the live products, taken 2026-12-19.
const asset = (name) =>
  `data:image/webp;base64,${readFileSync(join(ROOT, 'scripts', 'og-assets', `${name}.webp`)).toString('base64')}`;

// Deterministic noise, so re-running produces the same picture.
const seeded = (seed) => () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
const svg = (body, style = '') =>
  `<svg viewBox="0 0 1200 630" width="1200" height="630" style="position:absolute;inset:0;${style}">${body}</svg>`;

// The light rays from the site's hero.
function rays() {
  const rnd = seeded(11);
  const colors = ['#5eead4', '#7dd3fc', '#2dd4bf', '#e6fffb'];
  let out = '';
  for (let i = 0; i < 64; i++) {
    const x = -1500 + i * 66 + rnd() * 50;
    const w = 8 + rnd() * 48;
    out += `<polygon points="820,-90 ${x},900 ${x + w},900" fill="${colors[Math.floor(rnd() * 4)]}" opacity="${(0.25 + rnd() * 0.7).toFixed(2)}"/>`;
  }
  return svg(
    `<defs><filter id="b"><feGaussianBlur stdDeviation="5"/></filter>
     <linearGradient id="f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#08090c" stop-opacity="0"/><stop offset="1" stop-color="#08090c" stop-opacity=".85"/></linearGradient></defs>
     <g filter="url(#b)">${out}</g><rect width="1200" height="630" fill="url(#f)"/>`,
  );
}

// A squat seen from the side, with the knee angle FitTrack counts reps from.
function pose() {
  const j = { head: [905, 112], sh: [880, 212], el: [985, 262], wr: [1085, 232], hip: [770, 372], knee: [960, 410], ank: [888, 556], toe: [985, 562] };
  const bones = [['head', 'sh'], ['sh', 'el'], ['el', 'wr'], ['sh', 'hip'], ['hip', 'knee'], ['knee', 'ank'], ['ank', 'toe']];
  return svg(
    `<g stroke="#fff" stroke-width="13" stroke-linecap="round">${bones.map(([a, b]) => `<path d="M${j[a]} L${j[b]}"/>`).join('')}</g>
     <path d="M892,396 A70,70 0 0 0 929,473" fill="none" stroke="#ffd166" stroke-width="12" stroke-linecap="round"/>
     ${Object.entries(j).map(([k, [x, y]]) => `<circle cx="${x}" cy="${y}" r="${k === 'head' ? 40 : 19}" fill="${k === 'knee' ? '#ffd166' : '#fff'}" stroke="#a3173f" stroke-width="7"/>`).join('')}`,
  );
}

// Five customer segments, as produced by K-Means with K=5.
function clusters() {
  const rnd = seeded(29);
  const gauss = () => (rnd() + rnd() + rnd() + rnd() - 2) * 1.15;
  const groups = [[775, 165, '#ffd166'], [945, 130, '#5eead4'], [1070, 300, '#ff8fab'], [870, 355, '#7dd3fc'], [1010, 505, '#ffffff']];
  return svg(
    groups.map(([cx, cy, c]) =>
      Array.from({ length: 62 }, () => `<circle cx="${(cx + gauss() * 78).toFixed(1)}" cy="${(cy + gauss() * 66).toFixed(1)}" r="${(5 + rnd() * 6).toFixed(1)}" fill="${c}" opacity=".88"/>`).join('')).join(''),
  );
}

// A T-shirt on the 28x28 grid Fashion-MNIST uses.
function garment() {
  const rnd = seeded(5);
  const s = 18;
  let out = '';
  for (let y = 0; y < 28; y++) {
    for (let x = 0; x < 28; x++) {
      const dx = Math.abs(x - 13.5);
      const neck = y < 5 && dx < 4 - (y - 2) * 0.7;
      const body = y >= 3 && y <= 25 && dx < 7.2;
      const sleeve = y >= 3 && y <= 12 && dx >= 7 && dx < 8.5 + (y - 3) * 0.75 && y < 17 - (dx - 7) * 0.75;
      const on = (body || sleeve) && !neck;
      const v = on ? 0.58 + rnd() * 0.42 - (dx > 5.5 && body ? 0.16 : 0) : 0.07;
      out += `<rect x="${640 + x * s}" y="${63 + y * s}" width="${s - 2}" height="${s - 2}" fill="#fff" opacity="${v.toFixed(2)}"/>`;
    }
  }
  return svg(out);
}

const shot = (name, style) => `<img src="${asset(name)}" style="position:absolute;${style}">`;

const CARDS = [
  {
    file: join(ROOT, 'public', 'og-image.png'),
    title: 'Durgesh<br>Dutt Sinha', line: 'AI/ML engineer building useful AI&nbsp;products', foot: 'durgesh-portfolio.pages.dev',
    bg: '#08090c', ink: '#f2f5f7', art: rays(), size: 152, width: 1060,
  },
  {
    slug: 'resume', title: 'Resume', line: 'One page, with live demos',
    bg: '#5eead4', ink: '#04211b',
    art: shot('resume', 'width:1180px;left:590px;top:84px;border-radius:14px;box-shadow:0 24px 70px rgba(4,33,27,.35)'),
  },
  {
    slug: 'roleradar', title: 'RoleRadar', line: 'See which roles your resume fits, and what is missing',
    bg: '#3d4fe0', ink: '#ffffff',
    art: shot('roleradar', 'width:545px;left:615px;top:42px;border-radius:24px;box-shadow:0 24px 70px rgba(10,14,70,.45)'),
  },
  {
    slug: 'jarvis-realtime-assistant', title: 'J.A.R.V.I.S.', line: 'A voice assistant that listens, answers and talks&nbsp;back',
    bg: '#071327', ink: '#eafcff',
    art: shot('jarvis', 'width:760px;left:540px;top:-65px;-webkit-mask:radial-gradient(circle,#000 55%,transparent 69%)'),
  },
  {
    slug: 'fittrack', title: 'FitTrack', line: 'Counts reps from your webcam by tracking joint&nbsp;angles',
    bg: '#a3173f', ink: '#ffffff', art: pose(),
  },
  {
    slug: 'marketmatch-ai', title: 'MarketMatch', size: 84, line: 'Groups shoppers into segments you can market to',
    bg: '#3b1c5a', ink: '#ffffff', art: clusters(),
  },
  {
    slug: 'cnn-streamlit', title: 'Fashion classifier', line: 'Names clothes in photos with a neural&nbsp;network',
    bg: '#14532d', ink: '#ffffff', art: garment(),
  },
];

const html = (c) => `<!doctype html><html lang="en"><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;700&display=block" rel="stylesheet">
<style>*{margin:0;box-sizing:border-box}body{width:1200px;height:630px;overflow:hidden;position:relative;background:${c.bg};color:${c.ink};font-family:'Space Grotesk'}
main{position:absolute;inset:58px 64px 52px;display:flex;flex-direction:column;width:${c.width ?? 500}px}
h1{font-size:${c.size ?? 92}px;line-height:.96;letter-spacing:-.045em;font-weight:700;margin-left:-.04em}
p{font-size:42px;line-height:1.18;letter-spacing:-.015em;font-weight:500;margin-top:28px;text-wrap:balance}
footer{margin-top:auto;font-size:30px;font-weight:500}</style>
${c.art}<main><h1>${c.title}</h1><p>${c.line}</p><footer>${c.foot ?? 'Durgesh Dutt Sinha'}</footer></main></html>`;

mkdirSync(OG_DIR, { recursive: true });
const browser = await chromium.launch();
try {
  await Promise.all(CARDS.map(async (card) => {
    const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 2 });
    await page.setContent(html(card), { waitUntil: 'networkidle' });
    const fontReady = await page.evaluate(() => document.fonts.ready.then(() => [...document.fonts].some((f) => f.status === 'loaded')));
    if (!fontReady) throw new Error('Space Grotesk did not load; refusing to render with a fallback font');
    const file = card.file ?? join(OG_DIR, `${card.slug}.png`);
    const { size } = await sharp(await page.screenshot()).png({ palette: true, quality: 92, effort: 7 }).toFile(file);
    console.log(`${file} ${(size / 1024).toFixed(0)} KB`);
  }));
} finally {
  await browser.close();
}
