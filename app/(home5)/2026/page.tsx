import type { Metadata } from 'next';

import { event2026Schema } from '@/lib/event-series-schema';
import { pageMeta } from '@/lib/seo';
import {
  ArchiveHero,
  CtaButton,
  Day3Video,
  OtherYears,
  PhotoGrid,
  SectionHead,
  SponsorWall2026,
  Stats2026,
  Testimonials2026Video,
} from '../_components/blocks';
import { FeaturedSpeakers } from '../_components/lineup-cards';
import { BackToTop, Footer, Nav } from '../_components/shared';

export const metadata: Metadata = pageMeta({
  path: '/2026',
  title: 'Shenzhen SEO Conference 2026: Summary, Videos and Photos',
  description:
    'The 2026 conference brought 481 participants from 49 countries to Shenzhen on September 14–18, 2026, with 53 speakers and 19 sponsors.',
  image: 'y2026',
});

const DAYS: [string, string, string][] = [
  ['Side events', 'September 12 and 13', 'Two free afternoons of talks and networking, open to everyone.'],
  ['Day 1', 'Monday, September 14', 'Workshops and city tours.'],
  ['Day 2', 'Tuesday, September 15', 'SEO Mastermind and networking dinner.'],
  ['Day 3', 'Wednesday, September 16', 'Main conference: SEO Realities & Business Growth. Opening party.'],
  ['Day 4', 'Thursday, September 17', 'Main conference: GEO, Automation, Global Scale. Closing party.'],
  ['Day 5', 'Friday, September 18', 'VIP networking and beachfront gala at MGM Shenzhen.'],
];

export default function Summary2026Page() {
  return (
    <main className="home5-root">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(event2026Schema) }} />
      <Nav linkBase="/" />
      <ArchiveHero
        title="Shenzhen SEO Conference 2026"
        dates="September 14–18, 2026, with free side events on September 12 and 13."
        intro="The 2026 conference brought 481 participants from 49 countries to Shenzhen. 51% were Chinese. 53 speakers took part over five main days and two side event days, across four venues, with 19 sponsors."
        image="/assets/2026/hall-aisle.webp"
      />

      <section className="bg-[#03060d] pb-14 lg:pb-24">
        <div className="container">
          <Stats2026 />
        </div>
      </section>

      <section className="bg-[#03060d] pb-14 lg:pb-24">
        <div className="container">
          <SectionHead kicker="Videos" title="Day 3 in a minute" />
          <div className="mt-10">
            <Day3Video />
          </div>
          <div className="mt-16">
            <h2 className="md:text-center display text-[28px] md:text-[36px] font-semibold uppercase leading-[120%] text-[#F9F9F9]">
              What attendees told us
            </h2>
            <div className="mt-10">
              <Testimonials2026Video />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#03060d] pb-14 lg:pb-24">
        <div className="container">
          <SectionHead kicker="Photos" title="Inside the 2026 conference" />
          <div className="mt-10">
            <PhotoGrid />
          </div>
        </div>
      </section>

      <section className="bg-[#03060d] pb-14 lg:pb-24">
        <div className="container">
          <SectionHead kicker="On stage" title="2026 speakers" />
          <div className="mt-10">
            <FeaturedSpeakers />
          </div>
          <div className="mt-10 flex justify-center">
            <CtaButton href="/2026/speakers" variant="outline" className="w-full sm:w-auto">
              See all 2026 speakers
            </CtaButton>
          </div>
        </div>
      </section>

      <section className="bg-[#03060d] pb-14 lg:pb-24">
        <div className="container">
          <SectionHead kicker="Program" title="What happened each day" />
          <ul className="mt-10 mx-auto max-w-[980px]">
            {DAYS.map(([day, date, text]) => (
              <li
                key={day}
                className="grid gap-1 md:grid-cols-[150px_230px_1fr] md:gap-6 md:items-baseline border-t border-white/10 py-5"
              >
                <span className="display text-[16px] font-semibold text-white">{day}</span>
                <span className="text-[15px] font-semibold text-[#86DFF7]">{date}</span>
                <span className="text-[15px] md:text-[16px] text-white/75 leading-[1.6]">{text}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex justify-center">
            <CtaButton href="/2026/agenda" variant="outline" className="w-full sm:w-auto">
              See the 2026 agenda
            </CtaButton>
          </div>
        </div>
      </section>

      <section className="bg-[#03060d] pb-14 lg:pb-24">
        <div className="container">
          <SectionHead kicker="Thank you" title="2026 sponsors" />
          <div className="mt-12">
            <SponsorWall2026 />
          </div>
          <div className="mt-12 flex justify-center">
            <CtaButton href="/2026/sponsors" variant="outline" className="w-full sm:w-auto">
              See the 2026 sponsors page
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
