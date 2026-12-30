'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState, type FormEvent } from 'react';

import { EVENT } from '@/lib/event-2027';
import { CtaButton, PhotoGrid, SectionHead, TicketBanner } from '../_components/blocks';
import { KingswayCarousel } from '../_components/KingswayVideo';
import { FeaturedSpeakers } from '../_components/lineup-cards';
import { ArrowUpRight, BackToTop, Footer, Nav } from '../_components/shared';

/* ─────────────────────────────────── DATA ─────────────────────────────────── */

const BENEFITS = [
  {
    title: 'Full Logistics, Handled.',
    body: 'Invitation letters, airport pick-up and drop-off, hotel bookings. You land and focus on the talk and networking.',
    img: '/assets/full-logistics-handled.webp',
  },
  {
    title: '1 Full Day of Guided Shenzhen.',
    body: 'Huaqiangbei, Nantou walled city, tech companies, the bay, the factories. Not a tourist loop: the working city.',
    img: '/assets/guided-shenzhen.webp',
  },
  {
    title: "A Chinese Audience You Won't Find at Brighton or Pubcon.",
    body: "In 2026, 51% of our 481 participants were Chinese.",
    img: '/assets/chinese-audience.webp',
  },
  {
    title: 'Speakers Talk, Then They Stay.',
    body: 'Most stay through the week. The actual conversations happen on Day 1, 2 and 5 (after the stage).',
    img: '/assets/speakers-talk.webp',
  },
];

const LOOK_FOR = [
  {
    n: 1,
    title: 'Organic Growth Insights',
    body:
      'Grounded, forward-looking perspectives on international search and cross-border digital ecosystems.',
  },
  {
    n: 2,
    title: 'Results-Driven Tactics',
    body:
      'Practical frameworks rooted in real-world execution, backed by technical workflows and data.',
  },
  {
    n: 3,
    title: 'Sharing, Not Selling',
    body:
      'An open-playbook approach focused on revealing your best strategic breakthroughs without holding back.',
  },
  {
    n: 4,
    title: 'Full-Week Immersion',
    body:
      'Immerse yourself in the community building genuine relationships rather than dropping in for a flight.',
  },
];

const DONT_WANT = [
  {
    n: 1,
    title: 'Theorists without Data',
    body:
      'High-level commentary, subjective opinions, or basic trend pieces that senior SEOs already know.',
  },
  {
    n: 2,
    title: 'Recycled or AI Decks',
    body:
      'Pre-packaged circuit talks or surface-level, AI-generated presentations lacking original human insight.',
  },
  {
    n: 3,
    title: 'Disguised Sales Pitches',
    body:
      'Commercial calls-to-action, service offers, or product pitches hidden inside educational slots.',
  },
  {
    n: 4,
    title: 'Closed-Minded Mindsets',
    body:
      'Cynicism toward East-West collaboration or a lack of genuine curiosity to explore the region.',
  },
];

const SPEAKER_QUOTES = [
  {
    text:
      'The clearest business ROI of any conference I have attended. I should have tapped this market years ago.',
    name: 'Mike Dee',
    role: '2025 Speaker',
    img: '/assets/mike-dee.jpg',
  },
  {
    text:
      'There are very few opportunities for Western and Chinese SEOs to be in the same room in real life. This one is unique.',
    name: 'Zack Franklin',
    role: '2025 Speaker',
    img: '/assets/zack-franklin.jpg',
  },
  {
    text:
      'I got to tour around a little bit and it kind of reminded me, this is like the US. Super developed. Very quiet, very organized.',
    name: 'Stewart Vickers (SEO Jesus)',
    role: '2025 Speaker',
    img: '/assets/stewart-vickers.jpg',
  },
];

/* ────────────────────────────────── ICONS ──────────────────────────────────── */

function CheckCircleIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={className} aria-hidden="true">
      <circle cx="10" cy="10" r="9" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M6 10l3 3 5-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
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
          src="/assets/speakers-hero.webp"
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

      <div className="container pt-[220px] md:pt-[260px] lg:pt-[340px] pb-12 md:pb-20">
        {/* Date / venue badge */}
        <div className="flex flex-col items-start gap-1 sm:flex-row sm:items-center sm:gap-2 mb-6 md:mb-8">
          <span
            style={{
              color: '#F9F9F9',
              fontFamily: 'General Sans, system-ui, sans-serif',
              fontSize: 14,
              fontStyle: 'normal',
              fontWeight: 600,
              lineHeight: '160%',
              opacity: 0.8,
            }}
          >
            {EVENT.dates}
          </span>
          <span className="hidden sm:block w-1 h-1 rounded-full bg-white" aria-hidden />
          <span
            style={{
              color: '#F9F9F9',
              fontFamily: 'General Sans, system-ui, sans-serif',
              fontSize: 14,
              fontStyle: 'normal',
              fontWeight: 500,
              lineHeight: '150%',
              opacity: 0.67,
            }}
          >
            {EVENT.venues}
          </span>
        </div>

        {/* Headline */}
        <h1
          className="display uppercase text-white text-[24px] leading-[140%] md:text-[clamp(40px,7vw,64px)] md:leading-[120%]"
          style={{ letterSpacing: '-0.01em', fontWeight: 600 }}
        >
          <span className="block">Real Practitioners.</span>
          <span
            className="gradient-text-brand"
            style={{
              display: 'table',
              textTransform: 'uppercase',
              background: 'linear-gradient(90deg, #118BAC 0%, #FD4C4C 100%)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            One Stage.
          </span>
        </h1>

        <p
          className="mt-6 md:mt-8 max-w-[640px]"
          style={{
            color: '#F9F9F9',
            fontFamily: 'General Sans, system-ui, sans-serif',
            fontSize: 18,
            fontStyle: 'normal',
            fontWeight: 500,
            lineHeight: '170%',
          }}
        >
          Every speaker has shipped real work. No theorists. No professional keynoters.
        </p>
      </div>
    </section>
  );
}

/* ───────────────────────────── CALL FOR SPEAKERS ──────────────────────────── */

function CallForSpeakers() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleSpeakerInterest = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus('submitting');
    try {
      const res = await fetch('/api/speaker-interest', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error('Request failed');
      form.reset();
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  return (
    <section className="bg-[#03060d]">
      <div className="container py-12 md:py-24">
        <div
          id="apply"
          className="flex flex-col md:flex-row md:items-stretch self-stretch gap-16 md:gap-6"
          style={{
            padding: 'clamp(24px, 5vw, 64px)',
            justifyContent: 'space-between',
            borderRadius: 48,
            border: '1px solid rgba(249, 249, 249, 0.20)',
            background: '#03060D',
          }}
        >
          <div
            className="shrink-0 w-[297px] h-[297px] md:w-[505px] md:h-[517px] max-w-full"
            aria-hidden
            style={{
              borderRadius: 24,
              background:
                "url('/assets/jp-talk.webp') 50% / cover no-repeat #d3d3d3",
            }}
          />
          <div className="flex flex-col gap-6 md:max-w-[560px] md:w-full md:flex-1">
            <div className="flex flex-col gap-4 md:gap-3">
              <span
                className="uppercase"
                style={{
                  color: '#eb3030',
                  fontFamily: 'General Sans, system-ui, sans-serif',
                  fontSize: 11,
                  fontWeight: 600,
                  letterSpacing: 2,
                }}
              >
                Call for Speakers
              </span>
              <h3
                className="display uppercase text-white"
                style={{ fontSize: 'clamp(28px, 3vw, 36px)', fontWeight: 800, lineHeight: '110%' }}
              >
                Interested in speaking in 2027?
              </h3>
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
                Fill out the form below, and you&rsquo;ll be notified as soon as the speaker
                pitch form is ready.
              </p>
            </div>

            <form className="space-y-4" onSubmit={handleSpeakerInterest}>
              <input
                type="text"
                name="firstName"
                placeholder="First Name *"
                required
                className="w-full text-[16px] placeholder:text-white/45 focus:outline-none focus:border-[var(--teal)] text-white"
                style={{
                  display: 'flex',
                  height: '64px',
                  padding: '22px 24px',
                  alignItems: 'center',
                  gap: '8px',
                  alignSelf: 'stretch',
                  borderRadius: '20px',
                  border: '1px solid rgba(249, 249, 249, 0.10)',
                  background: 'transparent',
                }}
              />
              <input
                type="text"
                name="lastName"
                placeholder="Last Name *"
                required
                className="w-full text-[16px] placeholder:text-white/45 focus:outline-none focus:border-[var(--teal)] text-white"
                style={{
                  display: 'flex',
                  height: '64px',
                  padding: '22px 24px',
                  alignItems: 'center',
                  gap: '8px',
                  alignSelf: 'stretch',
                  borderRadius: '20px',
                  border: '1px solid rgba(249, 249, 249, 0.10)',
                  background: 'transparent',
                }}
              />
              <input
                type="url"
                name="linkedin"
                placeholder="Your LinkedIn profile URL (optional)"
                className="w-full text-[16px] placeholder:text-white/45 focus:outline-none focus:border-[var(--teal)] text-white"
                style={{
                  display: 'flex',
                  height: '64px',
                  padding: '22px 24px',
                  alignItems: 'center',
                  gap: '8px',
                  alignSelf: 'stretch',
                  borderRadius: '20px',
                  border: '1px solid rgba(249, 249, 249, 0.10)',
                  background: 'transparent',
                }}
              />
              <input
                type="email"
                name="email"
                placeholder="E-mail Address *"
                required
                className="w-full text-[16px] placeholder:text-white/45 focus:outline-none focus:border-[var(--teal)] text-white"
                style={{
                  display: 'flex',
                  height: '64px',
                  padding: '22px 24px',
                  alignItems: 'center',
                  gap: '8px',
                  alignSelf: 'stretch',
                  borderRadius: '20px',
                  border: '1px solid rgba(249, 249, 249, 0.10)',
                  background: 'transparent',
                }}
              />
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="display inline-flex w-full md:w-auto md:self-start rounded-full gradient-cta uppercase disabled:opacity-60"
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
                {status === 'submitting' ? 'Sending…' : 'Yes, Keep Me Updated'}
                <ArrowUpRight className="w-4 h-4" />
              </button>

              {status === 'success' && (
                <p
                  role="status"
                  className="text-[15px] leading-[150%] text-[var(--teal)]"
                  style={{ fontFamily: 'General Sans, system-ui, sans-serif' }}
                >
                  Thank you for your interest in speaking in 2027, we&rsquo;ll be in touch soon.
                </p>
              )}
              {status === 'error' && (
                <p
                  role="status"
                  className="text-[15px] leading-[150%] text-[#eb3030]"
                  style={{ fontFamily: 'General Sans, system-ui, sans-serif' }}
                >
                  Something went wrong. Please try again or email jp@shenzhenseoconference.com.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────── PAST SPEAKERS ────────────────────────────── */

function PastSpeakers() {
  return (
    <section id="speakers" className="bg-[#03060d] scroll-mt-16">
      <div className="container py-12 md:py-24">
        <SectionHead
          kicker="On our stage before"
          title="Past speakers"
          sub={
            <>
              {EVENT.firstSpeakers} 78 past speakers have told us they would like to come back.
            </>
          }
          center={false}
        />
        <div className="mt-10">
          <FeaturedSpeakers />
        </div>
        <CtaButton href="/2026/speakers" variant="outline" className="mt-10 w-full sm:w-auto">
          See all 2026 speakers
        </CtaButton>
      </div>
    </section>
  );
}

/* ──────────────────────────────── ROOM IN 2026 ────────────────────────────── */

function Room2026() {
  return (
    <section className="bg-[#03060d]">
      <div className="container py-12 md:py-24">
        <SectionHead
          kicker="The 2026 conference"
          title="What the room looked like"
          sub="53 speakers and 481 participants from 49 countries."
          center={false}
        />
        <div className="mt-10">
          <PhotoGrid />
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────────── WHAT SPEAKERS GET ──────────────────────────── */

function PullQuoteCarousel() {
  return (
    <div className="grid gap-5 md:grid-cols-3 self-stretch mt-4">
      {SPEAKER_QUOTES.map((q) => (
        <div
          key={q.name}
          className="flex flex-col items-start"
          style={{
            padding: 'clamp(24px, 3vw, 32px)',
            gap: 24,
            borderRadius: 32,
            border: '1px solid rgba(249, 249, 249, 0.20)',
            background: 'transparent',
          }}
        >
          <svg
            viewBox="0 0 64 50"
            aria-hidden="true"
            style={{ width: 40, height: 36, color: '#eb3030' }}
          >
            <path
              fill="currentColor"
              d="M0 50V28C0 12 9 2 24 0l3 7c-7 2-12 8-12 14h12v29H0Zm37 0V28c0-16 9-26 24-28l3 7c-7 2-12 8-12 14h12v29H37Z"
            />
          </svg>

          <p
            className="display text-white"
            style={{
              fontSize: 16,
              fontWeight: 500,
              lineHeight: '160%',
              letterSpacing: '-0.005em',
            }}
          >
            {q.text}
          </p>

          <div className="flex items-center gap-3 mt-auto">
            <div
              aria-label={q.name}
              role="img"
              className="shrink-0"
              style={{
                width: 48,
                height: 48,
                borderRadius: 48,
                background: `url('${q.img}') #d3d3d3 50% 30% / cover no-repeat`,
              }}
            />
            <div className="flex flex-col items-start">
              <span
                className="display"
                style={{
                  color: '#F9F9F9',
                  fontFamily: 'Unbounded, system-ui, sans-serif',
                  fontSize: 16,
                  fontWeight: 500,
                  lineHeight: '160%',
                }}
              >
                {q.name}
              </span>
              <span
                style={{
                  color: '#F9F9F9',
                  fontFamily: 'General Sans, system-ui, sans-serif',
                  fontSize: 12,
                  fontWeight: 500,
                  lineHeight: '160%',
                }}
              >
                {q.role}
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function SpeakersGet() {
  return (
    <section className="bg-[#03060d]">
      <div className="container py-12 md:py-24 lg:py-[96px] flex flex-col gap-12 lg:gap-16">
        <div className="flex flex-col gap-6">
          <h2
            className="display uppercase text-white"
            style={{
              width: 691,
              maxWidth: '100%',
              color: '#F9F9F9',
              fontFamily: 'Unbounded, system-ui, sans-serif',
              fontSize: 'clamp(28px, 4vw, 36px)',
              fontWeight: 600,
              lineHeight: '140%',
              letterSpacing: '-1px',
            }}
          >
            <span className="inline md:block">What Speakers Get Here, </span>
            <span className="inline md:block">They Don&apos;t Get Elsewhere.</span>
          </h2>
          <p
            className="text-white/70 lg:whitespace-nowrap"
            style={{
              fontFamily: 'General Sans, system-ui, sans-serif',
              fontSize: 16,
              fontWeight: 400,
              lineHeight: '170%',
            }}
          >
            Most SEO conferences hand you a name badge and a slot. This one is built around the speakers.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {BENEFITS.map((b) => (
            <div
              key={b.title}
              className="rounded-2xl border border-white/10 hover:border-[var(--red)] transition-colors p-6 md:p-8 flex flex-col"
            >
              <div className="relative rounded-xl overflow-hidden aspect-[548/289] bg-white/5">
                <Image
                  src={b.img}
                  alt={b.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 548px"
                />
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(0,0,0,0) 60%, rgba(0,0,0,0.65) 100%)',
                  }}
                />
              </div>
              <div className="mt-5 flex flex-col gap-3">
                <h4
                  className="display uppercase text-white"
                  style={{ fontSize: 20, fontWeight: 700, lineHeight: '120%' }}
                >
                  {b.title}
                </h4>
                <p
                  className="text-white/65"
                  style={{
                    fontFamily: 'General Sans, system-ui, sans-serif',
                    fontSize: 14,
                    fontWeight: 400,
                    lineHeight: '170%',
                  }}
                >
                  {b.body}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Pull quote */}
        <PullQuoteCarousel />

        <div className="flex justify-center">
          <a
            href="#apply"
            className="inline-flex items-center gap-3 px-6 py-3 rounded-full border border-white/25 text-white hover:bg-white/5 transition-colors"
          >
            <span
              className="display uppercase tracking-[0.16em]"
              style={{ fontSize: 13, fontWeight: 600 }}
            >
              Apply to Speak for 2027
            </span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────── CRITERIA ─────────────────────────── */

function Criteria() {
  return (
    <section className="bg-[#03060d]">
      <div className="container py-12 md:py-24 lg:py-[96px] flex flex-col gap-12 lg:gap-16">
        <div className="flex flex-col gap-3">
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
            How We Pick Speakers
          </span>
          <h2
            className="display uppercase text-white"
            style={{
              fontFamily: 'Unbounded, system-ui, sans-serif',
              fontSize: 'clamp(28px, 3.5vw, 32px)',
              fontWeight: 600,
              lineHeight: '120%',
              letterSpacing: '-2px',
            }}
          >
            What We Look For. What We Don&apos;t.
          </h2>
          <p
            className="max-w-[600px]"
            style={{
              color: '#F9F9F9',
              opacity: 0.8,
              fontFamily: 'General Sans, system-ui, sans-serif',
              fontSize: 16,
              fontWeight: 400,
              lineHeight: '24px',
            }}
          >
            Being on this stage is not a favor. It&apos;s a filter.
          </p>
        </div>

        <div className="grid lg:grid-cols-[3fr_2fr]" style={{ gap: 32 }}>
          {/* Look for */}
          <div className="flex flex-col self-stretch" style={{ gap: 20 }}>
            <div
              className="display uppercase"
              style={{
                alignSelf: 'stretch',
                color: '#118BAC',
                fontFamily: 'Unbounded, system-ui, sans-serif',
                fontSize: 18,
                fontWeight: 600,
                lineHeight: '120%',
              }}
            >
              What We Look For
            </div>
            <div className="grid sm:grid-cols-2 flex-1 auto-rows-fr" style={{ gap: 16 }}>
              {LOOK_FOR.map((item) => (
                <div
                  key={item.n}
                  className="rounded-2xl flex flex-col items-center justify-center text-center"
                  style={{
                    border: '1px solid rgba(17, 139, 172, 0.45)',
                    background: 'transparent',
                    padding: '32px 24px',
                    gap: 16,
                    minHeight: 240,
                  }}
                >
                  <div
                    className="display"
                    style={{
                      color: '#118bac',
                      fontSize: 56,
                      fontWeight: 700,
                      lineHeight: '100%',
                    }}
                  >
                    {item.n}
                  </div>
                  <div
                    className="display uppercase text-white"
                    style={{
                      fontFamily: 'Unbounded, system-ui, sans-serif',
                      fontSize: 16,
                      fontWeight: 700,
                      lineHeight: '130%',
                      letterSpacing: '0.02em',
                    }}
                  >
                    {item.title}
                  </div>
                  <div
                    className="text-white/65"
                    style={{
                      fontFamily: 'General Sans, system-ui, sans-serif',
                      fontSize: 13,
                      fontWeight: 400,
                      lineHeight: '160%',
                    }}
                  >
                    {item.body}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Don't want */}
          <div className="flex flex-col self-stretch" style={{ gap: 20 }}>
            <div
              className="display uppercase"
              style={{
                alignSelf: 'stretch',
                color: '#EB3030',
                fontFamily: 'Unbounded, system-ui, sans-serif',
                fontSize: 18,
                fontWeight: 600,
                lineHeight: '120%',
              }}
            >
              What We Don&apos;t Want
            </div>
            <ul className="grid grid-cols-1 flex-1 self-stretch auto-rows-fr" style={{ gap: 16 }}>
              {DONT_WANT.map((item) => (
                <li
                  key={item.n}
                  className="flex items-center rounded-2xl self-stretch"
                  style={{
                    gap: 16,
                    padding: 24,
                    border: '1px solid rgba(235, 48, 48, 0.45)',
                    background: 'rgba(235, 48, 48, 0.06)',
                  }}
                >
                  <span
                    className="shrink-0 rounded-full"
                    aria-hidden
                    style={{
                      width: 10,
                      height: 10,
                      background: '#eb3030',
                    }}
                  />
                  <span className="sr-only">{item.n}.</span>
                  <div className="flex flex-col gap-2">
                    <span
                      className="display uppercase text-white"
                      style={{
                        fontFamily: 'Unbounded, system-ui, sans-serif',
                        fontSize: 16,
                        fontWeight: 700,
                        lineHeight: '130%',
                      }}
                    >
                      {item.title}
                    </span>
                    <span
                      className="text-white"
                      style={{
                        fontFamily: 'General Sans, system-ui, sans-serif',
                        fontSize: 14,
                        fontWeight: 400,
                        lineHeight: '160%',
                      }}
                    >
                      {item.body}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ──────────────────────────────────── PAGE ────────────────────────────────── */

export default function SpeakersPage() {
  return (
    <main className="home5-root">
      <Nav linkBase="/" />
      <Hero />
      <CallForSpeakers />
      <PastSpeakers />
      <Room2026 />
      <KingswayCarousel listId="25009" title="Past Speaker Insights" />
      <SpeakersGet />
      <Criteria />
      <TicketBanner title={<>400 tickets. <span className="whitespace-nowrap">Six days.</span> <span className="block">September <span className="whitespace-nowrap">19–24, 2027.</span></span></>} />
      <Footer linkBase="/" />
      <BackToTop />
    </main>
  );
}
