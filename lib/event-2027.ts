/**
 * Every fact about the 2027 conference that appears on more than one page:
 * dates, tickets, checkout links, sponsor packages, the program outline and
 * the 2026 results. Change it here and every page follows.
 */

export const EVENT = {
  name: 'Shenzhen SEO Conference 2027',
  dates: 'September 19–24, 2027',
  venues: 'The St. Regis Shenzhen + MGM Shenzhen',
  tagline: 'The largest international SEO event in China',
  refundUntil: 'August 20, 2027',
  earlyBirdEnds: 'March 31, 2027',
  firstSpeakers: 'The first 2027 speakers will be announced in March 2027.',
} as const;

export const SUPPORT_EMAIL = 'support@shenzhenseoconference.com';

/* ───────────────────────────── EARLY BIRD SWITCH ─────────────────────────── */

// Early Bird runs through March 31, 2027. Prices change by themselves at
// midnight on April 1 in Shenzhen (UTC+8), for tickets and sponsor packages.
// The checkout page on the ticket platform has to be switched there as well.
export const EARLY_BIRD_ENDS_AT = Date.parse('2027-04-01T00:00:00+08:00');

export const isEarlyBird = (now: number = Date.now()) => now < EARLY_BIRD_ENDS_AT;

/* ──────────────────────────────── TICKETS ────────────────────────────────── */

export type TicketId = 'standard' | 'deluxe' | 'vip' | 'team3' | 'team5' | 'team8';

/**
 * PASTE THE SIX CHECKOUT LINKS HERE, between the quotes.
 * While a link is empty, that ticket's button opens an email to the team
 * instead, so nobody lands on a checkout that is closed.
 */
export const CHECKOUT_LINKS: Record<TicketId, string> = {
  standard: '',
  deluxe: '',
  vip: '',
  team3: '',
  team5: '',
  team8: '',
};

/** Party Pass checkout. Until it is filled in, the page says "on sale soon". */
export const PARTY_PASS_LINK = '';

export type Ticket = {
  id: TicketId;
  name: string;
  early: number;
  regular: number;
  forWho: string;
  bullets: string[];
  popular?: boolean;
};

export const INDIVIDUAL_TICKETS: Ticket[] = [
  {
    id: 'standard',
    name: 'Standard',
    early: 600,
    regular: 700,
    forWho: 'For SEO practitioners',
    bullets: [
      'Main conference talks, Days 3–4',
      'Light breakfast, lunch, light dinner and coffee on both days',
      'Opening and closing parties',
    ],
  },
  {
    id: 'deluxe',
    name: 'Deluxe',
    early: 900,
    regular: 1050,
    forWho: 'For marketing directors and agency leads',
    bullets: [
      'Everything in Standard',
      'Day 1 city tours or SEO workshops',
      'Day 2 SEO Mastermind and Matchmaking',
      'Networking parties on both evenings',
    ],
    popular: true,
  },
  {
    id: 'vip',
    name: 'VIP',
    early: 1800,
    regular: 2100,
    forWho: 'For executives and founders',
    bullets: [
      'Everything in Deluxe',
      'Day 5 VIP networking',
      'One night at MGM Shenzhen',
      'Airport pick-up and drop-off',
    ],
  },
];

export const TEAM_TICKETS: Ticket[] = [
  {
    id: 'team3',
    name: '3-person',
    early: 2750,
    regular: 3000,
    forWho: 'For a small team',
    bullets: ['1 VIP ticket', '1 Deluxe ticket', '1 Standard ticket'],
  },
  {
    id: 'team5',
    name: '5-person',
    early: 3750,
    regular: 4000,
    forWho: 'For a growing team',
    bullets: ['1 VIP ticket', '2 Deluxe tickets', '2 Standard tickets'],
    popular: true,
  },
  {
    id: 'team8',
    name: '8-person',
    early: 6500,
    regular: 7000,
    forWho: 'For a whole department',
    bullets: ['2 VIP tickets', '3 Deluxe tickets', '3 Standard tickets'],
  },
];

export const usd = (n: number) => `$${n.toLocaleString('en-US')}`;

/* ──────────────────────────────── VIDEO ──────────────────────────────────── */

/**
 * The 30-second 2027 video, shown under the first screen of the homepage.
 * Left empty on purpose: the current file (/video/2027-preview.mp4) still
 * says "Super Early Bird" and "30% off". Put the path of the new cut here and
 * the section appears.
 */
export const PREVIEW_2027_VIDEO = '';

/* ─────────────────────────────── GUARANTEES ──────────────────────────────── */

export const GUARANTEES = [
  {
    id: 'goal',
    title: 'Hit-your-goal guarantee',
    body: "Buy a ticket, tell us your goal by August 20, 2027, and join us in Shenzhen. We will help you reach it. If we don't do what we promised, you get a full refund. If we do and you still don't reach your goal, you get half back.",
  },
  {
    id: 'partnership',
    title: 'Partnership guarantee',
    body: 'If a deal you make at this conference goes wrong, we step in and help with the communication, for free.',
  },
  {
    id: 'refund',
    title: '100% refundable',
    body: 'Get your money back or change the name on your ticket until August 20, 2027. Both go through our team.',
  },
] as const;

/* ──────────────────────────── PROGRAM OUTLINE ────────────────────────────── */

export type OutlineDay = {
  n: string;
  date: string;
  title: string;
  where: string;
  details: string[];
  who: string;
  partyPass?: boolean;
};

export const OUTLINE_NOTE = 'Program outline. The full agenda will be published later.';

export const OUTLINE: OutlineDay[] = [
  {
    n: 'Day 0',
    date: 'Sunday, Sep 19',
    title: 'Free side event',
    where: 'Venue to be announced',
    details: ['Afternoon talks and networking.'],
    who: 'Free, by application',
  },
  {
    n: 'Day 1',
    date: 'Monday, Sep 20',
    title: 'City tours and SEO workshops',
    where: 'The St. Regis Shenzhen',
    details: ['Casual networking party in the evening, venue to be announced.'],
    who: 'Deluxe, VIP',
    partyPass: true,
  },
  {
    n: 'Day 2',
    date: 'Tuesday, Sep 21',
    title: 'SEO Mastermind and Matchmaking',
    where: 'The St. Regis Shenzhen',
    details: [
      'SEO Mastermind in the morning, SEO Matchmaking in the afternoon.',
      'Casual networking party in the evening, venue to be announced.',
    ],
    who: 'Deluxe, VIP',
    partyPass: true,
  },
  {
    n: 'Day 3',
    date: 'Wednesday, Sep 22',
    title: 'Main stage talks and sponsor expo',
    where: 'The St. Regis Shenzhen',
    details: [
      'Light breakfast, lunch and light dinner.',
      'Opening party, venue to be announced.',
    ],
    who: 'All ticket holders',
    partyPass: true,
  },
  {
    n: 'Day 4',
    date: 'Thursday, Sep 23',
    title: 'Main stage talks and sponsor expo',
    where: 'The St. Regis Shenzhen',
    details: [
      'Light breakfast, lunch and light dinner.',
      'Closing party, venue to be announced.',
    ],
    who: 'All ticket holders',
    partyPass: true,
  },
  {
    n: 'Day 5',
    date: 'Friday, Sep 24',
    title: 'VIP networking and beachfront dinner',
    where: 'MGM Shenzhen',
    details: [],
    who: 'VIP',
  },
];

export const PARTY_PASS_TEXT =
  'There is a party every evening from Day 1 to Day 4: casual networking parties on Days 1 and 2, the opening party on Day 3 and the closing party on Day 4. Parties are for ticket holders only. To bring a guest, you need a Party Pass for them: $30 for each networking party (Deluxe and VIP ticket holders only), $50 for the opening party and $50 for the closing party. One guest per ticket holder at each party.';

/* ───────────────────────────── 2026 RESULTS ──────────────────────────────── */

export const STATS_2026: [string, string][] = [
  ['481', 'Attendees'],
  ['49', 'Countries'],
  ['53', 'Speakers'],
  ['19', 'Sponsors'],
];

export const PHOTOS_2026: { src: string; alt: string }[] = [
  { src: '/assets/2026/main-hall.webp', alt: 'The main hall at the 2026 conference, seen from the back of the room' },
  { src: '/assets/2026/sponsor-expo.webp', alt: 'Attendees at the 2026 sponsor booths' },
  { src: '/assets/2026/audience-applause.webp', alt: 'The 2026 audience applauding a main stage talk' },
  { src: '/assets/2026/opening-stage.webp', alt: 'The 2026 main stage with the Shenzhen skyline on screen' },
  { src: '/assets/2026/stage-duo.webp', alt: 'Two speakers on the 2026 main stage' },
  { src: '/assets/2026/audience-photos.webp', alt: 'Attendees taking photos of a slide at the 2026 conference' },
];

/** The twelve 2026 speakers shown on the homepage, /speakers and /2026. */
export const FEATURED_2026 = [
  'Lily Ray',
  'Gary Illyes',
  'Eli Schwartz',
  'Sasha Gusain',
  'Lars Lofgren',
  'Nick Drewe',
  'Josh Blyskal',
  'Nick White',
  'Nik Ranger',
  'Owain Lloyd-Williams',
  'Mao Kawana',
  'Loki Yan',
];

/* ─────────────────────────────── SPONSORSHIP ─────────────────────────────── */

export type SponsorPackage = {
  name: 'Platinum' | 'Gold' | 'Silver' | 'Bronze';
  early: number;
  regular: number;
  slots: string;
  booth: string;
  intro: string;
  warmIntros: string;
  tickets: string;
  vip: string;
};

export const SPONSOR_PACKAGES: SponsorPackage[] = [
  { name: 'Platinum', early: 32200, regular: 35000, slots: '2', booth: 'Premium, custom-designed', intro: '60 seconds', warmIntros: '10', tickets: '7', vip: '3' },
  { name: 'Gold', early: 14720, regular: 16000, slots: '5', booth: 'Medium', intro: '20 seconds', warmIntros: '5', tickets: '5', vip: '2' },
  { name: 'Silver', early: 8280, regular: 9000, slots: '10', booth: 'Small', intro: 'None', warmIntros: 'None', tickets: '3', vip: '1' },
  { name: 'Bronze', early: 5520, regular: 6000, slots: '5', booth: 'No booth', intro: 'None', warmIntros: 'None', tickets: '2', vip: '1' },
];
