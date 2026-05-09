'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Nav from '@/components/Nav';
import StatusRow from '@/components/StatusRow';
import Footer from '@/components/Footer';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const categories = ['All cases', 'Implants', 'Cosmetic', 'Full mouth', 'Children', 'Anxious patients'];

export default function CaseStudiesPage() {
  const [activeCategory, setActiveCategory] = useState('All cases');
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.page-header', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', delay: 0.1 });
      gsap.fromTo('.cs-card-anim', { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.65, ease: 'power3.out', stagger: 0.1, scrollTrigger: { trigger: '.cs-grid', start: 'top 82%' } });
      gsap.fromTo('.featured-quote', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: '.featured-quote', start: 'top 85%' } });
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
              <span>Case studies</span>
              <span className="crumb-dot" />
              <span>2014 – 2026</span>
            </div>
            <h1>Twelve patients,<br />twelve quiet wins.</h1>
          </div>
          <p className="page-lead">
            Each of the cases below was published with the patient&apos;s written permission. We&apos;ve kept the language plain, the photographs un-retouched, and the timeframe honest.
          </p>
        </header>

        {/* Filter chips */}
        <div style={{ display: 'flex', gap: 8, padding: '24px 28px 0', flexWrap: 'wrap' }}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              style={{ padding: '10px 18px', borderRadius: 9999, border: '1px solid var(--hairline)', background: activeCategory === cat ? 'var(--ink)' : 'var(--canvas)', color: activeCategory === cat ? 'var(--canvas)' : 'var(--ink)', fontSize: 14, fontWeight: 500, cursor: 'pointer', transition: 'all 120ms ease' }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Bento grid */}
        <div className="cs-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: 16, padding: '32px 14px 0', marginTop: 0 }}>

          {/* Feature card */}
          <Link href="/contact" className="cs-card-anim" style={{ gridColumn: 'span 8', position: 'relative', borderRadius: 22, overflow: 'hidden', background: 'var(--surface-card)', display: 'flex', flexDirection: 'column', textDecoration: 'none', color: 'var(--ink)', transition: 'transform 200ms ease' }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.transform = 'translateY(-4px)'; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.transform = 'translateY(0)'; }}
          >
            <div style={{ position: 'relative', aspectRatio: '16/9', overflow: 'hidden' }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?w=1400&q=80&auto=format&fit=crop" alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <span style={{ position: 'absolute', top: 16, left: 16, background: 'var(--canvas)', color: 'var(--ink)', fontSize: 11, letterSpacing: '1.4px', textTransform: 'uppercase', padding: '6px 12px', borderRadius: 9999 }}>Case 12 · Implant</span>
              <div style={{ position: 'absolute', right: 16, bottom: 16, background: 'var(--surface-dark)', color: 'var(--on-dark)', borderRadius: 16, padding: '16px 20px', display: 'flex', gap: 28 }}>
                {[{ num: '9 yrs', label: 'Avoided treatment' }, { num: '1 visit', label: 'Implant placement' }, { num: '3 yrs', label: 'Without an issue' }].map((s) => (
                  <div key={s.num}>
                    <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontSize: 30, lineHeight: 1, letterSpacing: '-0.4px' }}>{s.num}</span>
                    <small style={{ fontSize: 13, color: 'var(--on-dark-soft)' }}>{s.label}</small>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ padding: '24px 24px 28px', display: 'flex', flexDirection: 'column', gap: 10, flex: 1 }}>
              <span className="eyebrow">Margaret · 58 · Single-tooth implant</span>
              <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 44, lineHeight: 1.05, letterSpacing: '-0.4px', color: 'var(--ink)', margin: 0 }}>
                &ldquo;I&apos;d put off the implant for nine years. I forget which tooth it is now.&rdquo;
              </h3>
              <p style={{ fontSize: 16, color: 'var(--body)', margin: 0, maxWidth: '36ch' }}>
                A first molar lost to a fractured root in 2014. After two consultations elsewhere, Margaret booked with us in 2022. A bone graft, four months of healing, then a single-visit implant placement.
              </p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 12, borderTop: '1px solid var(--hairline)', fontSize: 11, letterSpacing: '1.4px', textTransform: 'uppercase', color: 'var(--muted)', marginTop: 'auto' }}>
                <span>Read full case →</span>
                <span>Apr 2022 → Mar 2026</span>
              </div>
            </div>
          </Link>

          {/* Side stack */}
          <div style={{ gridColumn: 'span 4', display: 'flex', flexDirection: 'column', gap: 16 }}>
            <Link href="/contact" className="cs-card-anim" style={{ flex: 1, borderRadius: 22, overflow: 'hidden', background: 'var(--surface-card)', display: 'flex', flexDirection: 'column', textDecoration: 'none', color: 'var(--ink)', transition: 'transform 200ms ease' }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.transform = 'translateY(-4px)'; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.transform = 'translateY(0)'; }}
            >
              <div style={{ position: 'relative', aspectRatio: '4/3', overflow: 'hidden' }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="https://images.unsplash.com/photo-1581585504302-2ec0aa2dadbb?w=900&q=80&auto=format&fit=crop" alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <span style={{ position: 'absolute', top: 16, left: 16, background: 'var(--canvas)', color: 'var(--ink)', fontSize: 11, letterSpacing: '1.4px', textTransform: 'uppercase', padding: '6px 12px', borderRadius: 9999 }}>Case 11 · Veneers</span>
              </div>
              <div style={{ padding: '20px 22px 24px', display: 'flex', flexDirection: 'column', gap: 8 }}>
                <span className="eyebrow">Priya · 34 · Six anterior veneers</span>
                <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 24, lineHeight: 1.1, color: 'var(--ink)', margin: 0 }}>
                  &ldquo;They sent me away with a $400 composite repair instead.&rdquo;
                </h3>
                <p style={{ fontSize: 14, color: 'var(--body)', margin: 0 }}>Quoted $14,200 elsewhere. We talked her out of veneers entirely and bonded composite for a fifth of the price.</p>
              </div>
            </Link>
            <Link href="/contact" className="cs-card-anim" style={{ flex: 1, borderRadius: 22, overflow: 'hidden', background: 'var(--surface-dark)', display: 'flex', flexDirection: 'column', textDecoration: 'none', color: 'var(--on-dark)', transition: 'transform 200ms ease' }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.transform = 'translateY(-4px)'; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.transform = 'translateY(0)'; }}
            >
              <div style={{ padding: '28px 24px', display: 'flex', flexDirection: 'column', gap: 8 }}>
                <span className="eyebrow on-dark">Patient outcomes audit · 2026</span>
                <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 38, lineHeight: 1, color: 'var(--on-dark)', margin: '16px 0' }}>99.2%</h3>
                <p style={{ fontSize: 14, color: 'var(--on-dark)', opacity: 0.85, margin: 0 }}>Ten-year survival rate across 2,400+ implants placed. Audited annually by an external clinical reviewer.</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 12, borderTop: '1px solid var(--surface-dark-elevated)', fontSize: 11, letterSpacing: '1.4px', textTransform: 'uppercase', color: 'var(--on-dark-soft)', marginTop: 20 }}>
                  <span>Read the 2026 audit →</span>
                  <span>14 pages</span>
                </div>
              </div>
            </Link>
          </div>

          {/* Half cards */}
          {[
            { col: 'span 6', img: 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=1200&q=80&auto=format&fit=crop', tag: 'Case 10 · Full arch', eye: 'Henrik · 67 · Upper all-on-four', quote: '"I walked out at four in the afternoon with a full upper arch."', body: 'Decades of failing dentistry restored in a single working day. Henrik came in at 7:30am with a partial upper denture; he left after dinner with a fixed bridge.', date: 'Jan 2025' },
            { col: 'span 6', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=1200&q=80&auto=format&fit=crop', tag: 'Case 09 · Paediatric', eye: 'Olive · 6 · First visit programme', quote: '"She asks me when she gets to come back. That has never been said."', body: 'A six-year-old whose first three dental visits ended in tears. We saw her four times before any instrument touched her mouth.', date: 'Aug 2023 — ongoing' },
          ].map((c) => (
            <Link key={c.tag} href="/contact" className="cs-card-anim" style={{ gridColumn: c.col, borderRadius: 22, overflow: 'hidden', background: 'var(--surface-card)', display: 'flex', flexDirection: 'column', textDecoration: 'none', color: 'var(--ink)', transition: 'transform 200ms ease' }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.transform = 'translateY(-4px)'; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.transform = 'translateY(0)'; }}
            >
              <div style={{ position: 'relative', aspectRatio: '4/3', overflow: 'hidden' }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={c.img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <span style={{ position: 'absolute', top: 16, left: 16, background: 'var(--canvas)', color: 'var(--ink)', fontSize: 11, letterSpacing: '1.4px', textTransform: 'uppercase', padding: '6px 12px', borderRadius: 9999 }}>{c.tag}</span>
              </div>
              <div style={{ padding: '24px 24px 28px', display: 'flex', flexDirection: 'column', gap: 10, flex: 1 }}>
                <span className="eyebrow">{c.eye}</span>
                <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 32, lineHeight: 1.05, color: 'var(--ink)', margin: 0 }}>{c.quote}</h3>
                <p style={{ fontSize: 16, color: 'var(--body)', margin: 0 }}>{c.body}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: 12, borderTop: '1px solid var(--hairline)', fontSize: 11, letterSpacing: '1.4px', textTransform: 'uppercase', color: 'var(--muted)', marginTop: 'auto' }}>
                  <span>Read full case →</span>
                  <span>{c.date}</span>
                </div>
              </div>
            </Link>
          ))}

          {/* Third row */}
          {[
            { img: 'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=1000&q=80&auto=format&fit=crop', tag: 'Case 08 · Cosmetic', eye: 'Saoirse · 41 · Edge bonding', quote: 'A two-millimetre repair that took fifteen years off a smile.' },
            { img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=1000&q=80&auto=format&fit=crop', tag: 'Case 07 · Anxious patient', eye: 'Daniel · 52 · Eleven-year gap', quote: 'Returning to a chair after eleven years away from one.' },
          ].map((c) => (
            <Link key={c.tag} href="/contact" className="cs-card-anim" style={{ gridColumn: 'span 4', borderRadius: 22, overflow: 'hidden', background: 'var(--surface-card)', display: 'flex', flexDirection: 'column', textDecoration: 'none', color: 'var(--ink)', transition: 'transform 200ms ease' }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.transform = 'translateY(-4px)'; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.transform = 'translateY(0)'; }}
            >
              <div style={{ position: 'relative', aspectRatio: '5/4', overflow: 'hidden' }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={c.img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <span style={{ position: 'absolute', top: 16, left: 16, background: 'var(--canvas)', color: 'var(--ink)', fontSize: 11, letterSpacing: '1.4px', textTransform: 'uppercase', padding: '6px 12px', borderRadius: 9999 }}>{c.tag}</span>
              </div>
              <div style={{ padding: '20px 22px 24px' }}>
                <span className="eyebrow">{c.eye}</span>
                <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 24, lineHeight: 1.1, color: 'var(--ink)', margin: '8px 0 0' }}>{c.quote}</h3>
              </div>
            </Link>
          ))}

          {/* Coral CTA card */}
          <Link href="/contact" className="cs-card-anim" style={{ gridColumn: 'span 4', borderRadius: 22, background: 'var(--primary)', color: 'var(--on-primary)', textDecoration: 'none', transition: 'transform 200ms ease', display: 'flex', flexDirection: 'column' }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.transform = 'translateY(-4px)'; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.transform = 'translateY(0)'; }}
          >
            <div style={{ padding: '32px 24px', minHeight: 280, display: 'flex', flexDirection: 'column', gap: 12 }}>
              <span className="eyebrow on-coral">All twelve cases</span>
              <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 36, lineHeight: 1.05, letterSpacing: '-0.4px', color: 'var(--on-primary)', margin: '12px 0 16px' }}>
                Browse the full case archive — published every six months since 2020.
              </h3>
              <span style={{ marginTop: 'auto', color: 'var(--on-primary)', fontSize: 16, fontWeight: 500, borderBottom: '1px solid rgba(255,255,255,0.6)', paddingBottom: 2, alignSelf: 'flex-start' }}>Read all twelve →</span>
            </div>
          </Link>
        </div>

        {/* Featured quote */}
        <section className="section">
          <div className="featured-quote" style={{ background: 'var(--surface-card)', borderRadius: 22, padding: '80px 64px', maxWidth: '80ch', margin: '0 auto' }}>
            <span className="eyebrow">From the 2026 patient survey</span>
            <blockquote style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(36px, 4vw, 56px)', lineHeight: 1.1, letterSpacing: '-0.6px', color: 'var(--ink)', margin: '24px 0' }}>
              &ldquo;I have not, in twenty years of seeing dentists, walked out of an appointment feeling that what I was offered was the only thing I needed to do. I assumed that was the standard. It is not. It is here.&rdquo;
            </blockquote>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&q=80&auto=format&fit=crop" alt="" style={{ width: 48, height: 48, borderRadius: '50%', objectFit: 'cover' }} />
              <div>
                <b style={{ display: 'block', color: 'var(--ink)' }}>A patient, North Adelaide.</b>
                <span style={{ color: 'var(--muted)', fontSize: 13 }}>Annual survey · 2026 · response 87/214</span>
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </div>
  );
}
