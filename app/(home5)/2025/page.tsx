import type { Metadata } from 'next';

import { pageMeta } from '@/lib/seo';
import { ArchiveHero, OtherYears, QuoteGrid, SectionHead } from '../_components/blocks';
import { KingswayPlayer } from '../_components/KingswayVideo';
import { QUOTES_2025 } from '../_components/quotes';
import { Room2025 } from '../_components/Room2025';
import { BackToTop, Footer, Nav } from '../_components/shared';

export const metadata: Metadata = pageMeta({
  path: '/2025',
  title: 'Shenzhen SEO Conference 2025: Summary, Video and Photos',
  description:
    'The 2025 Shenzhen SEO Conference: September 18–21, 2025, at The Ritz-Carlton, Shenzhen. 4 days, 500 attendees, 57 speakers.',
  image: 'y2025',
});

export default function Summary2025Page() {
  return (
    <main className="home5-root">
      <Nav linkBase="/" />
      <ArchiveHero
        title="Shenzhen SEO Conference 2025"
        dates="September 18–21, 2025, The Ritz-Carlton, Shenzhen."
        intro="4 days, 500 attendees, 57 speakers. 35% flew in from overseas."
        image="/assets/day3a.webp"
      />

      <section className="bg-[#03060d] pb-14 lg:pb-24">
        <div className="container">
          <SectionHead kicker="Video" title="2025 highlights" />
          <div className="mt-10 mx-auto lg:max-w-[80%]">
            <KingswayPlayer
              playerId="6e2a90f096"
              poster="https://static.kingswayvideo.com/6foxq91e/vod/6e2a90f096/cover.jpg?imageMogr2/format/webp/thumbnail/!30p?t=1786591068972"
              label="Shenzhen SEO Conference 2025 highlights"
              className="aspect-video rounded-2xl overflow-hidden border border-[var(--line)]"
            />
          </div>
        </div>
      </section>

      <Room2025 />

      <section className="bg-[#03060d] pb-14 lg:pb-24">
        <div className="container">
          <SectionHead kicker="In their own words" title="What people told us in 2025" />
          <div className="mt-10">
            <QuoteGrid quotes={QUOTES_2025.all} />
          </div>
        </div>
      </section>

      <OtherYears current="2025" />
      <Footer linkBase="/" />
      <BackToTop />
    </main>
  );
}
