import type { Metadata } from 'next';

import { event2026Schema } from '@/lib/event-series-schema';
import { pageMeta } from '@/lib/seo';
import {
  CtaButton,
  Day3Video,
  OtherYears,
  PhotoGrid,
  SectionHead,
  Stats2026,
  Testimonials2026Video,
} from '../_components/blocks';
import { FeaturedSpeakers } from '../_components/lineup-cards';
import { PlainLogos, RecapHero, SponsorRow } from '../_components/recap';
import { BackToTop, Footer, Nav } from '../_components/shared';
import { SPONSORS_2026 } from '../_components/sponsors-data';

export const metadata: Metadata = pageMeta({
  path: '/2026',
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

// The logo heights for this page. Swish is a two-part mark, so it keeps its grey tones.
const HEIGHTS: Record<string, number> = { PressWhiz: 46, Ahrefs: 36, Swish: 42, TopGus: 30 };
const PLATINUM = SPONSORS_2026.platinum.map((l) => ({ ...l, h: HEIGHTS[l.alt] ?? l.h }));
const GOLD = SPONSORS_2026.gold.map((l) => ({
  ...l,
  h: HEIGHTS[l.alt] ?? l.h,
  filter: l.alt === 'Swish' ? 'grayscale(1) brightness(1.15)' : undefined,
}));
const LOGO_ROW = 'flex flex-wrap items-center gap-x-10 gap-y-8 md:gap-x-[72px]';

export default function Summary2026Page() {
  return (
    <main className="home5-root">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(event2026Schema) }} />
      <Nav linkBase="/" />
      <RecapHero
        title="Shenzhen SEO Conference 2026 Recap"
        when="September 14–18, 2026, with free side events on September 12 and 13"
        intro="SEO professionals and entrepreneurs from East and West spent five days in Shenzhen, with talks, workshops, a mastermind, city tours and a night by the sea. Here is what happened."
        image="/assets/2026/recap-hero.webp"
      />

      <section className="bg-[#03060d] pb-14 lg:pb-24">
        <div className="container">
          <Stats2026 />
        </div>
      </section>

      <section className="bg-[#03060d] pb-14 lg:pb-24">
        <div className="container">
          <SectionHead kicker="Videos" title="2026 highlights" />
          <div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-7">
            <Day3Video
              caption="Conference highlights"
              text="Day 3 in a minute"
              poster="/assets/2026/video-highlights.webp"
            />
            <Testimonials2026Video
              caption="Attendee highlights"
              text="What attendees told us"
              poster="/assets/2026/video-attendees.webp"
            />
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

      <section className="bg-[#03060d] pb-14 lg:pb-[72px]">
        <div className="container">
          <div className="mb-8 flex flex-col gap-7 md:flex-row md:items-end md:justify-between">
            <SectionHead kicker="Thank you" title="2026 Sponsors" center={false} />
            <CtaButton href="/2026/sponsors" variant="outline" className="w-full shrink-0 md:w-auto">
              See all 2026 sponsors
            </CtaButton>
          </div>
          <SponsorRow tier="Platinum" color="#F9F9F9">
            <PlainLogos logos={PLATINUM} className={LOGO_ROW} />
          </SponsorRow>
          <SponsorRow tier="Gold" color="#C9A24B">
            <PlainLogos logos={GOLD} className={LOGO_ROW} />
          </SponsorRow>
          <p className="border-t border-white/15 pt-6 text-[16px] text-white/80">
            With {SPONSORS_2026.silver.length} Silver and {SPONSORS_2026.bronze.length} Bronze sponsors.
          </p>
        </div>
      </section>

      <OtherYears current="2026" />
      <Footer linkBase="/" />
      <BackToTop />
    </main>
  );
}
