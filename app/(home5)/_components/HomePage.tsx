'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

import { EVENT } from '@/lib/event-2027';
import { FAQ_2027, answerParts } from '@/lib/faq-2027';
import {
  CtaButton,
  Day3Video,
  Guarantees,
  OutlineList,
  QuoteGrid,
  SectionHead,
  SponsorRows2027,
  Stats2026,
  Testimonials2026Video,
  TicketBanner,
  Tickets,
  useEarlyBird,
} from './blocks';
import { FeaturedSpeakers } from './lineup-cards';
import { HOME_QUOTES } from './quotes';
import { ArrowUpRight, BackToTop, CarouselDots, Footer, Nav, WeChatIcon, useCarouselActive } from './shared';

const A = {
  heroBg: '/figma-assets/herohome.jpg',
  founderPortrait: '/assets/home/founder-jp-zhang.webp',
  founderAvatar: '/assets/home/founder-avatar.webp',
  audInternational: '/assets/home/international-participants.webp',
  audChinese: '/assets/home/chinese-participants.webp',
  why1: '/assets/why-silicon-valley.webp',
  why2: '/assets/1-hour-from-hong-kong.webp',
  why3: '/figma-assets/ea9863f1c46347ee75ce39500df9c0b12b743af6.png',
  why4: '/assets/budget-twice-as-far.webp',
  garyIllyes: '/assets/gary-illyes.webp',
  venueStRegis: '/figma-assets/688936701b4bc80748c25feedf98d48b907a3e4b.png',
  venueMgm: '/figma-assets/mgm.png',
};

function CheckIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="m4 12 5 5L20 6"
      />
    </svg>
  );
}

function PlusIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} aria-hidden="true">
      <path
        fill="currentColor"
        d="M7.25 2.5h1.5v4.75H13.5v1.5H8.75V13.5h-1.5V8.75H2.5v-1.5h4.75V2.5Z"
      />
    </svg>
  );
}

function MapPinIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} aria-hidden="true">
      <path
        fill="currentColor"
        d="M8 0a5.5 5.5 0 0 0-5.5 5.5c0 4 5.5 10.5 5.5 10.5s5.5-6.5 5.5-10.5A5.5 5.5 0 0 0 8 0Zm0 7.5a2 2 0 1 1 0-4 2 2 0 0 1 0 4Z"
      />
    </svg>
  );
}

/* ───────────────────────────── NAV ───────────────────────────── */

/* ───────────────────────────── HERO (28:65) ───────────────────────────── */
function HeroTitleLine({
  label,
  word,
  gradient,
}: {
  label: string;
  word: string;
  /** CSS background value to clip to the word text. */
  gradient: string;
}) {
  return (
    <span className="flex items-baseline gap-2 md:gap-5">
      <span
        className="display text-[12px] md:text-[16px]"
        style={{
          color: '#F9F9F9',
          fontWeight: 600,
          lineHeight: '100%',
        }}
      >
        {label}
      </span>
      <span
        className="display text-[24px] md:text-[48px]"
        style={{
          fontWeight: 600,
          lineHeight: '100%',
          background: gradient,
          backgroundClip: 'text',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          color: 'transparent',
        }}
      >
        {word}
      </span>
    </span>
  );
}

function Hero() {
  return (
    <section
      id="top"
      className="relative isolate overflow-hidden bg-[#03060d] min-h-screen md:min-h-0 flex flex-col"
    >
      <div className="absolute inset-0 -z-10">
        <Image
          src={A.heroBg}
          alt=""
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        {/* Mobile overlay: darker so the title reads cleanly */}
        <div
          className="absolute inset-0 md:hidden"
          style={{
            background:
              'linear-gradient(180deg, rgba(3, 6, 13, 0.15) 5%, rgba(3, 6, 13, 0.85) 55%, #03060D 100%)',
          }}
        />
        {/* Desktop overlay: lighter so the skyline shows through */}
        <div
          className="absolute inset-0 hidden md:block"
          style={{
            background:
              'linear-gradient(180deg, rgba(3, 6, 13, 0) 15%, rgba(3, 6, 13, 0.65) 60%, #03060D 100%)',
          }}
        />
      </div>
      {/* Headline + right column */}
      <div className="container pt-[200px] md:pt-[260px] lg:pt-[380px] xl:pt-[400px] 2xl:pt-[480px] pb-10 md:pb-16 2xl:pb-24">
        <div className="grid gap-8 lg:gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          {/* LEFT: title + date (date below H1 on desktop only; on mobile date is in RIGHT column under the paragraph) */}
          <div className="flex flex-col">
            <div className="hidden lg:flex order-2 lg:mt-7 items-center gap-3 text-[14px] text-white/90 lg:mb-0">
              <span className="font-bold">{EVENT.dates}</span>
              <span className="w-1 h-1 rounded-full bg-white/55" aria-hidden />
              <span className="font-medium">{EVENT.venues}</span>
            </div>
            <h1
              className="order-1 display uppercase text-[24px] md:text-[48px] flex flex-col items-start gap-3"
              style={{
                color: '#F9F9F9',
                fontWeight: 600,
                lineHeight: '100%',
              }}
            >
              <span>East Meets West</span>
              <HeroTitleLine
                label="IN"
                word="SEO"
                gradient="linear-gradient(90deg, #128AAB 0%, #427E97 100%)"
              />
              <HeroTitleLine
                label="IN"
                word="Shenzhen"
                gradient="linear-gradient(90deg, #118BAC 0%, #FD4C4C 100%)"
              />
            </h1>
          </div>

          {/* RIGHT: description + CTA (filled red on mobile, outline on desktop) */}
          <div className="lg:max-w-[360px] lg:text-right flex flex-col lg:items-end gap-5 lg:gap-6">
            <p
              className="text-[16px] text-white leading-[1.7] lg:w-[360px] xl:w-[500px] text-balance"
            >
              The largest international SEO event in China. Six days of talks, workshops, city
              tours, masterminds and matchmaking. Main stage talks are in English.
            </p>
            {/* Mobile-only date/venue under the paragraph */}
            <div className="flex flex-col lg:hidden items-start gap-1 text-[13px] text-white/90 my-4">
              <span className="font-bold">{EVENT.dates}</span>
              <span className="font-medium">{EVENT.venues}</span>
            </div>
            <Link
              href="/#pricing"
              className="hidden lg:inline-flex btn-outline-white display items-center gap-3 rounded-full text-[14px] font-semibold tracking-[0.18em] backdrop-blur-sm"
              style={{ padding: '12px 32px', lineHeight: '28px' }}
            >
              GET TICKETS
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile-only CTA */}
      <div className="lg:hidden mt-auto px-6">
        <Link
          href="/#pricing"
          className="display inline-flex items-center justify-center gap-3 w-full px-7 py-3.5 rounded-full text-[13px] font-bold tracking-[0.18em] text-white gradient-cta"
        >
          GET TICKETS
          <ArrowUpRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Mobile-only Gary quote below the CTA */}
      <div className="lg:hidden px-6 pt-10 pb-12">
        <figure className="flex items-center gap-4">
          <span
            className="relative rounded-full overflow-hidden bg-white/10 flex-none"
            style={{ width: '64px', aspectRatio: '1 / 1' }}
          >
            <Image
              src={A.garyIllyes}
              alt="Gary Illyes"
              fill
              className="object-cover"
              sizes="64px"
            />
          </span>
          <div className="min-w-0">
            <p
              style={{
                color: '#F9F9F9',
                fontSize: '13px',
                fontStyle: 'italic',
                fontWeight: 500,
                lineHeight: '150%',
              }}
            >
              &ldquo;Don&apos;t panic. Things change. They always do. Figure it out.&rdquo;
            </p>
            <figcaption className="mt-1.5">
              <span
                className="block"
                style={{
                  color: '#F9F9F9',
                  fontSize: '12px',
                  fontWeight: 600,
                  lineHeight: '150%',
                  opacity: 0.6,
                }}
              >
                Gary Illyes
              </span>
              <span
                className="block"
                style={{
                  color: '#F9F9F9',
                  fontSize: '12px',
                  fontWeight: 500,
                  lineHeight: '150%',
                  opacity: 0.6,
                }}
              >
                Search Relations, Google | 2025 & 2026 Keynote Speaker
              </span>
            </figcaption>
          </div>
        </figure>
      </div>

      {/* Divider + quote/stats strip */}
      <div className="container hidden md:block">
        <div className="border-t border-white/15" />
      </div>
      <div className="container pt-12 md:pt-16 pb-8 md:pb-12">
        <div className="grid gap-7 lg:gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
          {/* Quote, desktop only; the mobile copy lives inside the hero */}
          <figure className="hidden lg:flex items-center gap-4">
            <span
              className="relative rounded-full overflow-hidden bg-white/10 flex-none"
              style={{ width: '88px', aspectRatio: '1 / 1' }}
            >
              <Image
                src={A.garyIllyes}
                alt="Gary Illyes"
                fill
                className="object-cover"
                sizes="88px"
              />
            </span>
            <div className="min-w-0">
              <p
                style={{
                  color: '#F9F9F9',
                  fontSize: '14px',
                  fontStyle: 'italic',
                  fontWeight: 500,
                  lineHeight: '150%',
                }}
              >
                &ldquo;Don&apos;t panic. Things change. They always do. Figure it out.&rdquo;
              </p>
              <figcaption className="mt-1.5">
                <span
                  className="block"
                  style={{
                    color: '#F9F9F9',
                    fontSize: '12px',
                    fontWeight: 600,
                    lineHeight: '150%',
                    opacity: 0.6,
                  }}
                >
                  Gary Illyes
                </span>
                <span
                  className="block"
                  style={{
                    color: '#F9F9F9',
                    fontSize: '10px',
                    fontWeight: 500,
                    lineHeight: '200%',
                    opacity: 0.6,
                  }}
                >
                  Search Relations, Google | 2025 & 2026 Keynote Speaker
                </span>
              </figcaption>
            </div>
          </figure>

          {/* What to expect in 2027: small on purpose, one row of four on every screen */}
          <div className="w-full max-w-[340px] lg:w-[340px]">
            <div className="mb-3 text-[12px] font-semibold text-[#F9F9F9]/60">Expected in 2027</div>
            <dl className="flex justify-between">
              {[
                ['6', 'days'],
                ['50', 'countries'],
                ['60', 'speakers'],
                ['500', 'participants'],
              ].map(([n, label]) => (
                <div key={label} className="flex flex-col-reverse">
                  <dt className="mt-[7px] text-[12px] font-medium text-[#F9F9F9]/60">{label}</dt>
                  <dd className="display text-[22px] font-semibold leading-none text-[#F9F9F9]/90">{n}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-3.5 flex h-[3px] gap-[3px]" aria-hidden="true">
              <div className="flex-1 rounded-l-full bg-[#118BAC]" />
              <div className="flex-1 rounded-r-full bg-[#EB3030]" />
            </div>
            <div className="mt-[7px] flex justify-between text-[12px] font-medium text-[#F9F9F9]/65">
              <span>Half international</span>
              <span>Half Chinese</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────────── FOUNDER LETTER (28:136) ───────────────────────────── */
function QuoteGlyph({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 56 44" className={className} aria-hidden="true">
      <path
        fill="currentColor"
        d="M0 44V25.6C0 18 1.7 11.6 5.1 6.5 8.5 1.4 13.7-.8 20.6 0v8.6c-3.3.4-5.8 1.7-7.5 4-1.7 2.3-2.6 5.5-2.7 9.7H22V44H0Zm34 0V25.6c0-7.6 1.7-14 5.1-19.1C42.5 1.4 47.7-.8 54.6 0v8.6c-3.3.4-5.8 1.7-7.5 4-1.7 2.3-2.6 5.5-2.7 9.7H56V44H34Z"
      />
    </svg>
  );
}

function FounderLetter() {
  return (
    <section className="bg-[#03060d] py-12 lg:py-24">
      <div className="container">
        <div className="text-[14px] font-bold leading-[150%] tracking-[0.05em] text-[#EB3030] uppercase mb-3">
          WHAT IS SZSEO?
        </div>
        <h2 className="display text-[28px] font-semibold uppercase leading-[1.2] self-stretch text-[#F9F9F9] mb-10 md:mb-12">
          The Story Behind <br className="md:hidden" />The Bridge
        </h2>

        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-center p-6 lg:p-12 gap-10 lg:gap-16 self-stretch rounded-[32px] border border-white/10 bg-[#03060d]">
            {/* Portrait */}
            <div className="relative aspect-[440/640] w-full lg:w-[440px] lg:flex-shrink-0 rounded-2xl overflow-hidden bg-white/5">
              <Image
                src={A.founderPortrait}
                alt="JP Zhang, Founder of Shenzhen SEO Conference"
                fill
                sizes="(max-width: 1024px) 100vw, 440px"
                className="object-cover"
                priority={false}
              />
            </div>

            {/* Letter */}
            <div className="relative w-full lg:max-w-[560px] lg:flex-shrink-0">
              <QuoteGlyph className="w-10 h-8 md:w-11 md:h-9 text-[var(--red)] mb-5" />

              <div className="space-y-5 text-[14px] md:text-[16px] text-white/85 leading-[1.8] md:leading-[1.65] max-w-[560px]">
                <p>
                  In 2019, I hosted a half-day SEO event in Shenzhen for 285 participants, featuring
                  international speakers like <strong className="font-bold text-white">Aleyda Solis</strong>. It worked, but then the world paused.
                </p>
                <p>
                  When we returned in 2025, the scale shifted: 4 days, 503 participants, and a{' '}
                  <strong className="font-bold text-white">full English</strong> track on stage. For the first
                  time in my SEO career, I saw Western SEO entrepreneurs and professionals sitting
                  directly beside peers from China, Japan, and South Korea.
                </p>
                <p>
                  More importantly, they actually started{' '}
                  <strong className="font-bold text-white">working together</strong>. Seeing that bridge
                  finally built <strong className="font-bold text-white">between East and West</strong> has been the highlight of my career.
                </p>
                <p>
                  In 2026, 481 participants came from{' '}
                  <strong className="font-bold text-white">49 countries</strong>. About half were Chinese,
                  half international. One room, both sides.
                </p>
                <p>
                  In 2027, we are back for six days. Come with a goal. Leave with{' '}
                  <strong className="font-bold text-white">growth strategies, confidence and partners</strong>.
                </p>
                <p>See you in Shenzhen!</p>
              </div>

              {/* Author */}
              <div className="flex items-center gap-3 max-w-[560px] mt-8">
                <div className="relative w-10 h-10 md:w-11 md:h-11 rounded-full overflow-hidden bg-white/10 ring-2 ring-white/15">
                  <Image
                    src={A.founderAvatar}
                    alt="JP Zhang"
                    fill
                    className="object-cover"
                    sizes="96px"
                  />
                </div>
                <div>
                  <div className="text-[15px] md:text-[16px] font-bold leading-tight">
                    JP/John Zhang
                  </div>
                  <div className="text-[13px] md:text-[14px] font-semibold text-white/60 leading-tight mt-0.5">
                    Founder, Shenzhen SEO Conference
                  </div>
                </div>
              </div>
            </div>
        </div>
        <Timeline />
      </div>
    </section>
  );
}

/* ───────────────────────────── 2026 BY THE NUMBERS ───────────────────────────── */
function Results2026() {
  return (
    <section className="bg-[#03060d] py-14 lg:py-24">
      <div className="container">
        <SectionHead kicker="Last year in Shenzhen" title="2026 by the numbers" />
        <div className="mt-10 lg:mt-12">
          <Stats2026 />
        </div>
        <div className="mt-10 lg:mt-14">
          <Day3Video caption="The main stage: Day 3 in one minute" poster="/assets/home/video-day-3.webp" />
        </div>
      </div>
    </section>
  );
}

/** The four editions, under the founder story. */
function Timeline() {
  const years = [
    { year: '2019', href: '/2019', text: 'Half-day event, 285 participants.' },
    { year: '2025', href: '/2025', text: '4 days, 503 participants. 32% came from overseas.' },
    { year: '2026', href: '/2026', text: '5 main days and 2 side event days. 481 participants from 49 countries.' },
    { year: '2027', href: '', text: 'September 19–24. 500 participants expected.' },
  ];
  return (
        <ol className="mt-14 grid gap-8 md:grid-cols-4 md:gap-6">
          {years.map((y) => (
            <li
              key={y.year}
              className="border-l-2 border-[var(--red)] pl-5 md:border-l-0 md:border-t-2 md:pl-0 md:pt-6"
            >
              <div className="display text-[28px] md:text-[34px] font-semibold text-white leading-none">{y.year}</div>
              <p className="mt-3 text-[15px] md:text-[16px] text-white/75 leading-[1.6]">{y.text}</p>
              {y.href && (
                <Link
                  href={y.href}
                  className="mt-3 inline-block text-[15px] font-semibold text-[#86DFF7] underline underline-offset-4 hover:text-white"
                >
                  See {y.year}
                </Link>
              )}
            </li>
          ))}
        </ol>
  );
}

/* ───────────────────────────── AUDIENCES (28:164) ───────────────────────────── */
function Audiences() {
  const cards = [
    {
      title: 'International',
      color: '#35B4D6',
      img: A.audInternational,
      alt: 'International participants talking at the 2026 conference',
      position: '50% 35%',
      lead: 'See the Chinese market with your own eyes.',
      tags: ['SEO agencies', 'Consultants', 'Marketing tools', 'Brands entering China'],
      takeHome: [
        'Contacts at Chinese companies that sell overseas',
        'A clearer view of whether China fits your business',
        'Local partners you have met in person',
      ],
    },
    {
      title: 'Chinese',
      color: '#FF5A5A',
      img: A.audChinese,
      alt: 'Chinese participants watching a talk at the 2026 conference',
      position: '50% 50%',
      lead: 'Learn what works overseas, without flying out.',
      tags: [
        'B2B manufacturers',
        'E-commerce and D2C brands',
        'SaaS and AI companies',
        'SEO and marketing agencies',
      ],
      takeHome: [
        'The latest global SEO and AI search knowledge',
        'International partners and talent you can work with',
        'A second opinion on your SEO plan from experienced peers',
      ],
    },
  ];

  const percent = 'display text-[32px] md:text-[48px] font-semibold leading-none text-[#F9F9F9]';
  const side = 'text-[14px] md:text-[17px] font-semibold text-[#F9F9F9]/75';

  return (
    <section className="bg-[#03060d] py-12 lg:py-24">
      <div className="container">
        <div className="md:text-center">
          <div className="text-[14px] font-bold leading-[150%] tracking-[0.05em] text-[#EB3030] uppercase mb-3">
            WHO IS THIS FOR
          </div>
          <h2 className="display text-[28px] font-semibold uppercase leading-[1.2] self-stretch text-[#F9F9F9] mb-8 md:mb-11">
            Two Audiences, One Room
          </h2>
        </div>

        {/* Split bar. On phones the small text moves above the numbers. */}
        <p className="mb-5 text-[14px] text-[#F9F9F9]/60 md:hidden">Who was in the room in 2026</p>
        <div className="flex items-end justify-between gap-3">
          <div className="flex flex-col gap-2 md:flex-row md:items-baseline md:gap-3.5">
            <span className={percent}>49%</span>
            <span className={side}>International</span>
          </div>
          <p className="hidden md:block text-[14px] text-[#F9F9F9]/60">Who was in the room in 2026</p>
          <div className="flex flex-col items-end gap-2 md:flex-row-reverse md:items-baseline md:gap-3.5">
            <span className={percent}>51%</span>
            <span className={side}>Chinese</span>
          </div>
        </div>
        <div className="mt-[18px] mb-8 md:mb-10 flex h-3 gap-1" aria-hidden="true">
          <div className="w-[49%] rounded-l-full bg-[#118BAC]" />
          <div className="w-[51%] rounded-r-full bg-[#EB3030]" />
        </div>

        <div className="grid gap-6 lg:gap-8 md:grid-cols-2">
          {cards.map((c) => (
            <article
              key={c.title}
              className="overflow-hidden rounded-3xl border border-white/[0.12] bg-[#06101a]/50"
            >
              <div className="relative aspect-video bg-white/5">
                <Image
                  src={c.img}
                  alt={c.alt}
                  fill
                  className="object-cover"
                  style={{ objectPosition: c.position }}
                  sizes="(max-width: 768px) 100vw, 624px"
                />
              </div>
              <div className="px-6 pt-7 pb-8 lg:px-9 lg:pt-[34px] lg:pb-[38px]">
                <h3 className="display uppercase text-[22px] font-semibold" style={{ color: c.color }}>
                  {c.title}
                </h3>
                <p className="mt-3 text-[18px] lg:text-[20px] font-semibold leading-[1.4] text-[#F9F9F9]">
                  {c.lead}
                </p>
                <ul className="mt-[22px] flex flex-wrap gap-2">
                  {c.tags.map((t) => (
                    <li
                      key={t}
                      className="rounded-full border border-white/[0.22] px-3.5 py-[7px] text-[14px] font-semibold text-[#F9F9F9]/85"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
                <div className="mt-[30px] border-t border-white/[0.12] pt-[26px]">
                  <h4 className="mb-4 text-[14px] font-semibold text-[#F9F9F9]/60">What you take home</h4>
                  <ul>
                    {c.takeHome.map((t) => (
                      <li
                        key={t}
                        className="flex items-baseline gap-3.5 py-[7px] text-[16px] lg:text-[17px] font-semibold leading-[1.45] text-[#F9F9F9]"
                      >
                        <span
                          className="h-2 w-2 flex-none -translate-y-0.5 rounded-full"
                          style={{ background: c.color }}
                          aria-hidden="true"
                        />
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-10 mx-auto max-w-[820px] md:text-center text-[16px] md:text-[18px] leading-[1.6] text-[#F9F9F9]/75">
          This is not for you if you are new to SEO, need every session in Chinese, or are looking for
          shortcuts.{' '}
          <strong className="font-bold text-[#F9F9F9]">Come with a goal and an open mind about China.</strong>
        </p>
      </div>
    </section>
  );
}


/* ───────────────────────────── WHY SHENZHEN (28:210) ───────────────────────────── */
function WhyShenzhen() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const activeCard = useCarouselActive(trackRef);

  const cards = [
    {
      img: A.why1,
      alt: 'Modern office towers and a white landmark building in Shenzhen',
      h: 'Silicon Valley of hardware',
      p: 'The only city on earth where you can design, source, build, and scale a new technology product in weeks, not months or years.',
    },
    {
      img: A.why2,
      alt: 'High-speed trains at a station platform',
      h: '1 hour from Hong Kong',
      p: 'Seamless connections straight from HK. Cross the border on a 15-minute bullet train. Many passport holders can enter without a visa.',
    },
    {
      img: A.why3,
      alt: 'Old brick city gate with a tiled roof in Shenzhen',
      h: 'Ancient Walls Next To Glass Towers',
      p: 'Walk through Ming Dynasty gates at Nantou, explore Dapeng’s beaches, or discover urban mangrove wetlands.',
    },
    {
      img: A.why4,
      alt: 'Hotel room with a wide city view',
      h: 'Your budget goes twice as far',
      p: 'Maximize your travel ROI before the conference even starts. A 5-star hotel here costs less than a 3-star in London or New York.',
    },
  ];
  return (
    <section id="visit" className="bg-[#03060d] py-12 lg:py-24">
      <div className="container">
        <div className="rounded-[28px] border border-white/10 bg-[#03060d] p-6 md:p-10 lg:p-14">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 mb-8">
            <div>
              <div className="text-[14px] font-bold leading-[150%] tracking-[0.05em] text-[#EB3030] uppercase mb-3">
                WHY SHENZHEN
              </div>
              <h2
                className="display uppercase self-stretch text-[28px] md:text-[36px]"
                style={{
                  color: '#F9F9F9',
                  fontFamily: 'Unbounded, system-ui, sans-serif',
                  fontWeight: 600,
                  lineHeight: '120%',
                  letterSpacing: '-2px',
                }}
              >
                Come Expecting The Unknown
              </h2>
            </div>
            <a
              href="/visit-shenzhen"
              className="hidden md:flex btn-outline-white display rounded-full backdrop-blur-sm self-start md:self-auto uppercase"
              style={{
                padding: '16px 24px',
                justifyContent: 'center',
                alignItems: 'center',
                gap: '12px',
                textAlign: 'center',
                fontSize: '16px',
                fontWeight: 600,
                lineHeight: '150%',
              }}
            >
              VISIT SHENZHEN
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
          <p
            className="self-stretch max-w-[760px] mb-3"
            style={{
              color: '#F9F9F9',
              fontSize: '18px',
              fontWeight: 500,
              lineHeight: '160%',
              opacity: 0.8,
            }}
          >
            Most conferences fly you to a city you already know. This one doesn&apos;t. In forty years,
            Shenzhen grew from a fishing village into a global tech city of 18 million people, with an
            average age of 32.
          </p>
          <p
            className="self-stretch max-w-[760px] mb-8 md:mb-14"
            style={{
              color: '#F9F9F9',
              fontSize: '18px',
              fontWeight: 500,
              lineHeight: '160%',
              opacity: 0.8,
            }}
          >
            Tencent, DJI, Huawei and BYD are all headquartered here, and more patents are filed here than
            anywhere else in China.
          </p>
          <a
            href="/visit-shenzhen"
            className="md:hidden btn-outline-white display rounded-full backdrop-blur-sm uppercase mb-12 self-start inline-flex"
            style={{
              padding: '16px 24px',
              justifyContent: 'center',
              alignItems: 'center',
              gap: '12px',
              textAlign: 'center',
              fontSize: '16px',
              fontWeight: 600,
              lineHeight: '150%',
            }}
          >
            VISIT SHENZHEN
            <ArrowUpRight className="w-4 h-4" />
          </a>
          {/* Mobile: horizontal swipe carousel with snap */}
          <div className="md:hidden">
            <div
              ref={trackRef}
              className="-mx-6 px-6 scroll-px-6 overflow-x-auto no-scrollbar snap-x snap-mandatory"
            >
              <div className="flex gap-4 pb-2">
                {cards.map((c, i) => (
                  <article
                    key={c.h}
                    data-card-idx={i}
                    className="flex-none w-[85%] snap-start"
                  >
                    <div className="relative aspect-square rounded-xl overflow-hidden bg-white/5">
                      <Image
                        src={c.img}
                        alt={c.alt}
                        fill
                        className="object-cover"
                        sizes="85vw"
                      />
                    </div>
                    <h3 className="display mt-4 text-[16px] font-bold uppercase tracking-[-0.005em]">
                      {c.h}
                    </h3>
                    <p className="mt-2.5 text-[14px] text-white/70 leading-[1.55]">{c.p}</p>
                  </article>
                ))}
              </div>
            </div>
            <CarouselDots count={cards.length} active={activeCard} />
          </div>

          {/* Desktop: 2x2 grid */}
          <div className="hidden md:grid gap-x-8 gap-y-10 md:grid-cols-2">
            {cards.map((c) => (
              <article key={c.h}>
                <div className="relative aspect-[544/280] rounded-xl overflow-hidden bg-white/5">
                  <Image
                    src={c.img}
                    alt={c.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 544px"
                  />
                </div>
                <h3 className="display mt-5 text-[18px] font-bold uppercase tracking-[-0.005em]">
                  {c.h}
                </h3>
                <p className="mt-2.5 text-[15px] text-white/70 leading-[1.55] max-w-[460px]">
                  {c.p}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────────── PAST SPEAKERS ───────────────────────────── */
function Speakers() {
  // Phones start with six of the twelve. The other six are in the page, only hidden.
  const [all, setAll] = useState(false);
  return (
    <section id="speakers" className="bg-[#03060d] py-12 lg:py-24 scroll-mt-16">
      <div className="container">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10 md:mb-14">
          <SectionHead
            kicker="On stage in 2026"
            title="Practitioners,"
            dim="not theorists"
            sub="Twelve of the 55 speakers who joined us in 2026."
            center={false}
          />
          <CtaButton href="/2026/speakers" variant="outline" className="shrink-0">
            See all 2026 speakers
          </CtaButton>
        </div>
        <FeaturedSpeakers phoneLimit={all ? undefined : 6} />
        {!all && (
          <button
            type="button"
            onClick={() => setAll(true)}
            className="mt-6 min-h-[44px] w-full text-[15px] font-bold text-white underline underline-offset-[5px] md:hidden"
          >
            Show 6 more speakers
          </button>
        )}
        <div className="mt-10 md:mt-14 flex flex-col md:flex-row md:items-center md:justify-between gap-3 md:gap-8 rounded-2xl border border-white/10 bg-[#06101a]/60 px-6 py-7 md:px-10 md:py-8">
          <h3 className="display uppercase text-[19px] md:text-[20px] lg:text-[24px] font-semibold leading-[1.3] text-[#F9F9F9]">
            2027 speakers: to be announced
          </h3>
          <p className="text-[16px] font-semibold text-[#86DFF7] md:text-right">
            The first names will be out in March 2027.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────────── PROGRAM ───────────────────────────── */
function Agenda() {
  return (
    <section id="agenda" className="bg-[#03060d] py-12 lg:py-24 scroll-mt-16">
      <div className="container">
        <SectionHead kicker="What's the agenda" title="Six days," dim="pick your depth" center={false} />
        <div className="mt-8">
          <OutlineList agendaLinks="words" />
        </div>
        <CtaButton href="/agenda" variant="outline" className="mt-8 w-full sm:w-auto">
          See the agenda page
        </CtaButton>
      </div>
    </section>
  );
}

/* ───────────────────────────── VENUES (28:511) ───────────────────────────── */
function Venues() {
  const venues = [
    {
      tag: 'Main Conference Venue',
      name: 'The St. Regis Shenzhen',
      days: 'Days 1–4',
      img: A.venueStRegis,
      desc: 'A five-star hotel with a 96th-floor lobby and wide views over the city. Professionally built for international conferences.',
      whyTitle: 'Why this one',
      why: "It's what a 5-star conference venue looks like when the city has unlimited ambition.",
      addr: '5016 Shennan E Rd, Luohu District, Shenzhen',
    },
    {
      tag: 'VIP Networking Venue',
      name: 'MGM Shenzhen',
      days: 'Day 5',
      img: A.venueMgm,
      desc: 'An intimate setting away from the main conference. Smaller room. Deeper conversations. One night included with your VIP ticket.',
      whyTitle: 'Why this one',
      why: 'The St. Regis gets you the main stage. MGM gets you the after-hours: a private place for longer conversations.',
      addr: '33 Yanmei Rd, Yantian District, Shenzhen',
    },
  ];
  return (
    <section className="bg-[#03060d] py-12 lg:py-24">
      <div className="container">
        <div className="text-[14px] font-bold leading-[150%] tracking-[0.05em] text-[#EB3030] uppercase mb-3">
          WHERE IS THE EVENT HAPPENING
        </div>
        <h2
          className="display uppercase self-stretch mb-5 lg:whitespace-nowrap text-[28px] md:text-[48px]"
          style={{
            color: '#F9F9F9',
            fontFamily: 'Unbounded, system-ui, sans-serif',
            fontWeight: 600,
            lineHeight: '120%',
            letterSpacing: '-2px',
          }}
        >
          <span>Two Venues. </span>
          <span style={{ opacity: 0.3 }}>Both Picked On Purpose.</span>
        </h2>
        <p
          className="max-w-[820px] mb-12 md:mb-14"
          style={{
            color: '#F9F9F9',
            fontSize: '18px',
            fontWeight: 500,
            lineHeight: '150%',
            opacity: 0.6,
          }}
        >
          We personally vetted 29 five-star hotels. These two are what good looks like. The side event venue will be announced later.
        </p>
        <div className="grid gap-5 md:grid-cols-2">
          {venues.map((v) => (
            <article
              key={v.name}
              className="rounded-2xl border border-white/10 p-8"
            >
              <div className="relative aspect-[544/440] rounded-xl overflow-hidden bg-white/5">
                <Image
                  src={v.img}
                  alt={v.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 544px"
                />
              </div>
              <div className="pt-8">
                <div
                  className="inline-flex rounded-full border border-white/20 uppercase mb-3 w-fit"
                  style={{
                    display: 'flex',
                    padding: '8px 16px',
                    justifyContent: 'center',
                    alignItems: 'center',
                    gap: '8px',
                    color: '#F9F9F9',
                    fontSize: '12px',
                    fontWeight: 700,
                    lineHeight: 'normal',
                  }}
                >
                  {v.tag}
                </div>
                <h3 className="display text-[22px] md:text-[24px] font-bold uppercase tracking-[-0.005em]">
                  {v.name}
                </h3>
                <div className="mt-1 mb-4 display text-[12px] font-semibold tracking-[0.18em] uppercase text-white/55">
                  {v.days}
                </div>
                <p className="text-[14px] md:text-[15px] text-white/75 leading-[1.6]">{v.desc}</p>
                <div
                  className="mt-6 self-stretch"
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-start',
                    gap: '8px',
                    paddingLeft: '24px',
                    borderLeft: '2px solid #EB3030',
                  }}
                >
                  <div
                    className="display uppercase"
                    style={{
                      color: '#F9F9F9',
                      fontSize: '14px',
                      fontWeight: 500,
                      lineHeight: '160%',
                    }}
                  >
                    {v.whyTitle}
                  </div>
                  <p className="text-[14px] text-white/65 leading-[1.55]">{v.why}</p>
                </div>
                <div className="mt-6 flex items-start gap-2 text-[13px] font-semibold text-white/85">
                  <MapPinIcon className="w-3.5 h-3.5 mt-[3px] text-[var(--red)] flex-none" />
                  <span>{v.addr}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────────── TESTIMONIALS ───────────────────────────── */
function Testimonials() {
  return (
    <section className="bg-[#03060d] py-12 lg:py-24">
      <div className="container">
        <SectionHead kicker="In their own words" title="What participants" dim="told us" />
        <div className="mt-10 lg:mt-12">
          <Testimonials2026Video
            caption="Filmed at the 2026 conference"
            poster="/assets/home/video-participants.webp"
          />
        </div>
        <div className="mt-10 lg:mt-14">
          <QuoteGrid quotes={HOME_QUOTES} />
        </div>
        <div className="mt-10 text-center">
          <CtaButton className="w-full sm:w-auto">Get tickets</CtaButton>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────────── FAQ (28:609) ───────────────────────────── */
function Faq() {
  return (
    <section className="bg-[#03060d] py-12 lg:py-24">
      <div className="container">
        <div className="md:text-center text-[14px] font-bold leading-[150%] tracking-[0.05em] text-[#EB3030] uppercase mb-3">
          FAQ
        </div>
        <h2 className="md:text-center display text-[28px] md:text-[36px] font-semibold uppercase leading-[120%] tracking-[-2px] md:tracking-normal self-stretch text-[#F9F9F9] mb-12">
          <span>Real Questions. </span>
          <span style={{ opacity: 0.3 }}>Direct Answers.</span>
        </h2>
        <div className="max-w-[920px] mx-auto space-y-3">
          {FAQ_2027.map((it) => (
            <details
              key={it.q}
              className="group rounded-2xl border border-[var(--line)] bg-[#06101a]/50 px-6 md:px-7"
            >
              <summary className="flex items-center justify-between gap-4 py-5 md:py-6 text-[16px] md:text-[18px] font-semibold display">
                <span>{it.q}</span>
                <PlusIcon className="w-4 h-4 flex-none text-[var(--teal-2)] faq-icon" />
              </summary>
              <div className="pb-6 -mt-1 text-[15px] md:text-[16px] text-white/70 leading-[1.6]">
                {answerParts(it.a).map((p) =>
                  p.href ? (
                    <Link key={p.href} href={p.href} className="underline text-white hover:text-[var(--red)]">
                      {p.text}
                    </Link>
                  ) : (
                    p.text
                  ),
                )}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────────── TICKET BANNER ───────────────────────────── */
function EarlyBirdBanner({ earlyBird }: { earlyBird: boolean }) {
  const early = useEarlyBird(earlyBird);
  return (
    <TicketBanner
      title={early ? <>Early Bird is open <span className="md:block">until March 31, 2027.</span></> : <>400 tickets. <span className="whitespace-nowrap">Six days.</span> <span className="block">September <span className="whitespace-nowrap">19–24, 2027.</span></span></>}
    />
  );
}

/* ───────────────────────────── SPONSORS ───────────────────────────── */
function Sponsors() {
  return (
    <section id="sponsors" className="bg-[#03060d] py-12 lg:py-24 scroll-mt-16">
      <div className="container">
        <div className="mb-9 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHead kicker="With thanks to" title="2027 Sponsors" center={false} />
          <CtaButton href="/sponsors#apply" variant="outline">
            Become a 2027 sponsor
          </CtaButton>
        </div>
        <SponsorRows2027 />
      </div>
    </section>
  );
}

/* ───────────────────────────── CONTACT (28:745) ───────────────────────────── */

const CONTACT_INPUT_CLASS =
  'w-full text-[16px] placeholder:text-white/45 focus:outline-none focus:border-[var(--teal)] text-white';

const CONTACT_INPUT_STYLE: React.CSSProperties = {
  display: 'flex',
  height: '64px',
  padding: '22px 24px',
  alignItems: 'center',
  borderRadius: '20px',
  border: '1px solid rgba(249, 249, 249, 0.10)',
  background: 'transparent',
};

function ContactField({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-[14px] font-medium text-white/85">{label}</span>
      {children}
    </div>
  );
}

function Contact() {
  const [check, setCheck] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<null | { ok: boolean; message: string }>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;
    // Capture the form node before any await: React nullifies e.currentTarget
    // after the handler returns, so we can't read it later.
    const form = e.currentTarget;
    setStatus(null);
    setSubmitting(true);
    try {
      const fd = new FormData(form);
      const payload = {
        firstName: String(fd.get('firstName') ?? ''),
        lastName: String(fd.get('lastName') ?? ''),
        email: String(fd.get('email') ?? ''),
        requestInvitationLetter: check,
        nationality: String(fd.get('nationality') ?? ''),
        passportNo: String(fd.get('passportNo') ?? ''),
        passportIssuingOffice: String(fd.get('passportIssuingOffice') ?? ''),
        dateOfIssue: String(fd.get('dateOfIssue') ?? ''),
        passportExpiration: String(fd.get('passportExpiration') ?? ''),
        jobTitle: String(fd.get('jobTitle') ?? ''),
        durationOfStay: String(fd.get('durationOfStay') ?? ''),
        additionalMessage: String(fd.get('additionalMessage') ?? ''),
      };
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error('contact form failed');
      setStatus({
        ok: true,
        message: check
          ? "We'll process your business invitation letter request and contact you soon."
          : "Thanks. We got your message and will reply soon.",
      });
      form.reset();
      setCheck(false);
    } catch {
      setStatus({
        ok: false,
        message: 'Your message did not go through. Please try again, or email support@shenzhenseoconference.com.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="bg-[#03060d] py-12 lg:py-24">
      <div className="container">
        <div
          className="self-stretch"
          style={{
            padding: 'clamp(24px, 5vw, 64px)',
            borderRadius: 48,
            border: '1px solid rgba(249, 249, 249, 0.20)',
            background: '#03060D',
          }}
        >
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <div className="text-[14px] font-bold leading-[150%] tracking-[0.05em] text-[#EB3030] uppercase mb-3">
                CONTACT
              </div>
              <h2 className="display text-[28px] md:text-[52px] font-semibold md:font-bold uppercase leading-[120%] md:leading-none tracking-[-2px] md:tracking-[-0.005em] mb-5 text-white">
                Questions?
              </h2>
              <p
                className="mb-8 max-w-[440px] text-[16px] md:text-[18px]"
                style={{
                  color: '#F9F9F9',
                  fontWeight: 500,
                  lineHeight: '160%',
                }}
              >
                Tickets, invitation letters, inquiries: we read everything.
              </p>
              <ul
                className="space-y-3 text-[14px] md:text-[18px]"
                style={{
                  color: '#F9F9F9',
                  fontWeight: 500,
                  lineHeight: '160%',
                }}
              >
                <li className="flex items-start gap-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/figma-assets/mail.svg" alt="" className="w-5 h-5 flex-none mt-1" />
                  <div className="flex flex-col">
                    <span className="text-white/55 text-[12px] font-semibold uppercase tracking-[0.12em]">
                      General Inquiries
                    </span>
                    <a
                      href="mailto:support@shenzhenseoconference.com"
                      className="hover:underline"
                    >
                      support@shenzhenseoconference.com
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/figma-assets/mail.svg" alt="" className="w-5 h-5 flex-none mt-1" />
                  <div className="flex flex-col">
                    <span className="text-white/55 text-[12px] font-semibold uppercase tracking-[0.12em]">
                      Sponsorship Inquiries
                    </span>
                    <a
                      href="mailto:sponsor@shenzhenseoconference.com"
                      className="hover:underline"
                    >
                      sponsor@shenzhenseoconference.com
                    </a>
                  </div>
                </li>
                {/* A WeChat ID isn't a link, so this one is plain selectable text.
                    Label and handle sit on one line rather than stacked like the
                    emails above, which are long enough to need their own row.
                    The scannable QR lives in the footer. */}
                <li className="flex items-start gap-3">
                  <WeChatIcon className="w-5 h-5 flex-none mt-1 text-white" />
                  <div className="flex flex-wrap items-baseline gap-x-2">
                    <span className="text-white/55 text-[12px] font-semibold uppercase tracking-[0.12em]">
                      WeChat (微信):
                    </span>
                    <span className="select-all">ShenzhenSEOConf</span>
                  </div>
                </li>
              </ul>
            </div>
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div className="grid md:grid-cols-2 gap-4">
                <ContactField label="First Name *">
                  <input
                    type="text"
                    name="firstName"
                    placeholder="John"
                    required
                    className={CONTACT_INPUT_CLASS}
                    style={CONTACT_INPUT_STYLE}
                  />
                </ContactField>
                <ContactField label="Last Name *">
                  <input
                    type="text"
                    name="lastName"
                    placeholder="Doe"
                    required
                    className={CONTACT_INPUT_CLASS}
                    style={CONTACT_INPUT_STYLE}
                  />
                </ContactField>
              </div>
              <ContactField label="Email Address *">
                <input
                  type="email"
                  name="email"
                  placeholder="john.doe@example.com"
                  required
                  className={CONTACT_INPUT_CLASS}
                  style={CONTACT_INPUT_STYLE}
                />
              </ContactField>
              <label
                className="flex items-start gap-3 cursor-pointer select-none"
                style={{
                  color: '#F9F9F9',
                  fontSize: '14px',
                  fontWeight: 500,
                  lineHeight: '150%',
                }}
              >
                <span
                  onClick={() => setCheck((v) => !v)}
                  role="checkbox"
                  aria-checked={check}
                  tabIndex={0}
                  className={`mt-0.5 grid place-items-center w-[18px] h-[18px] rounded-[4px] border ${
                    check ? 'bg-[var(--teal)] border-[var(--teal)]' : 'border-white/30'
                  }`}
                  onKeyDown={(e) => {
                    if (e.key === ' ' || e.key === 'Enter') {
                      e.preventDefault();
                      setCheck((v) => !v);
                    }
                  }}
                >
                  {check && <CheckIcon className="w-3 h-3 text-white" />}
                </span>
                I need a business invitation letter for my visa.
              </label>

              {/* Conditional invitation-letter fields (mirror of /contact) */}
              {check && (
                <div className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <ContactField label="Nationality *">
                      <input
                        type="text"
                        name="nationality"
                        required
                        placeholder="United States"
                        className={CONTACT_INPUT_CLASS}
                        style={CONTACT_INPUT_STYLE}
                      />
                    </ContactField>
                    <ContactField label="Passport No. *">
                      <input
                        type="text"
                        name="passportNo"
                        required
                        placeholder="123456789"
                        className={CONTACT_INPUT_CLASS}
                        style={CONTACT_INPUT_STYLE}
                      />
                    </ContactField>
                  </div>
                  <ContactField label="Passport Issuing Office *">
                    <input
                      type="text"
                      name="passportIssuingOffice"
                      required
                      placeholder="U.S. Department of State"
                      className={CONTACT_INPUT_CLASS}
                      style={CONTACT_INPUT_STYLE}
                    />
                  </ContactField>
                  <div className="grid md:grid-cols-2 gap-4">
                    <ContactField label="Date of Issue *">
                      <input
                        type="date"
                        name="dateOfIssue"
                        required
                        className={`${CONTACT_INPUT_CLASS} [color-scheme:dark]`}
                        style={CONTACT_INPUT_STYLE}
                      />
                    </ContactField>
                    <ContactField label="Passport Expiration Date *">
                      <input
                        type="date"
                        name="passportExpiration"
                        required
                        className={`${CONTACT_INPUT_CLASS} [color-scheme:dark]`}
                        style={CONTACT_INPUT_STYLE}
                      />
                    </ContactField>
                  </div>
                  <ContactField label="Job Title *">
                    <input
                      type="text"
                      name="jobTitle"
                      required
                      placeholder="e.g., SEO Manager at ABC Company"
                      className={CONTACT_INPUT_CLASS}
                      style={CONTACT_INPUT_STYLE}
                    />
                  </ContactField>
                  <ContactField label="Estimated Duration of Stay in China *">
                    <input
                      type="text"
                      name="durationOfStay"
                      required
                      placeholder="e.g., September 17-26, 2027 (10 days in total)"
                      className={CONTACT_INPUT_CLASS}
                      style={CONTACT_INPUT_STYLE}
                    />
                  </ContactField>
                </div>
              )}

              <ContactField label="Additional Message (Optional)">
                <textarea
                  name="additionalMessage"
                  placeholder="Any additional information or questions..."
                  rows={5}
                  className="w-full px-4 py-3.5 rounded-xl bg-transparent border border-white/15 text-[16px] placeholder:text-white/45 focus:outline-none focus:border-[var(--teal)] resize-none text-white"
                />
              </ContactField>

              {check && (
                <div className="space-y-2 text-[13px] leading-[160%] text-white/65">
                  <p className="text-white">Before submitting, please review all entered information carefully.</p>
                  <p>
                    <span className="text-white font-semibold">Processing Time:</span> We aim to
                    issue your invitation letter within 3 business days. (Please remember to check
                    your spam folder if you don&apos;t see it in your inbox).
                  </p>
                  <p>
                    <span className="text-white font-semibold">Standard Format:</span> Your
                    invitation letter will be generated based on our standard template (
                    <a
                      href="https://drive.google.com/file/d/1CHEkSDwcXSjzpJzCssbcf6Ft_NFjf1rF/view"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline text-white hover:text-[var(--red)]"
                    >
                      example
                    </a>
                    ).
                  </p>
                  <p>
                    <span className="text-white font-semibold">Special Formats (e.g., India, Pakistan):</span>{' '}
                    If your country requires a specific invitation letter format or style, please
                    email your required template to us directly, and we will prepare it for you.
                  </p>
                  <p>
                    <span className="text-white font-semibold">Accuracy & Liability:</span> We
                    cannot verify the correctness of your data. Please note that we are not
                    responsible for visa rejections resulting from incorrect information inputs.
                  </p>
                </div>
              )}

              {status && (
                <div
                  className={`text-[14px] leading-[150%] ${
                    status.ok ? 'text-[var(--teal-2)]' : 'text-[var(--red)]'
                  }`}
                >
                  {status.message}
                </div>
              )}
              <button
                type="submit"
                disabled={submitting}
                className="display inline-flex w-full md:w-auto md:self-start rounded-full gradient-cta uppercase disabled:opacity-60 disabled:cursor-not-allowed"
                style={{
                  padding: '16px 32px',
                  justifyContent: 'center',
                  alignItems: 'center',
                  gap: '12px',
                  textAlign: 'center',
                  fontSize: '14px',
                  fontWeight: 600,
                  lineHeight: '150%',
                }}
              >
                {submitting ? 'SENDING…' : 'SEND MESSAGE'}
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}


/* ───────────────────────────── TICKET BUTTON ON PHONES ───────────────────────────── */

/**
 * Stays at the bottom of the screen on phones. It is away while the top
 * section, the tickets or the contact form are on screen. The open menu
 * covers it.
 */
function StickyTickets() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScreen = new Set<string>();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) onScreen.add(e.target.id);
        else onScreen.delete(e.target.id);
      }
      setShow(onScreen.size === 0);
    });
    ['top', 'pricing', 'contact'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);
  return (
    <div
      className={`fixed inset-x-4 bottom-[calc(16px+env(safe-area-inset-bottom))] z-30 transition-[opacity,visibility] duration-200 md:hidden ${
        show ? 'visible opacity-100' : 'invisible opacity-0'
      }`}
    >
      <CtaButton className="w-full shadow-[0_8px_30px_rgba(3,6,13,0.7)]">Get tickets</CtaButton>
    </div>
  );
}

/* ───────────────────────────── PAGE ───────────────────────────── */
export function HomePage({ earlyBird }: { earlyBird: boolean }) {
  return (
    <main className="home5-root">
      <Nav />
      <Hero />
      <FounderLetter />
      <Audiences />
      <Results2026 />
      <Speakers />
      <Agenda />
      <WhyShenzhen />
      <Venues />
      <Tickets earlyBird={earlyBird} />
      <Guarantees />
      <Testimonials />
      <Sponsors />
      <Faq />
      <EarlyBirdBanner earlyBird={earlyBird} />
      <Contact />
      {/* Room for the ticket button, so it never covers the last lines of the footer. */}
      <div className="max-md:pb-[84px]">
        <Footer />
      </div>
      <BackToTop raised />
      <StickyTickets />
    </main>
  );
}
