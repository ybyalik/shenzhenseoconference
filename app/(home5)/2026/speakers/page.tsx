import type { Metadata } from 'next';

import { breadcrumbSchema } from '@/lib/event-series-schema';
import { pageMeta } from '@/lib/seo';
import { ArchiveHero, CtaButton, OtherYears } from '../../_components/blocks';
import { FullLineup2026 } from '../../_components/lineup-cards';
import { BackToTop, Footer, Nav } from '../../_components/shared';

export const metadata: Metadata = pageMeta({
  path: '/2026/speakers',
  image: 'y2026',
});

const CRUMBS = breadcrumbSchema([
  ['2026 Recap', '/2026'],
  ['2026 Speakers', '/2026/speakers'],
]);

export default function Speakers2026Page() {
  return (
    <main className="home5-root">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(CRUMBS) }} />
      <Nav linkBase="/" />
      <ArchiveHero
        title="2026 Speakers"
        dates="September 14–18, 2026, with free side events on September 12 and 13."
        intro="Open a speaker to read about them and their 2026 session."
        image="/assets/2026/stage-and-crowd.webp"
      />
      <section className="bg-[#03060d] pb-14 lg:pb-24">
        <div className="container">
          <FullLineup2026 />
          <div className="mt-14 flex flex-col sm:flex-row gap-4 justify-center">
            <CtaButton href="/2026" variant="outline">
              2026 summary
            </CtaButton>
            <CtaButton href="/2026/agenda" variant="outline">
              See the 2026 agenda
            </CtaButton>
          </div>
        </div>
      </section>
      <OtherYears current="2026" />
      <Footer linkBase="/" />
      <BackToTop />
    </main>
  );
}
