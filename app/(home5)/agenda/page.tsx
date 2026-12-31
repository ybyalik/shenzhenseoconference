import type { Metadata } from 'next';
import Image from 'next/image';

import { EVENT, INDIVIDUAL_TICKETS } from '@/lib/event-2027';
import { pageMeta } from '@/lib/seo';
import { CtaButton, OutlineList, PartyPass, TicketBanner } from '../_components/blocks';
import {
  H2,
  KICKER,
  Notes,
  PhotoFigure,
  PhotoTrio,
  SlimBanner,
  SplitHead,
  SWIPE,
  SWIPE_ITEM,
  TicketLabels,
  type Photo,
} from '../_components/sections';
import { BackToTop, Footer, Nav } from '../_components/shared';
import { MatchmakingDiagram } from './MatchmakingDiagram';

export const metadata: Metadata = pageMeta({ path: '/agenda' });

const PHOTOS = '/assets/agenda';
const SECTION = 'bg-[#03060d] scroll-mt-20 md:scroll-mt-24';
const PAD = 'container py-9 md:py-11';

/* ───────────────────────────── TICKET COMPARISON ─────────────────────────── */

/** What is included, and the cheapest ticket that has it (0, 1 or 2). */
const INCLUDED: { text: string; from: 0 | 1 | 2 }[] = [
  { text: 'Main stage talks, Days 3–4', from: 0 },
  { text: 'Light breakfast, lunch, light dinner and coffee, Days 3–4', from: 0 },
  { text: 'Opening and closing parties', from: 0 },
  { text: 'City tours or SEO workshops, Day 1', from: 1 },
  { text: 'SEO Mastermind, Day 2 morning', from: 1 },
  { text: 'SEO Matchmaking, Day 2 afternoon', from: 1 },
  { text: 'Networking parties, Days 1–2', from: 1 },
  { text: 'VIP networking at MGM Shenzhen, Day 5', from: 2 },
  { text: 'One night at MGM Shenzhen', from: 2 },
  { text: 'Airport pick-up and drop-off', from: 2 },
];

/** Keeps "Day 1" and "Days 3–4" on one line in the narrow phone column. */
const keepDays = (s: string) => s.replace(/(Days?) (\d)/g, '$1\u00a0$2').replace('–', '\u2060–\u2060');

function CompareTickets() {
  const highlight = (i: number) => (i === 1 ? 'bg-[#1C8FB3]/20' : '');
  return (
    <section id="tickets" className={SECTION}>
      <div className="container py-12 md:pb-14">
        <p className={`${KICKER} mb-3`}>Compare tickets</p>
        <h2 className={H2}>What each ticket includes</h2>
        <table className="mt-7 w-full table-fixed border-collapse text-white">
          <thead>
            <tr className="align-top">
              <th scope="col" className="w-[34%] sm:w-[40%] md:w-[49%]">
                <span className="sr-only">Included</span>
              </th>
              {INDIVIDUAL_TICKETS.map((t, i) => (
                <th key={t.id} scope="col" className={`py-4 md:px-3 md:py-[18px] ${highlight(i)} ${i === 1 ? 'rounded-t-[18px]' : ''}`}>
                  {/* The wide heading font does not fit a phone column at a readable size. */}
                  <span className="display block text-[12px] font-semibold uppercase max-sm:![font-family:inherit] max-sm:font-bold max-sm:!tracking-[-0.02em] sm:text-[16px] lg:text-[22px]">{t.name}</span>
                  <span className="mt-1.5 hidden text-[14px] font-medium leading-[1.4] text-white/70 md:block">
                    {t.forWho}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {INCLUDED.map((row) => (
              <tr key={row.text} className="border-t border-white/[0.12]">
                <th scope="row" className="py-3.5 pr-3 text-left text-[15px] md:text-[17px] font-medium leading-[1.4] md:py-[15px]">
                  {keepDays(row.text)}
                </th>
                {INDIVIDUAL_TICKETS.map((t, i) => (
                  <td key={t.id} className={`text-center ${highlight(i)}`}>
                    {i >= row.from ? (
                      <>
                        <svg viewBox="0 0 24 24" className="mx-auto h-5 w-5 text-[#86DFF7]" aria-hidden="true">
                          <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        <span className="sr-only">Yes</span>
                      </>
                    ) : (
                      <>
                        <span aria-hidden="true" className="text-white/35">–</span>
                        <span className="sr-only">No</span>
                      </>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <div className="mt-8 flex flex-col gap-5 md:flex-row md:items-center md:gap-7">
          <CtaButton>See prices</CtaButton>
          <p className="text-[16px] text-white/70">The Day 0 side event is free, by application. No ticket needed.</p>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────── DAY 0 ───────────────────────────────── */

function SideEvent() {
  return (
    <section id="side" className={SECTION}>
      <div className={PAD}>
        <SplitHead
          kicker="Day 0"
          title="Free side event"
          text="An afternoon of talks and networking before the conference starts."
        />
        <PhotoTrio
          photos={[
            { src: `${PHOTOS}/side-event-talk.webp`, alt: 'A full room during a talk at the 2026 side event', caption: 'Side event talk, 2026', position: '50% 60%' },
            { src: `${PHOTOS}/side-event-networking-1.webp`, alt: 'Participants talking in the lobby at the 2026 side event', caption: 'Side event networking, 2026' },
            { src: `${PHOTOS}/side-event-networking-2.webp`, alt: 'Three participants talking over coffee at the 2026 side event', caption: 'Side event networking, 2026' },
          ]}
        />
        <Notes
          items={[
            ['When', 'Sunday, September 19, 2027, in the afternoon.'],
            ['Where', 'In Shenzhen. The venue will be announced later.'],
            ['How to join', 'Free, by application. You do not need a conference ticket.'],
          ]}
        />
        <TicketLabels labels={['Free, by application']} />
      </div>
    </section>
  );
}

/* ─────────────────────────────────── DAY 1 ───────────────────────────────── */

type Tour = Photo & { title: string; text: string };

const BIG_TOURS: Tour[] = [
  { title: 'Tech company visits', text: "A visit to Baidu, one of China's largest tech companies.", src: `${PHOTOS}/tour-baidu.webp`, alt: 'Conference group in the Baidu lobby under a welcome sign, 2026', position: '50% 60%' },
  { title: 'Factory tours', text: 'On the production floor at FS TECH, a circuit board manufacturer.', src: `${PHOTOS}/tour-factory.webp`, alt: 'Visitors in white coats and caps on the FS TECH production floor, 2026', position: '50% 55%' },
];
const SMALL_TOURS: Tour[] = [
  { title: 'Self-driving cars', text: 'A ride in an Apollo Go car.', src: `${PHOTOS}/tour-self-driving.webp`, alt: 'Tour group next to an Apollo Go self-driving car, 2026', position: '62% 60%' },
  { title: 'Drone delivery', text: 'Drinks delivered to the park by air.', src: `${PHOTOS}/tour-drone.webp`, alt: 'Participant at a drone delivery station in a Shenzhen park, 2026', position: '50% 40%' },
  { title: 'Parks and skyline', text: 'Lianhua Mountain and Talent Park.', src: `${PHOTOS}/tour-skyline.webp`, alt: 'Three participants in front of the Shenzhen skyline, 2026', position: '50% 40%' },
  { title: 'Old town and culture', text: 'Nantou Ancient City.', src: `${PHOTOS}/tour-old-town.webp`, alt: 'Tour group at the entrance of Nantou Ancient City, 2026', position: '50% 70%' },
];

function TourCard({ tour, big = false }: { tour: Tour; big?: boolean }) {
  return (
    <div className={`relative h-[320px] overflow-hidden rounded-[20px] ${SWIPE_ITEM} ${big ? 'md:h-[380px]' : 'md:h-[280px]'}`}>
      <Image
        src={tour.src}
        alt={tour.alt}
        fill
        className="object-cover"
        style={{ objectPosition: tour.position }}
        sizes={big ? '(min-width: 768px) 50vw, 130vw' : '(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 130vw'}
      />
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(180deg, rgba(3,6,13,0) 35%, rgba(3,6,13,.92) 100%)' }}
      />
      <div className={big ? 'absolute inset-x-[26px] bottom-[22px]' : 'absolute inset-x-[18px] bottom-4'}>
        <h3 className={`font-bold text-white ${big ? 'text-[21px] md:text-[25px]' : 'text-[19px]'}`}>{tour.title}</h3>
        <p className={`mt-1 leading-[1.45] text-white/[0.88] ${big ? 'text-[16px] md:text-[17px]' : 'text-[15px]'}`}>{tour.text}</p>
      </div>
    </div>
  );
}

function CityTours() {
  return (
    <section id="tours" className={SECTION}>
      <div className={PAD}>
        <SplitHead
          kicker="Day 1"
          title="City tours"
          text="Go inside Shenzhen's tech companies and factories, or spend the day seeing the city, together with other attendees. Photos from 2026."
        />
        {/* Two rows on wide screens, one row to swipe on phones. */}
        <div className={`mt-7 ${SWIPE}`}>
          <div className="max-md:contents md:grid md:grid-cols-2 md:gap-4">
            {BIG_TOURS.map((t) => (
              <TourCard key={t.title} tour={t} big />
            ))}
          </div>
          <div className="max-md:contents md:mt-4 md:grid md:grid-cols-2 md:gap-4 lg:grid-cols-4">
            {SMALL_TOURS.map((t) => (
              <TourCard key={t.title} tour={t} />
            ))}
          </div>
        </div>
        <p className="mt-6 text-[16px] md:text-[17px] leading-[1.6] text-white/80">
          <strong className="font-bold text-white">Also on the 2026 list:</strong> Cantonese morning tea, a calligraphy
          workshop, the Bay Glory Ferris wheel and evening walks by the water.
        </p>
        <TicketLabels labels={['Deluxe', 'VIP']} note="2027 tours will be announced later." className="mt-5" />
      </div>
    </section>
  );
}

function Workshops() {
  return (
    <section id="workshops" className={SECTION}>
      <div className={PAD}>
        <SplitHead
          kicker="Day 1"
          title="3-hour SEO workshops"
          text="A practical, three-hour session led by an SEO practitioner. You work through a real task together, step by step."
        />
        <PhotoTrio
          photos={[
            { src: `${PHOTOS}/workshop-room.webp`, alt: 'A full SEO workshop at the 2026 conference, seen from the back of the room', caption: 'SEO workshop, 2026', position: '50% 70%' },
            { src: `${PHOTOS}/workshop-instructor.webp`, alt: 'A workshop instructor explaining a step on the big screen, 2026', caption: 'SEO workshop, 2026' },
            { src: `${PHOTOS}/workshop-laptops.webp`, alt: 'Workshop participants working on their laptops, 2026', caption: 'SEO workshop, 2026' },
          ]}
        />
        <Notes
          items={[
            ['How it works', 'Bring your laptop. The instructor shows each step, you try it yourself, and you ask questions as you go.'],
            ['Two topics from 2026', "“Own AI Search: The GEO Workshop to Get Your Brand Recommended” and “SEO Meets CRO: Why Your Traffic Isn't Converting (& How to Fix It)”."],
            ['Who it is for', 'SEO specialists, in-house marketers and agency teams who want hands-on training and time with an instructor.'],
          ]}
        />
        <TicketLabels labels={['Deluxe', 'VIP']} note="2027 topics will be announced later." />
      </div>
    </section>
  );
}

/* ─────────────────────────────────── DAY 2 ───────────────────────────────── */

function Mastermind() {
  return (
    <section id="mastermind" className={SECTION}>
      <div className={PAD}>
        <SplitHead
          kicker="Day 2, morning"
          title="SEO Mastermind"
          text="A small group of SEO professionals sits at one table. Each person brings a real problem, and the group works on it together."
        />
        <PhotoTrio
          photos={[
            { src: `${PHOTOS}/mastermind-table.webp`, alt: 'Participants around one table during the 2026 SEO Mastermind', caption: 'SEO Mastermind, 2026', position: '50% 65%' },
            { src: `${PHOTOS}/mastermind-english-group.webp`, alt: 'An English group talking through a problem at the 2026 SEO Mastermind', caption: 'An English group, 2026', position: '50% 40%' },
            { src: `${PHOTOS}/mastermind-table-8.webp`, alt: 'Two participants at table 8 during the 2026 SEO Mastermind', caption: 'SEO Mastermind, 2026' },
          ]}
        />
        <Notes
          items={[
            ['How it works', 'You explain your problem. The group asks questions first, then shares what has worked for them.'],
            ['What you leave with', 'Advice from people who do the same work, and a next step for your own problem.'],
            ['English and Mandarin groups', 'You join a table in the language you prefer.'],
          ]}
        />
        <TicketLabels labels={['Deluxe', 'VIP']} />
      </div>
    </section>
  );
}

function Matchmaking() {
  return (
    <section id="matchmaking" className={SECTION}>
      <div className={PAD}>
        <SplitHead
          kicker="Day 2, afternoon"
          extra="New in 2027"
          title="SEO Matchmaking"
          text="A bit like speed dating, for SEO. We help you meet service providers, clients, partners, or others who do the same work, one to one."
        />
        <MatchmakingDiagram />
        <TicketLabels
          labels={['Deluxe', 'VIP']}
          note="English and Mandarin groups. You join meetings in the language you prefer."
        />
      </div>
    </section>
  );
}

/* ──────────────────────────────── DAYS 3 AND 4 ───────────────────────────── */

const STAGE_DAYS: { day: string; date: string; party: string; photo: Photo }[] = [
  {
    day: 'Day 3',
    date: 'Wednesday, September 22, 2027',
    party: 'Opening party',
    photo: { src: `${PHOTOS}/opening-party.webp`, alt: 'Guests at the 2026 opening party on a rooftop in Shenzhen', caption: 'Opening party, 2026', position: '50% 70%' },
  },
  {
    day: 'Day 4',
    date: 'Thursday, September 23, 2027',
    party: 'Closing party',
    photo: { src: `${PHOTOS}/closing-party.webp`, alt: 'Guests at the 2026 closing party in Shenzhen', caption: 'Closing party, 2026', position: '50% 80%' },
  },
];

function MainStage() {
  return (
    <section id="stage" className={SECTION}>
      <div className={PAD}>
        <SplitHead
          kicker="Days 3 and 4"
          title="Main stage talks"
          text="Two days of talks in one room, in English, with simultaneous interpretation into Mandarin. Each day ends with a party."
        />
        <PhotoTrio
          photos={[
            { src: `${PHOTOS}/main-stage-room.webp`, alt: 'The full main hall during a talk at the 2026 conference, seen from the back', caption: 'Main stage, 2026', position: '50% 60%' },
            { src: `${PHOTOS}/main-stage-speaker.webp`, alt: 'A speaker explaining a chart on the main stage in 2026', caption: 'Speaker on the main stage, 2026', position: '60% 30%' },
            { src: `${PHOTOS}/main-stage-break.webp`, alt: 'Participants at the sponsor booths during a break in 2026', caption: 'Break between talks, 2026' },
          ]}
        />
        <div className="mt-9 grid gap-10 md:grid-cols-2">
          {STAGE_DAYS.map((d) => (
            <div key={d.day}>
              <div className="border-t-2 border-[#1c8fb3] pt-3.5">
                <h3 className="display text-[22px] font-semibold uppercase text-white">{d.day}</h3>
                <p className="mt-1.5 text-[16px] text-white/75">{d.date}</p>
              </div>
              <dl className="mb-5 mt-3.5">
                {[
                  ['Daytime', 'Main stage talks at The St. Regis Shenzhen'],
                  ['Food', 'Light breakfast, lunch and light dinner'],
                  ['Evening', `${d.party}. The venue will be announced later`],
                ].map(([label, text]) => (
                  <div key={label} className="grid grid-cols-[88px_1fr] gap-4 border-t border-white/[0.14] py-3.5 text-[16px] md:grid-cols-[104px_1fr]">
                    <dt className="font-bold text-white">{label}</dt>
                    <dd className="leading-[1.6] text-white/75">{text}</dd>
                  </div>
                ))}
              </dl>
              <PhotoFigure photo={d.photo} className="aspect-[3/2] md:aspect-auto md:h-[380px]" />
            </div>
          ))}
        </div>
        <TicketLabels labels={['Standard', 'Deluxe', 'VIP']} />
      </div>
    </section>
  );
}

/* ─────────────────────────────────── DAY 5 ───────────────────────────────── */

function VipNetworking() {
  const moments: { title: string; photo: Photo }[] = [
    { title: 'Afternoon: talks and networking', photo: { src: `${PHOTOS}/vip-talks.webp`, alt: 'Guests listening to a talk in the MGM Shenzhen ballroom, 2026', position: '50% 60%' } },
    { title: 'Evening: beachfront dinner and party', photo: { src: `${PHOTOS}/vip-dinner.webp`, alt: 'Outdoor dinner by the beach at MGM Shenzhen at night, 2026', position: '50% 75%' } },
  ];
  return (
    <section id="vip" className={SECTION}>
      <div className={PAD}>
        <SplitHead
          kicker="Day 5"
          title={
            <>
              VIP networking <br className="hidden md:block" />
              by the sea
            </>
          }
          text="A smaller group spends the last day at MGM Shenzhen, a beachfront hotel. There is more time to talk than on the main conference days."
        />
        <div className="mt-7">
          <PhotoFigure
            photo={{ src: `${PHOTOS}/mgm-beachfront.webp`, alt: 'MGM Shenzhen lit up at dusk next to the sea', caption: 'MGM Shenzhen, on the beachfront', position: '50% 45%' }}
            className="aspect-[3/2] md:aspect-auto md:h-[510px]"
            sizes="100vw"
          />
        </div>
        <div className="mt-5 grid gap-6 md:grid-cols-2 md:gap-4">
          {moments.map((m) => (
            <div key={m.title}>
              <div>
                <PhotoFigure photo={m.photo} className="aspect-[3/2] md:aspect-auto md:h-[370px]" />
              </div>
              <h3 className="mt-3.5 text-[19px] font-bold text-white">{m.title}</h3>
              <p className="mt-0.5 text-[15px] text-white/65">VIP Day at MGM Shenzhen, 2026</p>
            </div>
          ))}
        </div>
        <TicketLabels
          labels={['VIP']}
          note="Your VIP ticket also includes one night at MGM Shenzhen, and airport pick-up and drop-off."
        />
      </div>
    </section>
  );
}

/* ─────────────────────────────────── PAGE ────────────────────────────────── */

export default function AgendaPage() {
  return (
    <main className="home5-root">
      <Nav linkBase="/" current="AGENDA" />

      <section id="top" className="relative isolate overflow-hidden bg-[#03060d]">
        <div className="absolute inset-0 -z-10">
          <Image
            src={`${PHOTOS}/hero.webp`}
            alt=""
            fill
            priority
            className="object-cover"
            style={{ objectPosition: '50% 55%' }}
            sizes="100vw"
          />
          <div
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(180deg, rgba(3,6,13,0.55) 0%, rgba(3,6,13,0.85) 60%, #03060D 100%)',
            }}
          />
        </div>
        <div className="container pt-[140px] md:pt-[230px] pb-12 md:pb-14">
          <p className="text-[14px] md:text-[16px] font-semibold text-white/85 leading-[1.6]">
            {EVENT.dates} <span className="block sm:inline sm:before:content-['·'] sm:before:mx-2">{EVENT.venues}</span>
          </p>
          <h1 className="mt-5 display uppercase font-semibold text-white text-[30px] md:text-[52px] leading-[115%] tracking-[-0.01em]">
            Six days. Pick your depth.
          </h1>
          <p className="mt-5 max-w-[720px] text-[16px] md:text-[18px] text-white/85 leading-[1.7]">
            A free side event, a day of city tours and SEO workshops, a Mastermind and Matchmaking
            day, two days of main stage talks, and a VIP networking day at MGM Shenzhen.
          </p>
          <CtaButton className="mt-8 w-full sm:w-auto">Get tickets</CtaButton>
        </div>
      </section>

      <section className="bg-[#03060d]">
        <div className="container pt-2 pb-6 md:pb-10">
          <OutlineList agendaLinks="row" />
        </div>
      </section>

      <CompareTickets />
      <SideEvent />
      <CityTours />
      <Workshops />
      <Mastermind />
      <Matchmaking />
      <SlimBanner
        title="Days 1 and 2 are in Deluxe and VIP"
        text="Both tickets also include the main stage on Days 3 and 4."
        button="Get a Deluxe ticket"
      />
      <MainStage />
      <VipNetworking />
      <SlimBanner title="Day 5 is only in VIP" text="VIP also includes everything in Deluxe." button="Get a VIP ticket" />
      <PartyPass />

      <TicketBanner
        title="Get tickets today"
        text="Standard gets you the main stage. Deluxe adds Days 1 and 2. VIP adds Day 5."
      />

      <section className="bg-[#03060d]">
        <div className="container pb-16 md:pb-24 flex flex-col items-start md:items-center md:text-center gap-6">
          <p className="text-[16px] md:text-[18px] text-white/80">
            Want to see how a full schedule looks? Here is the one from 2026.
          </p>
          <CtaButton href="/2026/agenda" variant="outline" className="w-full sm:w-auto">
            See the 2026 agenda
          </CtaButton>
        </div>
      </section>

      <Footer linkBase="/" />
      <BackToTop />
    </main>
  );
}
