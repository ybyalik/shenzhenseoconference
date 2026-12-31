import type { Metadata } from 'next';

import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  path: '/visit-shenzhen',
});

export default function VisitShenzhenLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
