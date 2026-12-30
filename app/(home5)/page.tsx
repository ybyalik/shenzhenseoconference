import type { Metadata } from 'next';

import { EVENT, isEarlyBird } from '@/lib/event-2027';
import { faqSchema } from '@/lib/faq-2027';
import { homeSchema } from '@/lib/event-series-schema';
import { pageMeta } from '@/lib/seo';
import { HomePage } from './_components/HomePage';

// Rebuilt at most once an hour, so the April 1 price change reaches the page
// text, the search description and the event data without a deploy.
export const revalidate = 3600;

export function generateMetadata(): Metadata {
  return pageMeta({
    path: '/',
    title: `${EVENT.name} (September 19–24)`,
    description: `${EVENT.tagline}. Six days in Shenzhen, September 19–24, 2027. ${
      isEarlyBird() ? 'Early Bird tickets until March 31.' : 'We sell 400 tickets at most.'
    }`,
  });
}

export default function Page() {
  const earlyBird = isEarlyBird();
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeSchema(earlyBird)) }}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <HomePage earlyBird={earlyBird} />
    </>
  );
}
