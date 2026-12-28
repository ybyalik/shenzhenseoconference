import { isEarlyBird } from '@/lib/event-2027';
import { pageMeta } from '@/lib/seo';
import { SponsorsPage } from '../_components/SponsorsPage';

// Rebuilt at most once an hour, so the April 1 price change needs no deploy.
export const revalidate = 3600;

export const metadata = pageMeta({
  path: '/sponsors',
  title: 'Sponsor the Shenzhen SEO Conference 2027',
  description:
    'Sponsor the largest international SEO event in China, September 19–24, 2027. About 500 Chinese and international SEO professionals. See the four packages.',
});

export default function Page() {
  return <SponsorsPage earlyBird={isEarlyBird()} />;
}
