'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRef, useState } from 'react';
import { Lock } from 'lucide-react';

import { EVENT, PARTY_PASS_LINK, PARTY_PASS_TEXT, PREVIEW_2027_VIDEO } from '@/lib/event-2027';
import {
  CtaButton,
  Day3Video,
  Guarantees,
  OutlineList,
  QuoteGrid,
  SectionHead,
  SponsorCards2027,
  Stats2026,
  Testimonials2026Video,
  TicketBanner,
  Tickets,
  VideoBlock,
  useEarlyBird,
} from './blocks';
import { FeaturedSpeakers } from './lineup-cards';
import { QUOTES_2025 } from './quotes';
import { ArrowUpRight, BackToTop, CarouselDots, Footer, Nav, WeChatIcon, useCarouselActive } from './shared';

const A = {
  heroBg: '/figma-assets/herohome.jpg',
  founderPortrait: '/figma-assets/jp-portrait.png',
  founderAvatar: '/figma-assets/jp-avatar.webp',
  audInternational: '/figma-assets/audience-international.png',
  audChinese: '/figma-assets/audience-chinese.png',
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
            <span className="order-first mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-[#EB3030]/60 bg-[#03060d]/70 px-4 py-2 text-[11px] md:text-[12px] font-bold uppercase tracking-[0.14em] text-[#FF7A7A]">
              <Lock className="w-3.5 h-3.5" strokeWidth={2.2} aria-hidden />
              Strictly capped at 400 tickets
            </span>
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
              tours, masterminds and matchmaking, all in English.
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
                  fontSize: '10px',
                  fontWeight: 500,
                  lineHeight: '180%',
                  opacity: 0.6,
                }}
              >
                Search Relations, Google | 2025 Keynote Speaker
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
                  Search Relations, Google | 2025 Keynote Speaker
                </span>
              </figcaption>
            </div>
          </figure>

          {/* What you can count on */}
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 lg:max-w-[600px]">
            {[
              '400 tickets at most',
              'Hit-your-goal guarantee',
              'Partnership guarantee',
              'About half Chinese, half international',
            ].map((t) => (
              <li key={t} className="flex items-center gap-3 text-[15px] md:text-[16px] font-semibold text-white/90">
                <CheckIcon className="w-4 h-4 flex-none text-[var(--red)]" />
                {t}
              </li>
            ))}
          </ul>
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
                  In 2019, I hosted a half-day SEO event in Shenzhen for 300 people, featuring
                  international speakers like <strong className="font-bold text-white">Aleyda Solis</strong>. It worked, but then the world paused.
                </p>
                <p>
                  When we returned in 2025, the scale shifted: 4 days, 500 attendees, and a{' '}
                  <strong className="font-bold text-white">full English</strong> track on stage.{' '}
                  <strong className="font-bold text-white">35%</strong> of the room flew in from overseas.
                </p>
                <p>
                  For the first time in my 16-year SEO career, I saw Western SEO entrepreneurs
                  and professionals sitting directly beside peers from China, Japan, and South
                  Korea.
                </p>
                <p>
                  More importantly, they actually started{' '}
                  <strong className="font-bold text-white">working together</strong>. Seeing that bridge
                  finally built <strong className="font-bold text-white">between East and West</strong> has been the highlight of my career.
                </p>
                <p>
                  In 2026, 481 people from 49 countries joined us. We are back in September 2027,
                  with 400 tickets at most, and the filter remains the same:{' '}
                  <strong className="font-bold text-white">no fluff, just practitioners who have done the work</strong>.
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
                    sizes="44px"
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
      </div>
    </section>
  );
}

/* ───────────────────────────── 2027 PREVIEW VIDEO ───────────────────────────── */
/** Shows only once a new cut of the preview is set in lib/event-2027.ts. */
function Preview2027() {
  if (!PREVIEW_2027_VIDEO) return null;
  return (
    <section className="bg-[#03060d] py-14 lg:py-24">
      <div className="container">
        <SectionHead kicker="2027 in 30 seconds" title="Watch before you decide." />
        <div className="mt-10 lg:mt-12">
          <VideoBlock src={PREVIEW_2027_VIDEO} label="Shenzhen SEO Conference 2027 preview" />
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────────── 2026 BY THE NUMBERS ───────────────────────────── */
function Results2026() {
  return (
    <section className="bg-[#03060d] py-14 lg:py-24">
      <div className="container">
        <SectionHead kicker="Last edition" title="2026 by the numbers" />
        <div className="mt-10 lg:mt-12">
          <Stats2026 />
        </div>
        <div className="mt-10 lg:mt-14">
          <Day3Video />
        </div>
        <div className="mt-10 flex justify-center">
          <CtaButton href="/2026" variant="outline" className="w-full sm:w-auto">
            See 2026
          </CtaButton>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────────── OUR HISTORY ───────────────────────────── */
function History() {
  const years = [
    { year: '2019', href: '/2019', text: 'Half-day event, 300 people.' },
    { year: '2025', href: '/2025', text: '4 days, 500 attendees.' },
    { year: '2026', href: '/2026', text: '481 attendees from 49 countries.' },
    { year: '2027', href: '', text: 'September 19–24.' },
  ];
  return (
    <section className="bg-[#03060d] py-12 lg:py-24">
      <div className="container">
        <SectionHead kicker="Since 2019" title="Our history" center={false} />
        <ol className="mt-10 grid gap-8 md:grid-cols-4 md:gap-6">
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
      </div>
    </section>
  );
}

/* ───────────────────────────── AUDIENCES (28:164) ───────────────────────────── */
function Audiences() {
  const intl = [
    {
      h: 'China Entry & Strategy',
      p: "Skip the 6-month consultant hunt. Meet customers, partners, and talent you won't find online.",
    },
    {
      h: 'China Search & AI Ecosystem',
      p: 'Adapt your marketing strategy for China with actionable insights on Baidu, WeChat, and Douyin.',
    },
    {
      h: 'Discover Shenzhen',
      p: 'Explore the "Silicon Valley of Hardware" and see how it grew from a village to a global tech city in 40 years.',
    },
    {
      h: 'Not For',
      p: 'Anyone holding outdated stereotypes of China, non-English speakers, or those without a genuine desire to explore.',
    },
  ];
  const cn = [
    {
      h: 'SEO & Growth Strategy',
      p: 'Master Google, LLMs, YouTube, and more from speakers and practitioners, right here in China.',
    },
    {
      h: 'International Partnerships',
      p: 'Meet talent and partners from overseas to uncover growth while optimizing operational costs.',
    },
    {
      h: 'Fresh Perspectives',
      p: 'Connect with global peers to discover high-level ideas and strategies worth compounding over time.',
    },
    {
      h: 'Not For',
      p: 'beginner SEO/marketers, short-term thinkers, or anyone practicing unethical marketing.',
    },
  ];

  const cols = [
    {
      title: 'International Attendees',
      shortTitle: "Int'l Attendees",
      icon: '/figma-assets/icon-globe.svg',
      img: A.audInternational,
      lead: 'Agency founders, fractional SEO/growth advisors, in-house marketers from global martech, and content creators.',
      items: intl,
    },
    {
      title: 'Chinese Attendees',
      shortTitle: 'Chinese Attendees',
      icon: '🇨🇳',
      img: A.audChinese,
      lead: 'Founders/CMOs and marketing/growth/SEO managers from B2B manufacturing, B2C/DTC brands, and AI/SaaS companies.',
      items: cn,
    },
  ];

  const [activeTab, setActiveTab] = useState(0);

  return (
    <section className="bg-[#03060d] py-12 lg:py-24">
      <div className="container">
        {/* Centered on desktop, left-aligned on mobile */}
        <div className="md:text-center">
          <div className="text-[14px] font-bold leading-[150%] tracking-[0.05em] text-[#EB3030] uppercase mb-3">
            WHO IS THIS FOR
          </div>
          <h2 className="display text-[28px] font-semibold uppercase leading-[1.2] self-stretch text-[#F9F9F9] mb-8 md:mb-16">
            Two Audiences, One Room
          </h2>
        </div>

        {/* Mobile-only tab bar */}
        <div className="flex gap-3 mb-8 md:hidden">
          {cols.map((col, idx) => {
            const isActive = activeTab === idx;
            return (
              <button
                key={col.title}
                type="button"
                onClick={() => setActiveTab(idx)}
                className="display"
                style={{
                  display: 'flex',
                  height: '80px',
                  padding: '12px',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  flex: '1 0 0',
                  borderRadius: '16px',
                  border: isActive
                    ? '1px solid #EB3030'
                    : '1px solid rgba(249, 249, 249, 0.20)',
                  background: 'transparent',
                  transition: 'border-color 0.15s ease',
                }}
              >
                {col.icon.startsWith('/') ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={col.icon} alt="" className="w-6 h-6" />
                ) : (
                  <span className="text-[20px] leading-none" aria-hidden>
                    {col.icon}
                  </span>
                )}
                <span
                  className="uppercase"
                  style={{
                    color: '#F9F9F9',
                    fontSize: '12px',
                    fontWeight: 800,
                    lineHeight: '150%',
                    letterSpacing: '1px',
                  }}
                >
                  {col.shortTitle}
                </span>
              </button>
            );
          })}
        </div>

        {/* Two columns: flex with 64px gap, each column flex-1 align-stretch */}
        <div
          className="flex flex-col md:flex-row md:items-start gap-12"
          style={{ alignSelf: 'stretch', columnGap: '64px' }}
        >
          {cols.map((col, idx) => (
            <div
              key={col.title}
              className={`${activeTab === idx ? 'flex' : 'hidden'} md:flex flex-col items-start`}
              style={{ flex: '1 0 0', alignSelf: 'stretch' }}
            >
              <div className="relative w-full aspect-[560/429] rounded-2xl overflow-hidden mb-7 bg-white/5">
                <Image
                  src={col.img}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 560px"
                />
              </div>
              <h3
                className="display uppercase mb-3"
                style={{
                  color: '#F9F9F9',
                  fontSize: '24px',
                  fontWeight: 600,
                  lineHeight: '120%',
                }}
              >
                {col.title}
              </h3>
              <p
                className="self-stretch mb-7 max-w-[520px]"
                style={{
                  color: '#F9F9F9',
                  fontSize: '18px',
                  fontWeight: 500,
                  lineHeight: '170%',
                  opacity: 0.8,
                }}
              >
                {col.lead}
              </p>
              <ul className="space-y-5">
                {col.items.map((it) => {
                  const isNotFor = it.h.toLowerCase().startsWith('not for');
                  if (isNotFor) {
                    return (
                      <li
                        key={it.h}
                        className="rounded-2xl border border-white/10 px-5 py-4"
                      >
                        <div
                          style={{
                            color: '#F9F9F9',
                            fontSize: '16px',
                            fontWeight: 500,
                            lineHeight: '170%',
                          }}
                        >
                          <span style={{ fontWeight: 700 }}>{it.h}:</span>{' '}
                          <span style={{ opacity: 0.7 }}>{it.p}</span>
                        </div>
                      </li>
                    );
                  }
                  return (
                    <li key={it.h} className="pl-5 border-l-2 border-[var(--red)]">
                      <div
                        style={{
                          color: '#F9F9F9',
                          fontSize: '16px',
                          fontWeight: 500,
                          lineHeight: '170%',
                        }}
                      >
                        <span style={{ fontWeight: 700 }}>{it.h}:</span>{' '}
                        <span style={{ opacity: 0.7 }}>{it.p}</span>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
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
      h: 'Silicon Valley of hardware',
      p: 'The only city on earth where you can design, source, build, and scale a new technology product in weeks, not months or years.',
    },
    {
      img: A.why2,
      h: '1 hour from Hong Kong',
      p: 'Seamless connections straight from HK. Cross the border on a 15-minute bullet train. Many passport holders can enter without a visa.',
    },
    {
      img: A.why3,
      h: 'Ancient Walls Next To Glass Towers',
      p: 'Walk through Ming Dynasty gates at Nantou, explore Dapeng’s beaches, or discover urban mangrove wetlands.',
    },
    {
      img: A.why4,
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
            Most conferences ask you to fly to a city you&apos;ve already been to. This one
            doesn&apos;t.
          </p>
          <p
            className="self-stretch max-w-[760px] mb-5"
            style={{
              color: '#F9F9F9',
              fontSize: '18px',
              fontWeight: 500,
              lineHeight: '160%',
              opacity: 0.8,
            }}
          >
            Shenzhen went from a fishing village to a global tech city in forty years. 18 million
            people. Average age 32.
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
            More patents are filed here than anywhere else in China. Tencent, DJI, Huawei, and BYD
            are all headquartered right here.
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
              className="-mx-6 px-6 overflow-x-auto no-scrollbar snap-x snap-mandatory"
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
                        alt=""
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
                    alt=""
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
  return (
    <section id="speakers" className="bg-[#03060d] py-12 lg:py-24 scroll-mt-16">
      <div className="container">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10 md:mb-14">
          <SectionHead
            kicker="Practitioners, not theorists"
            title="Past speakers"
            sub={EVENT.firstSpeakers}
            center={false}
          />
          <CtaButton href="/2026/speakers" variant="outline" className="shrink-0">
            See all 2026 speakers
          </CtaButton>
        </div>
        <FeaturedSpeakers />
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
          <OutlineList />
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
      desc: 'The tallest hotel in Shenzhen. Panoramic views of the bay from the 80th-floor sky lobby. Professionally built for international conferences.',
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
        <SectionHead kicker="In their own words" title="What attendees told us" />
        <div className="mt-10 lg:mt-12">
          <Testimonials2026Video />
          <p className="mt-3 text-center text-[14px] text-white/60">Filmed at the 2026 conference.</p>
        </div>
        <div className="mt-10 lg:mt-14">
          <QuoteGrid quotes={QUOTES_2025.home} />
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────────── FAQ (28:609) ───────────────────────────── */
function Faq({ earlyBird }: { earlyBird: boolean }) {
  const early = useEarlyBird(earlyBird);
  const link = 'underline text-white hover:text-[var(--red)]';
  const items: { q: string; a: React.ReactNode; defaultOpen?: boolean }[] = [
    {
      q: 'How many attendees? Who shows up?',
      a: 'About 500 people in total, including speakers and sponsors. We sell 400 tickets at most. In 2026, 481 people from 49 countries came, and 51% were Chinese.',
      defaultOpen: true,
    },
    {
      q: 'When does Early Bird end?',
      a: early
        ? 'March 31, 2027. Regular prices start on April 1.'
        : 'Early Bird ended on March 31, 2027. Regular prices started on April 1.',
    },
    {
      q: 'What is the refund policy?',
      a: 'You can get a full refund until August 20, 2027. Contact our team and we will arrange it.',
    },
    {
      q: 'Can I transfer my ticket?',
      a: 'Yes, until August 20, 2027. Contact our team and we will check the details and change the name. A ticket transferred privately is not valid for entry.',
    },
    {
      q: 'What are the rules for team bundles?',
      a: (
        <>
          Everyone in a bundle registers with the same company email domain. Public addresses like
          Gmail or Hotmail are not accepted. Bundle tickets cannot be split or resold between
          companies. Coming with ten or more?{' '}
          <a href="#contact" className={link}>
            Contact us
          </a>{' '}
          and we will build a custom package.
        </>
      ),
    },
    {
      q: 'Are meals included?',
      a: 'Yes. Every ticket includes light breakfast, lunch, light dinner and coffee on Days 3 and 4.',
    },
    {
      q: 'Can I bring a guest to the parties?',
      a: PARTY_PASS_LINK ? PARTY_PASS_TEXT : `${PARTY_PASS_TEXT} Party Passes will be on sale soon.`,
    },
    {
      q: 'What language are the sessions in?',
      a: 'All sessions are in English. The main stage on September 22 and 23 has simultaneous English to Mandarin interpretation.',
    },
    {
      q: 'Is the content Western SEO or China SEO?',
      a: 'Both. About 90% is Western and international SEO, and 10% covers search and internet platforms inside China.',
    },
    {
      q: 'Is this for SEO beginners?',
      a: 'Not really. The talks are aimed at intermediate to advanced SEO practitioners. In-house marketing directors and growth managers are welcome too, even if they do not do the SEO work themselves.',
    },
    {
      q: 'Do I need a visa?',
      a: (
        <>
          Many passport holders can enter China without a visa, most of them for up to 30 days. Check
          the{' '}
          <Link href="/visit-shenzhen#visa" className={link}>
            visa guide
          </Link>{' '}
          for your country.
        </>
      ),
    },
    {
      q: 'Can you send me a business invitation letter for the visa?',
      a: 'Yes. Tick the box on the contact form or email us, and we will send a signed invitation letter within 3 business days.',
    },
    {
      q: 'Is there a conference hotel rate?',
      a: 'We will share the 2027 hotel rate when it is ready.',
    },
    {
      q: 'Will slides and session recordings be shared?',
      a: 'Available slides will be shared after the event. We do not provide session recordings, and recording by attendees is not allowed.',
    },
    {
      q: 'Is there a dress code?',
      a: 'Smart casual. The opening party is a touch dressier. Bring layers: Shenzhen is warm in September but the venues run cold.',
    },
  ];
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
          {items.map((it, i) => (
            <details
              key={i}
              open={it.defaultOpen}
              className="group rounded-2xl border border-[var(--line)] bg-[#06101a]/50 px-6 md:px-7"
            >
              <summary className="flex items-center justify-between gap-4 py-5 md:py-6 text-[16px] md:text-[18px] font-semibold display">
                <span>{it.q}</span>
                <PlusIcon className="w-4 h-4 flex-none text-[var(--teal-2)] faq-icon" />
              </summary>
              <div className="pb-6 -mt-1 text-[15px] md:text-[16px] text-white/70 leading-[1.6]">
                {it.a}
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
      title={early ? 'Early Bird is open until March 31, 2027.' : <>400 tickets. <span className="whitespace-nowrap">Six days.</span> <span className="block">September <span className="whitespace-nowrap">19–24, 2027.</span></span></>}
    />
  );
}

/* ───────────────────────────── SPONSORS ───────────────────────────── */
function Sponsors() {
  return (
    <section id="sponsors" className="bg-[#03060d] py-12 lg:py-24 scroll-mt-16">
      <div className="container">
        <SectionHead kicker="With thanks to" title="2027 Sponsors" />
        <div className="mt-10 lg:mt-14">
          <SponsorCards2027 />
        </div>
        <div className="mt-10 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4">
          <CtaButton href="/sponsors">Become a 2027 Sponsor</CtaButton>
          <CtaButton href="/2026/sponsors" variant="outline">
            See the 2026 sponsors
          </CtaButton>
        </div>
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


/* ───────────────────────────── PAGE ───────────────────────────── */
export function HomePage({ earlyBird }: { earlyBird: boolean }) {
  return (
    <main className="home5-root">
      <Nav />
      <Hero />
      <Preview2027 />
      <Guarantees />
      <Audiences />
      <Tickets earlyBird={earlyBird} />
      <Agenda />
      <Results2026 />
      <Speakers />
      <Testimonials />
      <Venues />
      <WhyShenzhen />
      <FounderLetter />
      <History />
      <EarlyBirdBanner earlyBird={earlyBird} />
      <Sponsors />
      <Faq earlyBird={earlyBird} />
      <Contact />
      <Footer />
      <BackToTop />
    </main>
  );
}
