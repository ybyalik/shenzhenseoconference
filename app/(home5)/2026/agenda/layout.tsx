import type { Metadata } from 'next';

import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  path: '/2026/agenda',
  title: 'Shenzhen SEO Conference 2026: Agenda',
  description:
    'The full schedule of the 2026 Shenzhen SEO Conference, September 14–18, 2026: side events, workshops, city tours, masterminds, main stage talks and VIP networking.',
  image: 'y2026',
});

export default function Agenda2026Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
