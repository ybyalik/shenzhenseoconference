import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

import { PROFILE_2025 } from '@/lib/conference-2025';
import { event2025Schema } from '@/lib/event-series-schema';
import { pageMeta } from '@/lib/seo';
import { CtaButton, PhotoGrid, SectionHead, StatRow } from '../_components/blocks';
import { QUOTES_2025 } from '../_components/quotes';
import { PlainLogos, RecapHero, SponsorRow, Timeline } from '../_components/recap';
import { BackToTop, Footer, Nav } from '../_components/shared';
import { ShortVideos, WideVideo, type ShortVideo } from '../_components/ShortVideos';

export const metadata: Metadata = pageMeta({
  path: '/2025',
  image: 'y2025',
});

const STATS: [string, string][] = [
  ['503', 'Participants'],
  ['32%', 'From overseas'],
  ['57', 'Speakers'],
  ['14', 'Sponsors'],
  ['4', 'Days'],
];

const DAYS = [
  {
    day: 'Day 1',
    date: 'Thursday, September 18',
    title: 'City tours and workshops',
    text: 'City tours in the daytime and in the evening, and workshops at the same time.',
    img: '/assets/2025/day-1-skyline.webp',
    alt: 'Participants looking at the Shenzhen skyline on a 2025 city tour',
  },
  {
    day: 'Day 2',
    date: 'Friday, September 19',
    title: 'Breakout sessions and VIP networking',
    text: 'Talks and panels in three rooms, then networking and dinner for speakers and VIP guests.',
    img: '/assets/2025/day-2-breakout.webp',
    alt: 'Speakers and guests at round tables in the ballroom of The Ritz-Carlton, Shenzhen, in 2025',
  },
  {
    day: 'Day 3',
    date: 'Saturday, September 20',
    title: 'Main stage and opening party',
    text: 'Aleyda Solis, Zac, Gary Illyes and Terry Kyle on the main stage, breakout sessions in the afternoon.',
    img: '/assets/2025/day-3-main-stage.webp',
    alt: 'Gary Illyes on the main stage in front of a slide that says “Search is changing” in 2025',
  },
  {
    day: 'Day 4',
    date: 'Sunday, September 21',
    title: 'Main stage and closing party',
    text: 'Kyle Roof, Georgia Tan, Marcus Pentzek and Charles Floate, plus a panel on link building.',
    img: '/assets/2025/day-4-panel.webp',
    alt: 'The link building panel on the main stage in 2025, with six people in armchairs',
  },
];

/** Twelve of the 57 speakers, with the talk they gave. [name, title, talk, photo] */
const SPEAKERS: [string, string, string, string][] = [
  ['Aleyda Solis', 'SEO Consultant & Founder, Orainti', 'AI First Search: Implications for SEO and How to Move Forward', 'aleyda-solis'],
  ['Gary Illyes', 'Analyst, Google Search', "30 Years of Search and Where It's Heading", 'gary-illyes'],
  ['Kyle Roof', 'Lead SEO, High Voltage SEO', 'Helpful Content? Nah, Just Helpful Robots: Current testing and looking at Which LLMs are best for SEO', 'kyle-roof'],
  ['Terry Kyle', 'Co-founder, WPX Hosting', 'CASE STUDY: How I Use SEO To Make The Real World A Better Place (For Dogs)', 'terry-kyle'],
  ['Zac', 'Author of a best-selling Chinese SEO book', 'What Really Can I/SEO Do with AI', 'zac'],
  ['Charles Floate', 'Founder & CMO, Charles Floate Training', 'SEO Shortcuts', 'charles-floate'],
  ['Georgia Tan', 'Co-founder & Head of Search, Switch Key Digital', "SXO: The Algorithm's Next Frontier – Driving Conversions Through User-Centric Experiences", 'georgia-tan'],
  ['Marcus Pentzek', 'Partner & Director of SEO, Jademond Digital', 'Baidu vs. Google: Key Differences in SEO for Chinese & Western Markets', 'marcus-pentzek'],
  ['Nik Ranger', 'Senior Technical SEO Consultant, Dejan Marketing', "A Technical SEO's Adaptation for AI Visibility", 'nik-ranger'],
  ['Mike Dee', 'CEO, Playstack', 'How I Used YouTube to Sell Chinese Products to a Western Market ($20K Goods Sold Per Video)', 'mike-dee'],
  ['Roger (大罗SEO)', 'Co-founder, HashMatrix', 'From 0 to 100K Organic Visitors: Scaling SaaS SEO Across Borders', 'roger'],
  ['Stewart Vickers', 'a.k.a. SEO Jesus', 'How simple One Page AI Websites make me thousands every month hands-free', 'stewart-vickers'],
];

const PHOTOS = [
  { src: '/assets/2025/room.webp', alt: 'A full ballroom during a main stage talk at the 2025 conference' },
  { src: '/assets/2025/expo.webp', alt: 'Participants at the sponsor booths during a 2025 break' },
  { src: '/assets/2025/dinner.webp', alt: 'Speakers and VIP guests at the 2025 networking dinner' },
  { src: '/assets/2025/handshake.webp', alt: 'Three participants talking next to the 2025 conference wall' },
  { src: '/assets/2025/city-tour.webp', alt: 'Kyle Roof and Terry Kyle on a 2025 city tour in Shenzhen' },
  { src: '/assets/2025/audience.webp', alt: 'The 2025 audience, seen from the stage' },
];

const SHORTS: ShortVideo[] = [
  {
    id: '1hHpcqesgPA',
    host: 'youtube',
    cover: '/assets/2025/short-attendees.webp',
    label: '2025 attendees talking about the conference',
    title: '2025 attendees',
    text: 'Honest feedback',
  },
  {
    id: 'LZYzx-Ny8-c',
    host: 'youtube',
    cover: '/assets/2025/short-aleyda-solis.webp',
    label: 'Aleyda Solis at the 2025 Shenzhen SEO Conference',
    title: 'Aleyda Solis',
    text: 'Meet your users where they are',
  },
  {
    id: '9bhI2E9ASBo',
    host: 'youtube',
    cover: '/assets/2025/short-gary-illyes.webp',
    label: 'Gary Illyes at the 2025 Shenzhen SEO Conference',
    title: 'Gary Illyes',
    text: 'A reminder for SEOs',
  },
];

const PLATINUM = [
  { src: '/assets/2025/sponsors/quickcreator.svg', alt: 'QuickCreator', h: 40 },
  { src: '/assets/2025/sponsors/ecomexperts.webp', alt: 'EcomExperts', h: 38 },
];
const GOLD = [
  { src: '/assets/2025/sponsors/whitepress.svg', alt: 'WhitePress', h: 34 },
  { src: '/assets/2025/sponsors/talkheap.webp', alt: 'TalkHeap', h: 36 },
  { src: '/assets/2025/sponsors/playstack.webp', alt: 'Playstack', h: 42 },
  { src: '/assets/2025/sponsors/globalso.webp', alt: '全球搜 (Globalso)', h: 38 },
  { src: '/assets/2025/sponsors/outreacher.webp', alt: 'Outreacher.io', h: 30 },
  { src: '/assets/2025/sponsors/interamplify.svg', alt: 'Interamplify', h: 28 },
  { src: '/assets/2025/sponsors/one.svg', alt: 'One', h: 44 },
  { src: '/assets/2025/sponsors/eclicktech.webp', alt: 'eClickTech', h: 40 },
];

const SECTION = 'bg-[#03060d] pb-14 lg:pb-24';

export default function Summary2025Page() {
  return (
    <main className="home5-root">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(event2025Schema) }} />
      <Nav linkBase="/" />
      <RecapHero
        title="Shenzhen SEO Conference 2025 Recap"
        when="September 18–21, 2025, at The Ritz-Carlton, Shenzhen"
        intro="The first conference since 2019. SEO professionals from China and overseas spent four days in Shenzhen with talks, panels, workshops, city tours and two parties."
        image="/assets/2025/hero.webp"
        photoHeight="md:h-[660px]"
      />

      <section className={SECTION}>
        <div className="container">
          <StatRow stats={STATS} />
        </div>
      </section>

      <section className={SECTION}>
        <div className="container">
          <SectionHead kicker="Video" title="2025 highlights" />
          <div className="mt-10">
            <WideVideo
              id="6e2a90f096"
              cover="/assets/2025/video-highlights.webp"
              label="Shenzhen SEO Conference 2025 highlights"
            />
          </div>
        </div>
      </section>

      <section className={SECTION}>
        <div className="container">
          <SectionHead kicker="Program" title="What happened each day" />
          <ul className="mt-10 grid gap-x-8 gap-y-12 md:grid-cols-2">
            {DAYS.map((d) => (
              <li key={d.day}>
                <div className="relative aspect-video overflow-hidden rounded-2xl bg-white/5">
                  <Image src={d.img} alt={d.alt} fill className="object-cover" sizes="(min-width: 768px) 620px, 100vw" />
                </div>
                <p className="mt-5 flex flex-wrap items-baseline gap-x-3.5 gap-y-1">
                  <span className="display text-[17px] font-bold text-[#F9F9F9]">{d.day}</span>
                  <span className="text-[15px] font-semibold text-[#86DFF7]">{d.date}</span>
                </p>
                <h3 className="mt-2 text-[20px] font-bold leading-tight text-[#F9F9F9]">{d.title}</h3>
                <p className="mt-1.5 text-[16px] leading-[1.6] text-white/80">{d.text}</p>
              </li>
            ))}
          </ul>
          <div className="mt-11 flex justify-center">
            <CtaButton href="/2025/agenda" variant="outline" className="w-full sm:w-auto">
              See the full 2025 agenda
            </CtaButton>
          </div>
        </div>
      </section>

      <section className={SECTION}>
        <div className="container">
          <SectionHead kicker="On stage" title="2025 speakers and their talks" />
          <ul className="mt-10 grid gap-x-11 border-b border-white/15 md:grid-cols-2 lg:grid-cols-3">
            {SPEAKERS.map(([name, title, talk, photo]) => {
              const profile = PROFILE_2025.get(name);
              return (
                <li key={name} className="flex gap-5 border-t border-white/15 py-6">
                  <Image
                    src={`/assets/2025/speakers/small/${photo}.webp`}
                    alt={name}
                    width={92}
                    height={92}
                    className="h-[92px] w-[92px] shrink-0 rounded-[14px] object-cover"
                  />
                  <div>
                    <h3 className="text-[18px] font-bold leading-[1.3] text-[#F9F9F9]">
                      {profile ? (
                        <Link href={`/speakers/${profile}`} className="transition-colors hover:text-[var(--red)]">
                          {name}
                        </Link>
                      ) : (
                        name
                      )}
                    </h3>
                    <p className="mt-0.5 text-[14px] leading-[1.45] text-white/60">{title}</p>
                    <p className="mt-2 text-[15.5px] leading-[1.5] text-white/90" style={{ textWrap: 'pretty' }}>
                      {talk}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
          <div className="mt-11 flex justify-center">
            <CtaButton href="/2025/speakers" variant="outline" className="w-full sm:w-auto">
              See all 57 speakers
            </CtaButton>
          </div>
        </div>
      </section>

      <section className={SECTION}>
        <div className="container">
          <SectionHead kicker="Photos" title="Inside the 2025 conference" />
          <div className="mt-10">
            <PhotoGrid photos={PHOTOS} />
          </div>
        </div>
      </section>

      <section className={SECTION}>
        <div className="container">
          <SectionHead kicker="In their own words" title="What people told us" />
          <div className="mt-8 grid items-center gap-10 lg:grid-cols-[1fr_700px] lg:gap-14">
            <div className="divide-y divide-white/15">
              {QUOTES_2025.map((q) => (
                <figure key={q.name} className="py-6">
                  <blockquote className="text-[17px] leading-[1.6] text-[#F9F9F9]">“{q.text}”</blockquote>
                  <figcaption className="mt-4 flex items-center gap-3.5">
                    {q.img && (
                      <Image src={q.img} alt="" width={46} height={46} className="h-[46px] w-[46px] shrink-0 rounded-full object-cover" />
                    )}
                    <div>
                      <div className="text-[15px] font-bold text-[#F9F9F9]">{q.name}</div>
                      <div className="text-[14px] text-white/60">{q.role}</div>
                    </div>
                  </figcaption>
                </figure>
              ))}
            </div>
            <ShortVideos videos={SHORTS} />
          </div>
        </div>
      </section>

      <section className={SECTION}>
        <div className="container">
          <SectionHead kicker="Thank you" title="2025 Sponsors" center={false} />
          <div className="mt-8">
            <SponsorRow tier="Platinum" color="#F9F9F9">
              <PlainLogos logos={PLATINUM} className="flex flex-wrap items-center gap-x-10 gap-y-7 md:gap-x-[72px]" />
            </SponsorRow>
            <SponsorRow tier="Gold" color="#C9A24B">
              <PlainLogos
                logos={GOLD}
                className="grid grid-cols-2 items-center gap-x-8 gap-y-9 lg:grid-cols-[repeat(4,auto)] lg:justify-between lg:gap-x-10"
              />
            </SponsorRow>
            <SponsorRow tier="Silver" color="rgba(249,249,249,.65)">
              <p className="text-[17px] text-white/80">Cloom Tech, Jademond Digital, Now Shenzhen, 英文SEO实战派</p>
            </SponsorRow>
          </div>
        </div>
      </section>

      <Timeline
        kicker="Other years"
        title="Where we started and what came next"
        steps={[
          {
            year: '2019',
            title: 'The first try',
            text: 'One Sunday afternoon, 9 speakers and 285 participants. See how it all began.',
            link: { label: 'See the 2019 recap', href: '/2019' },
          },
          {
            year: '2025',
            title: 'The comeback',
            text: 'Four days at The Ritz-Carlton, with 57 speakers and 14 sponsors.',
            here: 'You are here',
          },
          {
            year: '2026',
            title: 'More days, more formats',
            text: 'A full-day SEO Mastermind, a beachfront gala and participants from 49 countries. See what changed.',
            link: { label: 'See the 2026 recap', href: '/2026' },
          },
          {
            year: '2027',
            title: 'Your turn',
            text: 'September 19–24, at The St. Regis Shenzhen and MGM Shenzhen. Join us this time.',
            link: { label: 'See the 2027 conference', href: '/' },
          },
        ]}
      />
      <Footer linkBase="/" />
      <BackToTop />
    </main>
  );
}
