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

const customerProof = `<section class="ws-customer-proof" aria-label="Customer proof"><div class="wrap">
  <div class="ws-retention"><strong>90%</strong><span>Customer retention</span></div>
  <div class="ws-proof-customers">
    <p class="ws-proof-label">Customers</p>
    <ul class="ws-proof-logos" role="list">
      <li><img src="/logos/usnews.png" alt="U.S. News &amp; World Report"></li>
      <li><img src="/logos/wiley.png" alt="Wiley"></li>
      <li><img src="/logos/edl.png" alt="Education Design Lab"></li>
      <li><img src="/logos/electude.png" alt="Electude"></li>
    </ul>
  </div>
  <a class="ws-more-customers" href="/about#about-trusted-heading">More customers <span aria-hidden="true">→</span></a>
</div></section>`;

const impact = `<section class="ws-student-impact" aria-labelledby="impact-title"><div class="wrap">
  <h2 id="impact-title">Student impact</h2>
  <dl class="ws-impact-grid"><div><dt>Paid to students through 2026</dt><dd>$1M+</dd></div><div><dt>Paid student-project assignments</dt><dd>5,000+</dd></div><div><dt>Schools reached</dt><dd>1,000</dd></div></dl>
  <div class="ws-school-proof">
    <p class="ws-proof-label">Schools</p>
    <ul class="ws-proof-logos" role="list">
      <li><img src="/logos/cu.png" alt="CU Boulder" loading="lazy"></li>
      <li><img src="/logos/csu.png" alt="Colorado State University" loading="lazy"></li>
      <li><img src="/logos/acc.svg" alt="Arapahoe Community College" loading="lazy"></li>
      <li><img src="/logos/nc.png" alt="NC State University" loading="lazy"></li>
    </ul>
  </div>
</div></section>
<section class="ws-plate-next"><div class="wrap"><h2>What’s on <em>your</em> plate?</h2><a href="#examples">Explore real project examples <span aria-hidden="true">→</span></a></div></section>`;

const detailedProof = `<section class="ws-plate-details"><div class="wrap">
  <div><h2>Hand us the messy middle.</h2><p>AI helps draft the scope. We train and manage the student team, and bring human judgment to the work we deliver.</p><p>Four-week sprints start once the scope and handoff are ready.</p></div>
  <div><ul><li>Test your product with real learners.</li><li>Clean up your data before a forecast.</li><li>Research a market before you invest.</li></ul><p><strong>Macmillan Learning:</strong> Alpha testing with nursing students. <a href="/case-studies#product-testing">Read the case <span aria-hidden="true">→</span></a></p></div>
</div></section>`;

const heroPattern = /<section class="hero" id="solution">[\s\S]*?<\/section>/;
const trustPattern = /(<aside class="techstars-banner"[\s\S]*?<\/aside>)(<section class="trust-rail"[\s\S]*?<\/section>)/;
if (!heroPattern.test(markup) || !trustPattern.test(markup)) throw new Error('Expected Work Simplr homepage sections not found');
const homepageMarkup = markup
  .replace(heroPattern, () => approvedHero)
  .replace(trustPattern, (_, accelerator) => customerProof + impact + accelerator + detailedProof)
  .replace('<p class="plate-prompt">What’s on your plate?</p>', '<p class="plate-prompt">What’s on <em>your</em> plate?</p>');
const headerMarkup = siteHeaderContents()
  .replace('Book 15 minutes. Clear your plate.', 'Talk through a project')
  .replace('>Book 15 min<', '>Talk through a project<');

const homepagePolish = `
.ws-site-header.ws-home-header .ws-header-book { background:transparent; color:#ffb071; border:1px solid #b78056; border-radius:8px; min-height:44px; padding:10px 12px; box-sizing:border-box; align-content:center; }
.ws-site-header.ws-home-header .ws-header-book:hover { background:#ffb07114; border-color:#ffb071; }
.ws-site-header.ws-home-header .ws-header-book:focus-visible { outline:2px solid #ffb071; outline-offset:3px; }
`;

export default function Home() {
  return <><style>{homepagePolish}</style><header className="ws-site-header ws-home-header" dangerouslySetInnerHTML={{ __html: headerMarkup }} /><MarketingHome markup={homepageMarkup} /></>;
}
