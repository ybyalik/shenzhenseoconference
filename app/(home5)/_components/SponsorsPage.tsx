'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

import { EVENT, SPONSOR_PACKAGES, usd } from '@/lib/event-2027';
import {
  CtaButton,
  QuoteGrid,
  SectionHead,
  SponsorCards2027,
  Testimonials2026Video,
  useEarlyBird,
} from './blocks';
import { SPONSOR_QUOTES } from './quotes';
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

const WHAT_WORKS = [
  {
    title: 'Software & Platforms',
    desc: 'SEO, LLM visibility tools, Martech, and link-building platforms.',
  },
  {
    title: 'SEO Agencies',
    desc: 'Marketing agencies serving Chinese or international markets.',
  },
  {
    title: 'Technical Infrastructure',
    desc: 'Domain registrars, web hosting, technical SEO infrastructure.',
  },
  {
    title: 'Cross-Border Services',
    desc: 'Legal, compliance, and market-entry partners.',
  },
];

const WHAT_DOESNT = [
  {
    title: 'Unrelated to SEO',
    desc: 'Strictly PPC platforms or generic affiliate networks.',
  },
  {
    title: 'Reputation Risks',
    desc: 'Super black-hat, spam, or unethical marketing brands.',
  },
  {
    title: 'Attendee Conflicts',
    desc: "Any tool that makes an SEO professional's job harder.",
  },
];

const TIER_OPTIONS = ['Platinum', 'Gold', 'Silver', 'Bronze', 'Not Sure Yet'];

/* ───────────────────────────────── ICONS ──────────────────────────────────── */

function CheckIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={className} aria-hidden="true">
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M4 10l4 4 8-9"
      />
    </svg>
  );
}

function XIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={className} aria-hidden="true">
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M5 5l10 10M15 5L5 15"
      />
    </svg>
  );
}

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
        <Image
          src="/assets/sponsors-hero.webp"
          alt=""
          fill
          priority
          className="object-cover object-center opacity-90 md:opacity-85"
          sizes="100vw"
        />
        {/* Mobile overlay */}
        <div
          className="absolute inset-0 md:hidden"
          style={{
            background:
              'linear-gradient(180deg, rgba(3, 6, 13, 0.40) 0%, rgba(3, 6, 13, 0.78) 55%, #03060D 100%)',
          }}
        />
        {/* Desktop overlay */}
        <div
          className="absolute inset-0 hidden md:block"
          style={{
            background:
              'linear-gradient(180deg, rgba(3, 6, 13, 0.30) 0%, rgba(3, 6, 13, 0.68) 55%, #03060D 100%)',
          }}
        />
      </div>

      <div className="container pt-[140px] md:pt-[260px] lg:pt-[340px] pb-12 md:pb-20">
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
            Your Brand.
          </span>
          <span className="block">In the Room Where</span>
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
          About 500 people. Six days. Chinese and international SEO professionals in the same
          room.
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

/* ──────────────────────────────── PACKAGES ───────────────────────────────── */

const OTHER_OPTIONS = [
  'Networking evenings',
  'Speaker Dinner',
  'Opening and closing parties',
  'Registration',
  'Lanyards',
  'Refreshments',
  'Side event',
  'VIP networking',
];

const NOTES = [
  { label: 'Booth schedule:', text: 'Booths are open for four days, September 20–23.' },
  {
    label: 'Production and assembly:',
    text: 'Complimentary printing and on-site setup are included (design files must be submitted in advance).',
  },
  {
    label: 'Equipment add-ons:',
    text: 'Monitors and screens are available upon request, subject to availability.',
  },
];

function Packages({ earlyBird }: { earlyBird: boolean }) {
  const early = useEarlyBird(earlyBird);
  const rows: { label: string; get: (p: (typeof SPONSOR_PACKAGES)[number]) => string }[] = [
    ...(early ? [{ label: 'Early price, until March 31, 2027', get: (p: (typeof SPONSOR_PACKAGES)[number]) => usd(p.early) }] : []),
    { label: early ? 'Regular price, from April 1, 2027' : 'Price', get: (p) => usd(p.regular) },
    { label: 'Total slots', get: (p) => p.slots },
    { label: 'Booth, 4 days (September 20–23)', get: (p) => p.booth },
    { label: 'Main-stage introduction', get: (p) => p.intro },
    { label: 'Warm introductions', get: (p) => p.warmIntros },
    { label: 'Sponsor tickets', get: (p) => p.tickets },
    { label: 'Of which with VIP access and one night at MGM Shenzhen', get: (p) => p.vip },
  ];
  const dim = (v: string) => (v === 'None' || v === 'No booth' ? 'text-white/45' : 'text-white');

  return (
    <section id="packages" className="bg-[#03060d] py-12 lg:py-24 scroll-mt-16">
      <div className="container">
        <SectionHead
          kicker="Sponsor packages"
          title="Four ways to sponsor"
          sub={early ? 'Early prices are 8% lower and end on March 31, 2027.' : undefined}
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SPONSOR_PACKAGES.map((p) => (
            <div key={p.name} className="flex flex-col rounded-2xl border border-white/15 bg-[#06101a]/50 p-6">
              <h3 className="display text-[18px] font-bold uppercase text-white">{p.name}</h3>
              <div className="mt-5 display text-[32px] lg:text-[28px] xl:text-[34px] font-semibold leading-none text-white">
                {usd(early ? p.early : p.regular)}
              </div>
              {early && (
                <>
                  <div className="mt-2 display text-[15px] text-white/50 line-through">
                    <span className="sr-only">Regular price </span>
                    {usd(p.regular)}
                  </div>
                  <div className="mt-2 text-[14px] font-semibold text-[#86DFF7]">Until March 31, 2027</div>
                </>
              )}
              <p className="mt-5 flex-1 border-t border-white/10 pt-5 text-[14px] text-white/75">
                {p.slots} slots in total
              </p>
              <CtaButton href="#apply" variant="outline" className="mt-6 w-full !px-4 !tracking-[0.1em]">
                Apply
              </CtaButton>
            </div>
          ))}
        </div>

        <h3 className="mt-16 display text-[20px] md:text-[24px] font-semibold uppercase text-white">
          Full comparison
        </h3>

        {/* Phone: one block per package, so nothing scrolls sideways */}
        <div className="mt-6 space-y-5 md:hidden">
          {SPONSOR_PACKAGES.map((p) => (
            <div key={p.name} className="rounded-2xl border border-white/15 p-5">
              <h4 className="display text-[17px] font-bold uppercase text-white">{p.name}</h4>
              <dl className="mt-3">
                {rows.map((r) => (
                  <div key={r.label} className="flex justify-between gap-5 border-t border-white/10 py-3">
                    <dt className="text-[14px] text-white/65">{r.label}</dt>
                    <dd className={`max-w-[45%] text-right text-[14px] font-semibold ${dim(r.get(p))}`}>{r.get(p)}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>

        <table className="mt-6 hidden w-full table-fixed border-collapse text-left md:table">
          <thead>
            <tr className="border-b border-white/25">
              <td className="w-[28%]" />
              {SPONSOR_PACKAGES.map((p) => (
                <th key={p.name} scope="col" className="display px-4 py-4 text-[15px] lg:text-[17px] font-bold uppercase text-white">
                  {p.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.label} className="border-b border-white/10">
                <th scope="row" className="py-4 pr-4 text-[15px] font-medium leading-[1.5] text-white/70">
                  {r.label}
                </th>
                {SPONSOR_PACKAGES.map((p) => (
                  <td key={p.name} className={`px-4 py-4 text-[15px] font-semibold leading-[1.5] ${dim(r.get(p))}`}>
                    {r.get(p)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>

        <div className="mt-8 max-w-[860px] space-y-3">
          {NOTES.map((n) => (
            <p key={n.label} className="text-[14px] md:text-[15px] leading-[1.7] text-white/80">
              <span className="font-semibold text-white">{n.label}</span> {n.text}
            </p>
          ))}
        </div>

        <CtaButton href="#apply" className="mt-10 w-full md:w-auto">
          Become a 2027 Sponsor
        </CtaButton>

        <div className="mt-16 rounded-[28px] border border-white/15 bg-[#06101a]/50 p-7 md:p-12">
          <h3 className="display text-[20px] md:text-[24px] font-semibold uppercase text-white">
            Other ways to sponsor
          </h3>
          <ul className="mt-6 flex flex-wrap gap-3">
            {OTHER_OPTIONS.map((o) => (
              <li key={o} className="rounded-full border border-white/25 px-4 py-2.5 text-[14px] font-medium text-white/90">
                {o}
              </li>
            ))}
          </ul>
          <CtaButton href="#apply" variant="outline" className="mt-8 w-full md:w-auto">
            Ask for the sponsor kit
          </CtaButton>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────────── 2027 SPONSORS ─────────────────────────────── */

function Sponsors2027() {
  return (
    <section className="bg-[#03060d] py-12 lg:py-24">
      <div className="container">
        <SectionHead kicker="Already on board" title="2027 Sponsors" />
        <div className="mt-12">
          <SponsorCards2027 />
        </div>
        <div className="mt-10 flex justify-center">
          <CtaButton href="/2026/sponsors" variant="outline" className="w-full sm:w-auto">
            See the 2026 sponsors
          </CtaButton>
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
    <section className="bg-[#03060d] py-12 lg:py-24">
      <div className="container">
        <SectionHead kicker="In their own words" title="What attendees and sponsors told us" />
        <div className="mt-10 lg:mt-12">
          <Testimonials2026Video />
          <p className="mt-3 text-center text-[14px] text-white/60">Filmed at the 2026 conference.</p>
        </div>
        <div className="mt-10 lg:mt-14">
          <QuoteGrid quotes={SPONSOR_QUOTES} />
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────────── 5. WHO WE LET IN ───────────────────────────── */

function WhoWeLetIn() {
  return (
    <section className="bg-[#03060d]">
      <div
        className="container flex flex-col"
        style={{ paddingTop: 'clamp(48px, 6vw, 96px)', paddingBottom: 'clamp(48px, 6vw, 96px)', gap: 64 }}
      >
        <div className="flex flex-col gap-3">
          <span
            className="uppercase"
            style={{
              color: '#F9F9F9',
              opacity: 0.43,
              fontFamily: 'General Sans, system-ui, sans-serif',
              fontSize: 14,
              fontWeight: 700,
              lineHeight: '150%',
              letterSpacing: '0.7px',
            }}
          >
            How We Pick Sponsors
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
            Who We Let In. Who We Don&apos;t.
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
            Sponsorship at this conference is not a credit card transaction. We manually review every application to protect the room.
          </p>
        </div>

        <div className="flex flex-col md:flex-row self-stretch" style={{ gap: 24 }}>
          {/* What works: about 60% width */}
          <div
            className="flex flex-col items-start"
            style={{
              flex: '3 1 0%',
              padding: 'clamp(24px, 4vw, 48px)',
              gap: 32,
              borderRadius: 32,
              border: '1px solid #118BAC',
              background: '#0D1017',
            }}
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
              What Works
            </div>
            <ul className="flex flex-col self-stretch" style={{ gap: 16 }}>
              {WHAT_WORKS.map((item) => (
                <li
                  key={item.title}
                  className="flex items-start"
                  style={{
                    gap: 12,
                    color: '#F9F9F9',
                    fontFamily: 'General Sans, system-ui, sans-serif',
                    fontSize: 15,
                    fontWeight: 400,
                    lineHeight: '22px',
                  }}
                >
                  <CheckIcon className="w-5 h-5 shrink-0 mt-0.5 text-[#118bac]" />
                  <span>
                    <span style={{ fontWeight: 600 }}>{item.title}:</span> {item.desc}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* What doesn't: ~40% width */}
          <div
            className="flex flex-col items-start"
            style={{
              flex: '2 1 0%',
              padding: 'clamp(24px, 4vw, 48px)',
              gap: 32,
              borderRadius: 32,
              border: '1px solid rgba(249, 249, 249, 0.30)',
            }}
          >
            <div
              className="display uppercase"
              style={{
                color: '#EB3030',
                fontFamily: 'Unbounded, system-ui, sans-serif',
                fontSize: 'clamp(18px, 2.5vw, 24px)',
                fontWeight: 600,
                lineHeight: '120%',
              }}
            >
              What Doesn&apos;t
            </div>
            <ul className="flex flex-col self-stretch" style={{ gap: 16 }}>
              {WHAT_DOESNT.map((item) => (
                <li
                  key={item.title}
                  className="flex items-start"
                  style={{
                    gap: 12,
                    color: '#F9F9F9',
                    fontFamily: 'General Sans, system-ui, sans-serif',
                    fontSize: 15,
                    fontWeight: 400,
                    lineHeight: '22px',
                  }}
                >
                  <XIcon className="w-5 h-5 shrink-0 mt-0.5 text-[#eb3030]" />
                  <span>
                    <span style={{ fontWeight: 600 }}>{item.title}:</span> {item.desc}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Why we say no */}
        <div className="self-stretch max-w-[860px]" style={{ borderLeft: '2px solid #EB3030', paddingLeft: 16 }}>
          <div
            className="uppercase mb-2 self-stretch"
            style={{
              color: '#F9F9F9',
              fontFamily: 'General Sans, system-ui, sans-serif',
              fontSize: 16,
              fontWeight: 700,
              lineHeight: '170%',
              letterSpacing: '0.8px',
            }}
          >
            Why We Say No.
          </div>
          <p
            style={{
              color: 'rgba(249, 249, 249, 0.65)',
              fontFamily: 'General Sans, system-ui, sans-serif',
              fontSize: 13,
              fontWeight: 400,
              lineHeight: '20px',
            }}
          >
            The quality of our attendee list is the foundation of this conference. If a
            prospective sponsor&apos;s product misaligns with our audience, we politely decline.
            We filter out the noise to ensure attendee trust and your ROI stay completely intact.
          </p>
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
    <section id="apply" className="bg-[#03060d]">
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
                className="uppercase"
                style={{
                  color: 'rgba(249, 249, 249, 0.50)',
                  fontFamily: 'General Sans, system-ui, sans-serif',
                  fontSize: 11,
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
  return (
    <main className="home5-root">
      <Nav linkBase="/" />
      <Hero />
      <Sponsors2027 />
      <Packages earlyBird={earlyBird} />
      <WhyThisEvent />
      <QuoteBlock />
      <WhoWeLetIn />
      <ApplyToSponsor />
      <Footer linkBase="/" />
      <BackToTop />
    </main>
  );
}
