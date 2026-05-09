'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import Nav from '@/components/Nav';
import StatusRow from '@/components/StatusRow';
import Footer from '@/components/Footer';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ArrowIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M7 17 17 7" /><path d="M8 7h9v9" />
  </svg>
);

const values = [
  { num: 'i.', title: 'An hour is the unit of dental care.', body: 'Not fifteen minutes, not forty. An hour is what\'s needed to listen, examine, plan and explain — and so an hour is what we book.' },
  { num: 'ii.', title: 'The chair belongs to the patient.', body: 'You can stop us, ask us to repeat, ask us to wait. We will not be offended. The work is yours; we are operating it.' },
  { num: 'iii.', title: 'Plans are written, not sold.', body: 'Every treatment plan goes home with you on paper, with prices, alternatives, and the option to do nothing at all clearly listed.' },
  { num: 'iv.', title: 'Restorative work has names attached.', body: 'We use three labs, all in Adelaide. Every crown is signed by the technician who built it. We know them, you can meet them.' },
  { num: 'v.', title: 'Cosmetic work waits a fortnight.', body: 'No final veneer is cut without two weeks of living with the temporary first. The mouth has opinions; we\'d like to hear them.' },
  { num: 'vi.', title: 'The room should not smell like a clinic.', body: 'Cedar in the diffuser, no surgical lights overhead, a quiet woodwind in the speakers. Small things, accumulated patiently.' },
];

const team = [
  { name: 'Dr Ellen Wren', role: 'Principal · Founder', bio: 'BDS Adelaide, FICOI. Twenty-two years in implant and restorative dentistry. Likes long winter mornings and short consultations.', tags: ['Implants', 'Cosmetic'], img: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=600&q=80&auto=format&fit=crop' },
  { name: 'Dr Anand Iyer', role: 'Senior Dentist', bio: 'BDSc Melbourne, FRACDS. Joined in 2014. Reads philosophy between patients; once finished a chapter during a long bond cure.', tags: ['General', 'Endodontics'], img: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=600&q=80&auto=format&fit=crop' },
  { name: 'Dr Maeve Ó Laoghaire', role: 'Dentist', bio: 'BDS Trinity College Dublin. The most patient hand with anxious adult patients. Speaks Irish and exclusively softly.', tags: ['Anxious patients', 'General'], img: 'https://images.unsplash.com/photo-1607990281513-2c110a25bd8c?w=600&q=80&auto=format&fit=crop' },
  { name: 'Dr Tomás Reyes', role: 'Paediatric Dentist', bio: 'BDSc, MDSc Paediatric. Father of three; reformed source of dental fear. Keeps a small drawer of stickers most adults also accept.', tags: ['Children', 'Family'], img: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=600&q=80&auto=format&fit=crop' },
];

const timeline = [
  { year: '2004', title: 'Two chairs above a bookshop on Tynte Street.', body: 'Dr Wren opens with one assistant, one chair, and the conviction that an hour-long consultation is the minimum unit of decent care.', tag: '— Founded' },
  { year: '2009', title: 'First in Adelaide to use guided implant surgery.', body: 'A modest CBCT scanner arrives in the back room. We start writing surgical guides for every implant placement we make.', tag: '— First in SA' },
  { year: '2014', title: 'Dr Iyer joins, doubling the chairs to four.', body: 'The bookshop downstairs closes; we expand into the lower floor. The original waiting-room sofa is kept, somewhat against advice.', tag: '— Expansion' },
  { year: '2018', title: 'In-house lab, by appointment.', body: 'We open a small milling lab at the back of the practice — same-day temporary crowns become standard for every implant case.', tag: '— Same-day' },
  { year: '2022', title: 'A children\'s chair, a quieter one.', body: 'Dr Reyes joins to start the paediatric programme. We build a chair with no overhead surgical light and a window that opens onto the courtyard.', tag: '— Paediatrics' },
  { year: '2026', title: 'Twenty-two years, four chairs, no plans for a fifth.', body: 'We measure ourselves not by waiting-list length but by the quietness of the room when you arrive. So far, so good.', tag: '— Today' },
];

export default function AboutPage() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.page-header', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', delay: 0.1 });
      gsap.fromTo('.about-hero-img', { scale: 0.97, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: '.about-hero-img', start: 'top 85%' } });
      gsap.fromTo('.values-head', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: '.values-head', start: 'top 85%' } });
      gsap.fromTo('.value-row-anim', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55, ease: 'power3.out', stagger: 0.08, scrollTrigger: { trigger: '.values-grid', start: 'top 82%' } });
      gsap.fromTo('.team-card-anim', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out', stagger: 0.1, scrollTrigger: { trigger: '.team-grid', start: 'top 82%' } });
      gsap.fromTo('.timeline-row-anim', { x: -20, opacity: 0 }, { x: 0, opacity: 1, duration: 0.55, ease: 'power3.out', stagger: 0.1, scrollTrigger: { trigger: '.timeline-rows', start: 'top 82%' } });
      gsap.fromTo('.coral-callout', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: '.coral-callout', start: 'top 85%' } });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <div className="page" ref={ref}>
      <div className="shell">
        <StatusRow />
        <Nav />

        <header className="page-header">
          <div>
            <div className="crumb">
              <span>About</span>
              <span className="crumb-dot" />
              <span>Twenty-two years on Tynte Street</span>
            </div>
            <h1>A small practice<br />that stayed small,<br />on purpose.</h1>
          </div>
          <p className="page-lead">
            Adelaide Dental was founded in 2004 by Dr Ellen Wren on the conviction that good dentistry is unhurried dentistry. Twenty-two years and four chairs later, we still work the same way.
          </p>
        </header>

        {/* Hero image */}
        <div className="about-hero-img" style={{ margin: '16px 14px 0', borderRadius: 22, overflow: 'hidden', height: 520, position: 'relative' }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=1600&q=80&auto=format&fit=crop" alt="Inside the Adelaide Dental practice" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          <span style={{ position: 'absolute', left: 24, bottom: 24, background: 'var(--canvas)', borderRadius: 9999, padding: '8px 16px', fontSize: 11, letterSpacing: '1.4px', textTransform: 'uppercase', color: 'var(--ink)' }}>
            12 Tynte Street · North Adelaide · 2026
          </span>
        </div>

        {/* Values */}
        <section style={{ padding: '96px 28px' }}>
          <div className="values-head" style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 64, alignItems: 'end', marginBottom: 56 }}>
            <div>
              <span className="eyebrow">What we believe</span>
              <h2 className="serif-display" style={{ fontSize: 'clamp(48px, 5.4vw, 76px)', marginTop: 16 }}>
                Six convictions, one chair,<br />and a long memory of what works.
              </h2>
            </div>
            <p style={{ fontSize: 18, lineHeight: 1.4, color: 'var(--body-strong)', margin: 0 }}>
              We wrote these down on the back of a treatment plan in 2004 and have not had reason to revise them since.
            </p>
          </div>
          <div className="values-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', borderTop: '1px solid var(--hairline)' }}>
            {values.map((v, i) => (
              <div key={v.num} className="value-row-anim" style={{ display: 'grid', gridTemplateColumns: '80px 1fr', gap: 32, padding: '32px 32px 32px 0', borderBottom: '1px solid var(--hairline)', ...(i % 2 === 0 ? { borderRight: '1px solid var(--hairline)', paddingRight: 64 } : { paddingLeft: 64 }) }}>
                <span style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 28, color: 'var(--primary)' }}>{v.num}</span>
                <div>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 30, lineHeight: 1.05, letterSpacing: '-0.4px', color: 'var(--ink)', margin: '0 0 12px' }}>{v.title}</h3>
                  <p style={{ fontSize: 16, lineHeight: 1.55, color: 'var(--body)', margin: 0, maxWidth: '38ch' }}>{v.body}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Team */}
        <section style={{ background: 'var(--surface-card)', margin: '0 14px', borderRadius: 22, padding: '80px 56px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 64, alignItems: 'end', marginBottom: 48 }}>
            <div>
              <span className="eyebrow">The chair-side team</span>
              <h2 className="serif-display" style={{ fontSize: 'clamp(44px, 5vw, 72px)', marginTop: 12 }}>
                Eight people, four chairs,<br />twenty-two combined years.
              </h2>
            </div>
            <p style={{ fontSize: 18, lineHeight: 1.4, color: 'var(--body-strong)', margin: 0 }}>
              We hire slowly and rarely. The clinician you meet on day one is the clinician you&apos;ll see at every six-monthly review.
            </p>
          </div>
          <div className="team-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
            {team.map((t) => (
              <article key={t.name} className="team-card-anim" style={{ background: 'var(--canvas)', borderRadius: 18, padding: 16, display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div style={{ aspectRatio: '4/5', borderRadius: 12, background: 'var(--surface-card)', overflow: 'hidden' }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={t.img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 26, lineHeight: 1, letterSpacing: '-0.3px', color: 'var(--ink)', margin: 0 }}>{t.name}</h3>
                  <span style={{ fontSize: 11, letterSpacing: '1.4px', textTransform: 'uppercase', color: 'var(--muted)' }}>{t.role}</span>
                </div>
                <p style={{ fontSize: 14, lineHeight: 1.55, color: 'var(--body)', margin: 0 }}>{t.bio}</p>
                <div style={{ display: 'flex', gap: 8, borderTop: '1px solid var(--hairline)', paddingTop: 12, fontSize: 13, color: 'var(--muted)', flexWrap: 'wrap' }}>
                  {t.tags.map((tag) => <span key={tag}>{tag}</span>)}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Timeline */}
        <section style={{ padding: '96px 28px' }}>
          <div style={{ maxWidth: '60ch', marginBottom: 48 }}>
            <span className="eyebrow">A short history</span>
            <h2 className="serif-display" style={{ fontSize: 'clamp(48px, 5.4vw, 76px)', marginTop: 16 }}>
              Twenty-two years, told<br />in seven sentences.
            </h2>
          </div>
          <div className="timeline-rows">
            {timeline.map((t) => (
              <div key={t.year} className="timeline-row-anim" style={{ display: 'grid', gridTemplateColumns: '200px 1fr 200px', gap: 32, padding: '28px 0', borderTop: '1px solid var(--hairline)', alignItems: 'baseline' }}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 44, letterSpacing: '-0.6px', color: 'var(--ink)' }}>{t.year}</div>
                <div>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 28, lineHeight: 1.1, color: 'var(--ink)', letterSpacing: '-0.3px', margin: '0 0 8px' }}>{t.title}</h3>
                  <p style={{ fontSize: 16, lineHeight: 1.55, color: 'var(--body)', margin: 0, maxWidth: '50ch' }}>{t.body}</p>
                </div>
                <div style={{ fontSize: 11, letterSpacing: '1.4px', textTransform: 'uppercase', color: 'var(--muted)', textAlign: 'right' }}>{t.tag}</div>
              </div>
            ))}
            <div style={{ borderBottom: '1px solid var(--hairline)' }} />
          </div>
        </section>

        {/* Coral callout */}
        <section className="section">
          <div className="coral-callout">
            <div>
              <span className="eyebrow on-coral">Visiting for the first time</span>
              <h2 className="callout-headline">A 60-minute consult is<br />where every story starts.</h2>
              <p className="callout-lead">A dentist, a hygiene check, two diagnostic photographs, a written plan to take home. No quotes will follow you by email afterwards.</p>
            </div>
            <div className="callout-ctas">
              <Link href="/contact" className="cta-pill on-coral">
                Book your first visit
                <span className="cta-pill-arrow" style={{ background: 'var(--ink)', color: 'var(--canvas)' }}><ArrowIcon /></span>
              </Link>
              <Link href="/services" className="text-link on-coral">Or browse services →</Link>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </div>
  );
}
