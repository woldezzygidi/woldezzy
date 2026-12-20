// Open Graph cards (1200x630) for every page and journal post.
// Run locally: node scripts/og.mjs   (uses Playwright; not part of the Cloudflare build)
// Output: public/images/og/<name>.jpg and public/images/og/posts/<slug>.jpg
import { createRequire } from 'node:module';
// Playwright is a local tool only: resolve it from the project or a global install (NODE_PATH).
const { chromium } = createRequire(import.meta.url)('playwright');
import { readFileSync, mkdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const mime = (f) => (f.endsWith('.png') ? 'image/png' : 'image/jpeg');
// Images go in as data URIs: a page set with setContent cannot load file:// images.
const img = (f) => `data:${mime(f)};base64,` + readFileSync(resolve(root, 'public/images', f)).toString('base64');
const font = 'file://' + resolve(root, 'public/fonts/inter-tight.woff2');
const fontItalic = 'file://' + resolve(root, 'public/fonts/inter-tight-italic.woff2');
const avatar = img('../brand/avatar-96.png');

const PAGES = [
  { name: 'home', photo: 'home-office-portrait-960.jpg', pos: '8% 50%', kicker: 'woldezzy.xyz',
    title: "'Wole <em>Oduwole</em>", sub: 'SEO and GEO strategist. Twelve years helping brands get found on Google and in AI search.', big: true },
  { name: 'about', photo: 'hero-suit-768.jpg', pos: '50% 30%', kicker: 'About',
    title: 'Twelve years in <em>organic search.</em>', sub: 'From Lagos agencies to clients across the UK and EMEA. The work, the results and the person behind them.' },
  { name: 'hire', photo: 'elevatech-notes-960.jpg', pos: '80% 0%', kicker: 'Hire me',
    title: 'Hire an SEO and <em>growth lead.</em>', sub: 'Full-time, contract, interim or fractional. West Midlands, and remote across the UK.' },
  { name: 'services', photo: 'wole-oduwole-portrait-1200.jpg', pos: '62% 40%', kicker: 'Services',
    title: 'SEO and GEO that <em>compounds.</em>', sub: 'Technical SEO, content strategy, AI search visibility and growth advisory.' },
  { name: 'work', photo: '../../og-src/rooftop-team.jpg', pos: '45% 55%', kicker: 'Work',
    title: 'Selected work and <em>results.</em>', sub: 'Brands, numbers and the engagements behind them, across the UK, Africa and EMEA.' },
  { name: 'research', photo: 'hero-lagos-office-768.jpg', pos: '45% 50%', kicker: 'Research paper',
    title: 'Technology in the UK <em>FMCG supply chain.</em>', sub: 'Independent research by \u2019Wole Oduwole, published with an ORCID record.' },
  { name: 'journal', photo: 'elevatech-hall-1600.jpg', pos: '50% 50%', kicker: 'Journal',
    title: 'Notes on search, growth and <em>building.</em>', sub: 'SEO, GEO, analytics and founder lessons, written from the work.' },
  { name: 'contact', photo: 'hero-early-office-768.jpg', pos: '55% 35%', kicker: 'Contact',
    title: 'Let\u2019s <em>talk.</em>', sub: 'Projects, roles and speaking. I reply within one working day.' },
  { name: 'west-midlands', photo: 'digital-training-1600.jpg', pos: '70% 40%', kicker: 'West Midlands, England',
    title: 'SEO specialist in the <em>West Midlands.</em>', sub: 'Birmingham, Coventry, Wolverhampton and beyond. Clear prices and a free quote.' },
];

const css = `
@font-face { font-family: IT; src: url(${font}) format('woff2'); font-weight: 100 900; }
@font-face { font-family: IT; src: url(${fontItalic}) format('woff2'); font-weight: 100 900; font-style: italic; }
* { margin: 0; padding: 0; box-sizing: border-box; }
html, body { width: 1200px; height: 630px; background: #0A0908; color: #F5F0E6; font-family: IT, system-ui, sans-serif; overflow: hidden; }
.card { position: relative; width: 1200px; height: 630px; }
.photo { position: absolute; top: 0; right: 0; width: 470px; height: 630px; overflow: hidden; }
.photo img { width: 100%; height: 100%; object-fit: cover; display: block; filter: saturate(.92) contrast(1.03); }
.photo::after { content: ''; position: absolute; inset: 0; background: linear-gradient(90deg, #0A0908 0%, rgba(10,9,8,.5) 7%, rgba(10,9,8,0) 24%); }
.text { position: absolute; left: 72px; top: 64px; bottom: 60px; width: 640px; display: flex; flex-direction: column; }
.kicker { font-size: 19px; font-weight: 600; letter-spacing: .14em; text-transform: uppercase; color: #E8623F; display: flex; align-items: center; gap: 14px; }
.kicker::before { content: ''; width: 34px; height: 2px; background: #E8623F; }
h1 { margin-top: 40px; font-size: 70px; line-height: 1.02; font-weight: 600; letter-spacing: -0.035em; }
h1.big { font-size: 96px; letter-spacing: -0.04em; }
h1 em { font-style: italic; font-weight: 500; color: #F5F0E6; }
.sub { margin-top: 28px; font-size: 26px; line-height: 1.38; color: #A8A294; max-width: 590px; }
.foot { margin-top: auto; display: flex; align-items: center; gap: 16px; }
.av { position: relative; width: 54px; height: 54px; }
.av img { width: 54px; height: 54px; border-radius: 50%; display: block; }
.av::after { content: ''; position: absolute; right: -1px; bottom: 2px; width: 13px; height: 13px; border-radius: 50%; background: #E8623F; box-shadow: 0 0 0 3px #0A0908; }
.who { font-size: 22px; font-weight: 600; letter-spacing: -0.01em; }
.who span { display: block; font-size: 17px; font-weight: 500; color: #6E6A5F; margin-top: 3px; letter-spacing: .02em; }
.rule { position: absolute; left: 72px; right: 72px; bottom: 0; height: 6px; background: #E8623F; width: 120px; }
/* post cards: text-led, cover art on the right */
.post .photo { width: 440px; }
.post .photo::after { background: linear-gradient(90deg, #0A0908 0%, rgba(10,9,8,.4) 18%, rgba(10,9,8,0) 42%); }
.post h1 { font-size: 58px; line-height: 1.05; margin-top: 34px; }
.post h1.long { font-size: 50px; }
.post .meta { margin-top: 24px; font-size: 20px; color: #A8A294; letter-spacing: .02em; }
`;

const card = ({ photo, pos, kicker, title, sub, big }, cls = '') => `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head>
<body><div class="card ${cls}">
  <div class="photo"><img src="${img(photo)}" style="object-position:${pos}"></div>
  <div class="text">
    <div class="kicker">${kicker}</div>
    <h1 class="${big ? 'big' : ''}${cls && title.replace(/<[^>]+>/g, '').length > 62 ? ' long' : ''}">${title}</h1>
    ${sub ? `<p class="${cls ? 'meta' : 'sub'}">${sub}</p>` : ''}
    <div class="foot">
      <div class="av"><img src="${avatar}"></div>
      <div class="who">'Wole Oduwole<span>SEO and GEO strategist · woldezzy.xyz</span></div>
    </div>
  </div>
  <div class="rule"></div>
</div></body></html>`;

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const fmtDate = (d) => new Date(d + 'T12:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

const only = process.argv[2]; // optional: a page name or post slug
const posts = JSON.parse(readFileSync(resolve(root, 'scripts/posts.json'), 'utf8'));
mkdirSync(resolve(root, 'public/images/og/posts'), { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
const shoot = async (html, out) => {
  await page.setContent(html, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: resolve(root, out), type: 'jpeg', quality: 88 });
};
for (const p of PAGES) {
  if (only && only !== p.name) continue;
  await shoot(card(p), `public/images/og/${p.name}.jpg`);
}
for (const p of posts) {
  if (only && only !== p.slug) continue;
  const title = esc(p.title);
  await shoot(card({ photo: `covers/${p.slug}.jpg`, pos: '100% 50%', kicker: `Journal · ${esc(p.cat)}`, title, sub: `${fmtDate(p.date)} · ${p.mins} min read` }, 'post'),
    `public/images/og/posts/${p.slug}.jpg`);
}
await browser.close();
console.log('OG cards written');
