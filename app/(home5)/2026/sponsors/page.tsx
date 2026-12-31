import type { Metadata } from 'next';

import { breadcrumbSchema } from '@/lib/event-series-schema';
import { pageMeta } from '@/lib/seo';
import { ArchiveHero, CtaButton, OtherYears, SponsorWall2026 } from '../../_components/blocks';
import { BackToTop, Footer, Nav } from '../../_components/shared';

export const metadata: Metadata = pageMeta({
  path: '/2026/sponsors',
  image: 'y2026',
});

const CRUMBS = breadcrumbSchema([
  ['2026 Recap', '/2026'],
  ['2026 Sponsors', '/2026/sponsors'],
]);

export default function Sponsors2026Page() {
  return (
    <main className="home5-root">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(CRUMBS) }} />
      <Nav linkBase="/" />
      <ArchiveHero
        title="2026 Sponsors"
        dates="September 14–18, 2026"
        intro="Thank you to the 19 sponsors who made the 2026 conference possible."
        image="/assets/2026/sponsor-group.webp"
      />
      <section className="bg-[#03060d] pb-14 lg:pb-24">
        <div className="container">
          <SponsorWall2026 />
          <div className="mt-14 flex flex-col sm:flex-row gap-4 justify-center">
            <CtaButton href="/2026" variant="outline">
              2026 summary
            </CtaButton>
            <CtaButton href="/sponsors" variant="outline">
              Sponsor the 2027 conference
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
