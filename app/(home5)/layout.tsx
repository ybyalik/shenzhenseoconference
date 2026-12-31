import type { Metadata } from 'next';
import { Unbounded } from 'next/font/google';
import { GoogleAnalytics } from '@/components/google-analytics';
import { EVENT } from '@/lib/event-2027';
import { pageMeta } from '@/lib/seo';
import '../globals.css';
import './home5.css';

const unbounded = Unbounded({
  subsets: ['latin'],
  variable: '--font-unbounded',
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

// Fallback for any page without its own title. The canonical address is left
// out here on purpose: each page sets its own.
const { alternates: _canonical, ...fallback } = pageMeta({
  path: '/',
});

export const metadata: Metadata = {
  ...fallback,
  metadataBase: new URL('https://shenzhenseoconference.com'),
  verification: {
    google: 'LQGvbFeDPB_5mCKbSm4fzfBiGdY6jZqufjoIneT2WOk',
  },
};

export default function Home5Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${unbounded.variable} home5-root`}>
        <GoogleAnalytics />
        {children}
      </body>
    </html>
  );
}
