import Image from 'next/image';
import Link from 'next/link';

import {
  FIELD_TALKS,
  KEYNOTES,
  LIGHTNING_TALKS,
  SIDE_EVENTS,
  VIP_NETWORKING,
  WORKSHOPS,
  speakerSlug,
  visibleSpeakers,
  type Speaker,
} from '@/lib/lineup';
import { FEATURED_2026 } from '@/lib/event-2027';

// Map full country names (as used in the speaker data) to ISO 3166-1 alpha-2 codes,
// then to flag emoji.
const COUNTRY_CODES: Record<string, string> = {
  'united states': 'US',
  usa: 'US',
  'united kingdom': 'GB',
  uk: 'GB',
  spain: 'ES',
  china: 'CN',
  denmark: 'DK',
  australia: 'AU',
  canada: 'CA',
  france: 'FR',
  switzerland: 'CH',
  japan: 'JP',
  'south korea': 'KR',
  germany: 'DE',
  russia: 'RU',
  luxembourg: 'LU',
  'hong kong': 'HK',
  egypt: 'EG',
  italy: 'IT',
  estonia: 'EE',
  india: 'IN',
  indonesia: 'ID',
  qatar: 'QA',
  singapore: 'SG',
  sweden: 'SE',
  thailand: 'TH',
  turkey: 'TR',
  belgium: 'BE',
};

const flagEmoji = (name: string) => {
  const cc = COUNTRY_CODES[name.trim().toLowerCase()];
  if (!cc) return name.trim(); // fall back to text for anything unmapped
  return String.fromCodePoint(...[...cc].map((c) => 0x1f1e6 + c.charCodeAt(0) - 65));
};

// Handles single countries and combos like "China & Australia" or "Egypt · Italy".
export const countryFlags = (country: string) =>
  country
    .split(/[&·]/)
    .map((c) => flagEmoji(c))
    .join(' ');

/** Every speaker in the public lineup has a profile page at /speakers/<slug>. */
export function SpeakerCard({ s }: { s: Speaker }) {
  return (
    <Link
      href={`/speakers/${speakerSlug(s.name)}`}
      className="group block h-full rounded-2xl bg-[#06101a]/60 p-4 md:p-6 border border-white/[0.06] hover:border-[var(--red)] transition-colors"
    >
      <div className="relative aspect-square rounded-xl overflow-hidden bg-white/5">
        <Image
          src={s.img}
          alt={s.name}
          fill
          className="object-cover grayscale-[12%]"
          sizes="(max-width: 768px) 50vw, 246px"
        />
      </div>
      <div className="mt-5 flex items-center justify-between gap-3">
        <div className="text-[18px] leading-none" title={s.country}>
          {countryFlags(s.country)}
        </div>
        {s.tag && (
          <span className="px-2.5 py-1 rounded-full text-[10px] font-bold tracking-[0.16em] uppercase bg-[var(--teal)] text-white">
            {s.tag}
          </span>
        )}
      </div>
      <div className="mt-3 text-[16px] md:text-[20px] font-bold text-white leading-tight group-hover:text-[var(--red)] transition-colors">
        {s.name}
      </div>
      {s.title && (
        <div className="mt-1.5 text-[12px] md:text-[14px] text-white/60 leading-snug line-clamp-2">{s.title}</div>
      )}
    </Link>
  );
}

const ALL = [...KEYNOTES, ...WORKSHOPS, ...FIELD_TALKS, ...LIGHTNING_TALKS, ...VIP_NETWORKING, ...SIDE_EVENTS];

/**
 * The twelve 2026 speakers shown on the homepage, /speakers and /2026.
 * `phoneLimit` hides the ones after it on phones. They stay in the HTML.
 */
export function FeaturedSpeakers({ phoneLimit = 12 }: { phoneLimit?: number }) {
  const list = FEATURED_2026.map((n) => ALL.find((s) => s.name === n)).filter((s): s is Speaker => !!s);
  return (
    <ul className="grid gap-4 md:gap-5 grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {list.map((s, i) => (
        <li key={s.name} className={i >= phoneLimit ? 'max-md:hidden' : undefined}>
          <SpeakerCard s={s} />
        </li>
      ))}
    </ul>
  );
}

const GROUPS: { title: string; speakers: Speaker[]; cols: string }[] = [
  { title: 'Keynotes', speakers: KEYNOTES, cols: 'lg:grid-cols-3' },
  { title: 'Workshops', speakers: WORKSHOPS, cols: 'lg:grid-cols-4' },
  { title: 'Field Talks', speakers: FIELD_TALKS, cols: 'lg:grid-cols-4' },
  { title: 'Lightning Talks', speakers: LIGHTNING_TALKS, cols: 'lg:grid-cols-5' },
  { title: 'VIP Networking', speakers: VIP_NETWORKING, cols: 'lg:grid-cols-4' },
  { title: 'Side Events', speakers: SIDE_EVENTS, cols: 'lg:grid-cols-5' },
];

/** The complete 2026 lineup, in its original groups. */
export function FullLineup2026() {
  return (
    <div className="flex flex-col gap-14">
      {GROUPS.map((g) => (
        <div key={g.title} className="flex flex-col gap-6">
          <h2 className="display uppercase text-white text-[24px] md:text-[32px] font-bold leading-[110%]">
            {g.title}
          </h2>
          <ul className={`grid gap-4 md:gap-5 grid-cols-2 md:grid-cols-3 ${g.cols}`}>
            {visibleSpeakers(g.speakers).map((s) => (
              <li key={s.name}>
                <SpeakerCard s={s} />
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
