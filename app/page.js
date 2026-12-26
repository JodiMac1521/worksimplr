import { siteHeaderContents } from './marketing/site-header-markup';
import MarketingHome from './marketing/MarketingHome';
import markup from './marketing/home-markup';
import './marketing/site-header.css';
import './marketing/mobile-cleanup.css';
import './marketing/home.css';
import './marketing/home-positioning.css';
import './marketing/hero-refresh.css';


export const metadata = { alternates: { canonical: '/' }, title: 'Work Simplr | On-demand student workforce', description: 'Hand us the messy middle. Work Simplr scopes and runs product testing, data cleanup, and market research projects.' };


const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://worksimplr.com/#managed-projects",
  "name": "Managed project work",
  "url": "https://worksimplr.com/",
  "provider": { "@id": "https://worksimplr.com/#organization" },
  "description": "Work Simplr scopes and runs market research, product testing, and data cleanup through paid student teams. AI helps draft the scope; we train and manage the team and apply human judgment to the work we deliver. Four-week sprints start once the scope and handoff are ready.",
  "serviceType": ["Market research", "Product and usability testing", "Data cleanup"],
  "areaServed": "US"
};

const approvedHero = "<section class=\"hero\" id=\"solution\"><div class=\"wrap\"><div><h1 class=\"hero-positioning-v2\">On-demand <br><span class=\"hero-second-line-review\">student workforce.</span></h1><p class=\"hero-value-v2 approved-work-subhead\">We run market research, test products, and clean up data</p><p class=\"hero-value-v2 approved-work-relief\"><em>without</em> adding it to your team’s plate.</p><ul class=\"use-list\" role=\"list\"><li>Test your product with real learners.</li><li>Clean up your data before a forecast.</li><li>Research a market before you invest.</li></ul><p class=\"lead\">AI helps draft the scope. We train and manage the student team, and bring human judgment to the work we deliver.</p><p class=\"hero-timing\">Four-week sprints start once the scope and handoff are ready.</p><div class=\"actions\"><a class=\"button hero-book\" data-book href=\"https://calendar.app.google/9bunhtmcgdNbGzwr8\" target=\"_blank\" rel=\"noopener noreferrer\"><span>Talk through a project <span class=\"ws-hero-cta-duration\">(15 min)</span></span></a><div class=\"review-proof-row ws-hero-proof-proof\"><p class=\"hero-proof\"><strong>Macmillan Learning:</strong> Alpha testing with nursing students.</p><a class=\"ws-hero-proof-link\" href=\"/case-studies#product-testing\">Read the case <span aria-hidden=\"true\">→</span></a></div></div></div><aside class=\"console\" aria-label=\"Example project workflow\"><div class=\"console-bar\"><span class=\"console-id\">PROJECT WORKFLOW</span><span class=\"console-sample\">Example</span></div><div class=\"console-body\"><h3>Hand us the messy middle.</h3><div class=\"console-project\"><span class=\"console-id\">PROJECT</span><b>Buyer research</b></div><div class=\"workspace-panel\"><dl><div><dt>Scope</dt><dd>We turn messy work into a precise plan.</dd></div><div><dt>Training</dt><dd>We train and manage a paid student team.</dd></div><div><dt>What you get</dt><dd>Buyer findings you can act on.</dd></div></dl></div><p class=\"workspace-owner\"><strong>You make the call. We run the project.</strong></p></div></aside></div></section>";
const heroPattern = /<section class="hero" id="solution">[\s\S]*?<\/section>/;
if (!heroPattern.test(markup)) throw new Error('Expected Work Simplr hero not found');
const homepageMarkup = markup.replace(heroPattern, () => approvedHero);
const headerMarkup = siteHeaderContents()
  .replace('Book 15 minutes. Clear your plate.', 'Talk through a project')
  .replace('>Book 15 min<', '>Talk through a project<');


const homepagePolish = `
.ws-release-home .hero .approved-work-subhead { margin-bottom:6px; }
.ws-release-home .hero .approved-work-relief { color:#d7e4f2; font-size:clamp(16px,1.55vw,21px); line-height:1.35; font-weight:550; margin-top:0; }
.ws-release-home .hero .approved-work-relief em { font-size:1.36em; margin-inline-end:.24em; transform:skewX(-7deg); transform-origin:50% 80%; }
.ws-site-header.ws-home-header .ws-header-book { background:transparent; color:#ffb071; border:1px solid #b78056; border-radius:8px; min-height:44px; padding:10px 12px; box-sizing:border-box; align-content:center; }
.ws-site-header.ws-home-header .ws-header-book:hover { background:#ffb07114; border-color:#ffb071; }
.ws-site-header.ws-home-header .ws-header-book:focus-visible { outline:2px solid #ffb071; outline-offset:3px; }
`;

export default function Home() {
  return <><script id="schema-service" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema).replace(/</g, '\\u003c') }} /><style>{homepagePolish}</style><header className="ws-site-header ws-home-header" dangerouslySetInnerHTML={{ __html: headerMarkup }} /><MarketingHome markup={homepageMarkup} /></>;
}
