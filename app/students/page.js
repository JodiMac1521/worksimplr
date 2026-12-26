'use client';
import SiteFooter from '../marketing/SiteFooter';
import { useState } from 'react';
import { supabase } from '../../lib/supabase';
import Link from 'next/link';

const SERIF = "'DM Serif Display', serif";
const studentLandingCss = "\n@font-face{font-family:StudentScript;src:url('/review-media/Caveat_700Bold.ttf') format('truetype');font-weight:700;font-display:swap}\n.ws-students-landing{font:16px/1.55 system-ui,sans-serif}\n.ws-students-landing h1,.ws-students-landing h2{font-family:system-ui,sans-serif!important;font-weight:750!important;letter-spacing:-.045em;line-height:1.1}\n.ws-students-landing .student-script{font-family:StudentScript,'Segoe Print',cursive;font-weight:700;font-size:1.21em;font-style:normal;letter-spacing:0;display:inline-block;color:#ffad78;transform:rotate(-3deg)}\n.ws-students-landing .student-kicker{font-size:.75rem;font-weight:750;letter-spacing:1.6px;text-transform:uppercase;color:#ffad78;margin-bottom:12px}\n.ws-students-landing .student-heading{text-align:center;font-size:clamp(1.7rem,3vw,2.5rem);max-width:900px;margin:0 auto 30px;color:inherit}\n.ws-students-landing .student-benefit-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}\n.ws-students-landing .student-benefit{min-width:0;border:1px solid #ffffff22;background:#ffffff07;border-radius:12px;padding:26px 18px;display:flex;align-items:center;flex-direction:column;text-align:center}\n.ws-students-landing .student-benefit svg{width:32px;height:32px;color:#ffad78;margin-bottom:14px;flex-shrink:0}\n.ws-students-landing .student-benefit h3{font-size:1rem;font-weight:750;color:#fff;margin:0 0 8px}\n.ws-students-landing .student-benefit p{font-size:.9rem;line-height:1.55;color:#d7e4f2;margin:0}\n.ws-students-landing .student-work{background:#f6f3ec;color:#102943;padding:64px 24px}\n.ws-students-landing .student-work .student-kicker,.ws-students-landing .student-schools .student-kicker{color:#99501e}\n.ws-students-landing .student-work-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;max-width:1080px;margin:0 auto}\n.ws-students-landing .student-work-card{background:#fff;border:1px solid #d9dfe3;border-radius:12px;padding:24px;min-width:0}\n.ws-students-landing .student-work-card h3{font:750 1.15rem/1.25 system-ui,sans-serif;margin:0 0 8px;color:#0a2342}\n.ws-students-landing .student-work-card p{font-size:.95rem;line-height:1.65;color:#354a5f;margin:0}\n.ws-students-landing .student-schools{background:#fff;color:#102943;padding:48px 24px;text-align:center}\n.ws-students-landing .student-school-logos{max-width:1000px;margin:26px auto 0;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:24px;align-items:center}\n.ws-students-landing .student-school-logos img{width:100%;max-width:170px;height:70px;object-fit:contain;margin:auto}\n.ws-students-landing .student-schools .student-reach{color:#99501e;font-size:clamp(2.4rem,5vw,4rem);font-weight:800;letter-spacing:-.055em;line-height:1}\n@media(max-width:830px){.ws-students-landing .student-benefit-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.ws-students-landing .student-work-grid{grid-template-columns:1fr}}\n@media(max-width:520px){.ws-students-landing .student-benefit-grid{gap:10px}.ws-students-landing .student-benefit{padding:18px 10px}.ws-students-landing .student-benefit h3{font-size:.95rem}.ws-students-landing .student-benefit p{font-size:.82rem}.ws-students-landing .student-school-logos{grid-template-columns:repeat(2,minmax(0,1fr));gap:18px}.ws-students-landing .student-school-logos img{height:56px}}\n";

export default function StudentsPage() {
  const [step, setStep] = useState(0); // 0=landing, 1=form, 2=done
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [school, setSchool] = useState('');
  const [major, setMajor] = useState('');
  const [year, setYear] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const inputStyle = {
    width: '100%', padding: '13px 16px', background: 'rgba(255,255,255,0.06)',
    border: '1px solid rgba(255,255,255,0.12)', borderRadius: 10, fontSize: '0.95rem',
    outline: 'none', boxSizing: 'border-box', fontFamily: 'inherit', color: 'white',
  };

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true); setError('');
    const { error: err } = await supabase.from('student_applications').insert({
      full_name: fullName.trim(), email: email.trim(), school: school.trim(), major: major.trim() || null, year,
    });
    if (err) { setError('Something went wrong and your application was not sent. Please try again, or email jodi@worksimplr.com.'); setLoading(false); return; }
    setStep(2); setLoading(false);
  }

  if (step === 2) return (
    <div style={{ minHeight: '100vh', background: '#081A30', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'DM Sans, sans-serif' }}>
      <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 20, padding: '56px 48px', maxWidth: 460, width: '100%', textAlign: 'center' }}>
        <div style={{ width: 72, height: 72, background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.25)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', margin: '0 auto 24px' }}>🎓</div>
        <h2 style={{ fontFamily: SERIF, fontSize: '1.8rem', fontWeight: 400, color: 'white', marginBottom: 12 }}>Application received</h2>
        <p style={{ color: 'rgba(255,255,255,0.5)', marginBottom: 32, lineHeight: 1.7 }}>
          Thanks for applying. We'll reach out at <strong style={{ color: 'rgba(255,255,255,0.8)' }}>{email}</strong> when a sprint matches your skills.
        </p>
        <Link href="/" style={{ display: 'block', padding: '14px', background: '#E07B39', color: 'white', borderRadius: 999, textDecoration: 'none', fontWeight: 600 }}>Back to homepage →</Link>
      </div>
    </div>
  );

  return (
    <div style={{ fontFamily: 'DM Sans, sans-serif', background: '#081A30', minHeight: '100vh', color: 'white' }}>

      {/* Nav */}
      <nav style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50, background: 'rgba(8,26,48,0.95)', backdropFilter: 'blur(12px)', borderBottom: '1px solid rgba(255,255,255,0.06)', padding: '0 24px', height: 60, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Link href="/" style={{ textDecoration: 'none' }}>
          <img src="/logo.png" alt="Work Simplr" style={{ height: 40, width: 'auto' }} />
        </Link>
      </nav>

      {step === 0 ? (
        /* Landing */
        <div className="ws-students-landing">
          <style>{studentLandingCss}</style>
          {/* Hero */}
          <section style={{ paddingTop: 120, paddingBottom: 72, textAlign: 'center', padding: '120px 24px 72px', maxWidth: 780, margin: '0 auto' }}>
            <div style={{ display: 'inline-block', background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.2)', borderRadius: 999, padding: '4px 16px', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', color: '#22C55E', marginBottom: 28 }}>Sprint-Tern™ Program</div>
            <h1 style={{ fontFamily: SERIF, fontSize: 'clamp(2rem,5vw,3.2rem)', fontWeight: 400, lineHeight: 1.15, marginBottom: 20 }}>
              Real work. Real pay.<br /><em className="student-script">No coffee runs.</em>
            </h1>
            <p style={{ fontSize: '1.05rem', color: '#d7e4f2', lineHeight: 1.8, maxWidth: 540, margin: '0 auto 40px' }}>
              Sprint-Terns™ work on structured 28-day projects for real companies — getting paid, building a portfolio, and earning verified credentials along the way.
            </p>
            <button onClick={() => setStep(1)} style={{ padding: '14px 40px', background: '#E07B39', border: 'none', borderRadius: 999, color: 'white', fontWeight: 600, fontSize: '1rem', cursor: 'pointer', boxShadow: '0 8px 24px rgba(224,123,57,0.4)', fontFamily: 'inherit' }}>
              Apply as a Sprint-Tern™ →
            </button>
            <div style={{ marginTop: 16, fontSize: '0.82rem', color: '#b9c9d9' }}>Takes 3 minutes · No resume required to start</div>
          </section>

          {/* What you get */}
          <section style={{ background: '#0A2342', padding: '64px 24px', borderTop: '1px solid rgba(255,255,255,0.10)' }}>
            <div style={{ maxWidth: 1160, margin: '0 auto' }}>
              <div style={{ textAlign: 'center' }}>
                <p className="student-kicker">What you get</p>
                <h2 className="student-heading">More than an internship. Better than a side hustle.</h2>
              </div>
              <div className="student-benefit-grid">
                {[
                  { path: 'M12 2v20M17 6H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6', title: 'Get Paid', desc: 'Competitive pay per sprint — directly deposited after delivery.' },
                  { path: 'M12 2l3 3 4 1 1 4 2 3-2 3-1 4-4 1-3 3-3-3-4-1-1-4-2-3 2-3 1-4 4-1z M8 12l3 3 5-6', title: 'Verified Credentials', desc: 'Earn Accredible badges that prove your skills to future employers.' },
                  { path: 'M3 7h18v14H3z M8 7V4h8v3 M3 12h18 M10 12v2h4v-2', title: 'Real Portfolio', desc: 'Deliverables you can show — not theoretical coursework.' },
                  { path: 'M4 4h16v12H4z M2 20h20 M8 8h8 M8 12h5', title: 'Work Remotely', desc: 'All sprints are remote. Work from anywhere in the US.' },
                ].map(f => (
                  <article key={f.title} className="student-benefit">
                    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={f.path} /></svg>
                    <h3>{f.title}</h3>
                    <p>{f.desc}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="student-work" aria-labelledby="student-work-heading">
            <div style={{textAlign:'center'}}>
              <p className="student-kicker">Real projects</p>
              <h2 className="student-heading" id="student-work-heading">What kind of work could you do?</h2>
            </div>
            <div className="student-work-grid">
              {[
                {title:'Market research',desc:'Research a market, compare competitors and organize findings for a business team.'},
                {title:'Product testing',desc:'Try a product or learning experience, document where users get stuck and share what you observed.'},
                {title:'Data cleanup',desc:'Review records, check information against sources and flag inconsistencies.'}
              ].map(work => <article className="student-work-card" key={work.title}><h3>{work.title}</h3><p>{work.desc}</p></article>)}
            </div>
          </section>

          <section className="student-schools" aria-labelledby="student-schools-heading">
            <p className="student-kicker">Our reach</p>
            <h2 id="student-schools-heading" className="student-heading" style={{marginBottom:10}}><span className="student-reach">1,000+</span> schools</h2>
            <p style={{color:'#354a5f',fontSize:'1rem'}}>A few of the schools in our network.</p>
            <div className="student-school-logos">
              {[
                ['/logos/cu.png','University of Colorado Boulder'],
                ['/logos/csu.png','Colorado State University'],
                ['/logos/acc.svg','Arapahoe Community College'],
                ['/logos/nc.png','NC State University']
              ].map(([src,name]) => <img key={name} src={src} alt={name} width="170" height="70" loading="lazy" />)}
            </div>
          </section>

          {/* How it works for students */}
          <section style={{ padding: '64px 24px', maxWidth: 760, margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: 40 }}>
              <div style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', color: '#E07B39', marginBottom: 12 }}>The Process</div>
              <h2 style={{ fontFamily: SERIF, fontSize: 'clamp(1.4rem,3vw,1.9rem)', fontWeight: 400 }}>How a Sprint-Tern™ engagement works</h2>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
              {[
                { num: '01', title: 'Apply & get matched', desc: 'Tell us your skills, school, and interests. TalentOS matches you to a live sprint within 48 hours.' },
                { num: '02', title: 'Get scoped work', desc: 'You receive a structured brief with clear deliverables, milestones, and a deadline. No guessing.' },
                { num: '03', title: 'Execute the sprint', desc: 'Work with your team over 28 days using our SprintWork™ methodology. A manager reviews your output.' },
                { num: '04', title: 'Deliver & get paid', desc: 'Submit your deliverable, pass QA, get paid. Earn a verified Accredible credential for your portfolio.' },
              ].map((s, i) => (
                <div key={s.num} style={{ display: 'flex', gap: 24, paddingBottom: 32, borderLeft: i < 3 ? '1px solid rgba(224,123,57,0.2)' : 'none', marginLeft: 20, paddingLeft: 32, position: 'relative' }}>
                  <div style={{ position: 'absolute', left: -20, top: 0, width: 40, height: 40, background: '#0A2342', border: '2px solid #E07B39', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', fontWeight: 800, color: '#E07B39', flexShrink: 0 }}>{s.num}</div>
                  <div>
                    <div style={{ fontWeight: 700, color: 'white', marginBottom: 6, fontSize: '1rem' }}>{s.title}</div>
                    <div style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.5)', lineHeight: 1.7 }}>{s.desc}</div>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ textAlign: 'center', marginTop: 16 }}>
              <button onClick={() => setStep(1)} style={{ padding: '14px 40px', background: '#E07B39', border: 'none', borderRadius: 999, color: 'white', fontWeight: 600, fontSize: '1rem', cursor: 'pointer', fontFamily: 'inherit', boxShadow: '0 8px 24px rgba(224,123,57,0.35)' }}>
                Apply Now →
              </button>
            </div>
          </section>
        </div>
      ) : (
        /* Application form */
        <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '80px 24px 40px' }}>
          <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 20, padding: '48px', maxWidth: 500, width: '100%' }}>
            <div style={{ marginBottom: 32 }}>
              <div style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', color: '#22C55E', marginBottom: 12 }}>Sprint-Tern™ Application</div>
              <h2 style={{ fontFamily: SERIF, fontSize: '2rem', fontWeight: 400, color: 'white', marginBottom: 8 }}>Tell us about yourself</h2>
              <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.875rem' }}>Takes 3 minutes. We'll match you to a sprint within 48 hours.</p>
            </div>

            {error && <div style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.25)', borderRadius: 8, padding: '10px 14px', color: '#ef4444', fontSize: '0.85rem', marginBottom: 20 }}>{error}</div>}

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <input style={inputStyle} type="text" placeholder="Full name" value={fullName} onChange={e => setFullName(e.target.value)} required />
              <input style={inputStyle} type="email" placeholder="School email (you@university.edu)" value={email} onChange={e => setEmail(e.target.value)} required />
              <input style={inputStyle} type="text" placeholder="University or college" value={school} onChange={e => setSchool(e.target.value)} required />
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <input style={inputStyle} type="text" placeholder="Major / field of study" value={major} onChange={e => setMajor(e.target.value)} />
                <select style={{ ...inputStyle, appearance: 'none' }} value={year} onChange={e => setYear(e.target.value)} required>
                  <option value="" style={{ background: '#0A2342' }}>Year in school</option>
                  {['Freshman','Sophomore','Junior','Senior','Graduate'].map(y => (
                    <option key={y} value={y} style={{ background: '#0A2342' }}>{y}</option>
                  ))}
                </select>
              </div>

              <button type="submit" disabled={loading} style={{ padding: '14px', background: loading ? 'rgba(224,123,57,0.5)' : '#E07B39', border: 'none', borderRadius: 999, color: 'white', fontWeight: 700, fontSize: '0.95rem', cursor: loading ? 'not-allowed' : 'pointer', fontFamily: 'inherit', marginTop: 8 }}>
                {loading ? 'Sending application...' : 'Apply as Sprint-Tern™ →'}
              </button>
            </form>
          </div>
        </div>
      )}

      <SiteFooter />
    </div>
  );
}
