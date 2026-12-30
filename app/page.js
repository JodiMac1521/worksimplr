import { siteHeaderContents } from './marketing/site-header-markup';
import MarketingHome from './marketing/MarketingHome';
import markup from './marketing/home-markup';
import './marketing/site-header.css';
import './marketing/mobile-cleanup.css';
import './marketing/home.css';
import './marketing/home-positioning.css';
import './marketing/hero-refresh.css';
import './marketing/hero-plate.css';

export const metadata = { alternates: { canonical: '/' }, title: 'Work Simplr | On-demand student workforce', description: 'Hand us the messy middle. Work Simplr scopes and runs product testing, data cleanup, and market research projects.' };

const approvedHero = `<section class="hero ws-plate-hero" id="solution" aria-labelledby="hero-title">
  <div class="wrap">
    <div class="ws-plate-copy">
      <p class="ws-plate-question">Too much on your plate?</p>
      <h1 id="hero-title" class="hero-positioning-v2">On-demand <br><span class="hero-second-line-review">student workforce.</span></h1>
      <p class="ws-plate-benefit">Get work done without managing another team.</p>
      <p class="ws-plate-mission">Give students real, paid experience.</p>
      <ul class="ws-plate-services" aria-label="Types of projects"><li><a href="#market-entry">Market research</a></li><li><a href="#learner">Product testing</a></li><li><a href="#crm">Data cleanup</a></li></ul>
      <div class="actions"><a class="button hero-book" data-book href="https://calendar.app.google/9bunhtmcgdNbGzwr8" target="_blank" rel="noopener noreferrer">Get a project started <span aria-hidden="true">→</span></a></div>
      <p class="ws-plate-note">We scope, train, manage and pay.</p>
    </div>
    <figure class="ws-plate-visual">
      <img src="/review-media/clear-your-plate.webp" width="1100" height="833" alt="Research, testing and data documents lift off an empty plate." fetchpriority="high">
      <figcaption class="ws-plate-result"><span class="ws-result-check" aria-hidden="true">✓</span><div><strong>Work you can act on.</strong><span>In under 4 weeks.*</span></div></figcaption>
      <p class="ws-timing-note">*Once scope and handoff are ready.</p>
    </figure>
  </div>
</section>`;

const proofAndImpact = `<section class="ws-v9-proof" aria-label="Customer confidence and student impact"><div class="wrap ws-v9-proof-inner">
  <div class="ws-v9-confidence"><h2>Customer confidence</h2><dl class="ws-v9-metrics ws-v9-retention"><div><dt>Customer retention</dt><dd>90%</dd></div></dl></div>
  <div class="ws-v9-impact" aria-labelledby="impact-title"><h2 id="impact-title">Student impact</h2><dl class="ws-v9-metrics"><div><dt>Paid to students through 2026</dt><dd>$1M+</dd></div><div><dt>Paid student-project assignments</dt><dd>5,000+</dd></div><div><dt>Schools reached</dt><dd>1,000</dd></div></dl></div>
</div></section>
<section class="ws-v9-logos" aria-label="Customer and school proof"><div class="wrap ws-v9-logo-inner">
  <div class="ws-v9-logo-group"><h2>Customers</h2><ul role="list" class="ws-v9-logo-list">
      <li><img src="/logos/usnews.png" alt="U.S. News &amp; World Report"></li>
      <li><img src="/logos/wiley.png" alt="Wiley"></li>
      <li><img src="/logos/edl.png" alt="Education Design Lab"></li>
      <li><img src="/logos/electude.png" alt="Electude"></li>
    </ul><a class="ws-v9-more" href="/about#about-trusted-heading">More customers <span aria-hidden="true">→</span></a></div>
  <div class="ws-v9-logo-group ws-v9-school-group"><h2>Schools</h2><ul role="list" class="ws-v9-logo-list">
      <li><img src="/logos/cu.png" alt="CU Boulder" loading="lazy"></li>
      <li><img src="/logos/csu.png" alt="Colorado State University" loading="lazy"></li>
      <li><img src="/logos/acc.svg" alt="Arapahoe Community College" loading="lazy"></li>
      <li><img src="/logos/nc.png" alt="NC State University" loading="lazy"></li>
    </ul></div>
</div></section>
<section class="ws-v9-next"><div class="wrap"><h2>What’s on <em>your</em> plate?</h2><a href="#examples">Explore real project examples <span aria-hidden="true">→</span></a></div></section>`;

const detailedProof = `<section class="ws-plate-details"><div class="wrap">
  <div><h2>Hand us the messy middle.</h2><p>AI helps draft the scope. We train and manage the student team, and bring human judgment to the work we deliver.</p><p>Four-week sprints start once the scope and handoff are ready.</p></div>
  <div><ul><li>Test your product with real learners.</li><li>Clean up your data before a forecast.</li><li>Research a market before you invest.</li></ul><p><strong>Macmillan Learning:</strong> Alpha testing with nursing students. <a href="/case-studies#product-testing">Read the case <span aria-hidden="true">→</span></a></p></div>
</div></section>`;

const heroPattern = /<section class="hero" id="solution">[\s\S]*?<\/section>/;
const trustPattern = /(<aside class="techstars-banner"[\s\S]*?<\/aside>)(<section class="trust-rail"[\s\S]*?<\/section>)/;
if (!heroPattern.test(markup) || !trustPattern.test(markup)) throw new Error('Expected Work Simplr homepage sections not found');
const homepageMarkup = markup
  .replace(heroPattern, () => approvedHero)
  .replace(trustPattern, (_, accelerator) => proofAndImpact + accelerator + detailedProof)
  .replace('<p class="plate-prompt">What’s on your plate?</p>', '<p class="plate-prompt">What’s on <em>your</em> plate?</p>');
const headerMarkup = siteHeaderContents()
  .replace('Book 15 minutes. Clear your plate.', 'Talk through a project')
  .replace('>Book 15 min<', '>Talk through a project<');

const homepagePolish = `
.ws-site-header.ws-home-header .ws-header-book { background:transparent; color:#ff8a3c; border:1px solid #ff8a3c; border-radius:8px; min-height:44px; padding:10px 12px; box-sizing:border-box; align-content:center; }
.ws-site-header.ws-home-header .ws-header-book:hover { background:#ff8a3c14; border-color:#ff8a3c; }
.ws-site-header.ws-home-header .ws-header-book:focus-visible { outline:2px solid #ff8a3c; outline-offset:3px; }

/* Brand Kit V2: one navy proof band, two unboxed logo groups, no ticker. */
.ws-release-home .ws-v9-proof{background:#15334f;color:#fffaf2;padding:22px 0 29px}
.ws-release-home .ws-v9-proof-inner,.ws-release-home .ws-v9-logo-inner,.ws-release-home .ws-v9-next .wrap{width:min(1212px,calc(100% - 64px));margin-inline:auto;box-sizing:border-box}
.ws-release-home .ws-v9-proof-inner{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,3fr);gap:28px}
.ws-release-home .ws-v9-proof-inner h2,.ws-release-home .ws-v9-logo-group h2{font:750 .77rem/1.3 system-ui,sans-serif;letter-spacing:.1em;text-transform:uppercase;margin:0 0 15px}
.ws-release-home .ws-v9-proof-inner h2{color:#ff8a3c}
.ws-release-home .ws-v9-metrics{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px;margin:0}
.ws-release-home .ws-v9-metrics.ws-v9-retention{grid-template-columns:minmax(0,1fr)}
.ws-release-home .ws-v9-metrics>div{display:flex;flex-direction:column-reverse;justify-content:flex-end;gap:4px;min-width:0}
.ws-release-home .ws-v9-metrics dd{font-size:clamp(2rem,3.4vw,2.9rem);font-weight:800;line-height:1.05;letter-spacing:-.03em;margin:0;color:#fffaf2}
.ws-release-home .ws-v9-metrics dt{font-size:clamp(.87rem,1.2vw,1rem);font-weight:550;line-height:1.4;color:#d6e1ee}
.ws-release-home .ws-v9-logos{background:#fffaf2;color:#102943;padding:23px 0 8px}
.ws-release-home .ws-v9-logo-inner{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:32px}
.ws-release-home .ws-v9-logo-group{min-width:0;isolation:isolate;background:#fffaf2}
.ws-release-home .ws-v9-logo-group h2{color:#435469;font-size:.71rem;margin-bottom:17px}
.ws-release-home .ws-v9-school-group{border-left:1px solid #d9dfe3;padding-left:32px}
.ws-release-home .ws-v9-logo-list{margin:0;padding:0;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px;list-style:none;align-items:center;justify-items:center}
.ws-release-home .ws-v9-logo-list li{display:grid;place-items:center;width:100%;min-width:0;min-height:55px}
.ws-release-home .ws-v9-logo-list img{display:block;width:auto;height:auto;max-width:100%;max-height:49px;object-fit:contain;mix-blend-mode:multiply}
.ws-release-home .ws-v9-more{display:inline-block;font-size:.8rem;font-weight:700;color:#102943;margin-top:14px;text-decoration:underline;text-decoration-color:#ff8a3c;text-underline-offset:3px}
.ws-release-home .ws-v9-next{background:#fffaf2;color:#102943;padding:16px 0 24px}
.ws-release-home .ws-v9-next .wrap{display:flex;align-items:center;justify-content:space-between;gap:12px 24px;flex-wrap:wrap}
.ws-release-home .ws-v9-next h2{font-family:Caveat,'Segoe Print',cursive;font-size:clamp(2rem,3.1vw,2.8rem);font-weight:700;font-style:normal;line-height:1.15;letter-spacing:0;margin:0;color:#ff8a3c}
.ws-release-home .ws-v9-next h2 em{font:inherit;color:inherit;text-decoration:underline;text-decoration-color:#ff8a3c;text-underline-offset:5px;text-decoration-thickness:2px}
.ws-release-home .ws-v9-next a{font-size:.96rem;font-weight:750;color:#ff8a3c;text-decoration:underline;text-underline-offset:3px}
.ws-release-home .ws-v9-next a:focus-visible,.ws-release-home .ws-v9-more:focus-visible{outline:2px solid #102943;outline-offset:4px}
.ws-release-home .ws-v9-next a:hover{color:#102943;text-decoration-color:#ff8a3c}
@media(prefers-contrast:more){
 .ws-release-home .ws-v9-next h2,.ws-release-home .ws-v9-next a{color:#102943}
 .ws-release-home .ws-v9-next a{text-decoration-color:#ff8a3c}
}
@media(max-width:900px){
 .ws-release-home .ws-v9-proof-inner,.ws-release-home .ws-v9-logo-inner{gap:23px}
 .ws-release-home .ws-v9-metrics{gap:16px}
 .ws-release-home .ws-v9-school-group{padding-left:23px}
 .ws-release-home .ws-v9-logo-list{gap:12px}
}
@media(max-width:720px){
 .ws-release-home .ws-v9-proof-inner,.ws-release-home .ws-v9-logo-inner,.ws-release-home .ws-v9-next .wrap{width:calc(100% - 34px)}
 .ws-release-home .ws-v9-proof{padding:21px 0 25px}
 .ws-release-home .ws-v9-proof-inner{grid-template-columns:1fr;gap:23px}
 .ws-release-home .ws-v9-proof-inner h2{margin-bottom:9px}
 .ws-release-home .ws-v9-metrics{grid-template-columns:repeat(2,minmax(0,1fr));gap:20px 14px}
 .ws-release-home .ws-v9-metrics dd{font-size:2rem}
 .ws-release-home .ws-v9-logo-inner{grid-template-columns:1fr;gap:20px}
 .ws-release-home .ws-v9-school-group{border-left:0;border-top:1px solid #d9dfe3;padding:18px 0 0}
 .ws-release-home .ws-v9-logo-list{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px 20px}
 .ws-release-home .ws-v9-logo-list img{max-height:38px;max-width:min(100%,145px)}
 .ws-release-home .ws-v9-logo-list li{min-height:44px}
 .ws-release-home .ws-v9-next .wrap{gap:10px}
 .ws-release-home .ws-v9-next{padding-top:15px}
}
/* Standardize existing homepage text accents on dark surfaces, leaving light-background copy legible. */
.ws-release-home #solution .ws-plate-question,.ws-release-home .plate-prompt em,.ws-release-home .ws-plate-result div>span{color:#ff8a3c}
.ws-release-home .ws-plate-details a{color:#102943;text-decoration-color:#ff8a3c}
/* V2 typography, scoped to existing major headings. Keep script positions, sizes and colors. */
.ws-release-home #solution h1.hero-positioning-v2,
.ws-release-home .ws-plate-details h2,
.ws-release-home .journey h2,
.ws-release-home .comparison h2,
.ws-release-home .examples-head h2,
.ws-release-home .proof h2,
.ws-release-home > .example-proof h2 {
  font-family:'DM Serif Display',Georgia,serif;
  font-weight:400;
}
.ws-release-home .ws-v9-proof-inner h2,.ws-release-home .ws-v9-logo-group h2,
.ws-release-home h3,.ws-release-home .button,.ws-release-home button,
.ws-release-home .example-media .video-heading {
  font-family:'DM Sans',system-ui,sans-serif;
}
`;

export default function Home() {
  return <><style>{homepagePolish}</style><header className="ws-site-header ws-home-header" dangerouslySetInnerHTML={{ __html: headerMarkup }} /><MarketingHome markup={homepageMarkup} /></>;
}
