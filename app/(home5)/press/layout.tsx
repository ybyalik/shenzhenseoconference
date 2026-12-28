import type { Metadata } from 'next';

import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  path: '/press',
  title: 'Press Kit | Shenzhen SEO Conference 2027',
  description:
    'Media resources, brand assets, key facts and press contact for the Shenzhen SEO Conference 2027, September 19–24, 2027.',
});

export default function PressLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
