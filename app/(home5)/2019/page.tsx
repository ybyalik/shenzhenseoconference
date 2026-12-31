import type { Metadata } from 'next';
import Image from 'next/image';

import { event2019Schema } from '@/lib/event-series-schema';
import { pageMeta } from '@/lib/seo';
import { PhotoGrid, SectionHead, StatRow } from '../_components/blocks';
import { RecapHero, Timeline } from '../_components/recap';
import { BackToTop, Footer, Nav } from '../_components/shared';

export const metadata: Metadata = pageMeta({
  path: '/2019',
  image: 'y2019',
});

const STATS: [string, string][] = [
  ['285', 'Participants'],
  ['9', 'Speakers'],
  ['5', 'Talks'],
  ['1', 'Panel'],
  ['2', 'Organizers'],
];

const STORY: [string, string, string][] = [
  ['April 2019', 'Two people and an idea', 'Aleyda agreed to come from Spain, and JP and his employee started planning. Speakers from Singapore and China joined.'],
  ['May 2019', 'Tickets go on sale', 'The plan was simple: bring the world in, and help people in China go out.'],
  ['July 14, 2019', 'A full room', 'Every seat was taken. We added more chairs, and some participants still had to stand.'],
];

const TALKS: { time: string; title: React.ReactNode; who: string; about: string; img: string; alt: string }[] = [
  {
    time: '1:10 PM',
    title: 'A Brief History of Google Algorithm Updates',
    who: 'Zac',
    about: 'Author and SEO consultant. Talk in Chinese',
    img: '/assets/2019/zac.webp',
    alt: 'Zac on stage at the 2019 Shenzhen SEO Conference',
  },
  {
    time: '2:00 PM',
    title: 'Best Practices to Optimize Multi-Language Sites for International SEO',
    who: 'Aleyda Solis',
    about: 'International SEO consultant, founder of Orainti',
    img: '/assets/2019/aleyda-solis.webp',
    alt: 'Aleyda Solis on stage at the 2019 Shenzhen SEO Conference',
  },
  {
    time: '2:50 PM',
    title: 'How to Hire Content Writers and Keep Them',
    who: 'JP Zhang',
    about: 'Founder of seoactionblog.com',
    img: '/assets/2019/jp-zhang.webp',
    alt: 'JP Zhang on stage at the 2019 Shenzhen SEO Conference',
  },
  {
    time: '3:40 PM',
    title: 'How I sold an Affiliate Website for $68,000 in 1.5 Years',
    who: 'Bowen Khong',
    about: 'Head of Marketing, Dr. Wealth',
    img: '/assets/2019/bowen-khong.webp',
    alt: 'Bowen Khong on stage at the 2019 Shenzhen SEO Conference',
  },
  {
    time: '4:30 PM',
    title: (
      <>
        Link Building Strategies That Work for <span className="whitespace-nowrap">E-commerce</span> Sites
      </>
    ),
    who: 'Brian Zeng',
    about: 'Founder of Ponbell. Talk in Chinese',
    img: '/assets/2019/brian-zeng.webp',
    alt: 'Brian Zeng on stage at the 2019 Shenzhen SEO Conference',
  },
  {
    time: '5:20 PM',
    title: 'Affiliate SEO Panel',
    who: 'Jason Swain, May Soon, Lebron Meng, Jason Lee, Bowen Khong, JP Zhang',
    about: 'With panelists from Ahrefs and Empire Flippers',
    img: '/assets/2019/panel.webp',
    alt: 'The Affiliate SEO Panel on stage at the 2019 Shenzhen SEO Conference',
  },
];

const PHOTOS = [
  { src: '/assets/2019/registration.webp', alt: 'Participants checking in at the 2019 registration desk' },
  { src: '/assets/2019/room.webp', alt: 'The full room at Kapok Hotel, Shenzhen Bay, during the 2019 conference' },
  { src: '/assets/2019/audience-question.webp', alt: 'A participant asking a question at the 2019 conference' },
  { src: '/assets/2019/taking-notes.webp', alt: 'Participants taking notes at the 2019 conference' },
  { src: '/assets/2019/audience.webp', alt: 'The 2019 audience following a talk, some taking pictures' },
  { src: '/assets/2019/talking.webp', alt: 'Participants talking between sessions at the 2019 conference' },
];

const SECTION = 'bg-[#03060d] pb-14 lg:pb-24';

export default function Summary2019Page() {
  return (
    <main className="home5-root">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(event2019Schema) }} />
      <Nav linkBase="/" />
      <RecapHero
        title="Shenzhen SEO Conference 2019 Recap"
        when="July 14, 2019, at Kapok Hotel, Shenzhen Bay"
        intro="This is where it started. One Sunday afternoon, one stage and 285 participants. We wanted to find out if an international SEO conference could work in Shenzhen."
        image="/assets/2019/hero.webp"
        photoHeight="md:h-[600px]"
        fade={[84, 94]}
        textTop="md:pt-[558px]"
      >
        <div className="mt-9 flex flex-col gap-6 border-t border-white/15 pt-7 md:flex-row md:items-center">
          <div className="relative aspect-[220/136] w-full max-w-[320px] shrink-0 overflow-hidden rounded-xl md:w-[220px]">
            <Image
              src="/assets/2019/donation.webp"
              alt="JP Zhang announcing the donation in memory of Eric Ward at the 2019 conference"
              fill
              className="object-cover"
              sizes="320px"
            />
          </div>
          <div>
            <p className="text-[18px] font-bold leading-[1.4] text-[#F9F9F9] md:max-w-[640px] md:text-[20px]" style={{ textWrap: 'balance' }}>
              All early-bird ticket sales, $5,403.49, were donated in memory of SEO pioneer Eric Ward, who passed away in
              2017.
            </p>
            <p className="mt-1.5 text-[16px] leading-[1.6] text-white/80">
              The donation went to the Brain & Behavior Research Foundation, a nonprofit that funds mental health research.
            </p>
          </div>
        </div>
      </RecapHero>

      <section className={SECTION}>
        <div className="container">
          <StatRow stats={STATS} />
        </div>
      </section>

      <section className={SECTION}>
        <div className="container">
          <div className="grid items-center gap-9 lg:grid-cols-[1fr_560px] lg:gap-16">
            <div>
              <p className="mb-3 text-[14px] font-bold uppercase leading-[150%] tracking-[0.05em] text-[#EB3030]">How it started</p>
              <h2 className="display text-[24px] font-bold leading-[1.35] tracking-[-0.5px] text-[#F9F9F9] md:text-[32px]">
                “Do you know of any digital marketing events happening in China?”
              </h2>
              <p className="mt-5 text-[16px] leading-[1.65] text-white/80 md:text-[17px]">
                Aleyda Solis asked JP Zhang this on January 11, 2019. That question led to the first Shenzhen SEO Conference
                six months later.
              </p>
            </div>
            <div className="relative aspect-[3/2] overflow-hidden rounded-2xl bg-white/5">
              <Image
                src="/assets/2019/story.webp"
                alt="JP Zhang opening the first Shenzhen SEO Conference in 2019"
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 560px, 100vw"
              />
            </div>
          </div>
          <ul className="mt-12 grid gap-9 md:mt-14 md:grid-cols-3 md:gap-11">
            {STORY.map(([date, title, text]) => (
              <li key={date} className="border-t border-white/15 pt-6">
                <p className="text-[15px] font-semibold text-[#86DFF7]">{date}</p>
                <h3 className="mt-2 text-[20px] font-bold leading-tight text-[#F9F9F9]">{title}</h3>
                <p className="mt-2 text-[16px] leading-[1.65] text-white/80" style={{ textWrap: 'pretty' }}>
                  {text}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={SECTION}>
        <div className="container">
          <SectionHead kicker="Program" title="One afternoon on stage" />
          <ul className="mt-10 grid gap-x-7 gap-y-11 sm:grid-cols-2 lg:grid-cols-3">
            {TALKS.map((t) => (
              <li key={t.time}>
                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-white/5">
                  <Image src={t.img} alt={t.alt} fill className="object-cover" sizes="(min-width: 1024px) 410px, (min-width: 640px) 50vw, 100vw" />
                </div>
                <p className="mt-4 text-[15px] font-semibold text-[#86DFF7]">{t.time}</p>
                <h3 className="mt-1.5 text-[18.5px] font-bold leading-[1.4] text-[#F9F9F9]" style={{ textWrap: 'pretty' }}>
                  {t.title}
                </h3>
                <p className="mt-2 text-[15.5px] leading-[1.55] text-white/80">
                  <strong className="block text-[#F9F9F9]">{t.who}</strong>
                  {t.about}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={SECTION}>
        <div className="container">
          <SectionHead kicker="How we ran it" title="Just the talks" />
          <div className="mt-10 grid items-center gap-10 lg:grid-cols-[1fr_370px] lg:gap-14">
            <div className="relative aspect-video overflow-hidden rounded-[20px] bg-white/5">
              <Image
                src="/assets/2019/just-the-talks.webp"
                alt="Aleyda Solis pointing at a slide that says “International SEO to grow your business abroad” in 2019"
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 850px, 100vw"
              />
            </div>
            <div>
              <ul>
                {['No sponsors', 'No ads', 'No sales pitches'].map((l) => (
                  <li key={l} className="display border-t border-white/15 py-5 text-[22px] font-bold text-[#F9F9F9] md:text-[25px]">
                    {l}
                  </li>
                ))}
              </ul>
              <p className="border-t border-white/15 pt-5 text-[16.5px] leading-[1.65] text-white/80">
                Tickets were our only income.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className={SECTION}>
        <div className="container">
          <SectionHead kicker="Photos" title="Inside the 2019 conference" />
          <div className="mt-10">
            <PhotoGrid photos={PHOTOS} />
          </div>
        </div>
      </section>

      <Timeline
        kicker="After 2019"
        title="From one afternoon to a full week"
        steps={[
          { year: '2019', title: 'The first try', text: 'One afternoon, 9 speakers and 285 participants.' },
          {
            year: '2025',
            title: 'The comeback',
            text: 'Four days at The Ritz-Carlton, with 57 speakers.',
            link: { label: 'See the 2025 recap', href: '/2025' },
          },
          {
            year: '2026',
            title: 'More days, more formats',
            text: 'Five main days and two side event days. Participants from 49 countries.',
            link: { label: 'See the 2026 recap', href: '/2026' },
          },
          {
            year: '2027',
            title: 'Your turn',
            text: 'September 19–24, at The St. Regis Shenzhen and MGM Shenzhen.',
            link: { label: 'See the 2027 conference', href: '/' },
          },
        ]}
      />
      <Footer linkBase="/" />
      <BackToTop />
    </main>
  );
}
