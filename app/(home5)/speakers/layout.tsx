import type { Metadata } from 'next';

import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  path: '/speakers',
});

export default function SpeakersLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
