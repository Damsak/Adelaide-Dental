import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Adelaide Dental — A quieter approach to dentistry',
  description: 'Premium dental care in North Adelaide. Implants, cosmetic dentistry, family and children\'s dentistry. 12 Tynte Street, North Adelaide.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
