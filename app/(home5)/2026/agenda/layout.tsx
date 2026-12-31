import type { Metadata } from 'next';

import { breadcrumbSchema } from '@/lib/event-series-schema';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  path: '/2026/agenda',
  image: 'y2026',
});

const CRUMBS = breadcrumbSchema([
  ['2026 Recap', '/2026'],
  ['2026 Agenda', '/2026/agenda'],
]);

export default function Agenda2026Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(CRUMBS) }} />
      {children}
    </>
  );
}
