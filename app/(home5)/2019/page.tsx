import type { Metadata } from 'next';

import { pageMeta } from '@/lib/seo';
import { ArchiveHero, OtherYears } from '../_components/blocks';
import { BackToTop, Footer, Nav } from '../_components/shared';

export const metadata: Metadata = pageMeta({
  path: '/2019',
  title: 'Shenzhen SEO Conference 2019: The First Edition',
  description:
    'The first Shenzhen SEO Conference was a half-day event for 300 people, with international speakers including Aleyda Solis.',
  image: 'y2019',
});

// Date, venue, speaker list and photos go here once JP has confirmed them.
export default function Summary2019Page() {
  return (
    <main className="home5-root">
      <Nav linkBase="/" />
      <ArchiveHero
        title="Shenzhen SEO Conference 2019"
        dates="The first edition."
        intro="The first Shenzhen SEO Conference was a half-day event for 300 people, with international speakers including Aleyda Solis."
      />
      <OtherYears current="2019" />
      <Footer linkBase="/" />
      <BackToTop />
    </main>
  );
}
