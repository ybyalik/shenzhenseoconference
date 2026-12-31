import { isEarlyBird } from '@/lib/event-2027';
import { pageMeta } from '@/lib/seo';
import { SponsorsPage } from '../_components/SponsorsPage';

// Rebuilt at most once an hour, so the April 1 price change needs no deploy.
export const revalidate = 3600;

export const metadata = pageMeta({
  path: '/sponsors',
});

export default function Page() {
  return <SponsorsPage earlyBird={isEarlyBird()} />;
}
