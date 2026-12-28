import type { Metadata } from 'next';

import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  path: '/speakers',
  title: 'Speakers | Shenzhen SEO Conference 2027',
  description:
    'See past speakers and apply to speak at the Shenzhen SEO Conference 2027, September 19–24, 2027. The first 2027 speakers will be announced in March 2027.',
});

export default function SpeakersLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
