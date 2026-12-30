'use client';

import Image from 'next/image';
import Link from 'next/link';
import Script from 'next/script';
import { useEffect, useRef, useState } from 'react';

import {
  GUARANTEES,
  INDIVIDUAL_TICKETS,
  LUMA_EVENT,
  LUMA_TICKETS,
  OUTLINE,
  OUTLINE_NOTE,
  PARTY_PASS_LINK,
  PARTY_PASS_TEXT,
  PHOTOS_2026,
  SEATS_SOLD,
  SEATS_TOTAL,
  STATS_2026,
  SUPPORT_EMAIL,
  TEAM_TICKETS,
  isEarlyBird,
  usd,
  type Ticket,
} from '@/lib/event-2027';
import { ArrowUpRight } from './shared';
import { SPONSORS_2026, SPONSORS_2027, type Logo } from './sponsors-data';

/* ──────────────────────────────── BASICS ─────────────────────────────────── */

/** Red kicker over a big uppercase heading, the pattern every section uses. */
export function SectionHead({
  kicker,
  title,
  dim,
  sub,
  center = true,
}: {
  kicker: string;
  title: string;
  dim?: string;
  sub?: React.ReactNode;
  center?: boolean;
}) {
  const align = center ? 'md:text-center' : '';
  return (
    <div>
      <div
        className={`${align} text-[14px] font-bold leading-[150%] tracking-[0.05em] text-[#EB3030] uppercase mb-3`}
      >
        {kicker}
      </div>
      <h2
        className={`${align} display text-[28px] md:text-[36px] font-semibold uppercase leading-[120%] tracking-[-1px] md:tracking-normal text-[#F9F9F9]`}
      >
        <span>{title}</span>
        {dim && <span style={{ opacity: 0.3 }}> {dim}</span>}
      </h2>
      {sub && (
        <p
          className={`${align} mt-5 max-w-[720px] ${center ? 'md:mx-auto' : ''} text-[15px] md:text-[16px] text-white/70 leading-[1.6]`}
        >
          {sub}
        </p>
      )}
    </div>
  );
}

export function CtaButton({
  children,
  href = '/#pricing',
  variant = 'red',
  className = '',
  data,
}: {
  children: React.ReactNode;
  href?: string;
  variant?: 'red' | 'outline';
  className?: string;
  /** Extra data-* attributes, for outside links only. */
  data?: Record<`data-${string}`, string>;
}) {
  const style = variant === 'red' ? 'gradient-cta text-white' : 'btn-outline-white backdrop-blur-sm';
  const cls = `display inline-flex items-center justify-center gap-3 rounded-full px-7 py-4 text-center text-[12px] md:text-[13px] font-bold tracking-[0.18em] uppercase ${style} ${className}`;
  const inner = (
    <>
      {children}
      <ArrowUpRight className="w-4 h-4 shrink-0" />
    </>
  );
  if (href.startsWith('/')) {
    return (
      <Link href={href} className={cls}>
        {inner}
      </Link>
    );
  }
  return (
    <a
      href={href}
      {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...data}
      className={cls}
    >
      {inner}
    </a>
  );
}

/** The teal banner that closes a page: heading, one line, one button. */
export function TicketBanner({
  title,
  text,
  button = 'Get tickets',
  href = '/#pricing',
}: {
  title: React.ReactNode;
  text?: React.ReactNode;
  button?: string;
  href?: string;
}) {
  return (
    <section className="bg-[#03060d] py-12 lg:py-24">
      <div className="container">
        <div
          className="rounded-[28px] py-14 md:py-20 px-6 md:text-center"
          style={{
            background: 'linear-gradient(160deg, #114555 0%, #0a3142 35%, #06222d 70%, #051820 100%)',
          }}
        >
          <h2 className="display text-[26px] md:text-[40px] font-semibold leading-[1.15] uppercase tracking-[-0.005em] max-w-[980px] md:mx-auto text-white">
            {title}
          </h2>
          {text && (
            <p className="mt-5 max-w-[760px] md:mx-auto text-[16px] md:text-[18px] font-medium leading-[160%] text-[#F9F9F9]">
              {text}
            </p>
          )}
          <CtaButton href={href} className="mt-8 w-full md:w-auto">
            {button}
          </CtaButton>
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────────── VIDEO ────────────────────────────────── */

/**
 * Self-hosted clip with one big play button. Every clip opens on the logo
 * over the room, so that first frame is the cover unless a poster is given. Only
 * the file's header loads until someone presses play. The #t=0.001 on the
 * source is for iOS Safari, which otherwise shows a black box instead of
 * the first frame. Once playing, the browser's own controls take over.
 */
export function VideoBlock({
  src,
  label,
  caption,
  poster,
}: {
  src: string;
  label: string;
  /** Text under the video. Also uses the homepage width. */
  caption?: string;
  /** Cover picture. Without one, the clip's first frame is the cover. */
  poster?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const player = (
    <div
      className={`relative mx-auto aspect-video overflow-hidden rounded-2xl border border-[var(--line)] bg-black ${
        caption ? '' : 'lg:max-w-[80%]'
      }`}
    >
      <video
        ref={ref}
        className="h-full w-full object-cover"
        preload="metadata"
        playsInline
        controls={started}
        poster={poster}
        aria-label={label}
        onPlay={() => setStarted(true)}
      >
        <source src={poster ? src : `${src}#t=0.001`} type="video/mp4" />
      </video>
      {!started && (
        <button
          type="button"
          onClick={() => ref.current?.play()}
          aria-label={`Play video: ${label}`}
          className="group absolute inset-0 flex items-center justify-center bg-black/20 transition-colors hover:bg-black/30"
        >
          <span className="flex h-16 w-16 md:h-20 md:w-20 items-center justify-center rounded-full bg-[var(--red)] text-white shadow-[0_10px_40px_rgba(235,48,48,0.45)] transition-transform group-hover:scale-105">
            <svg viewBox="0 0 24 24" className="ml-1 h-7 w-7 md:h-8 md:w-8" fill="currentColor" aria-hidden="true">
              <path d="M8 5.5v13l11-6.5-11-6.5z" />
            </svg>
          </span>
        </button>
      )}
    </div>
  );
  if (!caption) return player;
  return (
    <figure className="mx-auto max-w-[960px]">
      {player}
      <figcaption className="mt-3.5 text-[16px] font-bold text-[#F9F9F9]">{caption}</figcaption>
    </figure>
  );
}

export function Day3Video(props: { caption?: string; poster?: string }) {
  return (
    <VideoBlock
      src="/video/2026-day-3.mp4"
      label="Shenzhen SEO Conference 2026, Day 3 recap"
      {...props}
    />
  );
}

export function Testimonials2026Video(props: { caption?: string; poster?: string }) {
  return (
    <VideoBlock
      src="/video/2026-testimonials.mp4"
      label="Participants talking about the Shenzhen SEO Conference 2026"
      {...props}
    />
  );
}

/* ─────────────────────────────── GUARANTEES ──────────────────────────────── */

export function Guarantees() {
  return (
    <section id="guarantees" className="bg-[#03060d] py-14 lg:pt-[150px] lg:pb-24 scroll-mt-20">
      <div className="container">
        <SectionHead kicker="Our guarantees" title="Buy with zero risk." dim="Our promises to you." />
        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {GUARANTEES.map((g) => (
            <div key={g.id} className="border-t-2 border-[var(--red)] pt-7">
              <h3 className="display text-[22px] md:text-[20px] lg:text-[24px] font-semibold text-white leading-[1.25]">
                {g.title}
              </h3>
              <p className="mt-4 text-[16px] lg:text-[17px] text-white/65 leading-[1.6]">{g.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────────────── TICKETS ───────────────────────────────── */

/**
 * True until April 1, 2027 in Shenzhen. The page passes in what the server
 * worked out (it refreshes hourly) and the browser checks again on load, so
 * the switch happens by itself on both sides.
 */
export function useEarlyBird(initial: boolean) {
  const [early, setEarly] = useState(initial);
  useEffect(() => setEarly(isEarlyBird()), []);
  return early;
}

function TicketCard({ t, early, team }: { t: Ticket; early: boolean; team: boolean }) {
  const lumaId = LUMA_TICKETS[early ? 'early' : 'regular'][t.id];
  const label = team ? `${t.name} bundle` : `${t.name} ticket`;
  // No Luma ticket for this price yet: write to the team instead.
  const mailto = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(`2027 ${label}`)}`;
  return (
    <div
      className={`relative rounded-2xl p-7 border ${
        t.popular ? 'border-[var(--teal)]' : 'border-white/10'
      } bg-[#06101a]/40 flex flex-col`}
    >
      {t.popular && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap px-3.5 py-1.5 rounded-full text-[10px] font-bold tracking-[0.2em] uppercase bg-[var(--teal)] text-white">
          Most popular
        </span>
      )}
      <h4 className="display text-[18px] font-bold uppercase tracking-[0.04em] text-white">{t.name}</h4>
      {/* Three columns are at their narrowest between md and lg, so the price
          steps down there and the row may wrap. */}
      <div className="mt-4 flex flex-wrap items-end gap-x-3 gap-y-1">
        <span className="display text-[32px] md:text-[28px] lg:text-[40px] font-semibold leading-none text-white">
          {usd(early ? t.early : t.regular)}
        </span>
        {early && (
          <span className="display text-[15px] md:text-[13px] lg:text-[15px] text-white/50 line-through pb-1">
            <span className="sr-only">Regular price </span>
            {usd(t.regular)}
          </span>
        )}
      </div>
      {early && (
        <div className="mt-3">
          <span className="inline-block rounded-full bg-[#EB3030]/15 px-3 py-1 text-[13px] font-bold text-[#FF7A7A]">
            Save {usd(t.regular - t.early)}
          </span>
        </div>
      )}
      <p className="mt-3 text-[15px] font-semibold leading-[160%] text-white/65">{t.forWho}</p>
      <ul className="mt-6 space-y-3 flex-1">
        {t.bullets.map((b) => (
          <li key={b} className="flex items-start gap-3 text-[14px] font-medium leading-[160%] text-white/80">
            <svg
              viewBox="0 0 18 13"
              className="w-[18px] h-[13px] mt-1.5 flex-none text-[var(--red)]"
              fill="none"
              aria-hidden="true"
            >
              <path d="M17 1L6 12L1 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span>{b}</span>
          </li>
        ))}
      </ul>
      {/* Luma's script opens the checkout over the page. If it cannot load, the
          link still goes to the event on Luma. The key makes a fresh button
          when the price period changes, so no old click handler stays on it. */}
      <CtaButton
        key={lumaId || 'email'}
        href={lumaId ? LUMA_EVENT.url : mailto}
        data={
          lumaId
            ? {
                'data-luma-action': 'checkout',
                'data-luma-event-id': LUMA_EVENT.id,
                'data-luma-ticket-type': lumaId,
              }
            : undefined
        }
        variant={t.popular ? 'red' : 'outline'}
        className="mt-7 w-full !px-4 !tracking-[0.1em]"
      >
        <span>
          Buy ticket<span className="sr-only">: {label}</span>
        </span>
      </CtaButton>
    </div>
  );
}

/** Sold seats out of 400. The number lives in lib/event-2027.ts. */
function SeatsBar() {
  return (
    <div className="mt-8 mx-auto max-w-[640px]">
      <div className="mb-3 flex items-baseline justify-between gap-4">
        <span className="text-[17px] font-bold text-[#F9F9F9]">{SEATS_SOLD} sold</span>
        <span className="text-[15px] font-semibold text-white/65">{SEATS_TOTAL} seats in total</span>
      </div>
      <div className="h-3 overflow-hidden rounded-full bg-white/[0.14]" aria-hidden="true">
        <div
          className="h-full rounded-full"
          style={{
            width: `${Math.min(100, (SEATS_SOLD / SEATS_TOTAL) * 100)}%`,
            background: 'linear-gradient(90deg, #118BAC, #EB3030)',
          }}
        />
      </div>
    </div>
  );
}

type LumaWindow = Window & { luma?: { initCheckout?: () => void } };
const connectLuma = () => (window as LumaWindow).luma?.initCheckout?.();

export function Tickets({ earlyBird }: { earlyBird: boolean }) {
  const early = useEarlyBird(earlyBird);
  useEffect(connectLuma, [early]);
  return (
    <section
      id="pricing"
      className="py-14 lg:py-24 scroll-mt-20"
      style={{
        background:
          'linear-gradient(180deg, #03060D 0%, rgba(3,6,13,0) 50%, #03060D 100%),' +
          'linear-gradient(0deg, rgba(3,6,13,0.65), rgba(3,6,13,0.65)),' +
          'linear-gradient(90deg, #118BAC 0%, #EB3030 100%)',
      }}
    >
      {/* Luma looks this script up by its id. onReady also runs when a visitor
          comes back to the homepage from another page of the site. */}
      <Script id="luma-checkout" src="https://embed.lu.ma/checkout-button.js" onReady={connectLuma} />
      <div className="container">
        <SectionHead
          kicker="2027 tickets"
          title="Tickets and bundles"
          sub={early ? 'Early Bird tickets are open until March 31, 2027.' : undefined}
        />
        <SeatsBar />

        <h3 className="mt-14 display text-[20px] md:text-[22px] font-semibold uppercase text-white">
          Individual tickets
        </h3>
        <div className="mt-8 grid gap-6 md:gap-5 md:grid-cols-3">
          {INDIVIDUAL_TICKETS.map((t) => (
            <TicketCard key={t.id} t={t} early={early} team={false} />
          ))}
        </div>

        <h3 className="mt-16 display text-[20px] md:text-[22px] font-semibold uppercase text-white">
          Team bundles
        </h3>
        <div className="mt-8 grid gap-6 md:gap-5 md:grid-cols-3">
          {TEAM_TICKETS.map((t) => (
            <TicketCard key={t.id} t={t} early={early} team />
          ))}
        </div>

        <p className="mt-10 mx-auto max-w-[1160px] md:text-center text-[15px] text-white/75 leading-[1.6]">
          Refunds and name changes are open until August 20, 2027, and each bundle uses one company
          email domain. For changes or groups of ten or more,{' '}
          <Link href="/#contact" className="underline text-white hover:text-[var(--red)]">
            contact us
          </Link>
          .
        </p>
      </div>
    </section>
  );
}

/* ───────────────────────────── PROGRAM OUTLINE ───────────────────────────── */

export function OutlineList() {
  return (
    <>
      <p className="text-[15px] md:text-[16px] font-semibold text-[#86DFF7]">{OUTLINE_NOTE}</p>
      <ol className="mt-6 md:mt-8 space-y-5 md:space-y-0">
        {OUTLINE.map((d) => (
          <li
            key={d.n}
            className="rounded-2xl border border-white/15 p-6 md:rounded-none md:border-x-0 md:border-b-0 md:border-white/10 md:p-0 md:py-8 grid grid-cols-1 md:grid-cols-[180px_1fr_170px] lg:grid-cols-[210px_1fr_260px] md:items-start gap-4 md:gap-8"
          >
            <div className="flex items-baseline justify-between gap-4 md:block">
              <div className="display text-[16px] md:text-[24px] font-semibold leading-[120%] text-white uppercase">
                {d.n}
              </div>
              <div className="md:mt-2 text-[13px] md:text-[15px] font-semibold leading-[130%] text-[#86DFF7]">
                {d.date}
              </div>
            </div>
            <div>
              <h3 className="display text-[19px] md:text-[23px] font-bold uppercase leading-[1.25] tracking-[-0.005em] text-white">
                {d.title}
              </h3>
              <p className="mt-2 text-[14px] md:text-[15px] font-semibold text-white/85">{d.where}</p>
              {d.details.map((line) => (
                <p key={line} className="mt-1 text-[14px] md:text-[15px] text-white/65 leading-[1.6]">
                  {line}
                </p>
              ))}
            </div>
            <ul className="flex flex-wrap gap-1.5 md:justify-end">
              {d.who.map((w) => (
                <li
                  key={w}
                  className="inline-flex items-center rounded-full border border-white/40 px-3 py-[7px] text-[11px] font-bold tracking-[0.06em] uppercase text-white"
                >
                  {w}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </>
  );
}

export function PartyPass() {
  return (
    <section id="party-pass" className="bg-[#03060d] scroll-mt-20">
      <div className="container pb-14 lg:pb-24">
        <div className="rounded-[28px] border border-white/15 bg-[#06101a]/50 p-7 md:p-12">
          <h2 className="display text-[24px] md:text-[32px] font-semibold uppercase text-white">Party Pass</h2>
          <p className="mt-5 max-w-[860px] text-[15px] md:text-[16px] text-white/75 leading-[1.7]">
            {PARTY_PASS_TEXT}
          </p>
          {PARTY_PASS_LINK ? (
            <CtaButton href={PARTY_PASS_LINK} className="mt-7 w-full md:w-auto">
              Get a Party Pass
            </CtaButton>
          ) : (
            <p className="mt-5 text-[15px] md:text-[16px] font-semibold text-white">
              Party Passes will be on sale soon.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────── 2026 RESULTS ────────────────────────────── */

export function Stats2026() {
  return (
    <dl className="grid grid-cols-2 md:grid-cols-5 gap-px rounded-2xl overflow-hidden bg-[var(--line)] border border-[var(--line)]">
      {STATS_2026.map(([n, label]) => (
        <div
          key={label}
          className="bg-[#03060d] px-3 py-7 text-center flex flex-col-reverse justify-end max-md:last:odd:col-span-2"
        >
          <dt className="mt-2.5 text-[12px] uppercase tracking-[0.12em] text-white/60 font-bold">{label}</dt>
          <dd className="display text-[32px] md:text-[40px] font-semibold text-white leading-none tabular-nums">
            {n}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function PhotoGrid({ photos = PHOTOS_2026 }: { photos?: { src: string; alt: string }[] }) {
  return (
    <div className="grid gap-4 md:gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
      {photos.map((p) => (
        <div key={p.src} className="relative aspect-[3/2] rounded-xl overflow-hidden bg-white/5">
          <Image
            src={p.src}
            alt={p.alt}
            fill
            className="object-cover"
            sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
          />
        </div>
      ))}
    </div>
  );
}

/* ───────────────────────────────── QUOTES ────────────────────────────────── */

export type Quote = { text: string; name: string; role: string; year: string; img: string; logo?: boolean };

export function QuoteGrid({ quotes }: { quotes: Quote[] }) {
  return (
    <div className={`grid gap-5 ${quotes.length % 3 === 0 ? 'md:grid-cols-3' : 'md:grid-cols-2'}`}>
      {quotes.map((q) => (
        <figure
          key={q.name}
          className="rounded-2xl border border-white/10 p-6 md:p-7 bg-[#06101a]/40 flex flex-col"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/figma-assets/quote-red.png" alt="" className="w-9 h-auto mb-4 self-start" />
          <blockquote className="text-[15px] md:text-[16px] text-white/85 leading-[1.55] flex-1">{q.text}</blockquote>
          <figcaption className="mt-6 flex items-center gap-3">
            <div className="relative w-10 h-10 shrink-0 rounded-full overflow-hidden bg-white/10 ring-1 ring-white/15">
              <Image
                src={q.img}
                alt=""
                fill
                className={q.logo ? 'object-contain p-1.5 brightness-0 invert' : 'object-cover'}
                sizes="40px"
              />
            </div>
            <div>
              <div className="text-[14px] font-bold text-white leading-tight">
                {q.name} <span className="font-semibold text-[#86DFF7]">({q.year})</span>
              </div>
              <div className="text-[12px] text-white/60 leading-tight mt-1">{q.role}</div>
            </div>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

/* ──────────────────────────────── SPONSORS ───────────────────────────────── */

const TIER_ORDER = ['platinum', 'gold', 'silver', 'bronze'] as const;
type TierKey = (typeof TIER_ORDER)[number];

const TIER_CARD: Record<TierKey, { h: string; cols: string }> = {
  platinum: { h: 'h-[140px] md:h-[200px]', cols: 'grid-cols-1 max-w-[372px] mx-auto w-full' },
  gold: { h: 'h-[120px] md:h-[180px]', cols: 'grid-cols-1 sm:grid-cols-3' },
  silver: { h: 'h-[110px] md:h-[160px]', cols: 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4' },
  bronze: { h: 'h-[100px] md:h-[140px]', cols: 'grid-cols-2 sm:grid-cols-4' },
};

export function LogoCard({ logo, className = '' }: { logo: Logo; className?: string }) {
  const cls = `group flex items-center justify-center min-w-0 rounded-3xl border border-white/10 p-6 md:p-8 transition-colors hover:border-[var(--red)] ${className}`;
  const img = (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={logo.src}
      alt={logo.alt}
      className="block max-w-full opacity-70 transition-opacity group-hover:opacity-100"
      style={{ maxHeight: logo.h, width: 'auto', objectFit: 'contain', filter: 'brightness(0) invert(1)' }}
    />
  );
  return logo.href ? (
    <a href={logo.href} target="_blank" rel="noopener noreferrer" className={cls}>
      {img}
    </a>
  ) : (
    <div className={cls}>{img}</div>
  );
}

/** All nineteen 2026 logos, grouped by tier. */
export function SponsorWall2026() {
  return (
    <div className="flex flex-col gap-14 md:gap-20">
      {TIER_ORDER.map((tier) => (
        <div key={tier} className="flex flex-col gap-6">
          <h3 className="display uppercase text-center text-[18px] md:text-[24px] font-medium leading-[140%] text-[#EB3030]">
            {tier} sponsors
          </h3>
          <div className={`grid gap-4 md:gap-5 ${TIER_CARD[tier].cols}`}>
            {SPONSORS_2026[tier].map((l) => (
              <LogoCard key={l.alt} logo={l} className={TIER_CARD[tier].h} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

const TIERS_2027 = ['Platinum', 'Gold', 'Silver', 'Bronze'] as const;

const HOME_TIER = {
  Gold: { color: '#C9A65A', border: '2px solid #C9A65A', box: 'max-w-[520px] h-[160px] md:h-[200px]', tag: 'px-[18px] py-2 text-[13px]' },
  Silver: { color: '#D6DEE6', border: '1.5px solid rgba(214, 222, 230, 0.55)', box: 'max-w-[340px] h-[130px] md:h-[140px]', tag: 'px-3.5 py-[7px] text-[12px]' },
} as const;

/** Homepage version: only sponsors marked `home` in sponsors-data.ts, Gold and Silver. */
export function HomeSponsors2027() {
  return (
    <div className="flex flex-col gap-12 md:gap-14">
      {(['Gold', 'Silver'] as const).map((tier) => {
        const list = SPONSORS_2027.filter((s) => s.home && s.tier === tier);
        if (list.length === 0) return null;
        const t = HOME_TIER[tier];
        return (
          <div key={tier}>
            <h3
              className="mb-5 text-center display uppercase text-[18px] md:text-[20px] font-medium"
              style={{ color: t.color }}
            >
              {tier}
            </h3>
            <div className="flex flex-wrap justify-center gap-5">
              {list.map((s) => (
                <a
                  key={s.logo.alt}
                  href={s.logo.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group relative flex w-full items-center justify-center overflow-hidden rounded-3xl bg-[#06101a]/70 p-6 ${t.box}`}
                  style={{ border: t.border }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={s.logo.src}
                    alt={s.logo.alt}
                    className="block max-w-full opacity-70 transition-opacity group-hover:opacity-100"
                    style={{ maxHeight: s.logo.h, width: 'auto', objectFit: 'contain', filter: 'brightness(0) invert(1)' }}
                  />
                  {s.returning && (
                    <span
                      className={`absolute bottom-0 right-0 rounded-tl-2xl font-bold text-[#03060D] ${t.tag}`}
                      style={{ background: t.color }}
                    >
                      Returning
                    </span>
                  )}
                </a>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

/** The sponsors who have signed for 2027 so far, one row per tier. Empty tiers are skipped. */
export function SponsorCards2027() {
  return (
    <div className="flex flex-col gap-12 md:gap-14">
      {TIERS_2027.map((tier) => {
        const list = SPONSORS_2027.filter((s) => s.tier === tier);
        if (list.length === 0) return null;
        return (
          <div key={tier}>
            <h3 className="mb-5 text-center display uppercase text-[18px] md:text-[20px] font-medium text-[#EB3030]">
              {tier}
            </h3>
            <div className="flex flex-wrap justify-center gap-5">
              {list.map((s) => (
                <div key={s.logo.alt} className="w-full sm:w-[calc(50%-10px)] lg:w-[340px] text-center">
                  <LogoCard logo={s.logo} className="h-[130px] md:h-[170px]" />
                  {s.returning && (
                    <div className="mt-3 text-[13px] font-semibold text-white/65">Returning Sponsor 2026</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ──────────────────────────────── ARCHIVE ────────────────────────────────── */

export function ArchiveHero({
  title,
  dates,
  notice = 'This event has finished.',
  intro,
  image,
}: {
  title: React.ReactNode;
  dates: React.ReactNode;
  notice?: string;
  intro?: React.ReactNode;
  image?: string;
}) {
  return (
    <section id="top" className="relative isolate overflow-hidden bg-[#03060d]">
      {image && (
        <div className="absolute inset-0 -z-10">
          <Image src={image} alt="" fill priority className="object-cover object-center" sizes="100vw" />
          <div
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(180deg, rgba(3,6,13,0.55) 0%, rgba(3,6,13,0.85) 60%, #03060D 100%)',
            }}
          />
        </div>
      )}
      <div className="container pt-[130px] md:pt-[180px] lg:pt-[220px] pb-12 md:pb-16">
        <span className="inline-flex rounded-full border border-white/35 bg-black/30 px-4 py-2 text-[13px] font-semibold text-white">
          {notice}
        </span>
        <h1 className="mt-6 display uppercase font-semibold text-white text-[30px] md:text-[52px] leading-[112%] tracking-[-0.01em] max-w-[1000px]">
          {title}
        </h1>
        <p className="mt-5 text-[16px] md:text-[18px] font-semibold text-white/90 leading-[1.6] max-w-[760px]">
          {dates}
        </p>
        {intro && (
          <p className="mt-4 text-[16px] md:text-[18px] text-white/80 leading-[1.7] max-w-[760px]">{intro}</p>
        )}
        <CtaButton href="/" className="mt-8 w-full sm:w-auto">
          See the 2027 conference
        </CtaButton>
      </div>
    </section>
  );
}

const EDITIONS = [
  { year: '2019', href: '/2019' },
  { year: '2025', href: '/2025' },
  { year: '2026', href: '/2026' },
  { year: '2027', href: '/' },
];

/** Links from one past edition to the others and to 2027. */
export function OtherYears({ current }: { current: string }) {
  return (
    <section className="bg-[#03060d]">
      <div className="container pb-16 md:pb-24">
        <h2 className="display uppercase text-[20px] md:text-[24px] font-semibold text-white">Other years</h2>
        <ul className="mt-6 flex flex-wrap gap-3">
          {EDITIONS.filter((e) => e.year !== current).map((e) => (
            <li key={e.year}>
              <Link
                href={e.href}
                className="display inline-flex items-center gap-3 rounded-full border border-white/35 px-6 py-3.5 text-[14px] font-semibold text-white hover:border-[var(--red)] hover:text-[var(--red)] transition-colors"
              >
                {e.year === '2027' ? '2027 conference' : e.year}
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
