'use client';

import Link from 'next/link';
import Nav from '@/components/Nav';
import StatusRow from '@/components/StatusRow';
import Footer from '@/components/Footer';
import HomeAnimations from '@/components/HomeAnimations';

const ArrowIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M7 17 17 7" /><path d="M8 7h9v9" />
  </svg>
);

export default function HomePage() {
  return (
    <div className="page">
      <div className="shell">
        <HomeAnimations />
        <StatusRow />
        <Nav />

        {/* ---- Hero ---- */}
        <section style={{ display: 'grid', gridTemplateColumns: '1.18fr 1fr', gap: 14, padding: '14px 14px 0' }}>
          {/* Left column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {/* Headline card */}
            <div className="hero-headline-card" style={{ background: 'var(--surface-card)', borderRadius: 22, padding: '36px 36px 28px', display: 'flex', flexDirection: 'column', gap: 24 }}>
              <h1 className="hero-title" style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 'clamp(72px, 9vw, 132px)', lineHeight: 0.92, letterSpacing: -3, color: 'var(--ink)', margin: 0 }}>
                All your<br />dentistry.
              </h1>
              <div className="hero-thumbs-row" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 4 }}>
                <span className="eyebrow" style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
                  <span style={{ width: 22, height: 1, background: 'var(--muted)', display: 'inline-block' }} />
                  Restore missing teeth
                </span>
                <Link href="/services" style={{ fontSize: 12, letterSpacing: '1.4px', textTransform: 'uppercase', color: 'var(--ink)' }}>
                  All restorative work →
                </Link>
              </div>
              <div className="hero-thumbs" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <article className="thumb-card" style={{ position: 'relative', aspectRatio: '1.3/1', borderRadius: 16, background: 'linear-gradient(160deg,#f8f1e3 0%,#ebdfca 100%)', overflow: 'hidden', display: 'grid', placeItems: 'center' }}>
                  <span style={{ position: 'absolute', top: 14, left: 14, fontSize: 11, letterSpacing: '1.4px', textTransform: 'uppercase', color: 'var(--ink)', background: 'rgba(250,249,245,0.8)', padding: '5px 10px', borderRadius: 9999, backdropFilter: 'blur(4px)' }}>
                    01 · Crown
                  </span>
                  <svg viewBox="0 0 200 200" aria-hidden="true" style={{ width: '76%', height: '76%' }}>
                    <defs>
                      <linearGradient id="t1" x1="0" x2="0" y1="0" y2="1">
                        <stop offset="0" stopColor="#fefcf5" /><stop offset="1" stopColor="#e8e0d2" />
                      </linearGradient>
                    </defs>
                    <ellipse cx="100" cy="170" rx="60" ry="6" fill="#0000000f" />
                    <path d="M70 70 q-6 -22 8 -34 q14 -10 22 0 q8 -10 22 0 q14 12 8 34 q-2 14 -12 30 q-10 14 -18 14 q-8 0 -18 -14 q-10 -16 -12 -30Z" fill="url(#t1)" stroke="#3d3d3a" strokeWidth="1.2" />
                    <path d="M100 60 q-3 16 0 30" stroke="#3d3d3a" strokeWidth="1" fill="none" opacity="0.5" />
                    <rect x="96" y="118" width="8" height="36" rx="2" fill="#cc785c" />
                    <rect x="92" y="116" width="16" height="6" rx="1.5" fill="#3d3d3a" />
                  </svg>
                </article>
                <article className="thumb-card" style={{ position: 'relative', aspectRatio: '1.3/1', borderRadius: 16, background: 'linear-gradient(160deg,#f1e6db 0%,#d9bfa8 100%)', overflow: 'hidden', display: 'grid', placeItems: 'center' }}>
                  <span style={{ position: 'absolute', top: 14, left: 14, fontSize: 11, letterSpacing: '1.4px', textTransform: 'uppercase', color: 'var(--ink)', background: 'rgba(250,249,245,0.8)', padding: '5px 10px', borderRadius: 9999, backdropFilter: 'blur(4px)' }}>
                    02 · Implant
                  </span>
                  <svg viewBox="0 0 200 200" aria-hidden="true" style={{ width: '76%', height: '76%' }}>
                    <defs>
                      <linearGradient id="t2" x1="0" x2="0" y1="0" y2="1">
                        <stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#f0e8da" />
                      </linearGradient>
                    </defs>
                    <path d="M30 130 Q100 120 170 130 L170 200 L30 200 Z" fill="#cc785c" opacity="0.18" />
                    <path d="M100 50 q-12 0 -16 14 l-2 14 l8 4 l-4 14 l8 4 l-4 14 l8 4 l-4 14 l4 6 l4 -6 l-4 -14 l8 -4 l-4 -14 l8 -4 l-4 -14 l8 -4 l-2 -14 q-4 -14 -16 -14Z" fill="url(#t2)" stroke="#3d3d3a" strokeWidth="1.2" strokeLinejoin="round" />
                    <ellipse cx="100" cy="50" rx="18" ry="8" fill="#3d3d3a" />
                    <line x1="92" y1="90" x2="108" y2="90" stroke="#3d3d3a" strokeWidth="0.8" opacity="0.5" />
                    <line x1="92" y1="108" x2="108" y2="108" stroke="#3d3d3a" strokeWidth="0.8" opacity="0.5" />
                    <line x1="92" y1="126" x2="108" y2="126" stroke="#3d3d3a" strokeWidth="0.8" opacity="0.5" />
                  </svg>
                </article>
              </div>
            </div>

            {/* CTA card */}
            <div className="hero-cta-card" style={{ background: 'var(--surface-cream-strong)', borderRadius: 22, padding: '28px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 24 }}>
              <div>
                <span className="eyebrow">Consultation</span>
                <p style={{ fontFamily: 'var(--font-display)', fontSize: 38, lineHeight: 1.05, letterSpacing: '-0.6px', color: 'var(--ink)', margin: '8px 0 0' }}>
                  Dental restoration<br />services.
                </p>
              </div>
              <Link href="/contact" className="cta-pill">
                Book online
                <span className="cta-pill-arrow"><ArrowIcon /></span>
              </Link>
            </div>
          </div>

          {/* Right column: portrait */}
          <div style={{ display: 'flex' }}>
            <div className="hero-portrait" style={{ position: 'relative', width: '100%', borderRadius: 22, overflow: 'hidden', background: 'var(--surface-card)' }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=900&q=80&auto=format&fit=crop"
                alt="Patient smiling"
                style={{ width: '100%', height: '100%', minHeight: 660, objectFit: 'cover', objectPosition: 'center 18%' }}
              />
              <div style={{ position: 'absolute', left: 16, right: 16, bottom: 16, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                {[
                  { text: 'The process\nof installing\nimplants' },
                  { text: 'Caring for\ndental\nimplants' },
                ].map((card, i) => (
                  <Link
                    key={i}
                    href="/case-studies"
                    style={{ background: 'var(--canvas)', borderRadius: 16, padding: 18, display: 'flex', flexDirection: 'column', gap: 28, color: 'var(--ink)', fontFamily: 'var(--font-display)', fontSize: 24, lineHeight: 1.05, letterSpacing: '-0.4px', minHeight: 130, transition: 'background-color 160ms ease' }}
                    onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = 'var(--primary)'; (e.currentTarget as HTMLElement).style.color = 'white'; }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = 'var(--canvas)'; (e.currentTarget as HTMLElement).style.color = 'var(--ink)'; }}
                  >
                    <span style={{ width: 36, height: 36, borderRadius: '50%', background: 'var(--ink)', color: 'var(--canvas)', display: 'grid', placeItems: 'center' }}>
                      <ArrowIcon />
                    </span>
                    <span style={{ whiteSpace: 'pre-line' }}>{card.text}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ---- Marquee ---- */}
        <div className="marquee">
          <div className="marquee-track">
            {['General & Family', '·', 'Implant Dentistry', '·', 'Cosmetic Restoration', '·', 'Orthodontics', '·', 'Children\'s Dentistry', '·', 'Sleep & Airway', '·', 'General & Family', '·', 'Implant Dentistry', '·', 'Cosmetic Restoration', '·', 'Orthodontics', '·'].map((item, i) => (
              <span key={i}>{item}</span>
            ))}
          </div>
        </div>

        {/* ---- Approach ---- */}
        <section className="section" style={{ display: 'flex', flexDirection: 'column', gap: 56 }}>
          <div className="approach-head" style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 48, alignItems: 'end' }}>
            <div>
              <span className="eyebrow">Our approach</span>
              <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 'clamp(48px, 5.4vw, 76px)', lineHeight: 1, letterSpacing: '-1.4px', color: 'var(--ink)', margin: '16px 0 0' }}>
                A quieter chair, a slower<br />conversation, better dentistry.
              </h2>
            </div>
            <p style={{ fontSize: 18, lineHeight: 1.4, color: 'var(--body-strong)', margin: 0, maxWidth: '38ch' }}>
              Adelaide Dental was founded on the belief that dental care belongs in a calm room, with someone who listens before they reach for the handpiece.
            </p>
          </div>

          <div className="approach-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
            {[
              { num: '01', title: 'One dentist, one chair, one hour.', body: 'Every appointment runs a full hour with the same clinician you\'ll see next year. No conveyor belt, no rotating new faces.' },
              { num: '02', title: 'Plans you can read in a sitting.', body: 'Treatment plans are written in plain language with the price beside each line. We\'ll happily walk you through the alternatives we did not choose.' },
              { num: '03', title: 'Restorative work that lasts.', body: 'Crowns, bridges and implants from labs we know by name. Lifetime warranty on every implant we place.' },
            ].map((card) => (
              <article key={card.num} className="approach-card" style={{ background: 'var(--canvas)', border: '1px solid var(--hairline)', borderRadius: 18, padding: 32, display: 'flex', flexDirection: 'column', gap: 14, minHeight: 260 }}>
                <span style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 22, color: 'var(--primary)' }}>{card.num}</span>
                <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 28, letterSpacing: '-0.4px', lineHeight: 1.1, color: 'var(--ink)', margin: 0, maxWidth: '18ch' }}>{card.title}</h3>
                <p style={{ fontSize: 16, lineHeight: 1.55, color: 'var(--body)', margin: 0 }}>{card.body}</p>
              </article>
            ))}
          </div>
        </section>

        {/* ---- Featured dark band ---- */}
        <section className="featured-section" style={{ background: 'var(--surface-dark)', color: 'var(--on-dark)', borderRadius: 22, margin: '0 14px', padding: '80px 56px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: 64, alignItems: 'center' }}>
            <div className="featured-copy">
              <span className="eyebrow on-dark">Featured · Implant Dentistry</span>
              <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 'clamp(48px, 5.6vw, 80px)', lineHeight: 1, letterSpacing: '-1.6px', color: 'var(--on-dark)', margin: '16px 0 24px' }}>
                A tooth that feels<br />like the one you lost.
              </h2>
              <p style={{ fontSize: 18, lineHeight: 1.4, color: 'var(--on-dark)', opacity: 0.85, maxWidth: '50ch', margin: '0 0 32px' }}>
                Single-tooth implants placed in a single visit — designed, milled and seated in our own surgery. We use guided 3D planning so the final crown sits in exactly the position your bite was built for.
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px 32px', marginBottom: 36, fontSize: 16 }}>
                {['Guided 3D surgical planning', 'Same-day temporary crown', 'Lifetime implant warranty', 'No-interest payment plans'].map((b) => (
                  <div key={b} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 0', borderBottom: '1px solid var(--surface-dark-elevated)', color: 'var(--on-dark)' }}>
                    <span style={{ color: 'var(--primary)' }}>·</span> {b}
                  </div>
                ))}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 24, flexWrap: 'wrap' }}>
                <Link href="/services" className="cta-pill coral">
                  See implant services
                  <span className="cta-pill-arrow"><ArrowIcon /></span>
                </Link>
                <Link href="/case-studies" className="text-link on-dark">Read patient stories</Link>
              </div>
            </div>

            <div className="featured-stack" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {[
                { num: '2,400+', label: 'Implants placed since 2004' },
                { num: '99.2%', label: '10-year survival rate, audited annually' },
                { num: '1.4 hrs', label: 'Average chair time, single-tooth implant', coral: true },
              ].map((s) => (
                <article key={s.num} className="stat-card" style={{ background: s.coral ? 'var(--primary)' : 'var(--surface-dark-elevated)', borderRadius: 16, padding: '28px 28px' }}>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: 56, lineHeight: 1, letterSpacing: '-1.2px', color: 'var(--on-dark)', marginBottom: 8 }}>{s.num}</div>
                  <div style={{ fontSize: 16, lineHeight: 1.55, color: s.coral ? 'var(--on-primary)' : 'var(--on-dark-soft)' }}>{s.label}</div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ---- Cosmetic split ---- */}
        <section className="section split-section" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'center' }}>
          <div className="split-image" style={{ borderRadius: 22, overflow: 'hidden', aspectRatio: '4/5', background: 'var(--surface-card)' }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=900&q=80&auto=format&fit=crop" alt="Smile close-up" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <div className="split-copy" style={{ display: 'flex', flexDirection: 'column', gap: 18, maxWidth: '44ch' }}>
            <span className="eyebrow">Cosmetic dentistry</span>
            <h2 className="serif-display" style={{ fontSize: 'clamp(44px, 4.8vw, 68px)', lineHeight: 1, margin: '8px 0 0' }}>A smile design<br />worth a slow look.</h2>
            <p style={{ fontSize: 18, lineHeight: 1.4, color: 'var(--body-strong)', margin: 0 }}>
              We treat cosmetic work with the same patience as restorative — a wax-up first, a temporary fitted in your mouth for a fortnight, only then do we cut a final veneer.
            </p>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
              {['Hand-layered porcelain veneers', 'In-chair whitening · 60 minutes', 'Composite edge bonding', 'Invisalign clear aligners'].map((item) => (
                <li key={item} style={{ fontSize: 16, color: 'var(--body)', display: 'flex', gap: 10 }}>
                  <span style={{ color: 'var(--primary)' }}>—</span> {item}
                </li>
              ))}
            </ul>
            <Link href="/services" className="text-link">All cosmetic services →</Link>
          </div>
        </section>

        {/* ---- Reviews ---- */}
        <section className="section" style={{ display: 'flex', flexDirection: 'column', gap: 56 }}>
          <div style={{ maxWidth: '60ch' }}>
            <span className="eyebrow">Patients, in their own words</span>
            <h2 className="serif-display" style={{ fontSize: 'clamp(44px, 4.8vw, 68px)', lineHeight: 1, margin: '12px 0 0' }}>
              What people said when<br />we asked them, plainly.
            </h2>
          </div>
          <div className="reviews-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
            {[
              { quote: '"I\'d put off the implant for nine years because the last consult left me cold. Dr Wren spent forty minutes explaining the bone graft before she ever quoted a price. It\'s been three years; I forget which tooth it is."', name: 'Margaret H.', role: 'Patient since 2022 · Implant & bridge', img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=120&q=80&auto=format&fit=crop' },
              { quote: '"My six-year-old asks when she gets to come back. That has never been said about a dentist in our family before. The room smells like cedar, not chlorine — small thing, big difference."', name: 'James & Olive R.', role: 'Patients since 2023 · Family & paediatric', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&q=80&auto=format&fit=crop' },
              { quote: '"They told me the veneer I\'d been quoted elsewhere wasn\'t right for my bite — and then sent me away with a composite repair for a fifth of the price. Honest dentistry isn\'t a marketing line here."', name: 'Priya N.', role: 'Patient since 2024 · Cosmetic', img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&q=80&auto=format&fit=crop' },
            ].map((r) => (
              <figure key={r.name} className="review-card" style={{ margin: 0, padding: 32, background: 'var(--surface-card)', borderRadius: 18, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 32, minHeight: 320 }}>
                <blockquote style={{ fontFamily: 'var(--font-display)', fontSize: 22, lineHeight: 1.3, color: 'var(--ink)', margin: 0, letterSpacing: '-0.2px' }}>
                  {r.quote}
                </blockquote>
                <figcaption style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 14, color: 'var(--body)' }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={r.img} alt="" style={{ width: 44, height: 44, borderRadius: '50%', objectFit: 'cover' }} />
                  <div>
                    <b style={{ display: 'block', color: 'var(--ink)', fontWeight: 500 }}>{r.name}</b>
                    <span style={{ color: 'var(--muted)', fontSize: 13 }}>{r.role}</span>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* ---- Coral callout ---- */}
        <section className="section">
          <div className="coral-callout">
            <div>
              <span className="eyebrow on-coral">Now booking · May &amp; June</span>
              <h2 className="callout-headline">A first visit you<br />won&apos;t be sold at.</h2>
              <p className="callout-lead">A 60-minute consult with a dentist, a hygiene check, two diagnostic photographs, and a written plan you take home. Nothing more, nothing pushed.</p>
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
