import Link from 'next/link';

const ArrowIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M7 17 17 7" /><path d="M8 7h9v9" />
  </svg>
);

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div>
          <h3>A quieter approach to your next appointment.</h3>
          <Link href="/contact" className="footer-cta">
            Book a visit
            <span className="footer-cta-arrow"><ArrowIcon /></span>
          </Link>
        </div>
        <div>
          <span className="footer-col-label">Practice</span>
          <ul>
            <li><Link href="/services">Services</Link></li>
            <li><Link href="/case-studies">Case studies</Link></li>
            <li><Link href="/about">About</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </div>
        <div>
          <span className="footer-col-label">Visit us</span>
          <ul>
            <li>12 Tynte Street</li>
            <li>North Adelaide SA 5006</li>
            <li>(08) 8367 2240</li>
            <li>hello@adelaide-dental.au</li>
          </ul>
        </div>
        <div>
          <span className="footer-col-label">Hours</span>
          <ul>
            <li>Mon–Thu · 8:00 – 18:00</li>
            <li>Friday · 8:00 – 16:00</li>
            <li>Saturday · 9:00 – 14:00</li>
            <li>Sunday · Emergency only</li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 Adelaide Dental Pty Ltd · Provider 9201X</span>
        <span className="footer-bottom-legal">
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
          <a href="#">Patient charter</a>
        </span>
      </div>
    </footer>
  );
}
