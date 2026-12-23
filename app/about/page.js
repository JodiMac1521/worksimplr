import SiteFooter from '../marketing/SiteFooter';
import SiteHeader from '../marketing/SiteHeader';
import Link from 'next/link';

const SERIF = "'DM Serif Display', serif";

const title = 'About Work Simplr | On-Demand Student Teams';
const description = 'Meet the people behind Work Simplr and learn how we connect employers with student teams for project work.';
const image = { url: '/og-work-simplr.png', width: 1200, height: 630, alt: 'Work Simplr: on-demand student teams' };

export const metadata = {
  title,
  description,
  alternates: { canonical: '/about' },
  openGraph: { title, description, url: '/about', siteName: 'Work Simplr', type: 'website', images: [image] },
  twitter: { card: 'summary_large_image', title, description, images: [image] },
};

export default function AboutPage() {
  return (
    <div style={{ fontFamily: 'DM Sans, sans-serif', background: 'linear-gradient(160deg,#0A2342 0%,#081A30 40%,#0A2342 100%)', minHeight: '100vh', color: 'white' }}>

      {/* Nav */}
      <SiteHeader />

      {/* Hero */}
      <section style={{ paddingTop: 140, paddingBottom: 80, textAlign: 'center', maxWidth: 760, margin: '0 auto', padding: '140px 24px 80px' }}>
        <div style={{ display: 'inline-block', background: 'rgba(224,123,57,0.1)', border: '1px solid rgba(224,123,57,0.25)', borderRadius: 999, padding: '4px 16px', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', color: '#E07B39', marginBottom: 28 }}>Our Story</div>
        <h1 style={{ fontFamily: SERIF, fontSize: 'clamp(2.2rem,5vw,3.4rem)', fontWeight: 400, lineHeight: 1.15, marginBottom: 24 }}>
          We built the platform we<br />
          <em style={{ color: '#F08C4E' }}>wished had existed.</em>
        </h1>
        <p style={{ fontSize: '1.05rem', color: 'rgba(255,255,255,0.55)', lineHeight: 1.8, maxWidth: 580, margin: '0 auto' }}>
          Work Simplr started with a simple observation: the gap between "we need help" and "deliverable in hand" is where projects go to die. So we built a system to close it.
        </p>
      </section>

      {/* Divider */}
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', maxWidth: 860, margin: '0 auto' }} />


      {/* Team */}
      <section style={{ padding: '72px 24px', maxWidth: 860, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <div style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', color: '#E07B39', marginBottom: 16 }}>The Team</div>
          <h2 style={{ fontFamily: SERIF, fontSize: 'clamp(1.6rem,3vw,2.2rem)', fontWeight: 400 }}>The people behind SprintWork™</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: 32, justifyItems: 'center' }}>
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
            <div key={person.name} style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 20, padding: '36px 32px', maxWidth: 400, width: '100%' }}>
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
              <p style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.55)', lineHeight: 1.75, fontStyle: person.isQuote ? 'italic' : 'normal', margin: 0 }}>
                {person.bio}
              </p>
            </div>
          ))}
        </div>
      </section>

            {/* Founding story */}
      <section className="about-founding-grid" style={{ padding: '72px 24px', maxWidth: 860, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'center' }}>
        <div>
          <div style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', color: '#E07B39', marginBottom: 16 }}>Founded 2021</div>
          <h2 style={{ fontFamily: SERIF, fontSize: 'clamp(1.6rem,3vw,2.2rem)', fontWeight: 400, lineHeight: 1.25, marginBottom: 20 }}>From EdTech veteran to workforce innovator</h2>
          <p style={{ color: 'rgba(255,255,255,0.55)', lineHeight: 1.8, marginBottom: 16 }}>
            After 30+ years scaling products at Pearson and watching organizations struggle to get real work done — not just staffed — our founder Jodi Mac built Work Simplr to solve the root problem.
          </p>
          <p style={{ color: 'rgba(255,255,255,0.55)', lineHeight: 1.8 }}>
            The insight: companies don't fail at execution because they lack talent. They fail because the work was never properly defined, scoped, or structured before anyone started.
          </p>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {[
            { num: '5,000+', label: 'Projects delivered' },
            { num: '98%', label: 'Completion rate' },
            { num: '2 weeks', label: 'Average sprint time' },
            { num: '590+', label: 'School partners' },
          ].map(s => (
            <div key={s.label} style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 12, padding: '18px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '1.4rem', fontFamily: SERIF, color: '#E07B39', fontWeight: 400 }}>{s.num}</span>
              <span style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.45)' }}>{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Mission */}
      <section style={{ background: '#0A2342', padding: '72px 24px', borderTop: '1px solid rgba(255,255,255,0.06)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div style={{ maxWidth: 700, margin: '0 auto', textAlign: 'center' }}>
          <div style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', color: '#E07B39', marginBottom: 20 }}>Mission</div>
          <h2 style={{ fontFamily: SERIF, fontSize: 'clamp(1.6rem,3vw,2.4rem)', fontWeight: 400, lineHeight: 1.3, color: 'white' }}>
            "Get messy work done—as easily as booking a flight."
          </h2>
          <p style={{ marginTop: 24, color: 'rgba(255,255,255,0.45)', fontSize: '0.95rem', lineHeight: 1.7 }}>
            We've built the operating system for getting real work done using AI scoping and emerging talent for execution.
          </p>
        </div>
      </section>

      {/* How we're different */}
      <section style={{ padding: '72px 24px', maxWidth: 960, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <div style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', color: '#E07B39', marginBottom: 16 }}>The Difference</div>
          <h2 style={{ fontFamily: SERIF, fontSize: 'clamp(1.6rem,3vw,2.2rem)', fontWeight: 400 }}>SprintWork™ vs. everything else</h2>
        </div>
        <div className="about-diff-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 20 }}>
          {[
            { label: 'Staffing agencies', vs: 'Place people\nYou manage the work', us: 'We scope, structure\n& deliver outcomes' },
            { label: 'Freelance platforms', vs: 'Browse profiles\nHope for the best', us: 'AI-scoped briefs\n28-day sprint delivery' },
            { label: 'AI alone', vs: 'Time training models\nRisk without audit\nNo repeatability', us: 'Workflow documentation\naudit trail + compounding\noperational knowledge' },
          ].map(c => (
            <div key={c.label} style={{ borderRadius: 16, overflow: 'hidden', border: '1px solid rgba(255,255,255,0.08)' }}>
              <div style={{ background: 'rgba(255,255,255,0.04)', padding: '12px 20px', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>{c.label}</div>
              <div style={{ padding: '20px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                <div>
                  <div style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.3)', marginBottom: 8, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '1px' }}>Them</div>
                  <div style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.4)', lineHeight: 1.6, whiteSpace: 'pre-line' }}>{c.vs}</div>
                </div>
                <div style={{ borderLeft: '1px solid rgba(224,123,57,0.2)', paddingLeft: 16 }}>
                  <div style={{ fontSize: '0.65rem', color: '#E07B39', marginBottom: 8, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px' }}>Us</div>
                  <div style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.75)', lineHeight: 1.6, whiteSpace: 'pre-line' }}>{c.us}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Clients */}
      <section style={{ background: '#0A2342', padding: '56px 24px', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div style={{ maxWidth: 860, margin: '0 auto', textAlign: 'center' }}>
          <div style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)', marginBottom: 32 }}>Trusted by</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center', gap: 40 }}>
            {['/logo-gates-white.svg','/logo-electude.png','/logo-vista.png','/logo-edl-new.svg','/logo-cuboulder-white.png'].map(src => (
              <img key={src} src={src} alt="" style={{ height: 32, width: 'auto', opacity: 0.6, filter: 'brightness(1.2)', objectFit: 'contain' }} />
            ))}
          </div>
        </div>
      </section>
{/* CTA */}
      <section style={{ padding: '72px 24px', textAlign: 'center' }}>
        <h2 style={{ fontFamily: SERIF, fontSize: 'clamp(1.6rem,3vw,2.4rem)', fontWeight: 400, marginBottom: 16 }}>Ready to run your first sprint?</h2>
        <p style={{ color: 'rgba(255,255,255,0.45)', marginBottom: 32, fontSize: '0.95rem' }}>Join 200+ companies who've stopped managing work and started shipping it.</p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
          <Link href="/register?role=employer" style={{ padding: '14px 36px', background: '#E07B39', borderRadius: 999, color: 'white', textDecoration: 'none', fontWeight: 600, fontSize: '0.95rem', boxShadow: '0 8px 24px rgba(224,123,57,0.4)' }}>Start a Sprint →</Link>
          <Link href="/students" style={{ padding: '14px 28px', border: '1px solid rgba(255,255,255,0.15)', borderRadius: 999, color: 'rgba(255,255,255,0.7)', textDecoration: 'none', fontSize: '0.95rem' }}>Join as a Sprint-Tern™</Link>
        </div>
      </section>

      {/* Footer */}
      <SiteFooter />
    </div>
  );
}
