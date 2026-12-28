import type { Metadata } from 'next';
import Image from 'next/image';

import { EVENT } from '@/lib/event-2027';
import { pageMeta } from '@/lib/seo';
import { CtaButton, OutlineList, PartyPass, TicketBanner } from '../_components/blocks';
import { BackToTop, Footer, Nav } from '../_components/shared';

export const metadata: Metadata = pageMeta({
  path: '/agenda',
  title: 'Agenda | Shenzhen SEO Conference 2027',
  description:
    'The six-day program outline for the Shenzhen SEO Conference, September 19–24, 2027: side event, city tours, workshops, masterminds, main stage talks and VIP networking.',
});

export default function AgendaPage() {
  return (
    <main className="home5-root">
      <Nav linkBase="/" current="AGENDA" />

      <section id="top" className="relative isolate overflow-hidden bg-[#03060d]">
        <div className="absolute inset-0 -z-10">
          <Image
            src="/assets/agenda-hero.webp"
            alt=""
            fill
            priority
            className="object-cover object-center"
            sizes="100vw"
          />
          <div
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(180deg, rgba(3,6,13,0.55) 0%, rgba(3,6,13,0.85) 60%, #03060D 100%)',
            }}
          />
        </div>
        <div className="container pt-[140px] md:pt-[220px] lg:pt-[260px] pb-12 md:pb-20">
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
        <div className="container pb-14 lg:pb-24">
          <OutlineList />
        </div>
      </section>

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
