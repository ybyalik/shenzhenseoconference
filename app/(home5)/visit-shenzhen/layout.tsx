import type { Metadata } from 'next';

import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  path: '/visit-shenzhen',
  title: 'Visit Shenzhen | Shenzhen SEO Conference 2027',
  description:
    'First time in Shenzhen? Everything you need to plan the trip and explore the city: visa, flights, payments, connection, neighborhoods, food, nature, and side trips.',
});

export default function VisitShenzhenLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
