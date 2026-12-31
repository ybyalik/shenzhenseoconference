import type { Metadata } from 'next';

import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  path: '/2026/agenda',
  image: 'y2026',
});

export default function Agenda2026Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
