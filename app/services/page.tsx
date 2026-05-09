'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Nav from '@/components/Nav';
import StatusRow from '@/components/StatusRow';
import Footer from '@/components/Footer';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ArrowIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M7 17 17 7" /><path d="M8 7h9v9" />
  </svg>
);

const ArrowIconLg = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M7 17 17 7" /><path d="M8 7h9v9" />
  </svg>
);

const services = [
  { num: '01.', title: 'Single-tooth implant', tags: ['Surgery', 'Restoration', 'Same-day temp crown'], blurb: 'A titanium post placed under guided 3D planning, then a custom porcelain crown milled in our own lab. One missing tooth, one visit, with a lifetime warranty.', from: '$4,450', cta: 'Book consult' },
  { num: '02.', title: 'All-on-four full arch', tags: ['Full mouth', 'Same-day teeth', 'Lifetime warranty'], blurb: 'A full upper or lower arch supported by four implants — designed, surgically placed and walking out the door with teeth, all in a single working day.', from: '$22,800', cta: 'Book consult' },
  { num: '03.', title: 'Porcelain veneers', tags: ['Hand-layered', 'Two-week try-in'], blurb: 'A wax-up first, a temporary worn for a fortnight, only then a final veneer cut. We\'d rather you live with the shape for a week than guess at it forever.', from: '$1,950 / tooth', cta: 'Book consult' },
  { num: '04.', title: 'In-chair whitening', tags: ['60 minutes', 'Custom trays included'], blurb: 'A single 60-minute session, finished with two weeks of overnight trays moulded to your bite. We use the gentlest concentration that still does the work.', from: '$680', cta: 'Book consult' },
  { num: '05.', title: 'Invisalign clear aligners', tags: ['Adult orthodontics', 'Free re-treatment'], blurb: 'Adult-only orthodontic care with a six-monthly progress review. A free re-treatment if your bite shifts in the first two years after retention.', from: '$5,800', cta: 'Book consult' },
  { num: '06.', title: 'Children\'s first visit', tags: ['Ages 2–12', 'No needles, first visit'], blurb: 'A 30-minute familiarisation visit with no instruments inside the mouth. We chat, we count teeth, we send the small one home with a story to tell.', from: '$95', cta: 'Book consult' },
  { num: '07.', title: 'Sleep apnoea splint', tags: ['Custom-fitted', 'Sleep study referral'], blurb: 'A custom mandibular advancement splint for diagnosed mild-to-moderate sleep apnoea. We\'ll refer you for a sleep study first if you haven\'t had one.', from: '$1,650', cta: 'Book consult' },
  { num: '08.', title: 'Emergency same-day visit', tags: ['Within 4 hours', 'Pain triage call'], blurb: 'Phone before 14:00 and we\'ll see you the same afternoon. A short pain triage on the call so you know what to expect when you arrive.', from: '$220', cta: 'Call now' },
];

const categories = ['All services', 'General & family', 'Implants', 'Cosmetic', 'Orthodontics', 'Children', 'Sleep & airway', 'Emergency'];

export default function ServicesPage() {
  const [activeCategory, setActiveCategory] = useState('All services');
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.page-header', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', delay: 0.1 });
      gsap.fromTo('.svc-row-item', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out', stagger: 0.07, scrollTrigger: { trigger: '.services-list', start: 'top 85%' } });
      gsap.fromTo('.svc-foot-panel', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: '.svc-foot-panel', start: 'top 85%' } });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div className="page" ref={containerRef}>
      <div className="shell">
        <StatusRow />
        <Nav />

        <header className="page-header">
          <div>
            <div className="crumb">
              <span>Services</span>
              <span className="crumb-dot" />
              <span>32 procedures</span>
            </div>
            <h1>What we do,<br />plainly described.</h1>
          </div>
          <p className="page-lead">Eight categories of care, with a written plan, a fixed quote, and the alternatives we considered for each. Browse below — or call us if you&apos;d rather we just listen first.</p>
        </header>

        {/* Category chips */}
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

        {/* Services list */}
        <div className="services-list" style={{ padding: '32px 28px 0', display: 'flex', flexDirection: 'column' }}>
          {services.map((svc) => (
            <Link
              key={svc.num}
              href="/contact"
              className="svc-row-item"
              style={{ display: 'grid', gridTemplateColumns: '80px 1.4fr 1fr 1fr 200px', gap: 32, padding: '32px 0', borderTop: '1px solid var(--hairline)', alignItems: 'start', textDecoration: 'none', color: 'var(--ink)', transition: 'padding-left 200ms ease' }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.paddingLeft = '12px'; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.paddingLeft = '0'; }}
            >
              <span style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 22, color: 'var(--primary)' }}>{svc.num}</span>
              <div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 40, lineHeight: 1.05, letterSpacing: '-0.6px', color: 'var(--ink)', margin: 0 }}>{svc.title}</h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 12 }}>
                  {svc.tags.map((t) => (
                    <span key={t} style={{ fontSize: 13, padding: '4px 10px', borderRadius: 9999, background: 'var(--surface-card)', color: 'var(--ink)' }}>{t}</span>
                  ))}
                </div>
              </div>
              <p style={{ fontSize: 16, lineHeight: 1.55, color: 'var(--body)', margin: 0, maxWidth: '38ch' }}>{svc.blurb}</p>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, color: 'var(--ink)', letterSpacing: '-0.2px', textAlign: 'right' }}>
                <small style={{ display: 'block', fontSize: 11, letterSpacing: '1.4px', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: 4 }}>From</small>
                {svc.from}
              </div>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 14, fontWeight: 500, color: 'var(--ink)', justifySelf: 'end' }}>
                {svc.cta}
                <span style={{ width: 28, height: 28, borderRadius: '50%', background: 'var(--ink)', color: 'var(--canvas)', display: 'grid', placeItems: 'center' }}>
                  <ArrowIcon />
                </span>
              </span>
            </Link>
          ))}
          <div style={{ borderBottom: '1px solid var(--hairline)' }} />
        </div>

        {/* Footnote */}
        <div className="svc-foot-panel" style={{ margin: '80px 14px 0', padding: '48px 56px', background: 'var(--surface-card)', borderRadius: 22, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, alignItems: 'center' }}>
          <div>
            <span className="eyebrow">Pricing &amp; payment</span>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 44, lineHeight: 1.05, letterSpacing: '-0.6px', fontWeight: 400, color: 'var(--ink)', margin: '8px 0' }}>
              Every quote is written down,<br />and held for 90 days.
            </h3>
            <p style={{ fontSize: 16, color: 'var(--body)', margin: 0, maxWidth: '44ch' }}>
              We accept HICAPS on the day, no-interest payment plans through Humm and SuperCare, and we&apos;re a preferred provider for Bupa, HCF, NIB and Medibank.
            </p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'flex-end' }}>
            <Link href="/contact" className="cta-pill coral">
              Book a consult
              <span className="cta-pill-arrow"><ArrowIconLg /></span>
            </Link>
            <Link href="/case-studies" className="text-link">See patient outcomes →</Link>
          </div>
        </div>

        <Footer />
      </div>
    </div>
  );
}
