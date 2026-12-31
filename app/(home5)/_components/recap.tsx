import Image from 'next/image';
import Link from 'next/link';

import { CtaButton } from './blocks';
import type { Logo } from './sponsors-data';

/**
 * Building blocks for the past-year pages: /2019, /2025 with its two subpages,
 * and /2026.
 */

export const TEXT_LINK = 'font-bold text-[#F9F9F9] underline underline-offset-[5px] hover:text-[var(--red)] transition-colors';

function PastEvent({ when }: { when: string }) {
  return (
    <p className="text-[15px] md:text-[16px] font-semibold text-[#F9F9F9]">
      Past event
      <span aria-hidden="true" className="px-2 opacity-50 max-sm:hidden">
        |
      </span>
      <span className="max-sm:block">{when}</span>
    </p>
  );
}

/** Photo on top that fades into the page, with the title and a button to 2027 below it. */
export function RecapHero({
  title,
  when,
  intro,
  image,
  photoHeight = 'md:h-[640px]',
  fade = [69, 92],
  textTop = 'md:pt-[432px]',
  children,
}: {
  title: string;
  /** Dates and place, printed after "Past event". */
  when: string;
  intro: string;
  image: string;
  /** Height of the photo and start of the text on wide screens. */
  photoHeight?: string;
  /** Where the photo gets dark and where it is gone, in percent from the top. */
  fade?: [number, number];
  textTop?: string;
  children?: React.ReactNode;
}) {
  return (
    <section id="top" className="relative overflow-hidden bg-[#03060d]">
      <div className={`absolute inset-x-0 top-0 h-[360px] ${photoHeight}`}>
        <Image src={image} alt="" fill priority className="object-cover object-bottom" sizes="100vw" />
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(180deg, rgba(3,6,13,.8) 0%, rgba(3,6,13,.15) 18%, rgba(3,6,13,0) 46%, rgba(3,6,13,.82) ${fade[0]}%, #03060d ${fade[1]}%)`,
          }}
        />
      </div>
      <div className={`container relative pt-[262px] ${textTop} pb-12 md:pb-20`}>
        <PastEvent when={when} />
        <h1 className="display mt-3.5 text-[28px] font-bold uppercase leading-[1.15] tracking-[-1px] text-white md:text-[42px]">
          {title}
        </h1>
        <div className="mt-4 flex flex-col gap-7 md:flex-row md:items-end md:justify-between md:gap-14">
          <p className="max-w-[740px] text-[16px] leading-[1.65] text-white/85 md:text-[18px]" style={{ textWrap: 'pretty' }}>
            {intro}
          </p>
          <CtaButton href="/" variant="outline" className="w-full shrink-0 md:w-auto">
            See the 2027 conference
          </CtaButton>
        </div>
        {children}
      </div>
    </section>
  );
}

const TABS_2025 = [
  ['2025 recap', '/2025'],
  ['Speakers', '/2025/speakers'],
  ['Agenda', '/2025/agenda'],
] as const;

/** Lower hero for /2025/speakers and /2025/agenda, with tabs between the three 2025 pages. */
export function SubHero2025({ title, intro, image, current }: { title: string; intro: string; image: string; current: string }) {
  return (
    <section id="top" className="relative overflow-hidden bg-[#03060d]">
      <div className="absolute inset-x-0 top-0 h-[320px] md:h-[560px]">
        <Image src={image} alt="" fill priority className="object-cover object-bottom" sizes="100vw" />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(3,6,13,.82) 0%, rgba(3,6,13,.3) 21%, rgba(3,6,13,.15) 36%, rgba(3,6,13,.84) 59%, #03060d 84%)',
          }}
        />
      </div>
      <div className="container relative pt-[190px] md:pt-[288px]">
        <PastEvent when="September 18–21, 2025, at The Ritz-Carlton, Shenzhen" />
        <h1 className="display mt-3.5 text-[30px] font-bold uppercase leading-[1.15] tracking-[-1px] text-white md:text-[42px]">
          {title}
        </h1>
        <p className="mt-3.5 max-w-[800px] text-[16px] leading-[1.6] text-white/85 md:text-[18px]">{intro}</p>
        <nav aria-label="2025 pages" className="mt-7 flex gap-7 border-b border-white/15 md:gap-8">
          {TABS_2025.map(([label, href]) => (
            <Link
              key={href}
              href={href}
              aria-current={href === current ? 'page' : undefined}
              className={`-mb-px border-b-2 pb-3.5 text-[16px] font-bold transition-colors ${
                href === current ? 'border-[#EB3030] text-white' : 'border-transparent text-white/65 hover:text-white'
              }`}
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}

/** Last block of the two 2025 subpages. */
export function NextOne({ link, href }: { link: string; href: string }) {
  return (
    <section className="bg-[#03060d]">
      <div className="container pb-16 pt-2.5 md:pb-[90px]">
        <div className="flex flex-col gap-7 border-t border-white/15 pt-10 md:flex-row md:items-center md:justify-between md:gap-10">
          <div>
            <h2 className="display text-[24px] font-bold uppercase leading-[1.16] tracking-[-0.5px] text-[#F9F9F9] md:text-[28px]">
              The next one is in 2027
            </h2>
            <p className="mt-2.5 text-[16px] text-white/80 md:text-[17px]">
              September 19–24, 2027, at The St. Regis Shenzhen and MGM Shenzhen.
            </p>
          </div>
          <div className="flex flex-col items-start gap-6 md:flex-row md:items-center md:gap-8">
            <Link href={href} className={`${TEXT_LINK} text-[15px] whitespace-nowrap`}>
              {link}
            </Link>
            <CtaButton href="/" variant="outline" className="w-full md:w-auto">
              See the 2027 conference
            </CtaButton>
          </div>
        </div>
      </div>
    </section>
  );
}

/** One sponsor level: its name on the left, logos or names on the right. */
export function SponsorRow({
  tier,
  color,
  children,
}: {
  tier: string;
  color: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid gap-6 border-t border-white/15 py-7 md:grid-cols-[240px_1fr] md:items-center">
      <h3 className="display text-[18px] font-semibold uppercase leading-[1.3]" style={{ color }}>
        {tier}
      </h3>
      {children}
    </div>
  );
}

/** Logos in one white tone, without links. */
export function PlainLogos({ logos, className }: { logos: (Logo & { filter?: string })[]; className: string }) {
  return (
    <ul className={className}>
      {logos.map((l) => (
        <li key={l.alt}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={l.src}
            alt={l.alt}
            loading="lazy"
            className="block w-auto max-w-full opacity-90"
            style={{ height: l.h, filter: l.filter ?? 'brightness(0) invert(1)' }}
          />
        </li>
      ))}
    </ul>
  );
}

export type TimelineStep = {
  year: string;
  title: string;
  text: string;
  /** Leave out for the year the page is about. */
  link?: { label: string; href: string };
  /** Shown in red in place of the link. */
  here?: string;
};

/** The four conference years next to each other, with an arrow between them. */
export function Timeline({ kicker, title, steps }: { kicker: string; title: string; steps: TimelineStep[] }) {
  return (
    <section className="bg-[#03060d]">
      <div className="container pb-16 pt-6 md:pb-[90px]">
        <p className="mb-3 text-[14px] font-bold uppercase leading-[150%] tracking-[0.05em] text-[#EB3030]">{kicker}</p>
        <h2 className="display text-[28px] font-semibold uppercase leading-[1.16] text-[#F9F9F9] md:text-[34px]">{title}</h2>
        <ol className="mt-8 grid gap-10 border-t border-white/15 pt-9 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4 lg:gap-x-[84px]">
          {steps.map((s, i) => (
            <li key={s.year} className="relative flex flex-col">
              {i > 0 && (
                <svg viewBox="0 0 54 14" className="absolute -left-[64px] top-3 hidden h-[14px] w-11 lg:block" aria-hidden="true">
                  <path d="M0 7h51M45 1l7 6-7 6" fill="none" stroke="rgba(249,249,249,.5)" strokeWidth="1.5" />
                </svg>
              )}
              <div className="display text-[34px] font-bold leading-none text-[#F9F9F9]">{s.year}</div>
              <h3 className="mt-4 text-[18px] font-bold text-[#F9F9F9]">{s.title}</h3>
              <p className="mb-5 mt-2 text-[16px] leading-[1.6] text-white/80" style={{ textWrap: 'pretty' }}>
                {s.text}
              </p>
              {s.link && (
                <Link href={s.link.href} className={`${TEXT_LINK} mt-auto self-start text-[15px]`}>
                  {s.link.label}
                </Link>
              )}
              {s.here && <span className="mt-auto text-[15px] font-bold text-[#EB3030]">{s.here}</span>}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
