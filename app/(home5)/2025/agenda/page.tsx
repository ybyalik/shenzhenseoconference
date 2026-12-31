import type { Metadata } from 'next';
import Link from 'next/link';

import { AGENDA_2025, PROFILE_2025, type Session2025 } from '@/lib/conference-2025';
import { breadcrumbSchema } from '@/lib/event-series-schema';
import { pageMeta } from '@/lib/seo';
import { SectionHead } from '../../_components/blocks';
import { NextOne, SubHero2025 } from '../../_components/recap';
import { BackToTop, Footer, Nav } from '../../_components/shared';

export const metadata: Metadata = pageMeta({
  path: '/2025/agenda',
  image: 'y2025',
});

const CRUMBS = breadcrumbSchema([
  ['2025 Recap', '/2025'],
  ['2025 Agenda', '/2025/agenda'],
]);

function Names({ names }: { names: string[] }) {
  return (
    <p className="mt-1 text-[15.5px] leading-[1.5] text-white/70">
      {names.map((n, i) => {
        const profile = PROFILE_2025.get(n);
        return (
          <span key={n}>
            {i > 0 && ' '}
            <span className="whitespace-nowrap">
              {profile ? (
                <Link href={`/speakers/${profile}`} className="transition-colors hover:text-white hover:underline">
                  {n}
                </Link>
              ) : (
                n
              )}
              {i < names.length - 1 && ','}
            </span>
          </span>
        );
      })}
    </p>
  );
}

function Session({ s, wide }: { s: Session2025; wide: boolean }) {
  if (s.quiet) return <p className="text-[16.5px] leading-[1.5] text-white/60">{s.title}</p>;
  return (
    <div>
      {s.panel && <p className="text-[14px] font-semibold text-[#86DFF7]">Panel</p>}
      <h3
        className={`font-bold leading-[1.42] text-[#F9F9F9] ${wide ? 'text-[17px] md:text-[18.5px]' : 'text-[17px]'}`}
        style={{ textWrap: 'pretty' }}
      >
        {s.title}
      </h3>
      {s.by && <Names names={s.by} />}
    </div>
  );
}

export default function Agenda2025Page() {
  return (
    <main className="home5-root">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(CRUMBS) }} />
      <Nav linkBase="/" />
      <SubHero2025
        title="2025 Agenda"
        intro="Four days of city tours, workshops, talks, panels and parties. All times are Shenzhen time."
        image="/assets/2025/agenda-hero.webp"
        current="/2025/agenda"
      />

      {AGENDA_2025.map((d, i) => (
        <section key={d.day} id={`day-${i + 1}`} className={`bg-[#03060d] pb-14 md:pb-16 ${i === 0 ? 'pt-11' : 'pt-5'}`}>
          <div className="container">
            <SectionHead kicker={d.day} title={d.title} center={false} />
            <ul className="mt-6">
              {d.rows.map((r) => (
                <li
                  key={r.time}
                  className={`grid gap-2 border-t border-white/15 md:grid-cols-[190px_1fr] md:gap-5 ${
                    r.sessions.some((s) => s.by) ? 'py-[22px]' : 'py-4'
                  }`}
                >
                  <p className="text-[15px] font-semibold leading-[1.55] text-[#F9F9F9] max-md:text-[#86DFF7] md:text-[16px]">
                    {r.time}
                  </p>
                  <div className={r.rooms ? 'grid gap-5 md:grid-cols-3 md:gap-[34px]' : ''}>
                    {r.sessions.map((s) => (
                      <Session key={s.title} s={s} wide={!r.rooms} />
                    ))}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}

      <NextOne link="See all 57 speakers" href="/2025/speakers" />
      <Footer linkBase="/" />
      <BackToTop />
    </main>
  );
}
