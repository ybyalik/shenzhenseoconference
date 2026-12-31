'use client';

import { Banknote, CreditCard } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Fragment, useRef, useState } from 'react';

import { EVENT } from '@/lib/event-2027';
import { H2, KICKER } from '../_components/sections';
import { ArrowUpRight, BackToTop, Footer, Nav } from '../_components/shared';

/* ────────────────────────────────── DATA ─────────────────────────────────── */

const PLAN_THE_TRIP = [
  { label: 'VISA', href: '#visa' },
  { label: 'FLIGHTS', href: '#flights' },
  { label: 'PAYMENTS, INTERNET & LANGUAGE', href: '#payments' },
  { label: 'PACKING & WEATHER', href: '#packing' },
  { label: 'COMBINE YOUR TRIP', href: '#combine' },
];

const EXPLORE = [
  { label: 'NEIGHBORHOODS', href: '#neighborhoods' },
  { label: 'FOOD', href: '#food' },
  { label: 'NATURE & SIDE TRIPS', href: '#nature' },
];

/** When the lists below were last compared with official sources. */
const VISA_CHECKED = 'December 27, 2026';

// The 49 countries in the Chinese embassy notice of December 7, 2026:
// up to 30 days without a visa, until December 31, 2028.
const VISA_FREE_COUNTRIES = [
  { flag: '🇦🇩', name: 'Andorra' },
  { flag: '🇦🇷', name: 'Argentina' },
  { flag: '🇦🇺', name: 'Australia' },
  { flag: '🇦🇹', name: 'Austria' },
  { flag: '🇧🇭', name: 'Bahrain' },
  { flag: '🇧🇪', name: 'Belgium' },
  { flag: '🇧🇷', name: 'Brazil' },
  { flag: '🇧🇬', name: 'Bulgaria' },
  { flag: '🇨🇦', name: 'Canada' },
  { flag: '🇨🇱', name: 'Chile' },
  { flag: '🇭🇷', name: 'Croatia' },
  { flag: '🇨🇾', name: 'Cyprus' },
  { flag: '🇩🇰', name: 'Denmark' },
  { flag: '🇪🇪', name: 'Estonia' },
  { flag: '🇫🇮', name: 'Finland' },
  { flag: '🇫🇷', name: 'France' },
  { flag: '🇩🇪', name: 'Germany' },
  { flag: '🇬🇷', name: 'Greece' },
  { flag: '🇭🇺', name: 'Hungary' },
  { flag: '🇮🇸', name: 'Iceland' },
  { flag: '🇮🇪', name: 'Ireland' },
  { flag: '🇮🇹', name: 'Italy' },
  { flag: '🇯🇵', name: 'Japan' },
  { flag: '🇰🇼', name: 'Kuwait' },
  { flag: '🇱🇻', name: 'Latvia' },
  { flag: '🇱🇮', name: 'Liechtenstein' },
  { flag: '🇱🇺', name: 'Luxembourg' },
  { flag: '🇲🇹', name: 'Malta' },
  { flag: '🇲🇨', name: 'Monaco' },
  { flag: '🇲🇪', name: 'Montenegro' },
  { flag: '🇳🇱', name: 'The Netherlands' },
  { flag: '🇳🇿', name: 'New Zealand' },
  { flag: '🇲🇰', name: 'North Macedonia' },
  { flag: '🇳🇴', name: 'Norway' },
  { flag: '🇴🇲', name: 'Oman' },
  { flag: '🇵🇪', name: 'Peru' },
  { flag: '🇵🇱', name: 'Poland' },
  { flag: '🇵🇹', name: 'Portugal' },
  { flag: '🇷🇴', name: 'Romania' },
  { flag: '🇷🇺', name: 'Russia' },
  { flag: '🇸🇦', name: 'Saudi Arabia' },
  { flag: '🇸🇰', name: 'Slovakia' },
  { flag: '🇸🇮', name: 'Slovenia' },
  { flag: '🇰🇷', name: 'South Korea' },
  { flag: '🇪🇸', name: 'Spain' },
  { flag: '🇸🇪', name: 'Sweden' },
  { flag: '🇨🇭', name: 'Switzerland' },
  { flag: '🇬🇧', name: 'United Kingdom' },
  { flag: '🇺🇾', name: 'Uruguay' },
];

// Countries with their own visa agreement with China. The length of stay is
// set by each agreement.
const AGREEMENT_COUNTRIES = [
  { flag: '🇦🇬', name: 'Antigua and Barbuda' },
  { flag: '🇦🇱', name: 'Albania' },
  { flag: '🇦🇲', name: 'Armenia' },
  { flag: '🇦🇿', name: 'Azerbaijan' },
  { flag: '🇧🇸', name: 'Bahamas' },
  { flag: '🇧🇧', name: 'Barbados' },
  { flag: '🇧🇾', name: 'Belarus' },
  { flag: '🇧🇦', name: 'Bosnia and Herzegovina' },
  { flag: '🇧🇳', name: 'Brunei' },
  { flag: '🇩🇲', name: 'Dominica' },
  { flag: '🇪🇨', name: 'Ecuador' },
  { flag: '🇫🇯', name: 'Fiji' },
  { flag: '🇬🇪', name: 'Georgia' },
  { flag: '🇬🇩', name: 'Grenada' },
  { flag: '🇰🇿', name: 'Kazakhstan' },
  { flag: '🇲🇾', name: 'Malaysia' },
  { flag: '🇲🇻', name: 'Maldives' },
  { flag: '🇲🇺', name: 'Mauritius' },
  { flag: '🇲🇳', name: 'Mongolia' },
  { flag: '🇶🇦', name: 'Qatar' },
  { flag: '🇼🇸', name: 'Samoa' },
  { flag: '🇸🇲', name: 'San Marino' },
  { flag: '🇷🇸', name: 'Serbia' },
  { flag: '🇸🇨', name: 'Seychelles' },
  { flag: '🇸🇬', name: 'Singapore' },
  { flag: '🇸🇧', name: 'Solomon Islands' },
  { flag: '🇸🇷', name: 'Suriname' },
  { flag: '🇹🇴', name: 'Tonga' },
  { flag: '🇹🇭', name: 'Thailand' },
  { flag: '🇦🇪', name: 'United Arab Emirates' },
  { flag: '🇺🇿', name: 'Uzbekistan' },
];

const TRANSIT_COUNTRIES = [
  { flag: '🇨🇿', name: 'Czech Republic' },
  { flag: '🇮🇩', name: 'Indonesia' },
  { flag: '🇰🇬', name: 'Kyrgyzstan' },
  { flag: '🇱🇹', name: 'Lithuania' },
  { flag: '🇲🇽', name: 'Mexico' },
  { flag: '🇺🇦', name: 'Ukraine' },
  { flag: '🇺🇸', name: 'United States' },
  { flag: '🇻🇳', name: 'Vietnam' },
];

/* ────────────────────────────────── HERO ─────────────────────────────────── */

function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden bg-[#03060d]">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-y-0 right-0 w-full md:w-[57%] md:[mask-image:linear-gradient(90deg,transparent_0,#000_26%)]">
          <Image
            src="/assets/visit/hero.webp"
            alt=""
            fill
            priority
            className="object-cover opacity-80 md:opacity-70"
            style={{ objectPosition: '32% 40%' }}
            sizes="(min-width: 768px) 57vw, 100vw"
          />
        </div>
        <div
          className="absolute inset-0 md:hidden"
          style={{
            background:
              'linear-gradient(180deg, rgba(3, 6, 13, 0.50) 0%, rgba(3, 6, 13, 0.80) 60%, #03060D 100%)',
          }}
        />
        <div
          className="absolute inset-0 hidden md:block"
          style={{
            background:
              'linear-gradient(180deg, rgba(3,6,13,.62) 0%, rgba(3,6,13,.12) 24%, rgba(3,6,13,0) 60%, #03060D 100%), linear-gradient(90deg, rgba(3,6,13,.5) 40%, rgba(3,6,13,0) 60%)',
          }}
        />
      </div>

      <div className="container pt-[200px] md:pt-[260px] lg:pt-[320px] pb-12 md:pb-20">
        {/* Date / venue / airport badge */}
        <div className="flex flex-col items-start gap-1 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-2 sm:gap-y-1 mb-6 md:mb-8 max-w-[620px]">
          <span
            className="text-white/85"
            style={{
              fontFamily: 'General Sans, system-ui, sans-serif',
              fontSize: 14,
              fontWeight: 600,
              lineHeight: '160%',
            }}
          >
            {EVENT.dates}
          </span>
          <span className="hidden sm:block w-1 h-1 rounded-full bg-white/70" aria-hidden />
          <span
            className="text-white/65"
            style={{
              fontFamily: 'General Sans, system-ui, sans-serif',
              fontSize: 14,
              fontWeight: 500,
              lineHeight: '150%',
            }}
          >
            The St. Regis Shenzhen + MGM Shenzhen
          </span>
          <span className="hidden sm:block w-1 h-1 rounded-full bg-white/70" aria-hidden />
          <span
            className="text-white/65"
            style={{
              fontFamily: 'General Sans, system-ui, sans-serif',
              fontSize: 14,
              fontWeight: 500,
              lineHeight: '150%',
            }}
          >
            SZX (primary) or HKG (1.5 hours) or CAN (2 hours)
          </span>
        </div>

        {/* Headline */}
        <h1
          className="display uppercase text-[26px] leading-[140%] md:text-[48px] md:leading-[150%]"
          style={{
            color: '#F9F9F9',
            fontWeight: 600,
          }}
        >
          <span className="block">Your first time </span>
          <span className="block">in Shenzhen. </span>
          <span className="block">Everything you need.</span>
        </h1>

        <p
          className="mt-6 md:mt-8 max-w-[640px] text-[14px] md:text-[18px]"
          style={{
            color: '#F9F9F9',
            opacity: 0.8,
            fontFamily: 'General Sans, system-ui, sans-serif',
            fontWeight: 500,
            lineHeight: '170%',
          }}
        >
          Visa, flights, payments, internet, and what to see while you&apos;re here.
        </p>
      </div>
    </section>
  );
}

/* ─────────────────────────── TABLE OF CONTENTS ───────────────────────────── */

function TocColumn({ heading, items }: { heading: string; items: { label: string; href: string }[] }) {
  return (
    <div className="pl-6 border-l border-[#EB3030]">
      <div
        className="display uppercase mb-5"
        style={{
          color: '#F9F9F9',
          textAlign: 'left',
          fontSize: 14,
          fontWeight: 600,
          lineHeight: '28px',
        }}
      >
        {heading}
      </div>
      <ul className="flex flex-wrap gap-2 md:gap-3">
        {items.map((it) => (
          <li key={it.label} className="shrink-0">
            <Link
              href={it.href}
              className="display uppercase inline-flex items-center justify-center whitespace-nowrap hover:text-[#EB3030] hover:border-[#EB3030] transition-colors text-[10px] md:text-[12px] px-3 md:px-4 py-2.5 md:py-3"
              style={{
                color: '#F9F9F9',
                textAlign: 'center',
                fontWeight: 600,
                lineHeight: 'normal',
                borderRadius: 24,
                border: '1px solid rgba(249, 249, 249, 0.20)',
              }}
            >
              {it.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function TableOfContents() {
  return (
    <section className="bg-[#03060d]">
      <div className="container pb-16 md:pb-24">
        <div
          className="uppercase text-[12px] md:text-[14px] tracking-[0.6px] md:tracking-[0.7px] mb-4"
          style={{
            color: '#EB3030',
            fontFamily: 'General Sans, system-ui, sans-serif',
            fontWeight: 700,
            lineHeight: '150%',
          }}
        >
          Table of Contents
        </div>
        <h2
          className="display uppercase mb-10 md:mb-14 whitespace-nowrap text-[16px] md:text-[24px]"
          style={{
            color: '#F9F9F9',
            fontWeight: 700,
            lineHeight: '120%',
          }}
        >
          What you need to know
        </h2>

        <div className="grid gap-10 md:gap-14 md:grid-cols-2">
          <TocColumn heading="Plan the Trip" items={PLAN_THE_TRIP} />
          <TocColumn heading="Explore" items={EXPLORE} />
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────────── VISA ─────────────────────────────────── */

const ITINERARIES = [
  { ok: true, route: ['London', 'Shenzhen', 'Singapore'], note: 'You continue to a third country.' },
  { ok: false, route: ['London', 'Shenzhen', 'London'], note: 'You return to the country you came from.' },
  {
    ok: true,
    route: ['London', 'Hong Kong', 'Shenzhen (ferry or rail)', 'Singapore'],
    note: 'Enter only through Shekou Port or West Kowloon Station. Leave mainland China by air for a third country or region, not Hong Kong.',
  },
  {
    ok: true,
    route: ['London', 'Hong Kong', 'Mainland China (flight)', 'Shenzhen', 'Singapore'],
    note: 'You enter by air and can travel across all 24 eligible provinces and municipalities.',
  },
];

const VISA_ON_ARRIVAL: [string, string][] = [
  ['When it helps', "You fly round-trip into Hong Kong, so you can't use the 10-day transit rule."],
  [
    'How it works',
    'Apply at a border checkpoint, such as Shekou Port or Luohu Port, after you arrive in Hong Kong. No embassy visit.',
  ],
  ['The limit', "You can only stay in Shenzhen. It doesn't cover other cities in mainland China."],
];

/** Link to another site, opens in a new tab. */
function Out({ href, blue = false, children }: { href: string; blue?: boolean; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`underline underline-offset-2 hover:text-[var(--red)] ${blue ? 'text-[#86DFF7]' : 'text-[#F9F9F9]'}`}
    >
      {children}
    </a>
  );
}

function Visa() {
  return (
    <section id="visa" className="bg-[#03060d]">
      <div className="container pb-16 md:pb-24">
        <h2
          className="display uppercase text-[28px] md:text-[36px] leading-[120%] md:leading-[40px] font-semibold md:font-bold"
          style={{
            color: '#F9F9F9',
          }}
        >
          <span className="block md:inline">Visa.</span>
          <span className="hidden md:inline"> </span>
          <span className="block md:inline">Many passports:</span>
          <span className="hidden md:inline"> </span>
          <span className="block md:inline">None needed.</span>
        </h2>
        <p
          className="mt-4 max-w-[680px]"
          style={{
            color: '#F9F9F9',
            opacity: 0.6,
            fontFamily: 'General Sans, system-ui, sans-serif',
            fontSize: 16,
            fontWeight: 500,
            lineHeight: '150%',
          }}
        >
          Many passport holders can enter China without a visa, most of them for up to 30 days.
          Find your country below.
        </p>
        <p className="mt-4 max-w-[680px] text-[15px] font-semibold text-white/90 leading-[1.6]">
          Last checked: {VISA_CHECKED}. Please confirm with the Chinese embassy before you book.
        </p>

        {/* Countries on the 30-day visa-free list */}
        <div
          className="mt-10 md:mt-12 flex flex-col items-start gap-6 md:gap-8 self-stretch p-6 md:p-12"
          style={{
            borderRadius: 40,
            border: '1px solid rgba(249, 249, 249, 0.20)',
          }}
        >
          <div
            className="uppercase"
            style={{
              color: '#118BAC',
              fontFamily: 'General Sans, system-ui, sans-serif',
              fontSize: 14,
              fontWeight: 700,
              lineHeight: '150%',
              letterSpacing: '0.7px',
            }}
          >
            Visa-Free for up to 30 Days ({VISA_FREE_COUNTRIES.length} Countries)
          </div>
          <p className="-mt-3 md:-mt-4 max-w-[760px] text-[15px] text-white/70 leading-[1.6]">
            This policy runs until December 31, 2028.
          </p>
          <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-x-6 gap-y-5 w-full">
            {VISA_FREE_COUNTRIES.map((c) => (
              <li
                key={c.name}
                className="flex items-center gap-3 text-[14px] md:text-[18px]"
                style={{
                  color: '#F9F9F9',
                  fontFamily: 'General Sans, system-ui, sans-serif',
                  fontWeight: 500,
                  lineHeight: 'normal',
                }}
              >
                <span className="text-[20px] leading-none" aria-hidden>
                  {c.flag}
                </span>
                {c.name}
              </li>
            ))}
          </ul>
        </div>

        {/* Countries with their own agreement */}
        <div
          className="mt-8 md:mt-10 flex flex-col items-start gap-6 md:gap-8 self-stretch p-6 md:p-12"
          style={{
            borderRadius: 40,
            border: '1px solid rgba(249, 249, 249, 0.20)',
          }}
        >
          <div
            className="uppercase"
            style={{
              color: '#118BAC',
              fontFamily: 'General Sans, system-ui, sans-serif',
              fontSize: 14,
              fontWeight: 700,
              lineHeight: '150%',
              letterSpacing: '0.7px',
            }}
          >
            Visa-Free Under a Separate Agreement ({AGREEMENT_COUNTRIES.length} Countries)
          </div>
          <p className="-mt-3 md:-mt-4 max-w-[760px] text-[15px] text-white/70 leading-[1.6]">
            Each agreement has its own rules. The stay is 30 days for most of them, 60 days for Mauritius, and 90 days for Albania, Armenia, Bosnia and Herzegovina, and San Marino.
          </p>
          <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-x-6 gap-y-5 w-full">
            {AGREEMENT_COUNTRIES.map((c) => (
              <li
                key={c.name}
                className="flex items-center gap-3 text-[14px] md:text-[18px]"
                style={{
                  color: '#F9F9F9',
                  fontFamily: 'General Sans, system-ui, sans-serif',
                  fontWeight: 500,
                  lineHeight: 'normal',
                }}
              >
                <span className="text-[20px] leading-none" aria-hidden>
                  {c.flag}
                </span>
                {c.name}
              </li>
            ))}
          </ul>
        </div>

        {/* Transit card: 240-hour visa-free transit countries */}
        <div
          className="mt-8 md:mt-10 flex flex-col items-start gap-6 md:gap-8 self-stretch p-6 md:p-12"
          style={{
            borderRadius: 40,
            border: '1px solid rgba(249, 249, 249, 0.20)',
          }}
        >
          <div
            className="uppercase"
            style={{
              color: '#118BAC',
              fontFamily: 'General Sans, system-ui, sans-serif',
              fontSize: 14,
              fontWeight: 700,
              lineHeight: '150%',
              letterSpacing: '0.7px',
            }}
          >
            240-Hour Visa-Free Transit ({TRANSIT_COUNTRIES.length} Countries)
          </div>
          <ul className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-5 w-full">
            {TRANSIT_COUNTRIES.map((c) => (
              <li
                key={c.name}
                className="flex items-center gap-3 text-[14px] md:text-[18px]"
                style={{
                  color: '#F9F9F9',
                  fontFamily: 'General Sans, system-ui, sans-serif',
                  fontWeight: 500,
                  lineHeight: 'normal',
                }}
              >
                <span className="text-[20px] leading-none" aria-hidden>
                  {c.flag}
                </span>
                {c.name}
              </li>
            ))}
          </ul>
        </div>

        {/* Transit rules & routing */}
        <div className="mt-12 md:mt-16 flex flex-col gap-8 md:gap-10">
          <h3
            className="display uppercase text-[20px] md:text-[26px] leading-[130%]"
            style={{ color: '#F9F9F9', fontWeight: 700 }}
          >
            10-Day Visa-Free Transit Rules &amp; Routing
          </h3>

          {/* Two rule cards */}
          <div className="grid gap-5 md:gap-6 md:grid-cols-2">
            {[
              {
                label: 'General Transit Requirements',
                body: (
                  <>
                    Enter and exit via designated ports across <strong style={{ fontWeight: 700 }}>24 provinces</strong> (
                    <a
                      href="https://www.visaforchina.cn/YYC3_EN/qianzhengyewu/jichuzhishi/changjianwenti/362332771198308352.html"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: '#5DAEDB', textDecoration: 'underline' }}
                    >
                      source
                    </a>
                    ). Multi-province itineraries are fully permitted (e.g., enter via Province A, exit
                    via Province B). You must hold a confirmed ticket to a third country within{' '}
                    <strong style={{ fontWeight: 700 }}>240 hours (10 days)</strong>.
                  </>
                ),
              },
              {
                label: 'The Hong Kong Routing Rule',
                body: (
                  <>
                    HK-Shenzhen Transit: Land and ferry entries are permitted{' '}
                    <strong style={{ fontWeight: 700 }}>ONLY</strong> via{' '}
                    <strong style={{ fontWeight: 700 }}>Shekou Port</strong> (ferry) or{' '}
                    <strong style={{ fontWeight: 700 }}>West Kowloon Station</strong> (High-Speed
                    Rail). Confirmed ferry or high-speed rail tickets must be presented/shown upon
                    entry.
                  </>
                ),
              },
            ].map((r) => (
              <div
                key={r.label}
                className="flex flex-col gap-4 p-6 md:p-7"
                style={{
                  borderRadius: 24,
                  border: '1px solid rgba(249, 249, 249, 0.12)',
                  background: '#0D1017',
                }}
              >
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden
                    className="grid place-items-center shrink-0"
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 12,
                      background: 'rgba(17, 139, 172, 0.15)',
                      color: '#5DAEDB',
                      fontSize: 18,
                    }}
                  >
                    ⓘ
                  </span>
                  <span
                    className="display uppercase"
                    style={{
                      color: '#F9F9F9',
                      fontFamily: 'Unbounded, var(--font-unbounded), system-ui, sans-serif',
                      fontSize: 14,
                      fontWeight: 600,
                      lineHeight: '130%',
                      letterSpacing: '0.02em',
                    }}
                  >
                    {r.label}
                  </span>
                </div>
                <p
                  style={{
                    color: '#F9F9F9',
                    opacity: 0.7,
                    fontFamily: 'General Sans, system-ui, sans-serif',
                    fontSize: 15,
                    fontWeight: 500,
                    lineHeight: '175%',
                  }}
                >
                  {r.body}
                </p>
              </div>
            ))}
          </div>

          {/* Example itineraries */}
          <div className="flex flex-col gap-5">
            <h4
              className="display uppercase text-[16px] md:text-[18px]"
              style={{ color: '#F9F9F9', fontWeight: 700, letterSpacing: '0.02em' }}
            >
              Example itineraries
            </h4>
            <div className="overflow-hidden rounded-[24px] border border-white/[0.13] bg-[#0D1017]">
              {ITINERARIES.map((it) => (
                <div
                  key={it.route.join()}
                  className="grid items-start gap-3 border-b border-white/[0.13] px-5 py-5 last:border-b-0 md:grid-cols-[90px_1.2fr_1fr] md:gap-5 md:px-7 xl:grid-cols-[105px_600px_1fr]"
                >
                  <span
                    className="justify-self-start rounded-full px-3.5 py-1 text-[13px] font-bold text-white"
                    style={{ background: it.ok ? '#118BAC' : '#EB3030' }}
                  >
                    {it.ok ? 'Valid' : 'Not valid'}
                  </span>
                  <p className="text-[16px] font-semibold leading-[1.6] text-[#F9F9F9]">
                    {it.route.map((stop, i) => (
                      <Fragment key={i}>
                        {i > 0 && <span className="mx-1 text-white/45"> → </span>}
                        <span className="whitespace-nowrap">{stop}</span>
                      </Fragment>
                    ))}
                  </p>
                  <p className="text-[15px] leading-[1.55] text-white/70">{it.note}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Alternative: 5-day Shenzhen visa on arrival */}
        <div className="mt-12 md:mt-16 flex flex-col gap-4 rounded-[24px] border border-white/[0.13] bg-[#0D1017] p-6 md:p-8">
          <h3 className="display uppercase text-[18px] md:text-[20px] font-bold leading-[1.3] text-[#F9F9F9]">
            Alternative: 5-day Shenzhen visa on arrival
          </h3>
          <div className="mt-1.5 grid gap-5 md:grid-cols-3 md:gap-9">
            {VISA_ON_ARRIVAL.map(([heading, text]) => (
              <div key={heading}>
                <h4 className="mb-1.5 text-[15px] font-bold text-[#86DFF7]">{heading}</h4>
                <p className="text-[15px] leading-[1.6] text-white/75">{text}</p>
              </div>
            ))}
          </div>
          <p className="mt-1.5 border-t border-white/[0.13] pt-[18px] text-[15px] leading-[1.6] text-white/75">
            The rules change often and not every passport qualifies, so check with the port visa office before you
            book. More detail:{' '}
            <Out href="https://www.chinadiscovery.com/shenzhen-tours/shenzhen-visa-on-arrival.html" blue>
              China Discovery guide
            </Out>
            ,{' '}
            <Out
              href="https://www.reddit.com/r/shenzhen/comments/1ptwzwe/shenzhen_5day_visa_on_arrival_tips_and_tricks/"
              blue
            >
              Reddit tips thread
            </Out>
            .
          </p>
        </div>

        {/* Below the card: two callouts */}
        <div className="mt-10 md:mt-14 grid gap-8 md:gap-12 md:grid-cols-2">
          <div
            className="flex flex-col md:flex-row md:items-center gap-3 md:gap-12 self-stretch"
            style={{
              paddingLeft: 24,
              borderLeft: '2px solid #EB3030',
            }}
          >
            <div
              className="display uppercase shrink-0"
              style={{
                color: '#F9F9F9',
                fontFamily: 'Unbounded, var(--font-unbounded), system-ui, sans-serif',
                fontSize: 14,
                fontWeight: 500,
                lineHeight: '160%',
              }}
            >
              Not on the list?
            </div>
            <div className="flex flex-col gap-3">
              <p
                style={{
                  color: '#F9F9F9',
                  opacity: 0.8,
                  fontFamily: 'General Sans, system-ui, sans-serif',
                  fontSize: 14,
                  fontWeight: 500,
                  lineHeight: '160%',
                }}
              >
                You will need to apply for a visa. We recommend a{' '}
                <strong style={{ color: '#F9F9F9', fontWeight: 600 }}>Business Visa (M)</strong>, or
                a <strong style={{ color: '#F9F9F9', fontWeight: 600 }}>Tourist Visa (L)</strong> if
                you plan to travel before or after the conference. Apply 1 to 2 months before your
                trip. Consult your local travel agency or government websites for details.
              </p>
            </div>
          </div>

          <div
            className="flex flex-col md:flex-row md:items-center gap-3 md:gap-12 self-stretch"
            style={{
              paddingLeft: 24,
              borderLeft: '2px solid #EB3030',
            }}
          >
            <div
              className="display uppercase shrink-0"
              style={{
                color: '#F9F9F9',
                fontFamily: 'Unbounded, var(--font-unbounded), system-ui, sans-serif',
                fontSize: 14,
                fontWeight: 500,
                lineHeight: '160%',
              }}
            >
              Need an invitation letter?
            </div>
            <div className="flex flex-col gap-4 items-start">
              <p
                style={{
                  color: '#F9F9F9',
                  opacity: 0.8,
                  fontFamily: 'General Sans, system-ui, sans-serif',
                  fontSize: 14,
                  fontWeight: 500,
                  lineHeight: '160%',
                }}
              >
                We issue business invitation letters for visa applications that require one.
                3 business days turnaround.
              </p>
              <Link
                href="/#contact"
                className="btn-outline-white display flex w-full md:w-auto md:inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-[12px] font-bold tracking-[0.18em] uppercase"
              >
                Request Letter
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────── FLIGHTS ─────────────────────────────────── */

function AirportCard({
  img,
  alt,
  position,
  heading,
  body,
  legLabel,
  legBody,
  badge,
}: {
  img: string;
  alt: string;
  position: string;
  heading: string;
  body: string;
  legLabel: string;
  legBody: string;
  badge?: string;
}) {
  return (
    <div className="rounded-[32px] border border-white/10 bg-[#03060d] p-6 md:p-7">
      <div className="relative w-full aspect-[16/10] overflow-hidden rounded-[16px]">
        <Image
          src={img}
          alt={alt}
          fill
          className="object-cover saturate-[0.92] brightness-[0.92]"
          style={{ objectPosition: position }}
          sizes="(min-width: 768px) 33vw, 100vw"
        />
        {badge ? (
          <span
            className="absolute top-3 left-3 rounded-full bg-[#03060d]/[0.78] px-3.5 py-1.5 text-[13px] font-semibold leading-[1.5] text-[#F9F9F9]"
          >
            {badge}
          </span>
        ) : null}
      </div>
      <h3
        className="display uppercase mt-6 md:mt-7 text-[18px] leading-[140%] lg:min-h-[76px]"
        style={{
          color: '#F9F9F9',
          fontWeight: 700,
        }}
      >
        {heading}
      </h3>
      <p
        className="mt-4 text-[14px] md:text-[16px] leading-[170%] md:leading-[180%]"
        style={{
          color: '#F9F9F9',
          opacity: 0.7,
          fontFamily: 'General Sans, system-ui, sans-serif',
          fontWeight: 400,
          // MOBILE_BODY_16
        }}
      >
        {body}
      </p>

      <div
        className="mt-6 flex flex-col items-start self-stretch"
        style={{
          paddingLeft: 16,
          gap: 4,
          borderLeft: '2px solid #EB3030',
        }}
      >
        <div
          className="display uppercase"
          style={{
            color: '#F9F9F9',
            fontSize: 14,
            fontWeight: 500,
            lineHeight: '160%',
          }}
        >
          {legLabel}
        </div>
        <p
          style={{
            color: '#F9F9F9',
            opacity: 0.8,
            fontFamily: 'General Sans, system-ui, sans-serif',
            fontSize: 14,
            fontWeight: 500,
            lineHeight: '160%',
          }}
        >
          {legBody}
        </p>
      </div>
    </div>
  );
}

function Flights() {
  return (
    <section id="flights" className="bg-[#03060d]">
      <div className="container pb-16 md:pb-24">
        <div
          className="uppercase text-[12px] md:text-[14px] tracking-[0.6px] md:tracking-[0.7px] mb-4"
          style={{
            color: '#EB3030',
            fontFamily: 'General Sans, system-ui, sans-serif',
            fontWeight: 700,
            lineHeight: '150%',
          }}
        >
          Flights
        </div>
        <h2
          className="display uppercase text-[28px] md:text-[36px] leading-[120%] md:leading-[40px]"
          style={{
            color: '#F9F9F9',
            fontWeight: 700,
          }}
        >
          Three Airports, Pick the Best Rate
        </h2>
        <p
          className="mt-4 max-w-[820px]"
          style={{
            color: '#F9F9F9',
            opacity: 0.6,
            fontFamily: 'General Sans, system-ui, sans-serif',
            fontSize: 16,
            fontWeight: 500,
            lineHeight: '150%',
          }}
        >
          You can reach the venue from three major airports. Compare all three to find the best fare.
        </p>

        <div className="mt-10 md:mt-14 grid gap-6 md:gap-8 md:grid-cols-3">
          <AirportCard
            img="/assets/visit/airport-szx.webp"
            alt="Plane and control tower at Shenzhen Bao'an International Airport"
            position="50% 78%"
            heading="Shenzhen Bao'an International Airport (SZX)"
            badge="Most convenient option"
            body="Shenzhen's main airport features direct flights from major global hubs. Ideal for the quickest commute directly to the venue."
            legLabel="To St. Regis Shenzhen:"
            legBody="40 minutes by taxi, or 50 minutes via Metro Line 11."
          />
          <AirportCard
            img="/assets/visit/airport-hkg.webp"
            alt="Planes parked at Hong Kong International Airport"
            position="50% 70%"
            heading="Hong Kong International Airport (HKG)"
            badge="Good for Europe and America"
            body="A major international hub. Take the Airport Express into the city, then a 15-minute high-speed train from West Kowloon to Futian."
            legLabel="To St. Regis Shenzhen:"
            legBody="1.5 hours total (via high-speed train, ferry, or business van)."
          />
          <AirportCard
            img="/assets/visit/airport-can.webp"
            alt="Planes at the terminal of Guangzhou Baiyun International Airport"
            position="60% 70%"
            heading="Guangzhou Baiyun International Airport (CAN)"
            badge="Great backup for flight deals"
            body="A massive aviation hub often featuring the most competitive fares. Slightly further out, but easily accessible via transit."
            legLabel="To St. Regis Shenzhen:"
            legBody="2 hours total (via high-speed rail, plus a taxi or DiDi)."
          />
        </div>
      </div>
    </section>
  );
}

/* ─────────────────── PAYMENTS, INTERNET AND LANGUAGE ─────────────────────── */

const H3 = 'display uppercase text-[18px] md:text-[20px] font-bold text-[#F9F9F9]';

const PAYMENT_CARDS: { name: string; icon: React.ReactNode; text: React.ReactNode }[] = [
  {
    name: 'Alipay',
    icon: (
      <span className="grid h-8 w-8 place-items-center rounded-md bg-[#1677FF] text-[18px] leading-none text-white">支</span>
    ),
    text: (
      <>
        The easiest one for visitors. Takes major international cards.{' '}
        <Out href="https://play.google.com/store/apps/details?id=com.eg.android.AlipayGphone&hl=en_US">Google Play</Out>,{' '}
        <Out href="https://apps.apple.com/us/app/alipay-simplify-your-life/id333206289">App Store</Out>,{' '}
        <Out href="https://youtu.be/dleZ1EaHgog?si=WqUn7O0SvYJ3jQli&t=70">tutorial</Out>.
      </>
    ),
  },
  {
    name: 'WeChat Pay',
    icon: (
      <span className="grid h-8 w-8 place-items-center rounded-full bg-[#07C160] text-[16px] leading-none text-white">💬</span>
    ),
    text: (
      <>
        Built into China&apos;s main messaging app. Takes international cards.{' '}
        <Out href="https://www.wechat.com/en">Download</Out>,{' '}
        <Out href="https://youtu.be/9zK4ZElfstc?si=4OjO8up9o63QHjjT&t=47">tutorial</Out>.
      </>
    ),
  },
  {
    name: 'Credit cards',
    icon: (
      <span className="grid h-8 w-8 place-items-center rounded-lg bg-white/10 text-white">
        <CreditCard className="h-[18px] w-[18px]" />
      </span>
    ),
    text: 'Fine at major hotels, such as The St. Regis, and upscale malls. Rarely accepted in taxis or small restaurants.',
  },
  {
    name: 'ATMs',
    icon: (
      <span className="grid h-8 w-8 place-items-center rounded-lg bg-white/10 text-white">
        <Banknote className="h-[18px] w-[18px]" />
      </span>
    ),
    text: 'At airports and major banks. Most home cards work. Keep about ¥500 in cash for emergencies.',
  },
];

const INTERNET: [string, string][] = [
  [
    'WeChat',
    'Set it up before you fly, with your own phone number. People here use it to message and to pay.',
  ],
  [
    'Mobile data',
    "Get a travel eSIM, about $20 for 7 days (for example Airalo), or use roaming from your home carrier. Some Western apps don't open on local networks.",
  ],
];

const LANGUAGE: [string, string][] = [
  ['At the venue', 'Main-stage talks are in English, with Mandarin interpretation on Days 3 and 4.'],
  ['Around town', "Hotel staff speak English. Taxi drivers and small restaurants usually don't."],
  [
    'Translation apps',
    'Apple Translate works offline once you download Chinese. Baidu Translate and DeepL also work.',
  ],
];

function InfoRows({ id, heading, rows }: { id: string; heading: string; rows: [string, string][] }) {
  return (
    <div id={id} className="scroll-mt-24">
      <h3 className={`${H3} mb-4`}>{heading}</h3>
      <dl>
        {rows.map(([name, text]) => (
          <div key={name} className="grid gap-1 border-t border-white/[0.13] py-3.5 sm:grid-cols-[128px_1fr] sm:gap-[18px]">
            <dt className="text-[15px] font-bold leading-[1.6] text-[#F9F9F9]">{name}</dt>
            <dd className="text-[15px] leading-[1.6] text-white/75">{text}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function PaymentsInternetLanguage() {
  return (
    <section id="payments" className="bg-[#03060d] scroll-mt-16">
      <div className="container pb-16 pt-5 md:pb-[70px]">
        <p className={`${KICKER} mb-3`}>Before you fly</p>
        <h2 className={`${H2} md:!font-bold`}>Payments, internet and language</h2>
        <h3 className={`${H3} mt-9`}>Payments</h3>
        <p className="mt-2.5 mb-5 text-[16px] leading-[1.6] text-white/75">
          China runs on two payment apps. Set up at least one before you fly. The currency is the Chinese yuan (CNY).
        </p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PAYMENT_CARDS.map((c) => (
            <div key={c.name} className="payment-card rounded-[20px] border bg-[#0D1017] p-[22px] transition-colors duration-200">
              <h4 className="flex items-center gap-3 text-[18px] font-bold text-[#F9F9F9]">
                <span aria-hidden="true">{c.icon}</span>
                {c.name}
              </h4>
              <p className="mt-3 text-[15px] leading-[1.6] text-white/75">{c.text}</p>
            </div>
          ))}
        </div>
        <div className="mt-[52px] grid gap-12 md:grid-cols-2 md:gap-16">
          <InfoRows id="connection" heading="Internet" rows={INTERNET} />
          <InfoRows id="language" heading="Language" rows={LANGUAGE} />
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────── NEIGHBORHOODS ────────────────────────────── */

const DISTRICTS = [
  {
    name: 'Nanshan',
    img: '/assets/visit/nanshan.webp',
    alt: 'Nanshan skyline and Shenzhen Bay at sunset',
    position: '50% 60%',
    body: "Shenzhen's tech hub and Silicon Valley. Features Tencent HQ, DJI flagship store, sleek sky bars, and the Shenzhen Bay promenade. Ideal for networking with a tech-centric crowd.",
  },
  {
    name: 'Futian',
    img: '/assets/visit/futian.webp',
    alt: 'Ping An Finance Centre and the Futian skyline at sunset',
    position: '50% 30%',
    body: "The city's modern financial center. Central, highly walkable, and hyper-connected by the metro. Perfect for business meetings, international dining, and premium shopping.",
  },
  {
    name: 'Luohu',
    img: '/assets/visit/luohu.webp',
    alt: 'Luohu skyline with mountains behind it',
    position: '50% 60%',
    body: 'The historical core and home to our main conference venue, The St. Regis Shenzhen. Explore the bustling Dongmen shopping street, hunt for bargains, or cross into Hong Kong.',
  },
  {
    name: 'Yantian',
    img: '/assets/visit/yantian.webp',
    alt: 'MGM Shenzhen on the coast in Yantian at dusk',
    position: '50% 50%',
    body: "A scenic 40-minute drive from the city center. Famous for lush trails and beaches. This coastal escape is where you'll find our VIP Networking venue, the MGM Shenzhen.",
  },
];

function DistrictCard({ name, img, alt, position, body }: (typeof DISTRICTS)[number]) {
  return (
    <div className="payment-card rounded-[32px] border border-white/10 bg-[#03060d] p-6 md:p-7 transition-colors duration-200 h-full flex flex-col">
      <div className="relative w-full aspect-[16/10] overflow-hidden rounded-[16px]">
        <Image
          src={img}
          alt={alt}
          fill
          className="object-cover"
          style={{ objectPosition: position }}
          sizes="(min-width: 768px) 50vw, 100vw"
        />
      </div>
      <h3
        className="display uppercase mt-6 md:mt-7 text-[18px] md:text-[20px] leading-[140%] md:leading-[160%]"
        style={{
          color: '#F9F9F9',
          fontWeight: 700,
        }}
      >
        {name}
      </h3>
      <p
        className="mt-4 text-[14px] md:text-[16px] leading-[22px] md:leading-[24px]"
        style={{
          color: '#F9F9F9',
          opacity: 0.7,
          fontFamily: 'General Sans, system-ui, sans-serif',
          fontWeight: 400,
        }}
      >
        {body}
      </p>
    </div>
  );
}

function Neighborhoods() {
  return (
    <section id="neighborhoods" className="bg-[#03060d]">
      <div className="container pb-16 md:pb-24">
        <div
          className="uppercase text-[12px] md:text-[14px] tracking-[0.6px] md:tracking-[0.7px] mb-4"
          style={{
            color: '#EB3030',
            fontFamily: 'General Sans, system-ui, sans-serif',
            fontWeight: 700,
            lineHeight: '150%',
          }}
        >
          Neighborhoods
        </div>
        <h2
          className="display uppercase text-[28px] md:text-[36px] leading-[120%] md:leading-[40px]"
          style={{
            color: '#F9F9F9',
            fontWeight: 700,
          }}
        >
          Four main districts. Each a different city.
        </h2>

        <div className="mt-10 md:mt-14 grid gap-6 md:gap-8 md:grid-cols-2 auto-rows-fr">
          {DISTRICTS.map((d) => (
            <DistrictCard key={d.name} {...d} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────────── FOOD ─────────────────────────────────── */

const MEALS = [
  {
    name: 'Cantonese Dim Sum (广式早茶)',
    img: '/assets/food-dimsum.webp',
    body: `The Guangdong classic. Shenzhen is in Guangdong province, making it a holy ground for traditional "morning tea." Sit at a big round table and order mountains of shrimp dumplings (har gow) and BBQ pork buns. You'll order exactly how the locals do: by scanning a QR code on your table via WeChat.`,
    whereLabel: 'Where to eat it:',
    where: 'Fanlou (蘩楼) or Diandude (点都德) for a bustling, ornate teahouse atmosphere and incredible food.',
  },
  {
    name: 'Coconut Chicken Hot Pot (椰子鸡)',
    img: '/assets/food-coconut-chicken.webp',
    body: `The dish that defines modern Shenzhen. Invented right here in the city, the broth is made entirely from fresh, sweet coconut water. You boil tender chicken and bamboo fungus in the clear broth, then dip the meat in a mix of soy sauce, crushed sand ginger, fresh chili, and calamansi lime. It is light, sweet, and incredibly popular.`,
    whereLabel: 'Where to eat it:',
    where: 'Runyuan Siji (润园四季) or Siji Yelin (四季椰林) are the legendary local chains.',
  },
  {
    name: 'Chaoshan Beef Hot Pot (潮汕牛肉火锅)',
    img: '/assets/food-chaoshan-beef.webp',
    body: `The ultimate meat-lover's dinner. Shenzhen has a massive population from the nearby Chaoshan region, and they brought their legendary beef hot pot with them. The focus here is entirely on the meat: freshly butchered, never frozen, and sliced incredibly thin. You dip the cuts into a clear, savory broth for exactly 8 to 12 seconds, then coat them in rich shacha (barbecue/satay) sauce.`,
    whereLabel: 'Where to eat it:',
    where: 'Baheli Haiji (八合里海记) is the undisputed king of Chaoshan hot pot in Shenzhen.',
  },
  {
    name: 'Sichuan Spicy & Sour Fish (酸菜鱼)',
    img: '/assets/food-sichuan-fish.webp',
    body: `The spicy, addictive crowd favorite. This Sichuan dish has taken Shenzhen by storm. It features a massive bowl of incredibly tender, bone-free fish slices swimming in a rich broth made from pickled mustard greens (suancai), dried chilies, and numbing Sichuan peppercorns. It is sour, spicy, and fiercely appetizing.`,
    whereLabel: 'Where to eat it:',
    where: 'Tai Er (太二) is famous city-wide for this exact dish (and for their strict "no tables larger than four people" rule to keep the dining experience fast and focused).',
  },
  {
    name: 'Modern Tea & Bakeries (新式茶饮与烘焙)',
    img: '/assets/food-tea-bakeries.webp',
    body: `The fuel of China's tech capital. Shenzhen is the epicenter of China's modern dessert and tea boom. You will see young professionals constantly holding elaborate aesthetic drinks or queuing up for freshly baked pastries.`,
    whereLabel: 'What to try:',
    where: `Grab a "Meat Floss Small Cake" (肉松小贝) from Bao Shi Fu (鲍师傅), a savory-sweet sponge cake coated in mayo and pork floss. For drinks, skip the basic bubble tea and try A Ma Handmake (阿嬷手作) for rich mochi drinks, or tea'stone for stunning, high-end traditional Chinese teas served with modern flair.`,
  },
];

function Food() {
  const [active, setActive] = useState(0);
  const meal = MEALS[active];
  const touchX = useRef<number | null>(null);

  const go = (dir: 1 | -1) => setActive((a) => (a + dir + MEALS.length) % MEALS.length);

  const onTouchStart = (e: React.TouchEvent) => {
    touchX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchX.current == null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
    touchX.current = null;
  };

  return (
    <section id="food" className="bg-[#03060d]">
      <div className="container pb-16 md:pb-24">
        <div
          className="uppercase text-[12px] md:text-[14px] tracking-[0.6px] md:tracking-[0.7px] mb-4"
          style={{
            color: '#EB3030',
            fontFamily: 'General Sans, system-ui, sans-serif',
            fontWeight: 700,
            lineHeight: '150%',
          }}
        >
          Food
        </div>
        <h2
          className="display uppercase text-[28px] md:text-[36px] leading-[120%] md:leading-[40px]"
          style={{
            color: '#F9F9F9',
            fontWeight: 700,
          }}
        >
          What Everyone is Actually Eating in Shenzhen
        </h2>
        <p
          className="mt-4 max-w-[820px] text-[14px] md:text-[16px] leading-[170%] md:leading-[180%]"
          style={{
            color: '#F9F9F9',
            opacity: 0.8,
            fontFamily: 'General Sans, system-ui, sans-serif',
            fontWeight: 400,
          }}
        >
          As a melting pot, Shenzhen gathers the absolute best flavors from across China. From
          Cantonese morning tea to fiery Sichuan dishes, here is what to eat and where to find it.
        </p>

        <div
          className="mt-10 md:mt-14 rounded-[32px] border border-white/10 bg-[#03060d] p-6 md:p-10"
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <div className="grid gap-6 md:gap-12 md:grid-cols-2 items-center">
            {/* Image */}
            <div className="relative w-full aspect-[4/3] md:aspect-square overflow-hidden rounded-[16px] bg-white/5">
              <Image
                key={meal.img}
                src={meal.img}
                alt={meal.name}
                fill
                className="object-cover animate-[fadeIn_0.4s_ease]"
                sizes="(min-width: 768px) 50vw, 100vw"
              />
            </div>

            {/* Content */}
            <div className="flex flex-col">
              <span
                className="display"
                style={{
                  color: '#5DAEDB',
                  fontFamily: 'General Sans, system-ui, sans-serif',
                  fontSize: 14,
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                }}
              >
                {String(active + 1).padStart(2, '0')} / {String(MEALS.length).padStart(2, '0')}
              </span>
              <h3
                className="display uppercase mt-3 text-[22px] md:text-[28px] leading-[120%]"
                style={{ color: '#F9F9F9', fontWeight: 700, letterSpacing: '0.02em' }}
              >
                {meal.name}
              </h3>
              <p
                className="mt-5 text-[15px] md:text-[16px] leading-[175%]"
                style={{
                  color: '#F9F9F9',
                  opacity: 0.75,
                  fontFamily: 'General Sans, system-ui, sans-serif',
                  fontWeight: 400,
                }}
              >
                {meal.body}
              </p>
              <p
                className="mt-4 text-[15px] md:text-[16px] leading-[160%]"
                style={{
                  color: '#F9F9F9',
                  opacity: 0.75,
                  fontFamily: 'General Sans, system-ui, sans-serif',
                  fontWeight: 400,
                }}
              >
                <strong style={{ color: '#5DAEDB', fontWeight: 600 }}>{meal.whereLabel}</strong>{' '}
                {meal.where}
              </p>

              {/* Controls */}
              <div className="mt-8 flex items-center gap-5">
                <button
                  type="button"
                  aria-label="Previous dish"
                  onClick={() => go(-1)}
                  className="grid place-items-center shrink-0 hover:bg-white/5 transition-colors"
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: 9999,
                    border: '1px solid rgba(249, 249, 249, 0.20)',
                    background: 'transparent',
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/figma-assets/arrow-left.svg" alt="" className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  aria-label="Next dish"
                  onClick={() => go(1)}
                  className="grid place-items-center shrink-0 hover:bg-white/5 transition-colors"
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: 9999,
                    border: '1px solid rgba(249, 249, 249, 0.20)',
                    background: 'transparent',
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/figma-assets/arrow-right.svg" alt="" className="w-5 h-5" />
                </button>

                {/* Dots */}
                <div className="flex items-center gap-2 ml-1">
                  {MEALS.map((m, i) => (
                    <button
                      key={m.name}
                      type="button"
                      aria-label={`Go to ${m.name}`}
                      onClick={() => setActive(i)}
                      className="transition-all"
                      style={{
                        height: 8,
                        width: i === active ? 24 : 8,
                        borderRadius: 9999,
                        background: i === active ? '#118BAC' : 'rgba(249, 249, 249, 0.25)',
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ──────────────────────── NATURE & SIDE TRIPS ────────────────────────────── */

const SIDE_TRIPS = [
  {
    name: 'Dapeng Peninsula (大鹏半岛)',
    img: '/assets/trip-dapeng.webp',
    body: `Beautifully rugged sea cliffs and white-sand beaches, known as Shenzhen's "Cape of Good Hope".`,
    getting: '50-minute drive.',
  },
  {
    name: 'Wutong Mountain (梧桐山)',
    img: '/assets/trip-wutong.webp',
    body: "The city's tallest peak offers a challenging half-day hike with panoramic views of Shenzhen Bay and Hong Kong.",
    getting: '25-minute drive.',
  },
  {
    name: 'Nantou Ancient City (南头古城)',
    img: '/assets/trip-nantou.webp',
    body: 'Walk through Ming Dynasty gates into old alleys, on a site with 1,700 years of history, now filled with trendy cafés and boutiques.',
    getting: '40-minute drive or Metro Line 12.',
  },
  {
    name: 'Fairy Lake Botanical Garden (仙湖植物园)',
    img: '/assets/trip-fairy-lake.webp',
    body: 'A misty lake sanctuary featuring bonsai gardens, a petrified forest, and the magnificent Hongfa Temple.',
    getting: '15-minute taxi or Metro Line 2.',
  },
  {
    name: 'Dafen Oil Painting Village (大芬油画村)',
    img: '/assets/trip-dafen.webp',
    body: 'Formerly a replica art factory, now a quirky labyrinth of original studios, galleries, and coffee shops.',
    getting: '20-minute drive or short metro ride.',
  },
];

function SideTripCard({
  name,
  img,
  body,
  getting,
}: {
  name: string;
  img: string;
  body: string;
  getting: string;
}) {
  return (
    <div
      className="payment-card snap-start shrink-0 flex flex-col items-start"
      style={{
        width: 320,
        padding: 24,
        gap: 32,
        borderRadius: 24,
        border: '1px solid rgba(249, 249, 249, 0.15)',
      }}
    >
      <div
        className="relative self-stretch overflow-hidden"
        style={{
          height: 240,
          borderRadius: 16,
          background: '#d3d3d3',
        }}
      >
        <Image
          src={img}
          alt={name}
          fill
          className="object-cover object-center"
          sizes="320px"
        />
      </div>
      <h3
        className="display uppercase text-[18px] md:text-[20px] leading-[140%] md:leading-[160%]"
        style={{
          color: '#F9F9F9',
          fontWeight: 700,
        }}
      >
        {name}
      </h3>
      <div className="flex flex-col gap-3">
        <p
          className="text-[14px] md:text-[16px] leading-[170%] md:leading-[180%]"
          style={{
            color: '#F9F9F9',
            opacity: 0.7,
            fontFamily: 'General Sans, system-ui, sans-serif',
            fontWeight: 400,
          }}
        >
          {body}
        </p>
        <p
          className="text-[14px] md:text-[16px] leading-[150%] md:leading-[160%]"
          style={{
            color: '#F9F9F9',
            opacity: 0.7,
            fontFamily: 'General Sans, system-ui, sans-serif',
            fontWeight: 400,
          }}
        >
          <strong style={{ color: '#5DAEDB', fontWeight: 600 }}>Getting there:</strong> {getting}
        </p>
      </div>
    </div>
  );
}

function NatureSideTrips() {
  const trackRef = useRef<HTMLDivElement | null>(null);

  const scrollByCard = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const first = el.querySelector<HTMLElement>('[data-carousel-item]');
    const cardWidth = first ? first.getBoundingClientRect().width : 320;
    const gap = 24;
    el.scrollBy({ left: dir * (cardWidth + gap), behavior: 'smooth' });
  };

  return (
    <section id="nature" className="bg-[#03060d]">
      <span id="side-trips" className="block -mt-24 pt-24" aria-hidden />
      <div className="container pb-16 md:pb-24">
        <div>
          <div
            className="uppercase text-[12px] md:text-[14px] tracking-[0.6px] md:tracking-[0.7px] mb-4"
            style={{
              color: '#EB3030',
              fontFamily: 'General Sans, system-ui, sans-serif',
              fontWeight: 700,
              lineHeight: '150%',
            }}
          >
            Nature &amp; Side Trips
          </div>
          <h2
            className="display uppercase text-[28px] md:text-[36px] leading-[120%] md:leading-[40px]"
            style={{
              color: '#F9F9F9',
              fontWeight: 700,
            }}
          >
            Beyond the city
          </h2>
          <p
            className="mt-4 max-w-[680px] text-[14px] md:text-[16px] leading-[170%] md:leading-[180%]"
            style={{
              color: '#F9F9F9',
              opacity: 0.8,
              fontFamily: 'General Sans, system-ui, sans-serif',
              fontWeight: 400,
            }}
          >
            Discover natural escapes and historic cultural hubs just outside the urban center.
          </p>
        </div>

        <div
          ref={trackRef}
          className="mt-10 md:mt-14 flex gap-6 overflow-x-auto snap-x snap-mandatory pb-2 -mx-4 px-4 no-scrollbar"
          style={{ scrollPaddingLeft: '1rem' }}
        >
          {SIDE_TRIPS.map((t) => (
            <div key={t.name} data-carousel-item>
              <SideTripCard {...t} />
            </div>
          ))}
        </div>

        <div className="mt-8 flex items-center gap-4">
          <button
            type="button"
            aria-label="Previous"
            onClick={() => scrollByCard(-1)}
            className="grid place-items-center hover:bg-white/5 transition-colors"
            style={{
              width: 64,
              height: 64,
              borderRadius: 9999,
              border: '1px solid rgba(249, 249, 249, 0.20)',
              background: 'transparent',
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/figma-assets/arrow-left.svg" alt="" className="w-6 h-6" />
          </button>
          <button
            type="button"
            aria-label="Next"
            onClick={() => scrollByCard(1)}
            className="grid place-items-center hover:bg-white/5 transition-colors"
            style={{
              width: 64,
              height: 64,
              borderRadius: 9999,
              border: '1px solid rgba(249, 249, 249, 0.20)',
              background: 'transparent',
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/figma-assets/arrow-right.svg" alt="" className="w-6 h-6" />
          </button>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── PACKING AND WEATHER ──────────────────────────── */

const BRING = [
  'Light layers, as indoor A/C is strong',
  'A compact umbrella',
  'Comfortable walking shoes',
  'A power adapter (220V, Type A, C or I)',
];

const LEAVE_AT_HOME = ['Heavy jackets', 'Extra dress shoes. Tech casual works everywhere, even at VIP night.'];

function PackList({ heading, items }: { heading: string; items: string[] }) {
  return (
    <div>
      <h3 className="mb-2.5 text-[17px] font-bold text-[#F9F9F9]">{heading}</h3>
      <ul>
        {items.map((item) => (
          <li key={item} className="py-[5px] text-[15px] leading-[1.6] text-white/75">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function PackingWeather() {
  return (
    <section id="packing" className="bg-[#03060d] scroll-mt-16">
      <div className="container pb-16 pt-5 md:pb-[70px]">
        <p className={`${KICKER} mb-3`}>Packing and weather</p>
        <h2 className={`${H2} md:!font-bold`}>Late September in Shenzhen</h2>
        <div className="mt-7 grid gap-9 border-t border-white/[0.13] pt-7 md:grid-cols-[1.25fr_1fr_1fr] md:gap-10 lg:gap-14">
          <div>
            <p className="text-[16px] leading-[1.6] text-white/75">Late summer: hot and humid.</p>
            <dl className="my-4 flex flex-wrap gap-x-10 gap-y-4">
              {[
                ['Daytime', '28–33°C'],
                ['Evening', '24–28°C'],
              ].map(([when, temp]) => (
                <div key={when} className="flex flex-col-reverse gap-1">
                  <dt className="text-[14px] text-white/60">{when}</dt>
                  <dd className="display text-[24px] font-semibold text-[#F9F9F9]">{temp}</dd>
                </div>
              ))}
            </dl>
            <p className="text-[15px] leading-[1.6] text-white/75">
              Short showers are common. September is still typhoon season, so check the forecast a few days before you fly.
            </p>
          </div>
          <PackList heading="Bring" items={BRING} />
          <PackList heading="Leave at home" items={LEAVE_AT_HOME} />
        </div>
      </div>
    </section>
  );
}

/* ──────────────────────────── COMBINE YOUR TRIP ──────────────────────────── */

const NEARBY_EVENTS: { when: string; name: string; note?: string; where: string; ours?: boolean }[] = [
  { when: 'September 9–10', name: 'brightonSEO San Diego', where: 'San Diego, United States' },
  { when: 'September 10–12', name: 'SaaS SEO Alliance', where: 'Dubai, United Arab Emirates' },
  { when: 'September 19–24', name: 'Shenzhen SEO Conference', where: 'Shenzhen, China', ours: true },
  {
    when: 'September 28 – October 1',
    name: 'Search SEOul',
    note: 'Four days after ours. Main conference September 30 – October 1.',
    where: 'Seoul, South Korea',
  },
];

function CombineYourTrip() {
  return (
    <section id="combine" className="bg-[#03060d] scroll-mt-16">
      <div className="container pb-16 pt-5 md:pb-[70px]">
        <h2 className={`${H2} md:!font-bold`}>Combine your trip</h2>
        <p className="mt-3.5 text-[16px] leading-[1.6] text-white/75">
          Other SEO events around the same time in 2027. Check each event&apos;s own site before you book.
        </p>
        <ul className="mt-7 overflow-hidden rounded-[20px] border border-white/[0.13] bg-[#0D1017]">
          {NEARBY_EVENTS.map((e) => (
            <li
              key={e.name}
              className="grid gap-1.5 border-b border-white/[0.13] px-5 py-5 last:border-b-0 md:grid-cols-[230px_1fr_230px] md:items-center md:gap-6 md:px-[26px]"
              style={
                e.ours
                  ? { background: 'linear-gradient(90deg, rgba(17,139,172,.38), rgba(235,48,48,.30))' }
                  : undefined
              }
            >
              <div className={`text-[16px] md:text-[17px] font-bold ${e.ours ? 'text-white' : 'text-[#86DFF7]'}`}>{e.when}</div>
              <div className="text-[18px] font-bold text-[#F9F9F9]">
                {e.name}
                {e.note && <span className="mt-[3px] block text-[14px] font-normal text-white/65">{e.note}</span>}
              </div>
              <div className="text-[16px] text-white/75">{e.where}</div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ─────────────────────────────── FINAL CTA ───────────────────────────────── */

function FinalCta() {
  return (
    <section className="bg-[#03060d]">
      <div className="container pb-16 md:pb-24">
        <div
          className="rounded-[28px] px-6 py-16 md:py-24 text-left"
          style={{
            background:
              'linear-gradient(180deg, #0d3a4d 0%, #06222d 60%, #03161e 100%)',
          }}
        >
          <h2
            className="display uppercase max-w-[1000px]"
            style={{
              color: '#F9F9F9',
              textAlign: 'left',
              fontSize: 28,
              fontWeight: 500,
              lineHeight: '140%',
            }}
          >
            Questions we haven&apos;t answered?
          </h2>
          <p
            className="mt-5 max-w-[640px] text-left"
            style={{
              color: '#F9F9F9',
              fontFamily: 'General Sans, system-ui, sans-serif',
              fontSize: 18,
              fontWeight: 500,
              lineHeight: '160%',
            }}
          >
            Use the contact form. We read everything and reply within 48 hours.
          </p>
          <Link
            href="/#contact"
            className="display gradient-cta mt-8 flex w-full md:w-auto md:inline-flex items-center justify-center gap-3 px-7 py-4 rounded-full text-[13px] font-bold tracking-[0.18em] uppercase text-white"
          >
            Contact Us
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ──────────────────────────────── PAGE ───────────────────────────────────── */

export default function VisitShenzhenPage() {
  return (
    <main className="home5-root">
      <Nav linkBase="/" current="VISIT SHENZHEN" />
      <Hero />
      <TableOfContents />
      <Visa />
      <Flights />
      <PaymentsInternetLanguage />
      <Neighborhoods />
      <Food />
      <NatureSideTrips />
      <PackingWeather />
      <CombineYourTrip />
      <FinalCta />
      <Footer linkBase="/" />
      <BackToTop />
    </main>
  );
}
