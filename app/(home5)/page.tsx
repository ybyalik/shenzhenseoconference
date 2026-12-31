import type { Metadata } from 'next';

import { isEarlyBird } from '@/lib/event-2027';
import { faqSchema } from '@/lib/faq-2027';
import { homeSchema } from '@/lib/event-series-schema';
import { pageMeta } from '@/lib/seo';
import { HomePage } from './_components/HomePage';

// Rebuilt at most once an hour, so the April 1 price change reaches the page
// text and the event data without a deploy.
export const revalidate = 3600;

export const metadata: Metadata = pageMeta({ path: '/' });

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
