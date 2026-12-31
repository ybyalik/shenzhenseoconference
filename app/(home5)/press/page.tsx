'use client';

import Image from 'next/image';
import Link from 'next/link';

import { EVENT } from '@/lib/event-2027';
import { KICKER } from '../_components/sections';
import { ArrowUpRight, BackToTop, Footer, LinkedInIcon, Nav, PAST_EVENTS } from '../_components/shared';

/* ────────────────────────────────── HERO ─────────────────────────────────── */

const PRESS_H2 =
  'display uppercase text-[26px] md:text-[32px] font-bold leading-[1.16] tracking-[-0.5px] text-[#F9F9F9]';

function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden bg-[#03060d] md:min-h-[560px]">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-y-0 right-0 w-full md:w-[64%] md:[mask-image:linear-gradient(90deg,transparent_0,#000_11%)]">
          <Image
            src="/assets/press/hero.webp"
            alt=""
            fill
            priority
            className="object-cover"
            style={{ objectPosition: '30% 60%' }}
            sizes="(min-width: 768px) 64vw, 100vw"
          />
        </div>
        {/* Phone: darker, because the text sits on the photo */}
        <div
          className="absolute inset-0 md:hidden"
          style={{ background: 'linear-gradient(180deg, rgba(3,6,13,.6) 0%, rgba(3,6,13,.74) 60%, #03060d 100%)' }}
        />
        <div
          className="absolute inset-0 hidden md:block"
          style={{
            background:
              'linear-gradient(180deg, rgba(3,6,13,.85) 0%, rgba(3,6,13,.45) 14%, rgba(3,6,13,0) 30%, rgba(3,6,13,0) 78%, #03060d 100%)',
          }}
        />
      </div>
      <div className="container pt-[150px] pb-14 md:pt-[178px] md:pb-0">
        <h1 className="display uppercase text-[40px] md:text-[44px] lg:text-[52px] font-bold leading-[1.1] tracking-[-1px] text-white">
          Press Kit
        </h1>
        <p className="mt-[18px] mb-[30px] max-w-[400px] md:max-w-[34%] lg:max-w-[400px] text-[17px] lg:text-[19px] leading-[1.6] text-[#F9F9F9]/90">
          Facts, photos and logos for anyone covering the Shenzhen SEO Conference.
        </p>
        <Link
          href="#press-contact"
          className="btn-outline-white display inline-flex items-center gap-3 rounded-full px-7 py-[15px] text-[13px] font-bold uppercase tracking-[0.06em]"
        >
          Media inquiries
          <ArrowUpRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );
}

/* ──────────────────────────── ABOUT THE EVENT ────────────────────────────── */

function AboutEvent() {
  return (
    <section id="about" className="bg-[#03060d] scroll-mt-16">
      <div className="container grid items-center gap-9 pt-7 pb-16 lg:grid-cols-[1.08fr_1fr] lg:gap-16">
        <div>
          <p className={`${KICKER} mb-3`}>About the event</p>
          <h2 className={PRESS_H2}>The largest international SEO event in China</h2>
          <div className="mt-[22px] space-y-4 text-[16px] md:text-[17px] leading-[1.65] text-[#F9F9F9]/[0.78]">
            <p>
              Shenzhen SEO Conference connects SEO professionals and entrepreneurs from East and West, about half and
              half. In 2026, 481 participants came from 49 countries, and 51% were Chinese.
            </p>
            <p>
              Most SEO conferences focus on their local market or on search techniques. This one connects markets.
              Chinese companies going global learn SEO and AI search from people who do the work. International
              agencies, consultants and software companies meet Chinese clients and partners.
            </p>
            <p>
              It is an SEO conference held in China, not a conference about Chinese SEO.{' '}
              <span className="whitespace-nowrap">Main-stage</span> talks are in English, with Mandarin interpretation.
            </p>
          </div>
        </div>
        <div className="relative aspect-[3/2] overflow-hidden rounded-[22px] lg:aspect-auto lg:h-[440px]">
          <Image
            src="/assets/press/about.webp"
            alt="The full main hall during a talk at the Shenzhen SEO Conference 2026"
            fill
            className="object-cover"
            style={{ objectPosition: '70% 70%' }}
            sizes="(min-width: 1024px) 48vw, 100vw"
          />
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────── FAST FACTS ──────────────────────────────── */

function Soft({ children }: { children: React.ReactNode }) {
  return <span className="font-normal text-[#F9F9F9]/65">{children}</span>;
}

const FACTS: [string, React.ReactNode][][] = [
  [
    ['Event', EVENT.name],
    [
      'Dates',
      <>
        {EVENT.dates} <Soft>(six&nbsp;days)</Soft>
      </>,
    ],
    [
      'Venues',
      <>
        The St. Regis Shenzhen <Soft>(Days 1–4)</Soft>
        <br />
        MGM Shenzhen <Soft>(Day 5)</Soft>
        <br />
        Side event <Soft>(Day 0): to be announced</Soft>
      </>,
    ],
  ],
  [
    ['Expected in 2027', 'About 500 participants'],
    ['2026 edition', '481 participants, 49 countries, 55 speakers'],
    ['History', 'First held in 2019, relaunched in 2025'],
    [
      'Past events',
      <span className="flex gap-[18px]">
        {PAST_EVENTS.map((e) => (
          <Link key={e.href} href={e.href} className="underline underline-offset-4 hover:text-[#EB3030]">
            {e.label}
          </Link>
        ))}
      </span>,
    ],
  ],
];

function FastFacts() {
  return (
    <section id="facts" className="bg-[#03060d] scroll-mt-16">
      <div className="container pt-5 pb-16 md:pb-[72px]">
        <h2 className={PRESS_H2}>Fast facts</h2>
        <div className="mt-[26px] grid lg:grid-cols-2 lg:gap-x-16">
          {FACTS.map((column, i) => (
            <dl key={i}>
              {column.map(([label, value]) => (
                <div
                  key={label}
                  className="grid grid-cols-[110px_1fr] gap-4 border-t border-white/[0.14] py-[17px] sm:grid-cols-[150px_1fr] sm:gap-5"
                >
                  <dt className="text-[15px] md:text-[16px] leading-[1.5] text-[#F9F9F9]/60">{label}</dt>
                  <dd className="text-[16px] md:text-[17px] font-semibold leading-[1.5] text-[#F9F9F9]">{value}</dd>
                </div>
              ))}
            </dl>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── WHAT OUR NAME STANDS FOR ──────────────────────── */

const NAME_WORDS = [
  {
    word: 'Shenzhen',
    means: 'Entrepreneurship',
    text: 'From fishing village to modern metropolis in 40 years, built by people who dared to try.',
  },
  {
    word: 'SEO',
    means: 'Growth',
    text: 'Search is how customers find you. Here, SEO means business growth, not just rankings.',
  },
  {
    word: 'Conference',
    means: 'Partnership',
    text: 'East and West meet in one room, where international partnerships start face to face.',
  },
];

const PRINCIPLES: [string, string][] = [
  ['Our mission', 'Connecting Eastern and Western SEO professionals and entrepreneurs.'],
  ['Our vision', 'To become the most international SEO event in Asia.'],
  ['Our tagline', 'Grow like Shenzhen. Together.'],
];

function NameMeaning() {
  return (
    <section id="values" className="bg-[#03060d] scroll-mt-16">
      <div className="container pt-6 pb-16 md:pb-[84px]">
        <h2 className={`${KICKER} mb-3 text-center`} style={{ fontFamily: "'General Sans', system-ui, sans-serif" }}>
          What our name stands for
        </h2>
        <div className="mt-[30px] flex flex-col gap-14 md:flex-row md:justify-between md:gap-0">
          {NAME_WORDS.map((w) => (
            <div key={w.word} className="flex flex-col items-center">
              <h3 className="flex flex-col items-center text-center">
                <span className="display uppercase w-max text-[9.8vw] sm:text-[56px] md:text-[4.3vw] xl:text-[63px] font-bold leading-[1.1] tracking-[-2.5px] text-[#F9F9F9]">
                  {w.word}{' '}
                </span>
                <span aria-hidden="true" className="mt-3.5 h-3 w-full border-[1.5px] border-t-0 border-white/40" />
                <svg width="14" height="34" viewBox="0 0 14 34" fill="none" stroke="#EB3030" strokeWidth="2" aria-hidden="true">
                  <path d="M7 0v31M1.5 25.5 7 31.5l5.5-6" />
                </svg>
                <span className="mt-3.5 whitespace-nowrap text-[26px] lg:text-[30px] font-semibold leading-[1.2] text-[#F9F9F9]">
                  {w.means}
                </span>
              </h3>
              {/* Negative side margins keep the column as wide as the word above it. */}
              <p className="mt-3 w-[300px] text-center text-[16px] leading-[1.6] text-[#F9F9F9]/[0.72] [text-wrap:balance] md:-mx-[120px] md:w-[220px] lg:w-[300px] lg:text-[17px] xl:w-[350px]">
                {w.text}
              </p>
            </div>
          ))}
        </div>
        <dl className="mt-[52px] grid gap-8 border-t border-white/[0.14] pt-7 text-center md:grid-cols-3 md:gap-9">
          {PRINCIPLES.map(([label, text]) => (
            <div key={label}>
              <dt className="mb-1.5 text-[15px] text-[#F9F9F9]/60">{label}</dt>
              <dd className="mx-auto max-w-[330px] text-[17px] font-medium leading-[1.5] text-[#F9F9F9]">{text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* ─────────────────────────────── FOUNDER ─────────────────────────────────── */

function MailIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        d="M3 6.5h18v11H3z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M3 7l9 6 9-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ContactChip({
  icon,
  label,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  href: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-3 group max-w-full min-w-0"
    >
      <span
        className="grid place-items-center w-9 h-9 rounded-md text-white shrink-0"
        style={{ background: '#118bac' }}
      >
        {icon}
      </span>
      <span
        className="display uppercase break-all group-hover:text-[#EB3030] transition-colors"
        style={{
          color: '#F9F9F9',
          fontSize: 12,
          fontWeight: 600,
          lineHeight: '150%',
        }}
      >
        {label}
      </span>
    </a>
  );
}

const YEARS: [string, string][] = [
  ['2019', 'A half-day event in Shenzhen for 285 participants. Speakers included Aleyda Solis.'],
  ['2025', 'Back after six years: four days, 503 participants, 32% from overseas.'],
  ['2026', '481 participants from 49 countries, about half from outside China.'],
  ['2027', 'The goal: 500 participants from 50 countries, half Chinese and half international.'],
];

function Founder() {
  return (
    <section id="founder" className="bg-[#03060d] scroll-mt-16">
      <div className="container pt-5 pb-16 md:pb-[84px]">
        <div className="grid items-center gap-9 lg:grid-cols-[1fr_1.08fr] lg:gap-16">
          <div className="relative aspect-[3/2] overflow-hidden rounded-[22px] lg:aspect-auto lg:h-[430px]">
            <Image
              src="/assets/press/founder.webp"
              alt="JP Zhang talking with participants at a 2026 evening event"
              fill
              className="object-cover"
              style={{ objectPosition: '52% 40%' }}
              sizes="(min-width: 1024px) 45vw, 100vw"
            />
          </div>
          <div>
            <p className={`${KICKER} mb-3`}>Meet the founder</p>
            <h2 className={PRESS_H2}>JP Zhang</h2>
            <p className="mt-2 mb-[22px] text-[16px] text-[#F9F9F9]/[0.62]">Founder and Host, Shenzhen SEO Conference</p>
            <div className="space-y-4 text-[16px] md:text-[17px] leading-[1.65] text-[#F9F9F9]/[0.78]">
              <p>
                JP Zhang, known in China as John, has worked in SEO since 2010, first in Shenzhen and then with startups
                and agencies in California. Since 2017 he has written{' '}
                <a
                  href="https://www.seoactionblog.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#F9F9F9] underline underline-offset-4 hover:text-[#EB3030]"
                >
                  英文SEO实战派
                </a>
                , a Chinese blog on SEO for companies going global.
              </p>
              <p>
                He started the conference because he believes SEO people in East and West have more in common than they
                think, and that both sides grow faster when they meet in person.
              </p>
              <p className="font-semibold text-[#F9F9F9]">Available for interviews, podcasts, guest posts and speaking.</p>
            </div>
            <div className="mt-[22px] flex flex-wrap items-center gap-x-7 gap-y-4">
              <ContactChip
                icon={<MailIcon className="w-4 h-4" />}
                label="jp@shenzhenseoconference.com"
                href="mailto:jp@shenzhenseoconference.com"
              />
              <ContactChip
                icon={<LinkedInIcon className="w-4 h-4" />}
                label="jiangpengzhang"
                href="https://www.linkedin.com/in/jiangpengzhang"
              />
            </div>
          </div>
        </div>
        <dl className="mt-[52px] grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {YEARS.map(([year, text]) => (
            <div key={year} className="border-t border-white/[0.14] pt-4">
              <dt className="display text-[22px] font-bold text-[#F9F9F9]">{year}</dt>
              <dd className="mt-2 text-[16px] leading-[1.55] text-[#F9F9F9]/75">{text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* ────────────────────────────── BRAND COLORS ─────────────────────────────── */

type Swatch = { name: string; hex: string; usage: string; bg: string; ring?: boolean };

const SWATCHES: Swatch[] = [
  {
    name: 'Carbon',
    hex: '#03060D',
    usage: 'Backgrounds, negative space',
    bg: '#03060D',
    ring: true,
  },
  {
    name: 'Vapour',
    hex: '#F9F9F9',
    usage: 'Headlines, body text, borders',
    bg: '#F9F9F9',
  },
  {
    name: 'Flare',
    hex: '#EB3030',
    usage: 'Primary actions, accent text color',
    bg: '#EB3030',
  },
  {
    name: 'Electric',
    hex: '#118BAC',
    usage: 'Subtle backgrounds, dividers',
    bg: '#118BAC',
  },
];

function BrandColors() {
  return (
    <section className="bg-[#03060d]">
      <div className="container pb-16 md:pb-24">
        <h2
          className="display uppercase mb-10 md:mb-14"
          style={{
            color: '#F9F9F9',
            fontSize: 36,
            fontWeight: 700,
            lineHeight: '40px',
          }}
        >
          Brand Colors
        </h2>

        <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:gap-10 lg:grid-cols-4">
          {SWATCHES.map((s) => (
            <div key={s.name}>
              <div
                className="w-full aspect-[16/9] rounded-[18px]"
                style={{
                  background: s.bg,
                  border: s.ring ? '1px solid rgba(249, 249, 249, 0.18)' : undefined,
                }}
              />
              <div className="mt-4 flex flex-col gap-1 md:mt-5 md:flex-row md:items-center md:justify-between md:gap-4">
                <div
                  className="display uppercase text-white text-[16px] md:text-[18px]"
                  style={{
                    fontWeight: 700,
                    letterSpacing: '0.04em',
                  }}
                >
                  {s.name}
                </div>
                <div
                  className="text-white/55"
                  style={{
                    fontFamily: 'General Sans, system-ui, sans-serif',
                    fontSize: 14,
                    fontWeight: 600,
                    letterSpacing: '0.04em',
                  }}
                >
                  {s.hex}
                </div>
              </div>
              <div
                className="mt-3 text-white/65"
                style={{
                  fontFamily: 'General Sans, system-ui, sans-serif',
                  fontSize: 15,
                  fontWeight: 400,
                  lineHeight: '150%',
                }}
              >
                {s.usage}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────── LOGO ASSETS ─────────────────────────────── */

type LogoVariant = {
  name: string;
  src: string;
  background: 'dark' | 'light';
};

const LOGO_VARIANTS: LogoVariant[] = [
  { name: 'Logo · Gradient', src: '/assets/brand/logo-dark-gradient.png', background: 'dark' },
  { name: 'Logo · Multicolor', src: '/assets/brand/logo-dark-multicolour.png', background: 'dark' },
  { name: 'Logo · Blue', src: '/assets/brand/logo-dark-blue.png', background: 'dark' },
  { name: 'Logo · Coral', src: '/assets/brand/logo-dark-coral.png', background: 'dark' },
  { name: 'Logo · White', src: '/assets/brand/logo-dark-white.png', background: 'dark' },
  { name: 'Logo · Gradient', src: '/assets/brand/logo-light-gradient.png', background: 'light' },
  { name: 'Logo · Multicolor', src: '/assets/brand/logo-light-multicolour.png?v=2', background: 'light' },
  { name: 'Logo · Blue', src: '/assets/brand/logo-light-blue.png', background: 'light' },
  { name: 'Logo · Coral', src: '/assets/brand/logo-light-coral.png', background: 'light' },
  { name: 'Logo · Black', src: '/assets/brand/logo-light-black.png', background: 'light' },
  { name: 'Icon · Gradient', src: '/assets/brand/icon-gradient.png', background: 'dark' },
  { name: 'Icon · Multicolor', src: '/assets/brand/icon-dark-multicolour.png', background: 'dark' },
  { name: 'Icon · Blue', src: '/assets/brand/icon-blue.png', background: 'dark' },
  { name: 'Icon · Coral', src: '/assets/brand/icon-coral.png', background: 'dark' },
  { name: 'Icon · White', src: '/assets/brand/icon-white.png', background: 'dark' },
  { name: 'Icon · Multicolor', src: '/assets/brand/icon-light-multicolour.png?v=2', background: 'light' },
  { name: 'Icon · Black', src: '/assets/brand/icon-black.png', background: 'light' },
];

function LogoCard({ variant }: { variant: LogoVariant }) {
  const tileBg = variant.background === 'light' ? '#F9F9F9' : '#0a0d14';
  return (
    <div className="rounded-[24px] border border-white/10 bg-[#03060d] p-4 md:p-5">
      <div
        className="grid place-items-center w-full rounded-[14px] h-[104px] md:h-[120px] p-5"
        style={{ background: tileBg }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={variant.src}
          alt={`${variant.name} preview`}
          className="max-w-full max-h-full object-contain"
        />
      </div>
      <div
        className="display uppercase text-white mt-4 text-center"
        style={{
          fontSize: 12,
          fontWeight: 700,
          letterSpacing: '0.12em',
        }}
      >
        {variant.name}
      </div>
    </div>
  );
}

function LogoAssets() {
  return (
    <section id="logos" className="bg-[#03060d] scroll-mt-16">
      <div className="container pb-16 md:pb-24">
        <h2
          className="display uppercase"
          style={{
            color: '#F9F9F9',
            fontSize: 36,
            fontWeight: 700,
            lineHeight: '40px',
          }}
        >
          Brand Assets
        </h2>
        <p
          className="mt-4 max-w-[820px]"
          style={{
            color: '#F9F9F9',
            opacity: 0.8,
            fontFamily: 'General Sans, system-ui, sans-serif',
            fontSize: 16,
            fontWeight: 400,
            lineHeight: '180%',
          }}
        >
          Download our primary logos and official icons in scalable and transparent formats.
          Please maintain original colors, proportions, and clear space.
        </p>

        {/* Logos */}
        <div
          className="display uppercase mt-10 md:mt-14 mb-5 md:mb-6"
          style={{
            color: '#118BAC',
            fontFamily: 'General Sans, system-ui, sans-serif',
            fontSize: 13,
            fontWeight: 700,
            letterSpacing: '0.16em',
          }}
        >
          Logos
        </div>
        <div className="grid gap-4 md:gap-5 grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
          {LOGO_VARIANTS.filter((v) => v.name.startsWith('Logo')).map((v) => (
            <LogoCard key={`${v.name}-${v.src}`} variant={v} />
          ))}
        </div>

        {/* Icons */}
        <div
          className="display uppercase mt-10 md:mt-12 mb-5 md:mb-6"
          style={{
            color: '#118BAC',
            fontFamily: 'General Sans, system-ui, sans-serif',
            fontSize: 13,
            fontWeight: 700,
            letterSpacing: '0.16em',
          }}
        >
          Icons
        </div>
        <div className="grid gap-4 md:gap-5 grid-cols-2 sm:grid-cols-4 lg:grid-cols-7">
          {LOGO_VARIANTS.filter((v) => v.name.startsWith('Icon')).map((v) => (
            <LogoCard key={`${v.name}-${v.src}`} variant={v} />
          ))}
        </div>

        <div className="mt-10 md:mt-14 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="/Shenzhen_SEO_Conference_Brand_Assets.zip"
            download
            className="gradient-cta display inline-flex w-full sm:w-auto items-center justify-center gap-2 px-7 py-4 rounded-full text-[13px] font-bold tracking-[0.18em] uppercase text-white"
          >
            Download All Assets (.zip)
            <ArrowUpRight className="w-4 h-4" />
          </a>
          <a
            href="https://drive.google.com/drive/folders/1NtIu7kvIB6pzenAiIbyweSWQ8H3b59f7?usp=drive_link"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline-white display inline-flex w-full sm:w-auto items-center justify-center gap-2 px-7 py-4 rounded-full text-[13px] font-bold tracking-[0.18em] uppercase text-white border border-white/40"
          >
            View on Google Drive
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────── KEY PHOTOS ──────────────────────────────── */

type Photo = {
  title: string;
  img: string;
};

const KEY_PHOTOS: Photo[] = [
  { title: 'Founder Headshot', img: '/assets/press-founder-headshot.webp' },
  { title: 'Main Stage (2026)', img: '/assets/2026/skyline-stage.webp' },
  { title: 'Main Hall (2026)', img: '/assets/2026/hall-from-back.webp' },
  { title: 'Sponsor Expo (2026)', img: '/assets/2026/sponsor-booth.webp' },
  { title: 'Main Stage Talk (2026)', img: '/assets/2026/stage-talk.webp' },
  { title: 'Audience (2026)', img: '/assets/2026/front-row.webp' },
  { title: 'City Tour (Visit DJI, 2025)', img: '/assets/press-city-dji.webp' },
  { title: 'City Tour (Splendid China, 2025)', img: '/assets/press-city-splendid-china.webp' },
  { title: 'City Tour (Lianhuashan Park, 2025)', img: '/assets/press-city-lianhuashan.webp' },
  { title: 'Main Stage Talk (Gary Illyes, 2025)', img: '/assets/press-gary-illyes.webp' },
  { title: 'Main Stage Talk (Aleyda Solis, 2025)', img: '/assets/press-aleyda-solis.webp' },
  { title: 'Main Stage Panel (2025)', img: '/assets/press-main-panel.webp' },
  { title: 'VIP Networking (Roundtable, 2025)', img: '/assets/press-vip-roundtable.webp' },
  { title: 'Attendee Photo (2025)', img: '/assets/press-attendee-photo.webp' },
  { title: 'Attendee Networking (2025)', img: '/assets/press-attendee-networking.webp' },
  { title: 'Attendee Group Photo (2025)', img: '/assets/press-attendee-group.webp' },
  { title: 'Opening Party (2025)', img: '/assets/press-opening-party.webp' },
];

function PhotoCard({ photo }: { photo: Photo }) {
  return (
    <div className="rounded-[32px] border border-white/10 bg-[#03060d] p-6 md:p-7 flex flex-col">
      <div className="relative w-full aspect-[4/3] overflow-hidden rounded-[16px]">
        <Image
          src={photo.img}
          alt={photo.title}
          fill
          className="object-cover"
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
        />
      </div>
      <div
        className="display uppercase text-white mt-5"
        style={{
          fontSize: 14,
          fontWeight: 700,
          letterSpacing: '0.16em',
        }}
      >
        {photo.title}
      </div>
    </div>
  );
}

function KeyPhotos() {
  return (
    <section className="bg-[#03060d]">
      <div className="container pb-16 md:pb-24">
        <h2
          className="display uppercase"
          style={{
            color: '#F9F9F9',
            fontSize: 36,
            fontWeight: 700,
            lineHeight: '40px',
          }}
        >
          Key Photos
        </h2>
        <p
          className="mt-4 max-w-[820px]"
          style={{
            color: '#F9F9F9',
            opacity: 0.8,
            fontFamily: 'General Sans, system-ui, sans-serif',
            fontSize: 16,
            fontWeight: 400,
            lineHeight: '180%',
          }}
        >
          High-resolution images for media use. All photos are approved for editorial use.
          Please credit all images to:{' '}
          <Link href="/" className="underline" style={{ color: '#5DAEDB' }}>
            Shenzhen SEO Conference
          </Link>
          .
        </p>

        <div className="mt-10 md:mt-14 grid gap-6 md:gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {KEY_PHOTOS.map((p, i) => (
            <PhotoCard key={`${p.title}-${i}`} photo={p} />
          ))}
        </div>

        <div className="mt-10 md:mt-14 flex justify-center">
          <a
            href="https://drive.google.com/drive/folders/1MJpmmzNEPrXPqO_Gouw7H2FM1Bk21fB2"
            target="_blank"
            rel="noopener noreferrer"
            className="gradient-cta display inline-flex w-full sm:w-auto items-center justify-center gap-2 px-7 py-4 rounded-full text-[13px] font-bold tracking-[0.18em] uppercase text-white"
          >
            Browse High-Res Images
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────── ADDITIONAL RESOURCES ────────────────────────── */

function PressContact() {
  return (
    <section id="press-contact" className="bg-[#03060d] scroll-mt-24">
      <div className="container pb-16 md:pb-24">
        <div className="flex flex-col md:flex-row md:items-start gap-10 md:gap-[64px]">
          <h2
            className="display uppercase shrink-0"
            style={{
              color: '#F9F9F9',
              fontSize: 36,
              fontWeight: 600,
              lineHeight: '120%',
              letterSpacing: '-2px',
            }}
          >
            <span className="block">Media</span>
            <span className="block">Contact</span>
          </h2>

          <div
            className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 flex-1 min-w-0"
            style={{
              padding: '48px 40px',
              borderRadius: 32,
              border: '1px solid rgba(249, 249, 249, 0.20)',
            }}
          >
            <div className="w-full">
              <div
                className="uppercase text-[#EB3030] mb-5"
                style={{
                  fontFamily: 'General Sans, system-ui, sans-serif',
                  fontSize: 13,
                  fontWeight: 700,
                  letterSpacing: '0.2em',
                }}
              >
                Press Contact
              </div>
              <ul
                className="flex flex-col gap-3 text-white/85"
                style={{
                  fontFamily: 'General Sans, system-ui, sans-serif',
                  fontSize: 15,
                  fontWeight: 400,
                  lineHeight: '160%',
                }}
              >
                <li>
                  <strong className="text-white font-semibold">Media Relations:</strong>{' '}
                  Rahile Adil
                </li>
                <li>
                  <strong className="text-white font-semibold">Email:</strong>{' '}
                  <a
                    href="mailto:rahile@shenzhenseoconference.com"
                    className="hover:text-[#EB3030] transition-colors"
                  >
                    rahile@shenzhenseoconference.com
                  </a>
                </li>
              </ul>
            </div>

            <div
              className="w-full self-center"
              style={{
                display: 'flex',
                paddingLeft: 16,
                flexDirection: 'column',
                alignItems: 'flex-start',
                gap: 8,
                borderLeft: '2px solid #118BAC',
              }}
            >
              <p
                className="text-white/80"
                style={{
                  fontFamily: 'General Sans, system-ui, sans-serif',
                  fontSize: 15,
                  fontWeight: 400,
                  lineHeight: '170%',
                }}
              >
                For interviews, media passes and coverage, email us your outlet, your topic and your deadline.
              </p>
              <p
                className="text-white/80"
                style={{
                  fontFamily: 'General Sans, system-ui, sans-serif',
                  fontSize: 15,
                  fontWeight: 400,
                  lineHeight: '170%',
                }}
              >
                <strong className="text-white italic font-semibold">Response time:</strong>{' '}
                <em>Within one business day (China time).</em>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ──────────────────────────────── PAGE ───────────────────────────────────── */

export default function PressPage() {
  return (
    <main className="home5-root">
      <Nav linkBase="/" />
      <Hero />
      <AboutEvent />
      <FastFacts />
      <NameMeaning />
      <Founder />
      <BrandColors />
      <LogoAssets />
      <KeyPhotos />
      <PressContact />
      <Footer linkBase="/" />
      <BackToTop />
    </main>
  );
}
