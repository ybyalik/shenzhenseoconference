import type { Metadata } from 'next';

import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  path: '/press',
});

export default function PressLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
