'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const ToothIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5.5 4.5C5.5 3 7 2 9 2c1.5 0 2.4.7 3 1.4.6-.7 1.5-1.4 3-1.4 2 0 3.5 1 3.5 2.5 0 1.6-.7 3.4-.7 5.4 0 1.6.4 3 .4 4.6 0 2.4-1.2 7.5-2.7 7.5-1.4 0-1.6-3.5-2.2-5.4-.4-1.3-.7-2.6-1.3-2.6s-.9 1.3-1.3 2.6C9.1 18.5 8.9 22 7.5 22 6 22 4.8 17 4.8 14.5c0-1.6.4-3 .4-4.6 0-2-.7-3.8-.7-5.4Z" />
  </svg>
);

const ArrowIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M7 17 17 7" /><path d="M8 7h9v9" />
  </svg>
);

const links = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/case-studies', label: 'Case studies' },
  { href: '/about', label: 'About' },
];

export default function Nav() {
  const pathname = usePathname();

  return (
    <nav className="nav">
      <Link href="/" className="brand">
        <span className="brand-mark">
          <ToothIcon />
        </span>
        <span className="brand-name">
          <span className="brand-name-main">Adelaide Dental</span>
          <span className="brand-name-sub">est. two thousand and four</span>
        </span>
      </Link>

      <div className="menu-pill">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={pathname === link.href ? 'nav-active' : ''}
          >
            {link.label}
          </Link>
        ))}
        <Link href="/contact" className="menu-cta">Book a visit</Link>
      </div>

      <div className="nav-right">
        <span className="pulse-dot" />
        <Link href="/contact" className="emergency">
          Dental emergency · (08) 8367 2240
        </Link>
      </div>
    </nav>
  );
}
