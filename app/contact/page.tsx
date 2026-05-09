'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Nav from '@/components/Nav';
import StatusRow from '@/components/StatusRow';
import Footer from '@/components/Footer';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const topics = ['A first visit', 'Implants', 'Cosmetic', 'A child\'s visit', 'Emergency', 'Just a chat'];

const faqs = [
  { q: 'Are you accepting new patients in 2026?', a: 'Yes — with a six- to ten-week wait for a non-urgent first consult. Emergencies are seen the same day, always.' },
  { q: 'Do you take my health fund?', a: 'We accept HICAPS on the day for any Australian fund. We\'re a preferred provider for Bupa, HCF, NIB and Medibank.' },
  { q: 'I\'m anxious about dental visits — what should I tell you?', a: 'Just that, on the form. We\'ll book you with Dr Ó Laoghaire, who runs our anxious-patient programme, and the first visit involves no instruments at all.' },
  { q: 'Can I see a quote before committing?', a: 'Always. A written treatment plan with itemised pricing leaves the practice with you on the day of your first consultation. The quote is held for 90 days.' },
  { q: 'Do you do payment plans?', a: 'Yes — interest-free through Humm and SuperCare for treatment over $1,000. We\'ll quietly walk you through the maths if helpful.' },
];

export default function ContactPage() {
  const [activeTopic, setActiveTopic] = useState('A first visit');
  const [submitted, setSubmitted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.page-header', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', delay: 0.1 });
      gsap.fromTo('.contact-form-panel', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: '.contact-grid', start: 'top 85%' } });
      gsap.fromTo('.contact-info-panel', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', delay: 0.1, scrollTrigger: { trigger: '.contact-grid', start: 'top 85%' } });
      gsap.fromTo('.faq-item', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out', stagger: 0.08, scrollTrigger: { trigger: '.faq-list', start: 'top 82%' } });
    }, ref);
    return () => ctx.revert();
  }, []);

  const fieldStyle: React.CSSProperties = { height: 48, padding: '0 16px', background: 'var(--canvas)', color: 'var(--ink)', border: '1px solid var(--hairline)', borderRadius: 12, fontSize: 16, fontFamily: 'var(--font-body)', width: '100%', outline: 'none', boxSizing: 'border-box' };
  const labelStyle: React.CSSProperties = { fontSize: 11, letterSpacing: '1.4px', textTransform: 'uppercase' as const, color: 'var(--muted)', display: 'block', marginBottom: 8 };

  return (
    <div className="page" ref={ref}>
      <div className="shell">
        <StatusRow />
        <Nav />

        <header className="page-header">
          <div>
            <div className="crumb">
              <span>Contact</span>
              <span className="crumb-dot" />
              <span>Reply within four working hours</span>
            </div>
            <h1>Tell us what&apos;s<br />on your mind.</h1>
          </div>
          <p className="page-lead">
            A short note is enough — we&apos;ll come back within four working hours. Or skip the form and call: someone in the practice is always at the desk during opening hours.
          </p>
        </header>

        {/* Form + info */}
        <section className="contact-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, padding: '32px 14px 0', marginTop: 0 }}>

          {/* Form */}
          <form
            className="contact-form-panel"
            style={{ background: 'var(--surface-card)', borderRadius: 22, padding: 48, display: 'flex', flexDirection: 'column', gap: 20 }}
            onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
          >
            <span className="eyebrow">New patient enquiry</span>
            <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 'clamp(40px, 4.4vw, 60px)', lineHeight: 1, letterSpacing: '-1px', color: 'var(--ink)', margin: '0 0 8px' }}>
              What can we<br />help with?
            </h2>

            <div>
              <label style={labelStyle}>I&apos;m interested in</label>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {topics.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setActiveTopic(t)}
                    style={{ padding: '10px 14px', borderRadius: 9999, border: '1px solid var(--hairline)', background: activeTopic === t ? 'var(--ink)' : 'var(--canvas)', color: activeTopic === t ? 'var(--canvas)' : 'var(--ink)', fontSize: 14, fontWeight: 500, cursor: 'pointer', transition: 'all 120ms ease' }}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <div>
                <label style={labelStyle}>Your name</label>
                <input type="text" placeholder="Margaret Hollis" required style={fieldStyle} />
              </div>
              <div>
                <label style={labelStyle}>Phone</label>
                <input type="tel" placeholder="0400 000 000" style={fieldStyle} />
              </div>
            </div>

            <div>
              <label style={labelStyle}>Email</label>
              <input type="email" placeholder="margaret@example.com.au" required style={fieldStyle} />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <div>
                <label style={labelStyle}>Preferred day</label>
                <select style={{ ...fieldStyle, appearance: 'none' }}>
                  <option>No preference</option>
                  <option>Weekday morning</option>
                  <option>Weekday afternoon</option>
                  <option>Saturday morning</option>
                </select>
              </div>
              <div>
                <label style={labelStyle}>Reach me by</label>
                <select style={{ ...fieldStyle, appearance: 'none' }}>
                  <option>Whichever&apos;s easiest</option>
                  <option>Email</option>
                  <option>Phone call</option>
                  <option>SMS</option>
                </select>
              </div>
            </div>

            <div>
              <label style={labelStyle}>A short note</label>
              <textarea
                placeholder="If you'd like, tell us a little about what's been on your mind dentally — even a sentence is enough."
                rows={4}
                style={{ ...fieldStyle, height: 'auto', padding: '14px 16px', minHeight: 120, resize: 'vertical' }}
              />
            </div>

            <button
              type="submit"
              style={{ width: '100%', height: 56, background: submitted ? 'var(--ink)' : 'var(--primary)', color: 'var(--on-primary)', border: 'none', borderRadius: 12, fontSize: 16, fontWeight: 500, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, marginTop: 8, transition: 'background 200ms ease', fontFamily: 'var(--font-body)' }}
            >
              {submitted ? '✓ Thanks — we\'ll come back within four working hours' : 'Send your enquiry'}
            </button>
            <p style={{ fontSize: 13, color: 'var(--muted)', margin: 0 }}>
              We&apos;ll never share your details. Replies come from a real person at the practice — not a system.
            </p>
          </form>

          {/* Info panel */}
          <aside className="contact-info-panel" style={{ background: 'var(--surface-dark)', color: 'var(--on-dark)', borderRadius: 22, padding: 48, display: 'flex', flexDirection: 'column', gap: 32, position: 'relative', overflow: 'hidden' }}>
            <span className="eyebrow on-dark">Find us</span>
            <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 'clamp(40px, 4.4vw, 60px)', lineHeight: 1, letterSpacing: '-1px', color: 'var(--on-dark)', margin: 0 }}>
              12 Tynte Street,<br />North Adelaide.
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
              {[
                { label: 'Reception', val: '(08) 8367 2240', coral: true },
                { label: 'Email', val: 'hello@adelaide-dental.au', coral: false },
                { label: 'Hours', val: 'Mon–Thu · 8:00 – 18:00\nFri · 8:00 – 16:00\nSat · 9:00 – 14:00', coral: false },
                { label: 'After hours', val: 'Emergency line only', coral: false },
              ].map((b) => (
                <div key={b.label}>
                  <span style={{ fontSize: 11, letterSpacing: '1.4px', textTransform: 'uppercase' as const, color: 'var(--on-dark-soft)', display: 'block' }}>{b.label}</span>
                  <span style={{ fontFamily: 'var(--font-display)', fontSize: 28, color: b.coral ? 'var(--primary)' : 'var(--on-dark)', lineHeight: 1.15, letterSpacing: '-0.3px', whiteSpace: 'pre-line' }}>{b.val}</span>
                </div>
              ))}
            </div>

            {/* Map illustration */}
            <div style={{ position: 'relative', borderRadius: 16, overflow: 'hidden', aspectRatio: '16/9', background: 'var(--surface-dark-elevated)', marginTop: 12 }}>
              <svg viewBox="0 0 600 340" style={{ width: '100%', height: '100%', display: 'block' }} preserveAspectRatio="xMidYMid slice">
                <rect width="600" height="340" fill="#1f1e1b" />
                <rect x="30" y="40" width="180" height="120" fill="#2a3a2e" opacity="0.6" />
                <text x="60" y="100" fill="#5db8a6" fontFamily="monospace" fontSize="11" letterSpacing="2">PARK LANDS</text>
                <g stroke="#3a3733" strokeWidth="14" fill="none">
                  <line x1="0" y1="80" x2="600" y2="80" />
                  <line x1="0" y1="180" x2="600" y2="180" />
                  <line x1="0" y1="280" x2="600" y2="280" />
                  <line x1="120" y1="0" x2="120" y2="340" />
                  <line x1="320" y1="0" x2="320" y2="340" />
                  <line x1="500" y1="0" x2="500" y2="340" />
                </g>
                <text x="200" y="74" fill="#a09d96" fontFamily="monospace" fontSize="9" letterSpacing="2">TYNTE ST</text>
                <circle cx="320" cy="80" r="22" fill="#cc785c" opacity="0.25" />
                <circle cx="320" cy="80" r="11" fill="#cc785c" />
                <circle cx="320" cy="80" r="4" fill="#faf9f5" />
                <line x1="320" y1="80" x2="320" y2="120" stroke="#cc785c" strokeWidth="2" strokeDasharray="3 3" />
                <text x="332" y="84" fill="#faf9f5" fontFamily="sans-serif" fontSize="11" fontWeight="500">Adelaide Dental · 12 Tynte St</text>
              </svg>
            </div>

            <div style={{ background: 'var(--surface-dark-elevated)', borderRadius: 16, padding: 16, display: 'flex', alignItems: 'center', gap: 16 }}>
              <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'var(--primary)', display: 'grid', placeItems: 'center', color: 'var(--on-primary)', flexShrink: 0 }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" />
                </svg>
              </div>
              <div>
                <span style={{ color: 'var(--on-dark)', fontSize: 16 }}>Five-minute walk from O&apos;Connell Street tram</span>
                <small style={{ display: 'block', color: 'var(--on-dark-soft)', fontSize: 13 }}>Free parking · two reserved bays at side entrance</small>
              </div>
            </div>
          </aside>
        </section>

        {/* FAQ */}
        <section className="section">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.3fr', gap: 64, alignItems: 'start' }}>
            <div>
              <span className="eyebrow">Before you call</span>
              <h2 className="serif-display" style={{ fontSize: 'clamp(44px, 5vw, 68px)', marginTop: 16 }}>
                Five things people<br />usually ask first.
              </h2>
              <p style={{ fontSize: 18, lineHeight: 1.4, color: 'var(--body-strong)', marginTop: 18, maxWidth: '38ch' }}>
                If yours isn&apos;t here, the form above goes straight to the front desk — Sandra reads them in the morning over a long coffee.
              </p>
            </div>
            <div className="faq-list" style={{ display: 'flex', flexDirection: 'column' }}>
              {faqs.map((faq, i) => (
                <details key={i} className="faq-item" style={{ borderTop: '1px solid var(--hairline)', padding: '24px 0', ...(i === faqs.length - 1 ? { borderBottom: '1px solid var(--hairline)' } : {}) }}>
                  <summary style={{ fontFamily: 'var(--font-display)', fontSize: 26, lineHeight: 1.1, letterSpacing: '-0.3px', color: 'var(--ink)', cursor: 'pointer', listStyle: 'none', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span>{faq.q}</span>
                    <span style={{ color: 'var(--primary)', fontFamily: 'var(--font-body)', fontSize: 24, flexShrink: 0, marginLeft: 16 }}>+</span>
                  </summary>
                  <p style={{ margin: '14px 0 0', color: 'var(--body)', maxWidth: '60ch', lineHeight: 1.55 }}>{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </div>
  );
}
