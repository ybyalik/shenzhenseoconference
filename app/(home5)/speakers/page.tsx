'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState, type FormEvent } from 'react';

import { EVENT } from '@/lib/event-2027';
import { CtaButton, PhotoGrid, SectionHead, TicketBanner } from '../_components/blocks';
import { ShortVideos, type ShortVideo } from '../_components/ShortVideos';
import { FeaturedSpeakers } from '../_components/lineup-cards';
import { H1Kicker } from '../_components/sections';
import { ArrowUpRight, BackToTop, Footer, Nav } from '../_components/shared';

/* ─────────────────────────────────── DATA ─────────────────────────────────── */

const BENEFITS = [
  {
    title: 'Full Logistics, Handled.',
    body: 'Invitation letters, airport pick-up and drop-off, hotel bookings. You land and focus on the talk and networking.',
    img: '/assets/speakers/registration.webp',
    alt: 'Participants arriving at the registration desk, 2026',
    position: '50% 60%',
  },
  {
    title: '1 Full Day of Guided Shenzhen.',
    body: 'Huaqiangbei, Nantou walled city, tech companies, the bay, the factories. Not a tourist loop: the working city.',
    img: '/assets/speakers/city-tour.webp',
    alt: 'Conference group on a walking tour in Shenzhen, 2026',
    position: '50% 70%',
  },
  {
    title: "A Chinese Audience You Won't Find at Brighton or Pubcon.",
    body: 'In 2026, 51% of our 481 participants were Chinese.',
    img: '/assets/speakers/chinese-participants.webp',
    alt: 'Chinese participants smiling in the audience, 2026',
    position: '50% 40%',
  },
  {
    title: 'Speakers Talk, Then They Stay.',
    body: 'Most stay through the week. The actual conversations happen on Day 1, 2 and 5, before and after the main stage.',
    img: '/assets/speakers/speakers-talking.webp',
    alt: 'Speakers in conversation at the venue, 2026',
    position: '50% 40%',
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

const QUOTES_2026 = [
  {
    text: "I've learnt lots of things from so many different people and hope to keep learning more here. Shenzhen 2027 is a must.",
    name: 'Max Hobbs',
    role: '2026 Speaker',
    img: '/assets/speakers/max-hobbs.webp',
  },
  {
    text: 'No matter how much anyone recommends you, unless you come and experience, you will really not understand the level of expertise that is being shared here.',
    name: 'Jabez Reuben',
    role: '2026 Speaker',
    img: '/assets/speakers/jabez-reuben.webp',
  },
  {
    text: "The topics are very sharp. They're very fast. They're very focused, and people are very good at what they do and talk about.",
    name: 'Jodie Chan',
    role: '2026 Speaker',
    img: '/assets/home/jodie-chan.webp',
  },
];

const QUOTES_2025 = [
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
    role: '2025 & 2026 Speaker',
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
          src="/assets/speakers/hero.webp"
          alt=""
          fill
          priority
          className="object-cover opacity-90 md:opacity-85"
          style={{ objectPosition: '50% 60%' }}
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

      <div className="container pt-[180px] md:pt-[260px] lg:pt-[300px] pb-12 md:pb-14">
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
          <H1Kicker>Speakers 2027</H1Kicker>
          <span className="block">Real Practitioners. </span>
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
      <div className="container pt-10 pb-12">
        <SectionHead
          kicker="2027 speakers"
          title={EVENT.firstSpeakers}
          sub="78 past speakers have told us they would like to come back. If you would like to speak in 2027, leave your details below."
          center={false}
        />
        <div
          id="apply"
          className="mt-9 flex scroll-mt-24 flex-col lg:flex-row lg:items-stretch gap-8 lg:gap-10"
          style={{
            padding: 'clamp(20px, 3vw, 32px)',
            borderRadius: 32,
            border: '1px solid rgba(249, 249, 249, 0.20)',
            background: '#03060D',
          }}
        >
          <div
            className="relative h-[300px] sm:h-[420px] lg:h-auto lg:w-[44%] shrink-0 overflow-hidden rounded-3xl"
            style={{
              background:
                'radial-gradient(circle at 78% 22%, #1c8fb3 0%, rgba(17,103,140,.75) 32%, rgba(10,30,60,0) 68%), radial-gradient(circle at 8% 100%, #EB3030 0%, rgba(160,32,60,.7) 34%, rgba(20,16,44,0) 70%), #0b1a33',
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo-white.webp"
              alt=""
              className="absolute left-5 top-5 w-[140px] lg:left-8 lg:top-[30px] lg:w-[190px]"
            />
            <Image
              src="/assets/speakers/jp-zhang.webp"
              alt="JP Zhang, founder of the Shenzhen SEO Conference, pointing at a screen"
              fill
              className="object-contain object-right-bottom"
              sizes="(min-width: 1024px) 540px, 100vw"
            />
          </div>
          <div className="flex w-full flex-col gap-[22px] lg:flex-1">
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
                style={{ fontSize: 'clamp(22px, 2.1vw, 29px)', fontWeight: 800, lineHeight: '110%' }}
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
                  height: '58px',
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
                  height: '58px',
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
                  height: '58px',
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
                  height: '58px',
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

/* ─────────────────────────────── 2026 SPEAKERS ────────────────────────────── */

function Speakers2026() {
  return (
    <section id="speakers" className="bg-[#03060d] scroll-mt-16">
      <div className="container py-12">
        <SectionHead
          kicker="On stage in 2026"
          title="2026 speakers"
          sub="Twelve of the 55 speakers who joined us in 2026."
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
      <div className="container py-12">
        <SectionHead
          kicker="The 2026 conference"
          title="What the room looked like"
          sub="55 speakers and 481 participants from 49 countries."
          center={false}
        />
        <div className="mt-10">
          <PhotoGrid />
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────── SHORT VIDEOS ─────────────────────────────── */

const INSIGHTS: ShortVideo[] = [
  { id: '524a0be08e', host: 'kingsway', cover: '/assets/speakers/video-aleyda-solis.webp', label: 'Aleyda Solis: SEO, being where the user is', length: '0:54' },
  { id: '133b9b3083', host: 'kingsway', cover: '/assets/speakers/video-gary-illyes.webp', label: "Gary Illyes: “Don't panic!”", length: '0:34' },
  { id: 'f8cd9ad080', host: 'kingsway', cover: '/assets/speakers/video-marc-moeller.webp', label: 'Marc Moeller: the most asked question by SEOs', length: '0:45' },
];

function Insights() {
  return (
    <section className="bg-[#03060d]">
      <div className="container py-12 grid gap-9 lg:grid-cols-[300px_1fr] lg:items-center lg:gap-12">
        <SectionHead
          kicker="Short videos"
          title="Past speaker insights"
          sub="Three speakers from 2025, each in under a minute."
          center={false}
        />
        <ShortVideos videos={INSIGHTS} />
      </div>
    </section>
  );
}

/* ───────────────────────────── WHAT SPEAKERS GET ──────────────────────────── */

function SpeakerQuotes({ title, quotes }: { title: string; quotes: typeof QUOTES_2025 }) {
  return (
    <div>
    <h3 className="display uppercase mb-5 text-[18px] md:text-[20px] font-semibold text-[#F9F9F9]">{title}</h3>
    <div className="grid gap-5 md:grid-cols-3 self-stretch">
      {quotes.map((q) => (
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
    </div>
  );
}

function SpeakersGet() {
  return (
    <section className="bg-[#03060d]">
      <div className="container py-12 flex flex-col gap-10">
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
                  alt={b.alt}
                  fill
                  className="object-cover"
                  style={{ objectPosition: b.position }}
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
                <h3
                  className="display uppercase text-white"
                  style={{ fontSize: 20, fontWeight: 700, lineHeight: '120%' }}
                >
                  {b.title}
                </h3>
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

        <SpeakerQuotes title="What 2026 speakers told us" quotes={QUOTES_2026} />
        <SpeakerQuotes title="What 2025 speakers told us" quotes={QUOTES_2025} />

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
      <div className="container py-12 flex flex-col gap-10">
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
      <Speakers2026 />
      <Room2026 />
      <Insights />
      <SpeakersGet />
      <Criteria />
      <TicketBanner title={<>400 tickets. <span className="whitespace-nowrap">Six days.</span> <span className="block">September <span className="whitespace-nowrap">19–24, 2027.</span></span></>} />
      <Footer linkBase="/" />
      <BackToTop />
    </main>
  );
}
