import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

import {
  BREAKOUT_2025,
  HOSTS_2025,
  MAIN_STAGE_2025,
  PANEL_2025,
  type Speaker2025,
} from '@/lib/conference-2025';
import { breadcrumbSchema } from '@/lib/event-series-schema';
import { pageMeta } from '@/lib/seo';
import { SectionHead } from '../../_components/blocks';
import { NextOne, SubHero2025, TEXT_LINK } from '../../_components/recap';
import { BackToTop, Footer, Nav } from '../../_components/shared';

export const metadata: Metadata = pageMeta({
  path: '/2025/speakers',
  image: 'y2025',
});

const CRUMBS = breadcrumbSchema([
  ['2025 Recap', '/2025'],
  ['2025 Speakers', '/2025/speakers'],
]);

function Person({ s, big = false }: { s: Speaker2025; big?: boolean }) {
  return (
    <li>
      <div className="relative aspect-square overflow-hidden rounded-[14px] bg-[#1d1550]">
        <Image
          src={s.img}
          alt={s.name}
          fill
          className="object-cover"
          sizes={big ? '(min-width: 1024px) 300px, 50vw' : '(min-width: 1024px) 196px, (min-width: 640px) 33vw, 50vw'}
        />
      </div>
      <h3 className={`mt-3.5 font-bold leading-[1.35] text-[#F9F9F9] ${big ? 'text-[17px] md:text-[19px]' : 'text-[16px]'}`}>
        {s.profile ? (
          <Link href={`/speakers/${s.profile}`} className="transition-colors hover:text-[var(--red)]">
            {s.name}
          </Link>
        ) : (
          s.name
        )}
      </h3>
      <p className={`mt-1 leading-[1.45] text-white/60 ${big ? 'text-[14.5px]' : 'text-[13.5px]'}`} style={{ textWrap: 'pretty' }}>
        {s.title}
      </p>
      {s.talk && (
        <p
          className="mt-3 border-t border-white/15 pt-3 text-[15px] leading-[1.5] text-white/90 md:text-[16px]"
          style={{ textWrap: 'pretty' }}
        >
          {s.talk}
        </p>
      )}
    </li>
  );
}

function Group({
  kicker,
  title,
  sub,
  speakers,
}: {
  kicker: string;
  title: string;
  sub?: React.ReactNode;
  speakers: Speaker2025[];
}) {
  return (
    <section className="bg-[#03060d] pb-16 pt-5 md:pb-[76px]">
      <div className="container">
        <SectionHead kicker={kicker} title={title} center={false} />
        {sub && <p className="mt-2.5 text-[16px] text-white/80 md:text-[17px]">{sub}</p>}
        <ul className="mt-7 grid grid-cols-2 gap-x-4 gap-y-9 sm:grid-cols-3 md:gap-x-[22px] lg:grid-cols-6">
          {speakers.map((s) => (
            <Person key={s.name} s={s} />
          ))}
        </ul>
      </div>
    </section>
  );
}

export default function Speakers2025Page() {
  return (
    <main className="home5-root">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(CRUMBS) }} />
      <Nav linkBase="/" />
      <SubHero2025
        title="2025 Speakers"
        intro="57 speakers gave 38 talks and joined 10 panels on the main stage and in the breakout rooms."
        image="/assets/2025/speakers-hero.webp"
        current="/2025/speakers"
      />

      <section className="bg-[#03060d] pb-16 pt-11 md:pb-[76px]">
        <div className="container">
          <SectionHead kicker="Main stage" title="Main stage talks" center={false} />
          <ul className="mt-7 grid grid-cols-2 gap-x-4 gap-y-11 md:gap-x-[26px] lg:grid-cols-4">
            {MAIN_STAGE_2025.map((s) => (
              <Person key={s.name} s={s} big />
            ))}
          </ul>
        </div>
      </section>

      <Group
        kicker="Breakout rooms"
        title="Breakout talks"
        sub={
          <>
            Talk titles and times are on the{' '}
            <Link href="/2025/agenda" className={TEXT_LINK}>
              2025 agenda
            </Link>
            .
          </>
        }
        speakers={BREAKOUT_2025}
      />
      <Group
        kicker="Panels"
        title="Panel speakers"
        sub="Many of the speakers above also joined panels."
        speakers={PANEL_2025}
      />
      <Group kicker="Hosts" title="Hosts and emcees" speakers={HOSTS_2025} />

      <NextOne link="See the 2025 recap" href="/2025" />
      <Footer linkBase="/" />
      <BackToTop />
    </main>
  );
}
