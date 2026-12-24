import SiteFooter from '../marketing/SiteFooter';
import SiteHeader from '../marketing/SiteHeader';
import Link from 'next/link';
import MessyMiddle from './MessyMiddle';

const SERIF = "'DM Serif Display', serif";
const title = 'About Work Simplr | On-demand student workforce';
const description = 'Meet the team behind Work Simplr. We run market research, test products, and clean up data with managed, paid student teams.';
const image = { url: '/og-work-simplr.png', width: 1200, height: 630, alt: 'Work Simplr: on-demand student workforce' };
const BOOK = 'https://calendar.app.google/9bunhtmcgdNbGzwr8';

export const metadata = {
  title,
  description,
  alternates: { canonical: '/about' },
  openGraph: { title, description, url: '/about', siteName: 'Work Simplr', type: 'website', images: [image] },
  twitter: { card: 'summary_large_image', title, description, images: [image] },
};

const styles = `
.ws-about .about-trusted{background:#fff;color:#0a2342;padding:56px 24px 52px}
.ws-about .about-trusted-inner{max-width:960px;margin:0 auto;text-align:center}
.ws-about .about-trusted h2{font-family:'DM Serif Display',serif;font-size:clamp(1.9rem,4vw,2.6rem);font-weight:400;margin:0 0 32px}
.ws-about .about-trusted h3{font-family:'DM Sans',sans-serif;font-size:.75rem;letter-spacing:2px;text-transform:uppercase;color:#99501e;margin:0 0 19px;font-weight:700}
.ws-about .about-trusted-group+.about-trusted-group{border-top:1px solid #e6e9ee;padding-top:28px;margin-top:26px}
.ws-about .about-logo-grid{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;list-style:none;padding:0;margin:0 auto;gap:16px 30px}
.ws-about .about-logo{flex:0 1 178px;min-width:0;height:83px;display:grid;place-items:center;padding:8px 9px}
.ws-about .about-logo img{display:block;width:auto;height:auto;max-width:100%;max-height:67px;object-fit:contain}
@media(max-width:560px){.ws-about .about-trusted{padding:40px 18px}.ws-about .about-logo-grid{gap:12px 16px}.ws-about .about-logo{flex-basis:calc(50% - 8px);height:76px}.ws-about .about-logo img{max-height:58px}}

.ws-about .about-sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}
.ws-about .about-outcomes{font-size:clamp(1rem,2.2vw,1.25rem);font-weight:700;text-align:center;line-height:1.7;margin:22px auto 0;color:#fff}
.ws-about .about-outcomes span{color:#ffd0a6}
.ws-about .about-process{font-size:.93rem;line-height:1.7;color:rgba(255,255,255,.73);text-align:center;max-width:780px;margin:24px auto 0}
.ws-about .about-box-visual{max-width:540px;margin:auto;width:100%;padding:8px 0}

@font-face{font-family:'WorkSimplrAboutScript';src:url('/review-media/Caveat_700Bold.ttf') format('truetype');font-weight:700;font-display:swap}
.ws-about{font-family:'DM Sans',sans-serif;background:linear-gradient(160deg,#0A2342 0%,#081A30 40%,#0A2342 100%);color:#fff;min-height:100vh}
.ws-about .about-section{padding:72px 24px;max-width:960px;margin:auto}
.ws-about .about-kicker{display:block;color:#F08C4E;font-size:.75rem;font-weight:700;letter-spacing:2px;text-transform:uppercase;margin-bottom:16px}
.ws-about .about-title{font-family:'DM Serif Display',serif;font-weight:400;line-height:1.18;font-size:clamp(1.7rem,4vw,2.5rem);margin:0 0 22px}
.ws-about .about-body{color:rgba(255,255,255,.80);line-height:1.75;font-size:1rem;margin:0 0 16px}
.ws-about .about-hero{padding:140px 24px 58px;max-width:920px;margin:auto;text-align:center}
.ws-about .about-hero h1{font-family:'DM Serif Display',serif;font-weight:400;font-size:clamp(2.2rem,5vw,3.55rem);margin:24px 0;line-height:1.13}
.ws-about .about-mission{max-width:765px;margin:auto;font-size:clamp(1.04rem,2.5vw,1.25rem);line-height:1.6;color:#fff}
.ws-about .about-mission strong{color:#F08C4E;font-weight:700}
.ws-about .about-highlight{color:#F08C4E}
.ws-about .about-question{font-family:'WorkSimplrAboutScript',cursive;color:#FF9A53;font-size:1.3em;line-height:.96;font-weight:700;display:inline-block;transform:rotate(-5deg);margin-top:.1em;white-space:normal}
.ws-about .about-split{display:grid;grid-template-columns:1fr 1fr;align-items:center;gap:42px}
.ws-about .about-black-box{width:100%;height:auto;display:block;border-radius:18px;border:1px solid rgba(224,123,57,.28);background:#081A30}
.ws-about .about-how{font-family:'WorkSimplrAboutScript',cursive;color:#FF9A53;font-size:1.6em;line-height:.8;font-weight:700;display:inline-block;transform:rotate(-7deg);white-space:nowrap;margin:0 .05em}
.ws-about .about-flow{display:flex;align-items:center;justify-content:center;gap:9px;flex-wrap:wrap;margin:26px 0 16px;padding:0;list-style:none}
.ws-about .about-flow li{display:flex;align-items:center;gap:9px;color:#fff;font-weight:700;font-size:.93rem}
.ws-about .about-flow li:not(:last-child)::after{content:'→';font-size:1.2rem;color:#F08C4E}
.ws-about .about-reach{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px;text-align:center;margin:24px auto}
.ws-about .about-reach div{padding:20px 10px;border-top:1px solid rgba(240,140,78,.4)}
.ws-about .about-reach strong{display:block;font-family:'DM Serif Display',serif;color:#F08C4E;font-weight:400;font-size:clamp(1.5rem,3.5vw,2.4rem);margin-bottom:5px}
.ws-about .about-reach span{color:rgba(255,255,255,.75);font-size:.9rem}
.ws-about .about-cta{background:#E07B39;color:#081A30;border-radius:999px;font-weight:700;padding:14px 26px;display:inline-block;text-decoration:none}
.ws-about .about-cta:focus-visible,.ws-about .about-student:focus-visible{outline:2px solid #fff;outline-offset:4px}
.ws-about .about-student{color:rgba(255,255,255,.80);text-underline-offset:4px;font-size:.91rem}
.ws-about .about-divider{max-width:960px;margin:0 auto;border-top:1px solid rgba(255,255,255,.09)}
@media(max-width:720px){.ws-about .about-split{grid-template-columns:1fr;gap:24px}.ws-about .about-hero{padding-top:116px;padding-bottom:44px}.ws-about .about-section{padding:48px 24px}.ws-about .about-reach{gap:6px}.ws-about .about-flow{justify-content:flex-start}}
@media(max-width:400px){.ws-about .about-reach{grid-template-columns:1fr}.ws-about .about-section{padding:42px 20px}.ws-about .about-hero{padding-inline:20px}}
`;

export default function AboutPage() {
  return (
    <div className="ws-about">
      <style>{styles}</style>
      <SiteHeader />
      <section className="about-hero">
        <p className="about-mission"><strong>Our mission:</strong> Get important work done while giving students real, paid experience doing it.</p>
        <span className="about-kicker" style={{marginTop:36,marginBottom:0}}>Our story · Founded 2021</span>
        <h1>We built the workforce we<br /><em className="about-highlight">wished we'd had.</em></h1>
        <div style={{maxWidth:690,margin:'0 auto'}}>
          <p className="about-body">After years of building products, we knew finding people was only the beginning. Someone still had to scope the work, train the team, manage the project and check the results. Even getting people paid could turn into a four-month procurement nightmare.</p>
          <p className="about-body">We built Work Simplr to take that messy middle off your plate.</p>
        </div>
      </section>
      <div className="about-divider" />

      <section className="about-section">
        <div style={{textAlign:'center',maxWidth:760,margin:'auto'}}>
          <span className="about-kicker">What we do</span>
          <h2 className="about-title">We run market research, test products, and clean up data.</h2>
          <p className="about-body">Without adding it to your team’s plate. We recruit, train, manage and pay the student team, so you don't have to.</p>
          <p className="about-body" style={{marginBottom:0}}>Four-week sprints start once the scope and handoff are ready.</p>
          <p className="about-body" style={{marginTop:26,fontWeight:700,fontSize:'1.15rem'}}>High tech <span className="about-how" aria-hidden="true">+</span><span className="about-sr-only"> plus </span> high touch.</p>
          <p className="about-body" style={{marginBottom:0}}>AI helps us scope the work. Real people do it, and human judgment is built into what we deliver.</p>
        </div>
      </section>

      <div className="about-divider" />
      <section className="about-section" style={{paddingBottom:42}}>
        <div style={{textAlign:'center'}}>
          <span className="about-kicker">The messy middle</span>
          <h2 className="about-title" style={{marginBottom:8}}>Mess in. <span className="about-highlight">Decisions out.</span></h2>
        </div>
        <MessyMiddle />
        <p className="about-outcomes">Finished work. <span>Evidence you can trust.</span> Timely decisions.</p>
      </section>

      <div className="about-divider" />
      <section className="about-section">
        <div className="about-split">
          <div>
            <span className="about-kicker">The difference</span>
            <h2 className="about-title">Finding talent is one step.<br /><span className="about-question">And then what?</span></h2>
            <p className="about-body" style={{fontSize:'1.15rem',fontWeight:700}}>Some people keep the <span className="about-how">how</span> a secret. We'd rather show you.</p>
            <p className="about-body">We’ll even show you how the work gets done, so you can trust what comes back. You see the scope, the process and the evidence behind the results without having to manage the work yourself.</p>
          </div>
          <div className="about-box-visual" aria-hidden="true">
            <svg viewBox="0 0 520 330" role="presentation" style={{display:'block',width:'100%',height:'auto'}} >
              <g fill="none" stroke="#ff982f" strokeWidth="2.2" strokeLinejoin="round">
                <path fill="#050e1d" d="M96 183 259 132 421 183 259 240Z"/>
                <path fill="#0c1522" d="M96 183 259 240 259 313 96 254Z"/>
                <path fill="#080f1b" d="M259 240 421 183 421 254 259 313Z"/>
                <path fill="#111f30" d="M96 183 45 138 201 82 259 132Z"/>
                <path fill="#080f1b" d="M259 132 319 83 477 138 421 183Z"/>
                <path strokeDasharray="4 7" opacity=".6" d="M259 154V62"/>
                <path strokeDasharray="4 7" opacity=".6" d="M214 166 150 52"/>
                <path strokeDasharray="4 7" opacity=".6" d="M303 166 377 53"/>
              </g>
              <g textAnchor="middle" fontWeight="700" fill="#ffd0a6" fontSize="19">
                <text x="142" y="49" transform="rotate(-8 142 49)">Scope</text>
                <text x="260" y="39" fill="#ff983e">Recruit</text>
                <text x="378" y="55" transform="rotate(8 378 55)">Train</text>
                <text x="138" y="102" fill="#8fb8e6" transform="rotate(-5 138 102)">Manage</text>
                <text x="380" y="105" fill="#8fb8e6" transform="rotate(7 380 105)">Quality checks</text>
                <text x="260" y="110" fill="#ffd0a6">Pay / EOR</text>
              </g>
              <text x="173" y="235" fill="#ff983e" fontSize="20" fontWeight="700" textAnchor="middle" transform="rotate(20 173 235)">Work</text>
              <text x="338" y="241" fill="#ff983e" fontSize="20" fontWeight="700" textAnchor="middle" transform="rotate(-20 338 241)">Simplr</text>
            </svg>
          </div>
        </div>
        <p className="about-process">Scope and planning · Recruiting and training · Project management · Quality checks · Hiring and payment (employer of record, EOR, where applicable)</p>
      </section>

      <div className="about-divider" />
      <section className="about-section" style={{textAlign:'center'}}>
        <span className="about-kicker">Our reach</span>
        <div className="about-reach">
          <div><strong>$1M+</strong><span>Paid to students</span></div>
          <div><strong>15,000+</strong><span>Projects</span></div>
          <div><strong>1,000+</strong><span>School partners</span></div>
        </div>
      </section>

      {/* Team */}
      <section style={{ padding: '72px 24px', maxWidth: 860, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <div style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', color: '#E07B39', marginBottom: 16 }}>The Team</div>
          <h2 style={{ fontFamily: SERIF, fontSize: 'clamp(1.6rem,3vw,2.2rem)', fontWeight: 400 }}>The people behind SprintWork™</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))', gap: 32, justifyItems: 'center' }}>
          {[
            {
              img: '/headshot-jodi.jpg',
              name: 'Jodi Mac',
              title: 'Founder & CEO',
              bio: '30+ years in EdTech, including scaling products at Pearson. Jodi built Work Simplr after watching organizations consistently fail at the same place — not execution, but definition. She bootstrapped the company for 3.5 years before raising from Techstars and Gener8tor.',
              linkedin: 'https://linkedin.com/in/jodimac',
            },
            {
              img: '/headshot-eric.png',
              name: 'Eric Severson',
              title: 'Chief Operating Officer',
              bio: '30+ years in EdTech building and managing $1B in sales and revenue operations. Eric brings deep expertise in sales ops, data ops, and scaling go-to-market teams — the operational backbone behind how Work Simplr delivers at scale.',
              isQuote: false,
            },
          ].map(person => (
            <div key={person.name} style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 20, padding: '36px 32px', maxWidth: 400, width: '100%', boxSizing: 'border-box' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 20, marginBottom: 20 }}>
                <img
                  src={person.img}
                  alt={person.name}
                  style={{ width: 72, height: 72, borderRadius: '50%', objectFit: 'cover', flexShrink: 0, border: '2px solid rgba(224,123,57,0.4)' }}
                />
                <div>
                  <div style={{ fontWeight: 700, color: 'white', fontSize: '1.05rem', marginBottom: 4 }}>{person.name}</div>
                  <div style={{ fontSize: '0.82rem', color: '#E07B39', fontWeight: 500 }}>{person.title}</div>
                </div>
              </div>
              <p style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.78)', lineHeight: 1.75, fontStyle: person.isQuote ? 'italic' : 'normal', margin: 0 }}>
                {person.bio}
              </p>
            </div>
          ))}
        </div>
      </section>


      {/* Trusted by: established customer and school marks already used publicly on the site */}
      <section className="about-trusted" aria-labelledby="about-trusted-heading">
        <div className="about-trusted-inner">
          <h2 id="about-trusted-heading">Trusted by</h2>
          {[{title:"Customers",items:[["/logos/usnews.png","U.S. News & World Report"],["/logos/wiley.png","Wiley"],["/logo-gates.svg","Gates Foundation"],["/logos/electude.png","Electude"],["/logos/edl.png","Education Design Lab"],["/logo-vista.png","Vista Learning"],["/logo-poolit.jpg","Poolit"]]},
            {title:"School partners",items:[["/logos/cu.png","University of Colorado Boulder"],["/logos/csu.png","Colorado State University"],["/logos/acc.svg","Arapahoe Community College"],["/logos/nc.png","NC State University"]]}].map(group=>(
            <div key={group.title} className="about-trusted-group">
              <h3>{group.title}</h3>
              <ul className="about-logo-grid">
                {group.items.map(([src,name])=><li className="about-logo" key={name}><img src={src} alt={name} loading="lazy" /></li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>
      <section className="about-section" style={{textAlign:'center'}}>
        <h2 className="about-title">Ready to get something off your plate?</h2>
        <p className="about-body">Tell us what you need done. We'll talk through the scope and what finished work could look like.</p>
        <a href={BOOK} className="about-cta" target="_blank" rel="noopener noreferrer">Talk through a project (15 min)</a>
        <p style={{marginTop:22}}><Link className="about-student" href="/students">Student looking for paid project work?</Link></p>
      </section>
      <SiteFooter />
    </div>
  );
}
