'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

import { EVENT, SPONSOR_ADD_ONS, SPONSOR_COMPARISON, SPONSOR_PACKAGES, usd } from '@/lib/event-2027';
import {
  CtaButton,
  QuoteGrid,
  SectionHead,
  SponsorCards2027,
  TIER_COLOR,
  Testimonials2026Video,
  useEarlyBird,
} from './blocks';
import { SPONSOR_QUOTES } from './quotes';
import { PhotoFigure, type Photo } from './sections';
import { ArrowUpRight, BackToTop, Footer, Nav } from './shared';

const REASONS = [
  {
    n: '01',
    title: 'First-Mover Advantage.',
    body:
      "The largest international SEO event in China. No competing event puts Western tools and agencies in front of Chinese in-house teams at this scale.",
  },
  {
    n: '02',
    title: 'Both Sides of the Market.',
    body:
      'In 2026, 481 participants came from 49 countries, and 51% were Chinese. Brands going global, international agencies and tool buyers, all in the same venue.',
  },
  {
    n: '03',
    title: 'Decision Makers, Not Interns.',
    body:
      'From in-house marketing leads and agency founders to independent SEO consultants, our attendees represent the top tier of both Eastern and Western markets.',
  },
  {
    n: '04',
    title: 'A Brand-Safe Signal.',
    body:
      'Chinese SEO teams use sponsor logos as a shortlist. Being on this stage is a pre-qualification step for procurement.',
  },
];

const GOOD_FIT: [string, string][] = [
  ['Software and platforms', 'SEO, AI visibility, martech and link-building tools'],
  ['SEO agencies', 'Agencies serving Chinese or international markets'],
  ['Technical infrastructure', 'Domain registrars, web hosting and technical SEO'],
  ['Cross-border services', 'Legal, compliance and market-entry partners'],
];

const TIER_OPTIONS = ['Platinum', 'Gold', 'Silver', 'Bronze', 'Add-on', 'Not Sure Yet'];

/* ───────────────────────────────── ICONS ──────────────────────────────────── */

function MailIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
        d="M3 6h18v12H3V6Zm0 0 9 7 9-7"
      />
    </svg>
  );
}

/* ──────────────────────────────────── HERO ────────────────────────────────── */

function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden bg-[#03060d]">
      <div className="absolute inset-0 -z-10">
        <div className="absolute right-0 top-0 h-[320px] w-full md:h-full md:w-[66%] md:[mask-image:linear-gradient(90deg,transparent_0,#000_24%)]">
          <Image
            src="/assets/sponsors/hero.webp"
            alt=""
            fill
            priority
            className="object-cover opacity-90 md:opacity-85"
            style={{ objectPosition: '60% 30%' }}
            sizes="(min-width: 768px) 66vw, 100vw"
          />
        </div>
        {/* On phones the photo sits above the text and fades into the page */}
        <div
          className="absolute inset-x-0 top-0 h-[321px] md:hidden"
          style={{
            background:
              'linear-gradient(180deg, rgba(3,6,13,.85) 0%, rgba(3,6,13,.35) 28%, rgba(3,6,13,.15) 55%, rgba(3,6,13,.8) 85%, #03060D 100%)',
          }}
        />
        {/* Desktop overlay: dark at the top for the menu, at the bottom and behind the text */}
        <div
          className="absolute inset-0 hidden md:block"
          style={{
            background:
              'linear-gradient(90deg, rgba(3,6,13,.5) 0%, rgba(3,6,13,.22) 40%, rgba(3,6,13,0) 52%), linear-gradient(180deg, rgba(3,6,13,.88) 0%, rgba(3,6,13,.72) 10%, rgba(3,6,13,0) 30%, rgba(3,6,13,0) 62%, #03060D 100%)',
          }}
        />
      </div>

      <div className="container pt-[316px] md:pt-[230px] lg:pt-[270px] pb-12 md:pb-14">
        {/* Date / venue badge */}
        <div className="flex flex-col items-start gap-1 sm:flex-row sm:items-center sm:gap-2 mb-6 md:mb-8">
          <span
            className="text-white/80"
            style={{
              fontFamily: 'General Sans, system-ui, sans-serif',
              fontSize: 14,
              fontWeight: 600,
              lineHeight: '160%',
            }}
          >
            {EVENT.dates}
          </span>
          <span className="hidden sm:block w-1 h-1 rounded-full bg-white" aria-hidden />
          <span
            className="text-white/65"
            style={{
              fontFamily: 'General Sans, system-ui, sans-serif',
              fontSize: 14,
              fontWeight: 500,
              lineHeight: '150%',
            }}
          >
            {EVENT.venues}
          </span>
        </div>

        {/* Headline */}
        <h1
          className="display uppercase text-white text-[24px] leading-[140%] md:text-[48px] md:leading-[150%]"
          style={{ letterSpacing: '-0.01em', fontWeight: 600 }}
        >
          <span
            className="gradient-text-brand"
            style={{
              display: 'table',
              background: 'linear-gradient(90deg, #118BAC 0%, #FD4C4C 100%)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Your Brand.{' '}
          </span>
          <span className="block">In the Room Where </span>
          <span className="block">East Meets West.</span>
        </h1>

        <p
          className="mt-6 md:mt-8 text-white max-w-[720px]"
          style={{
            fontFamily: 'General Sans, system-ui, sans-serif',
            fontSize: 18,
            fontWeight: 500,
            lineHeight: '170%',
          }}
        >
          Chinese and international SEO professionals in the same room.
        </p>

        {/* Mobile: solid red pill */}
        <Link
          href="#apply"
          className="md:hidden mt-8 display gradient-cta flex uppercase text-white whitespace-nowrap text-[14px] font-semibold leading-[150%]"
          style={{
            width: '323.728px',
            maxWidth: '100%',
            padding: '12px 32px',
            justifyContent: 'center',
            alignItems: 'center',
            gap: 12,
            borderRadius: 1000,
          }}
        >
          Become a 2027 Sponsor
          <ArrowUpRight className="w-4 h-4" />
        </Link>

        {/* Desktop: outlined pill */}
        <Link
          href="#apply"
          className="hidden md:inline-flex mt-8 btn-outline-white items-center gap-3 rounded-full uppercase"
          style={{
            padding: '16px 28px',
            fontFamily: 'General Sans, system-ui, sans-serif',
            fontSize: 14,
            fontWeight: 700,
            letterSpacing: '0.18em',
          }}
        >
          Become a 2027 Sponsor
          <ArrowUpRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );
}

/* ───────────────────────────── 2027 SPONSORS ─────────────────────────────── */

function Sponsors2027() {
  return (
    <section id="onboard" className="bg-[#03060d] py-12 lg:py-14 scroll-mt-16">
      <div className="container">
        <SectionHead kicker="Already on board" title="2027 Sponsors" />
        <div className="mt-9">
          <SponsorCards2027 />
        </div>
      </div>
    </section>
  );
}

/* ──────────────────────────────── PACKAGES ───────────────────────────────── */

/** Current price, with the regular one struck through while early prices run. */
function Price({ item, early, big = false }: { item: { early: number; regular: number }; early: boolean; big?: boolean }) {
  return (
    <>
      <span className={`display font-semibold leading-none text-white ${big ? 'text-[31px] lg:text-[26px] xl:text-[31px]' : 'text-[22px]'}`}>
        {usd(early ? item.early : item.regular)}
      </span>
      {early && (
        <span className={`text-white/50 line-through ${big ? 'text-[15px]' : 'text-[14px]'}`}>
          <span className="sr-only">Regular price </span>
          {usd(item.regular)}
        </span>
      )}
    </>
  );
}

function Packages({ early }: { early: boolean }) {
  return (
    <section id="packages" className="bg-[#03060d] py-12 lg:py-14 scroll-mt-16">
      <div className="container">
        <SectionHead
          kicker="Sponsor packages"
          title="Choose a package. Add what fits."
          sub={
            <>
              Four core packages and eleven add-ons. {early && 'Prices are 8% lower until March 31, 2027. '}Buy an add-on
              with a core package and save an extra 10% on that add-on.
            </>
          }
        />
        <div className="mt-10 grid gap-[18px] sm:grid-cols-2 lg:grid-cols-4">
          {SPONSOR_PACKAGES.map((p) => (
            <div key={p.name} className="flex flex-col overflow-hidden rounded-[20px] border border-white/15 bg-[#06101a]">
              <div className="relative h-[190px]">
                <Image
                  src={p.photo}
                  alt={p.alt}
                  fill
                  className="object-cover"
                  style={{ objectPosition: p.position }}
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                />
              </div>
              <div className="flex flex-1 flex-col px-[22px] pt-[22px] pb-6">
                <h3 className="display text-[19px] font-bold uppercase" style={{ color: TIER_COLOR[p.name] }}>
                  {p.name}
                </h3>
                <div className="mt-3 flex flex-wrap items-end gap-2.5">
                  <Price item={p} early={early} big />
                </div>
                <p className="mt-2 text-[14px] font-semibold text-[#86DFF7]">
                  {early && 'Until March 31, 2027. '}
                  {p.slots} spots in total.
                </p>
                <p className="mt-3 text-[15px] leading-[1.5] text-white/70">{p.forWho}</p>
                <ul className="mt-3.5 mb-[22px] flex-1 border-t border-white/[0.12] pt-3.5">
                  {p.bullets.map((b) => (
                    <li key={b} className="relative py-1 pl-[17px] text-[15px] leading-[1.45] text-white">
                      <span
                        aria-hidden="true"
                        className="absolute left-px top-[13px] h-[5px] w-[5px] rounded-full"
                        style={{ background: TIER_COLOR[p.name] }}
                      />
                      {b}
                    </li>
                  ))}
                </ul>
                <CtaButton href="#apply" variant="outline" className="w-full !px-4 !tracking-[0.1em]">
                  Apply<span className="sr-only"> for {p.name}</span>
                </CtaButton>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-4 text-[14px] text-white/60 md:text-center">
          Photos show 2026 booths and the 2026 main-stage screen. Your 2027 booth will carry your own design.
        </p>
      </div>
    </section>
  );
}

/* ─────────────────────────────── COMPARISON ──────────────────────────────── */

function Comparison({ early }: { early: boolean }) {
  const groups: { group: string; rows: [string, string[]][] }[] = [
    {
      group: 'Price',
      rows: [
        ...(early ? [['Until March 31, 2027', SPONSOR_PACKAGES.map((p) => usd(p.early))] as [string, string[]]] : []),
        ['From April 1, 2027', SPONSOR_PACKAGES.map((p) => usd(p.regular))],
        ['Total spots', SPONSOR_PACKAGES.map((p) => p.slots)],
      ],
    },
    ...SPONSOR_COMPARISON,
  ];
  const value = (v: string) =>
    v === '–' ? (
      <>
        <span aria-hidden="true" className="text-white/30">
          –
        </span>
        <span className="sr-only">Not included</span>
      </>
    ) : (
      v
    );
  return (
    <section id="compare" className="bg-[#03060d] py-12 lg:py-14 scroll-mt-16">
      <div className="container">
        <h2 className="display text-[24px] md:text-[28px] font-semibold uppercase leading-[120%] text-[#F9F9F9]">
          Full comparison
        </h2>

        {/* Phone: one block per package that opens on a tap, so nothing scrolls sideways */}
        <div className="mt-6 space-y-3 md:hidden">
          {SPONSOR_PACKAGES.map((p, i) => (
            <details key={p.name} className="group rounded-2xl border border-white/15 px-5">
              <summary className="flex min-h-[60px] cursor-pointer list-none items-center justify-between [&::-webkit-details-marker]:hidden">
                <h3 className="display text-[17px] font-bold uppercase" style={{ color: TIER_COLOR[p.name] }}>
                  {p.name}
                </h3>
                <span aria-hidden="true" className="text-[24px] font-light text-white transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <div className="pb-4">
                {groups.map((g) => (
                  <div key={g.group}>
                    <h4 className="border-b border-white/25 pt-4 pb-2 text-[15px] font-bold text-[#86DFF7]">{g.group}</h4>
                    <dl>
                      {g.rows.map(([label, values]) => (
                        <div key={label} className="flex justify-between gap-5 border-b border-white/10 py-3">
                          <dt className="text-[15px] leading-[1.4] text-white/75">{label}</dt>
                          <dd className="max-w-[45%] shrink-0 text-right text-[15px] font-semibold text-white">{value(values[i])}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                ))}
              </div>
            </details>
          ))}
        </div>

        <table className="mt-[18px] hidden w-full table-fixed border-collapse text-left text-white md:table">
          <thead>
            <tr>
              <td className="w-[36%]" />
              {SPONSOR_PACKAGES.map((p) => (
                <th
                  key={p.name}
                  scope="col"
                  className="display py-3.5 pr-2.5 text-[13px] lg:text-[17px] font-bold uppercase"
                  style={{ color: TIER_COLOR[p.name] }}
                >
                  {p.name}
                </th>
              ))}
            </tr>
          </thead>
          {groups.map((g) => (
            <tbody key={g.group}>
              <tr className="border-b border-white/25">
                <th scope="rowgroup" colSpan={5} className="pt-[22px] pb-2 text-[15px] font-bold text-[#86DFF7]">
                  {g.group}
                </th>
              </tr>
              {g.rows.map(([label, values]) => (
                <tr key={label} className="border-b border-white/10 text-[15px] lg:text-[16px]">
                  <th scope="row" className="py-3 pr-3.5 font-normal text-white/75">
                    {label}
                  </th>
                  {values.map((v, i) => (
                    <td key={SPONSOR_PACKAGES[i].name} className="py-3 pr-3.5 font-semibold">
                      {value(v)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          ))}
        </table>

        <p className="mt-5 text-[15px] leading-[1.6] text-white/70">
          Send us your booth design files by the deadline we give you. Monitors and screens are available on request,
          subject to availability. We make an introduction when both sides are interested. Introductions don&apos;t
          guarantee meetings or sales. Speaking slots are not part of sponsorship.
        </p>
      </div>
    </section>
  );
}

/* ───────────────────────────────── ADD-ONS ───────────────────────────────── */

function AddOns({ early }: { early: boolean }) {
  // The example in the last box: lanyards bought together with a Gold package.
  const lanyards = SPONSOR_ADD_ONS.find((a) => a.name === 'Lanyards')!;
  const alone = early ? lanyards.early : lanyards.regular;
  return (
    <section id="addons" className="bg-[#03060d] py-12 lg:py-14 scroll-mt-16">
      <div className="container">
        <SectionHead
          kicker="Add-ons"
          title="Be part of one moment of the week"
          sub={
            <>
              Buy an add-on on its own or together with a core package.
              {early && ' Prices shown are 8% off, until March 31, 2027.'}
            </>
          }
        />
        {/* On phones a compact list, with a small photo on the left of each add-on. */}
        <div className="mt-9 grid gap-3 sm:grid-cols-2 sm:gap-[18px] lg:grid-cols-4">
          {SPONSOR_ADD_ONS.map((a) => (
            <div key={a.name} className="flex overflow-hidden rounded-[18px] border border-white/[0.13] bg-[#06101a] sm:flex-col">
              <div className="relative w-[96px] shrink-0 sm:h-[150px] sm:w-auto">
                <Image
                  src={a.photo}
                  alt={a.alt}
                  fill
                  className="object-cover"
                  style={{ objectPosition: a.position }}
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 320px"
                />
              </div>
              <div className="flex flex-1 flex-col p-4 sm:px-5 sm:pt-[18px] sm:pb-5">
                <p className="text-[14px] font-semibold text-[#86DFF7]">{a.when}</p>
                <h3 className="mt-[3px] text-[18px] font-bold leading-[1.3] text-white sm:text-[19px] sm:leading-[1.5]">{a.name}</h3>
                <p className="mt-1.5 mb-2.5 flex-1 text-[15px] sm:mt-2 sm:mb-3.5 leading-[1.5] text-white/75">{a.text}</p>
                <div className="flex flex-wrap items-baseline gap-[9px]">
                  <Price item={a} early={early} />
                  <span className="ml-auto text-[14px] text-white/65">{a.spots}</span>
                </div>
              </div>
            </div>
          ))}
          <div
            className="flex flex-col justify-center rounded-[18px] px-6 py-[26px] text-white"
            style={{ background: 'linear-gradient(150deg, #0f7391, #2c4a72 55%, #a32c40)' }}
          >
            <h3 className="display text-[28px] font-semibold leading-[1.15]">Save an extra 10%</h3>
            <p className="mt-3 text-[16px] leading-[1.5]">When you buy an add-on together with a core package.</p>
            <p className="mt-4 border-t border-white/30 pt-4 text-[15px] leading-[1.5] text-white/90">
              Example: lanyards with a Gold package cost <b>{usd(Math.round(alone * 0.9))}</b> instead of {usd(alone)}.
            </p>
          </div>
        </div>
        <p className="mt-4 text-[14px] text-white/60 md:text-center">Photos from 2026.</p>
      </div>
    </section>
  );
}

/* ───────────────────────────────── ON SITE ───────────────────────────────── */

const ON_SITE: Photo[] = [
  { src: '/assets/sponsors/busy-booth.webp', alt: 'Participants crowding around a sponsor booth, 2026', caption: 'A busy booth during the break', position: '50% 40%' },
  { src: '/assets/sponsors/talking.webp', alt: 'A sponsor talking with an attendee, 2026', caption: 'Talking with an attendee', position: '60% 40%' },
  { src: '/assets/sponsors/sitting-down.webp', alt: 'People sitting at a table in front of a sponsor booth, 2026', caption: 'Sitting down for a longer talk', position: '50% 60%' },
  { src: '/assets/sponsors/answering.webp', alt: 'A sponsor team answering questions at their booth, 2026', caption: 'Answering questions at the booth', position: '50% 30%' },
  { src: '/assets/sponsors/sponsor-area.webp', alt: 'The sponsor area full of participants, 2026', caption: 'The sponsor area during a break', position: '50% 85%' },
];

function OnSite() {
  return (
    <section id="engage" className="bg-[#03060d] py-12 lg:py-14 scroll-mt-16">
      <div className="container">
        <SectionHead
          kicker="SZSEO 2026"
          title="What it looks like on site"
          sub="Sponsors and attendees meet at the booths, over coffee and in the evenings."
        />
        <div className="mt-9 grid gap-[18px] md:grid-cols-[1.5fr_1fr]">
          {ON_SITE.slice(0, 2).map((p) => (
            <PhotoFigure key={p.src} photo={p} className="aspect-[3/2] md:aspect-auto md:h-[400px]" />
          ))}
        </div>
        <div className="mt-[18px] grid gap-[18px] md:grid-cols-3">
          {ON_SITE.slice(2).map((p) => (
            <PhotoFigure key={p.src} photo={p} className="aspect-[3/2] md:aspect-auto md:h-[250px]" />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────── 3. WHY THIS EVENT ──────────────────────────── */

function WhyThisEvent() {
  return (
    <section className="bg-[#03060d]">
      <div
        className="container flex flex-col"
        style={{ paddingTop: 'clamp(48px, 6vw, 96px)', paddingBottom: 'clamp(48px, 6vw, 96px)', gap: 'clamp(48px, 7vw, 96px)' }}
      >
        <div className="flex flex-col gap-4 max-w-[860px]">
          <h2
            className="display uppercase"
            style={{
              color: '#F9F9F9',
              fontFamily: 'Unbounded, system-ui, sans-serif',
              fontSize: 'clamp(28px, 4vw, 36px)',
              fontWeight: 600,
              lineHeight: '120%',
              letterSpacing: '-2px',
            }}
          >
            Why This Event. Not Another One.
          </h2>
          <p
            style={{
              color: 'rgba(249, 249, 249, 0.65)',
              fontFamily: 'General Sans, system-ui, sans-serif',
              fontSize: 16,
              fontWeight: 400,
              lineHeight: '24px',
            }}
          >
            Most SEO sponsorships buy you a logo wall. Here&apos;s what makes this different.
          </p>
        </div>

        <div className="grid gap-x-12 gap-y-12 md:grid-cols-2">
          {REASONS.map((r) => (
            <div
              key={r.n}
              className="flex flex-col items-start self-stretch gap-4 md:gap-3 p-4 md:p-0 rounded-3xl md:rounded-none border-[1.5px] border-white/15 md:border-0"
            >
              <div className="flex flex-col md:flex-row md:items-center self-stretch" style={{ gap: 16 }}>
                <div
                  className="uppercase shrink-0"
                  style={{
                    width: 58,
                    color: '#118BAC',
                    fontFamily: 'Unbounded, system-ui, sans-serif',
                    fontSize: 'clamp(24px, 3.5vw, 32px)',
                    fontWeight: 700,
                    lineHeight: '120%',
                  }}
                >
                  {r.n}
                </div>
                <h3
                  className="display uppercase"
                  style={{
                    color: '#F9F9F9',
                    fontFamily: 'Unbounded, system-ui, sans-serif',
                    fontSize: 'clamp(18px, 2.5vw, 24px)',
                    fontWeight: 700,
                    lineHeight: '160%',
                  }}
                >
                  {r.title}
                </h3>
              </div>
              <p
                className="md:pl-[74px]"
                style={{
                  color: 'rgba(249, 249, 249, 0.50)',
                  fontFamily: 'General Sans, system-ui, sans-serif',
                  fontSize: 14,
                  lineHeight: '20px',
                }}
              >
                {r.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ──────────────────────────────── 4. QUOTES ──────────────────────────────── */

function QuoteBlock() {
  return (
    <section className="bg-[#03060d] py-12 lg:py-14">
      <div className="container">
        <SectionHead kicker="In their own words" title="What attendees and sponsors told us" />
        <div className="mt-10 lg:mt-12">
          <Testimonials2026Video poster="/assets/sponsors/video-cover.webp" />
          <p className="mt-3 text-center text-[14px] text-white/60">Filmed at the 2026 conference.</p>
        </div>
        <div className="mt-10 lg:mt-14">
          <p className="mb-7 text-[18px] md:text-center md:text-[20px] font-semibold leading-[1.5] text-white">
            All the sponsors who answered our 2026 survey rated us better than other industry events they sponsor.
          </p>
          <QuoteGrid quotes={SPONSOR_QUOTES} />
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────────── 5. WHO WE LET IN ───────────────────────────── */

function WhoWeLetIn() {
  return (
    <section id="who" className="bg-[#03060d] py-12 lg:py-14 scroll-mt-16">
      <div className="container grid gap-12 lg:grid-cols-[0.82fr_1fr] lg:gap-[72px]">
        <div>
          <SectionHead kicker="How we pick sponsors" title="Who we let in" center={false} />
          <p className="mt-[18px] mb-7 text-[16px] md:text-[17px] leading-[1.6] text-white/75">
            We review every application by hand. People come here for the quality of the room, so every sponsor has to be
            useful to them.
          </p>
          <PhotoFigure
            photo={{
              src: '/assets/sponsors/sponsors-group.webp',
              alt: 'Group photo of the 2026 sponsors in front of the conference backdrop',
              caption: 'Sponsors at SZSEO 2026',
              position: '50% 62%',
            }}
            className="aspect-[3/2] md:aspect-auto md:h-[270px]"
          />
        </div>
        <div>
          <h3 className="mb-4 text-[16px] font-bold text-[#86DFF7]">A good fit</h3>
          <dl>
            {GOOD_FIT.map(([name, text]) => (
              <div key={name} className="grid gap-1.5 border-t border-white/[0.16] py-5 sm:grid-cols-[230px_1fr] sm:items-baseline sm:gap-7 md:py-[22px]">
                <dt className="text-[18px] md:text-[19px] font-bold leading-[1.35] text-[#F9F9F9]">{name}</dt>
                <dd className="text-[16px] leading-[1.55] text-white/[0.72]">{text}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-1 border-t border-white/[0.16] pt-[26px]">
            <h3 className="mb-2.5 text-[16px] font-bold text-white/60">Not a fit</h3>
            <p className="text-[16px] leading-[1.65] text-white/[0.72]">
              PPC-only platforms, generic affiliate networks, spam or black-hat services, and tools that make an
              SEO&apos;s job harder. If it doesn&apos;t suit our attendees, we politely decline.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ──────────────────────────── 6. APPLY TO SPONSOR ─────────────────────────── */

function ApplyToSponsor() {
  const [tier, setTier] = useState('Not Sure Yet');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setStatus('submitting');
    try {
      const res = await fetch('/api/sponsorship-inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contactName: fd.get('contact'),
          email: fd.get('email'),
          tier,
          message: (fd.get('message') as string) || undefined,
        }),
      });
      if (!res.ok) throw new Error('Request failed');
      setStatus('success');
    } catch {
      setStatus('error');
    }
  }

  return (
    <section id="apply" className="bg-[#03060d] scroll-mt-10">
      <div
        className="container"
        style={{ paddingTop: 'clamp(48px, 6vw, 96px)', paddingBottom: 'clamp(48px, 6vw, 96px)' }}
      >
        <div
          className="flex flex-col md:flex-row md:items-stretch self-stretch"
          style={{
            padding: 'clamp(24px, 5vw, 64px)',
            gap: 'clamp(16px, 2.5vw, 32px)',
            justifyContent: 'space-between',
            borderRadius: 48,
            border: '1px solid rgba(249, 249, 249, 0.20)',
            background: '#03060D',
          }}
        >
          {/* Left copy */}
          <div className="flex flex-col gap-6 md:max-w-[540px] md:flex-1">
            <span
              className="uppercase"
              style={{
                color: '#EB3030',
                fontFamily: 'General Sans, system-ui, sans-serif',
                fontSize: 18,
                fontWeight: 700,
                lineHeight: '150%',
                letterSpacing: '0.9px',
              }}
            >
              Get the Deck
            </span>
            <h2
              className="display uppercase"
              style={{
                color: '#F9F9F9',
                fontFamily: 'Unbounded, system-ui, sans-serif',
                fontSize: 'clamp(28px, 4vw, 36px)',
                fontWeight: 600,
                lineHeight: '120%',
                letterSpacing: '-2px',
              }}
            >
              Apply to Sponsor
            </h2>
            <p
              style={{
                color: '#F9F9F9',
                opacity: 0.56,
                fontFamily: 'General Sans, system-ui, sans-serif',
                fontSize: 18,
                fontWeight: 500,
                lineHeight: '160%',
              }}
            >
              Contact us via email or fill out the inquiry form.
              <br />
              <br />
              We will reply within 48 hours with our full 2027 sponsorship deck (with detailed
              tiers and attendee data) and discuss potential partnership opportunities.
            </p>
            <a
              href="mailto:sponsor@shenzhenseoconference.com"
              className="inline-flex items-center gap-2 hover:underline text-[14px] md:text-[18px]"
              style={{
                color: '#F9F9F9',
                fontFamily: 'General Sans, system-ui, sans-serif',
                fontWeight: 500,
                lineHeight: '160%',
              }}
            >
              <MailIcon className="w-5 h-5" />
              sponsor@shenzhenseoconference.com
            </a>
          </div>

          {/* Right form */}
          {status === 'success' ? (
            <div
              className="flex flex-col gap-4 md:flex-1 md:max-w-[560px] justify-center self-stretch"
              style={{
                padding: 'clamp(24px, 4vw, 40px)',
                borderRadius: 20,
                border: '1px solid #118BAC',
                background: '#0D1017',
              }}
              role="status"
            >
              <div
                className="display uppercase"
                style={{
                  color: '#118BAC',
                  fontFamily: 'Unbounded, system-ui, sans-serif',
                  fontSize: 'clamp(18px, 2.5vw, 24px)',
                  fontWeight: 600,
                  lineHeight: '120%',
                }}
              >
                Success.
              </div>
              <p
                style={{
                  color: '#F9F9F9',
                  fontFamily: 'General Sans, system-ui, sans-serif',
                  fontSize: 16,
                  fontWeight: 400,
                  lineHeight: '24px',
                }}
              >
                Expect the 2027 sponsorship deck and next steps in your inbox within 48 hours.
              </p>
            </div>
          ) : (
          <form
            className="flex flex-col gap-4 md:flex-1 md:max-w-[560px]"
            onSubmit={handleSubmit}
          >
            <Input name="contact" placeholder="Contact Name" required />
            <Input name="email" type="email" placeholder="E-mail Address" required />

            {/* Target tier chips */}
            <div
              className="flex flex-col items-start self-stretch"
              style={{
                padding: '22px 24px',
                justifyContent: 'flex-end',
                gap: 16,
                borderRadius: 20,
                border: '1px solid rgba(249, 249, 249, 0.10)',
                background: '#03060D',
              }}
            >
              <span
                className="uppercase text-[12px] md:text-[11px]"
                style={{
                  color: 'rgba(249, 249, 249, 0.50)',
                  fontFamily: 'General Sans, system-ui, sans-serif',
                  fontWeight: 600,
                  letterSpacing: '0.12em',
                }}
              >
                Target Tier
              </span>
              <div className="flex flex-wrap gap-2">
                {TIER_OPTIONS.map((opt) => {
                  const active = tier === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setTier(opt)}
                      className="rounded-full transition-colors"
                      style={{
                        padding: '8px 18px',
                        border: active ? '1px solid #EB3030' : '1px solid rgba(249,249,249,0.20)',
                        background: active ? '#EB3030' : 'transparent',
                        color: active ? '#F9F9F9' : 'rgba(249,249,249,0.65)',
                        fontFamily: 'General Sans, system-ui, sans-serif',
                        fontSize: 13,
                        fontWeight: 500,
                      }}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>

            <textarea
              name="message"
              placeholder="Message (Optional)"
              rows={4}
              className="text-[16px] placeholder:text-white/45 focus:outline-none focus:border-[var(--teal)] text-white resize-none"
              style={{
                padding: '16px 20px',
                borderRadius: 20,
                border: '1px solid rgba(249, 249, 249, 0.10)',
                background: 'transparent',
              }}
            />

            <button
              type="submit"
              disabled={status === 'submitting'}
              className="display gradient-cta rounded-full uppercase mt-2 disabled:opacity-60"
              style={{
                display: 'inline-flex',
                padding: '14px 32px',
                justifyContent: 'center',
                alignItems: 'center',
                gap: 12,
                width: 'auto',
                alignSelf: 'flex-start',
                color: '#F9F9F9',
                fontFamily: 'General Sans, system-ui, sans-serif',
                fontSize: 16,
                fontWeight: 600,
                lineHeight: '24px',
              }}
            >
              {status === 'submitting' ? 'Sending…' : 'Send Message'}
              <ArrowUpRight className="w-4 h-4" />
            </button>

            {status === 'error' && (
              <p
                role="alert"
                style={{
                  color: '#EB3030',
                  fontFamily: 'General Sans, system-ui, sans-serif',
                  fontSize: 14,
                  lineHeight: '20px',
                }}
              >
                Something went wrong. Please try again or email us directly.
              </p>
            )}
          </form>
          )}
        </div>
      </div>
    </section>
  );
}

function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className={`text-[15px] placeholder:text-white/45 focus:outline-none focus:border-[var(--teal)] text-white ${props.className ?? ''}`}
      style={{
        flex: '1 1 0',
        height: 56,
        padding: '14px 20px',
        gap: 8,
        borderRadius: 20,
        border: '1px solid rgba(249, 249, 249, 0.10)',
        background: 'transparent',
        ...(props.style ?? {}),
      }}
    />
  );
}

/* ──────────────────────────────────── PAGE ────────────────────────────────── */

export function SponsorsPage({ earlyBird }: { earlyBird: boolean }) {
  const early = useEarlyBird(earlyBird);
  return (
    <main className="home5-root">
      <Nav linkBase="/" />
      <Hero />
      <Sponsors2027 />
      <Packages early={early} />
      <Comparison early={early} />
      <AddOns early={early} />
      <OnSite />
      <WhyThisEvent />
      <QuoteBlock />
      <WhoWeLetIn />
      <ApplyToSponsor />
      <Footer linkBase="/" />
      <BackToTop />
    </main>
  );
}
