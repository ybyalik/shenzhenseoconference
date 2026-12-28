import type { Metadata } from 'next';
import { Unbounded } from 'next/font/google';
import Script from 'next/script';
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
  title: EVENT.name,
  description: `${EVENT.tagline}. ${EVENT.dates}.`,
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
      <head>
        <Script id="google-tag-manager" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
          new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
          j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
          'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
          })(window,document,'script','dataLayer','GTM-NPXJ7HLK');`}
        </Script>
      </head>
      <body className={`${unbounded.variable} home5-root`}>
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-NPXJ7HLK"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>
        {children}
      </body>
    </html>
  );
}
