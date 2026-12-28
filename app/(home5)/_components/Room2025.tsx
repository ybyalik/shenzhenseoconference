'use client';

import { useState } from 'react';

/** Photos from the 2025 conference, one day at a time. */
const DAYS = [
  { label: 'Day 1 of 4', heading: 'Curated Shenzhen Tours', a: '/assets/day1a.png', b: '/assets/day1b.webp', c: '/assets/day1c.webp' },
  { label: 'Day 2 of 4', heading: 'Breakout Session & VIP Networking', a: '/assets/day2a.webp', b: '/assets/day2b.webp', c: '/assets/day2c.webp' },
  { label: 'Day 3 of 4', heading: 'Main Stage Talks', a: '/assets/day3a.webp', b: '/assets/day3b.webp', c: '/assets/day3c.webp' },
  { label: 'Day 4 of 4', heading: 'Main Stage Talks', a: '/assets/day4a.webp', b: '/assets/day4b.webp', c: '/assets/day4c.webp' },
];

export function Room2025() {
  const [day, setDay] = useState(2); // opens on Day 3, the main stage

  return (
    <section className="bg-[#03060d]">
      <div className="container py-12 md:py-24 lg:py-[96px] flex flex-col gap-12 lg:gap-16">
        {/* Heading + side blurb */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-12">
          <h2
            className="display uppercase text-white"
            style={{
              fontSize: 'clamp(28px, 3.5vw, 40px)',
              fontWeight: 600,
              lineHeight: '120%',
              letterSpacing: '-2px',
            }}
          >
            <span className="block">What the Room</span>
            <span className="block">Looked Like in 2025</span>
          </h2>
          <p
            className="text-white/60 md:max-w-[480px]"
            style={{
              fontFamily: 'General Sans, system-ui, sans-serif',
              fontSize: 14,
              fontWeight: 400,
              lineHeight: '160%',
            }}
          >
            Four days at The Ritz-Carlton, Shenzhen. Use the arrows to go through each day.
          </p>
        </div>

        {/* Day slider header: single day shown, arrows cycle through */}
        <div className="flex items-end justify-between gap-4 flex-wrap md:flex-nowrap">
          <div className="flex flex-col items-start gap-1 text-left">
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
              {DAYS[day].label}
            </span>
            <span
              className="display uppercase"
              style={{
                color: '#F9F9F9',
                fontSize: 'clamp(20px, 2.5vw, 28px)',
                fontWeight: 700,
                lineHeight: '120%',
              }}
            >
              {DAYS[day].heading}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Previous day"
              onClick={() => setDay((d) => (d - 1 + DAYS.length) % DAYS.length)}
              className="flex items-center justify-center hover:bg-white/5 transition-colors"
              style={{
                padding: 16,
                gap: 8,
                borderRadius: 100,
                border: '1px solid rgba(249, 249, 249, 0.20)',
                background: 'transparent',
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/figma-assets/arrow-left.svg" alt="" className="w-6 h-6" />
            </button>
            <button
              type="button"
              aria-label="Next day"
              onClick={() => setDay((d) => (d + 1) % DAYS.length)}
              className="flex items-center justify-center hover:bg-white/5 transition-colors"
              style={{
                padding: 16,
                gap: 8,
                borderRadius: 100,
                border: '1px solid rgba(249, 249, 249, 0.20)',
                background: 'transparent',
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/figma-assets/arrow-right.svg" alt="" className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Gallery: 1 large + 2 stacked, swapped per active day */}
        <div className="grid gap-4 md:grid-cols-[1.6fr_1fr] md:auto-rows-[210px]">
          <div className="relative md:row-span-2 rounded-lg overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={DAYS[day].a}
              alt={`2025 conference, ${DAYS[day].label}: ${DAYS[day].heading}`}
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>
          <div className="relative rounded-lg overflow-hidden h-[180px] md:h-auto">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={DAYS[day].b}
              alt=""
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>
          <div className="relative rounded-lg overflow-hidden h-[180px] md:h-auto">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={DAYS[day].c}
              alt=""
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
