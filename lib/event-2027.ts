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
  firstSpeakers: 'The first 2027 speakers will be announced in March 2027',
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

/** The 2027 event on Luma, where tickets are paid for. */
export const LUMA_EVENT = {
  id: 'evt-yEDKqGN2IOIq7W4',
  url: 'https://luma.com/event/evt-yEDKqGN2IOIq7W4',
} as const;

/**
 * Luma ticket type IDs. Each button opens the Luma checkout with its own
 * ticket already picked. The Early Bird ones stop selling on Luma at the end
 * of March 31, 2027.
 *
 * PASTE THE SIX REGULAR-PRICE IDS under `regular` BEFORE APRIL 1. While one is
 * empty, that button opens an email to the team from April 1, because Luma
 * would otherwise pick the first ticket still open: the free side event.
 */
export const LUMA_TICKETS: Record<'early' | 'regular', Record<TicketId, string>> = {
  early: {
    standard: 'ttype-AY7il9YNIjdxTGs',
    deluxe: 'ttype-aDR62waojHQFSmH',
    vip: 'ttype-pBLHxiWiD2a8zYh',
    team3: 'ttype-HbWVG0DrOl2mWDD',
    team5: 'ttype-IDdiTdOxza7RCjl',
    team8: 'ttype-8mIp6yU5cQYRsAj',
  },
  regular: {
    standard: '',
    deluxe: '',
    vip: '',
    team3: '',
    team5: '',
    team8: '',
  },
};

/**
 * SEATS SOLD SO FAR. Change this one number and the homepage bar, its text
 * and its length all follow. Count tickets sold on Luma plus those paid
 * outside it.
 */
export const SEATS_SOLD = 114;
export const SEATS_TOTAL = 400;

/** Party Pass checkout. Until it is filled in, the page says "on sale soon". */
export const PARTY_PASS_LINK = '';

export type Ticket = {
  id: TicketId;
  name: string;
  early: number;
  regular: number;
  forWho: string;
  bullets: string[];
  /** Shows the "Best value" label and the red button. */
  bestValue?: boolean;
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
    bestValue: true,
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
    bullets: ['1 VIP', '1 Deluxe', '1 Standard'],
  },
  {
    id: 'team5',
    name: '5-person',
    early: 3750,
    regular: 4000,
    forWho: 'For a growing team',
    bullets: ['1 VIP', '2 Deluxe', '2 Standard'],
  },
  {
    id: 'team8',
    name: '8-person',
    early: 6500,
    regular: 7000,
    forWho: 'For a whole department',
    bullets: ['2 VIP', '3 Deluxe', '3 Standard'],
  },
];

export const usd = (n: number) => `$${n.toLocaleString('en-US')}`;

/* ─────────────────────────────── GUARANTEES ──────────────────────────────── */

export const GUARANTEES = [
  {
    id: 'goal',
    title: 'Hit-your-goal guarantee',
    body: "Come with a goal. If you don't reach it, you get a partial or full refund.",
  },
  {
    id: 'partnership',
    title: 'Partnership guarantee',
    body: 'If a deal you make at this conference goes wrong, we step in and help with the communication, for free.',
  },
  {
    id: 'refund',
    title: 'Full refund until August 20, 2027',
    body: 'Get your money back or change the name on your ticket. Both go through our team.',
  },
] as const;

/** The three steps inside the goal guarantee card. */
export const GOAL_STEPS: [string, string][] = [
  ['Tell us your goal', 'By August 20, 2027. We confirm it in writing.'],
  ['Come to Shenzhen', 'Take part in the conference.'],
  ['Not reached?', 'Partial or full refund.'],
];

/* ──────────────────────────── PROGRAM OUTLINE ────────────────────────────── */

export type OutlineDay = {
  n: string;
  date: string;
  title: string;
  where: string;
  details: string[];
  /** One label per ticket type. */
  who: string[];
  /** Links to that day's sections on /agenda: [words, section id]. */
  links: [string, string][];
};

export const OUTLINE_NOTE = 'Program outline. The full agenda will be published later. Sponsor booths are open on Days 1–4.';

export const OUTLINE: OutlineDay[] = [
  {
    n: 'Day 0',
    date: 'Sunday, Sep 19',
    title: 'Free side event',
    where: 'Venue to be announced',
    details: ['Afternoon talks and networking.'],
    who: ['Free, by application'],
    links: [['Side event', 'side']],
  },
  {
    n: 'Day 1',
    date: 'Monday, Sep 20',
    title: 'City tours and SEO workshops',
    where: 'The St. Regis Shenzhen',
    details: ['Casual networking party in the evening, venue to be announced.'],
    who: ['Deluxe', 'VIP'],
    links: [
      ['City tours', 'tours'],
      ['3-hour SEO workshops', 'workshops'],
    ],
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
    who: ['Deluxe', 'VIP'],
    links: [
      ['SEO Mastermind', 'mastermind'],
      ['SEO Matchmaking', 'matchmaking'],
    ],
  },
  {
    n: 'Day 3',
    date: 'Wednesday, Sep 22',
    title: 'Main stage talks',
    where: 'The St. Regis Shenzhen',
    details: [
      'Light breakfast, lunch and light dinner.',
      'Opening party, venue to be announced.',
    ],
    who: ['Standard', 'Deluxe', 'VIP'],
    links: [['Main stage', 'stage']],
  },
  {
    n: 'Day 4',
    date: 'Thursday, Sep 23',
    title: 'Main stage talks',
    where: 'The St. Regis Shenzhen',
    details: [
      'Light breakfast, lunch and light dinner.',
      'Closing party, venue to be announced.',
    ],
    who: ['Standard', 'Deluxe', 'VIP'],
    links: [['Main stage', 'stage']],
  },
  {
    n: 'Day 5',
    date: 'Friday, Sep 24',
    title: 'VIP networking',
    where: 'MGM Shenzhen',
    details: ['Talks and networking in the afternoon. Beachfront dinner and party in the evening.'],
    who: ['VIP'],
    links: [['What VIP networking looks like', 'vip']],
  },
];

export const PARTY_PASS_TEXT =
  'There is a party every evening from Day 1 to Day 4: casual networking parties on Days 1 and 2, the opening party on Day 3 and the closing party on Day 4. Parties are for ticket holders only. To bring a guest, you need a Party Pass for them: $30 for each networking party (Deluxe and VIP ticket holders only), $50 for the opening party and $50 for the closing party. One guest per ticket holder at each party.';

/* ───────────────────────────── 2026 RESULTS ──────────────────────────────── */

export const STATS_2026: [string, string][] = [
  ['481', 'Participants'],
  ['49', 'Countries'],
  ['51%', 'Chinese participants'],
  ['55', 'Speakers'],
  ['19', 'Sponsors'],
];

export const PHOTOS_2026: { src: string; alt: string }[] = [
  { src: '/assets/2026/hall-from-back.webp', alt: 'The full main hall at the 2026 conference, seen from the back of the room' },
  { src: '/assets/2026/skyline-stage.webp', alt: 'The 2026 main stage with the Shenzhen skyline on screen' },
  { src: '/assets/2026/front-row.webp', alt: 'Participants in the front row at the 2026 conference' },
  { src: '/assets/2026/sponsor-booth.webp', alt: 'Participants talking to a sponsor at the 2026 expo' },
  { src: '/assets/2026/networking.webp', alt: 'Participants laughing together during a 2026 coffee break' },
  { src: '/assets/2026/audience-watching.webp', alt: 'The 2026 audience following a main stage talk' },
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

type SponsorPhoto = { photo: string; alt: string; position?: string };

export type SponsorPackage = SponsorPhoto & {
  name: 'Platinum' | 'Gold' | 'Silver' | 'Bronze';
  early: number;
  regular: number;
  /** How many of this package exist in total. */
  slots: string;
  forWho: string;
  bullets: string[];
};

export const SPONSOR_PACKAGES: SponsorPackage[] = [
  {
    name: 'Platinum',
    early: 32200,
    regular: 35000,
    slots: '2',
    forWho: 'For companies that want maximum visibility.',
    bullets: [
      'Custom-designed booth, 4 days',
      '10 curated introductions',
      '60 seconds on the main stage',
      '45-second promotional video',
      '7 tickets, 3 with VIP access',
    ],
    photo: '/assets/sponsors/booth-platinum.webp',
    alt: 'A platinum sponsor booth with its team at the 2026 conference',
    position: '50% 55%',
  },
  {
    name: 'Gold',
    early: 14720,
    regular: 16000,
    slots: '5',
    forWho: 'For demos, leads and business conversations.',
    bullets: [
      'Medium booth, 4 days',
      '5 curated introductions',
      '20 seconds on the main stage',
      '5 tickets, 2 with VIP access',
    ],
    photo: '/assets/sponsors/booth-gold.webp',
    alt: 'The SwishDM team at their booth at the 2026 conference',
    position: '50% 40%',
  },
  {
    name: 'Silver',
    early: 8280,
    regular: 9000,
    slots: '10',
    forWho: 'For a physical presence on a smaller budget.',
    bullets: ['Small booth, 4 days', 'Group thank-you on the main stage', '3 tickets, 1 with VIP access'],
    photo: '/assets/sponsors/booth-silver.webp',
    alt: 'Two people at the Dynadot booth at the 2026 conference',
    position: '50% 45%',
  },
  {
    name: 'Bronze',
    early: 5520,
    regular: 6000,
    slots: '5',
    forWho: 'For visibility without a booth.',
    bullets: [
      'Your logo on site, in the app and on screens',
      'Group thank-you on the main stage',
      '2 tickets, 1 with VIP access',
    ],
    photo: '/assets/sponsors/screen-bronze.webp',
    alt: 'Sponsor logos on the main-stage screen at the 2026 conference',
    position: '60% 50%',
  },
];

/**
 * The full comparison under the packages. Values go Platinum, Gold, Silver,
 * Bronze. A dash means it is not included. Prices and spots are added from
 * SPONSOR_PACKAGES.
 */
export const SPONSOR_COMPARISON: { group: string; rows: [string, [string, string, string, string]][] }[] = [
  {
    group: 'Booth, September 20–23',
    rows: [
      ['Booth, with production and setup', ['Custom-designed', 'Medium', 'Small', '–']],
      ['Placement', ['High-traffic', 'Prominent', 'Standard', '–']],
    ],
  },
  {
    group: 'Meeting people',
    rows: [
      ['Curated introductions', ['10', '5', '–', '–']],
      ['Sponsor meeting space', ['Priority access', 'If available', '–', '–']],
      ['Sponsor tickets', ['7', '5', '3', '2']],
      ['Of which with VIP access and one night at MGM Shenzhen', ['3', '2', '1', '1']],
    ],
  },
  {
    group: 'Visibility',
    rows: [
      ['Main-stage introduction by the host', ['60 seconds', '20 seconds', 'Group thank-you', 'Group thank-you']],
      ['Promotional video', ['45 seconds', '–', '–', '–']],
      ['Logo on website, sponsor wall, app and main-stage screens', ['Yes', 'Yes', 'Yes', 'Yes']],
      ['Logo on selected presentation slides', ['Yes', 'Yes', '–', '–']],
    ],
  },
  {
    group: 'Support',
    rows: [
      ['Priority on exclusive partnerships', ['First', 'Second', '–', '–']],
      ['Sponsor support and post-event report', ['Yes', 'Yes', 'Yes', 'Yes']],
    ],
  },
];

export type SponsorAddOn = SponsorPhoto & {
  name: string;
  when: string;
  text: string;
  early: number;
  regular: number;
  spots: string;
};

export const SPONSOR_ADD_ONS: SponsorAddOn[] = [
  {
    name: 'Side event booth',
    when: 'September 19',
    text: 'A small branded booth at the free half-day side event.',
    early: 2300,
    regular: 2500,
    spots: '10 spots',
    photo: '/assets/sponsors/side-event-booth.webp',
    alt: 'Participants talking in the hallway of the 2026 side event',
    position: '50% 72%',
  },
  {
    name: 'Side event social',
    when: 'September 19, evening',
    text: 'Title sponsor of the evening social.',
    early: 4600,
    regular: 5000,
    spots: '1 sponsor',
    photo: '/assets/sponsors/side-event-social.webp',
    alt: 'Evening social under a white pavilion, 2026',
    position: '50% 78%',
  },
  {
    name: 'Welcome Networking',
    when: 'September 20, evening',
    text: 'Meet Deluxe and VIP attendees and speakers after the tours and workshops.',
    early: 5520,
    regular: 6000,
    spots: '1 sponsor',
    photo: '/assets/sponsors/welcome-networking.webp',
    alt: 'Participants raising a glass at the 2026 welcome evening',
    position: '50% 40%',
  },
  {
    name: 'Speaker Dinner',
    when: 'September 21, evening',
    text: 'Dinner with about 60 guests, a two-minute introduction and 1 VIP pass.',
    early: 9200,
    regular: 10000,
    spots: '1 sponsor',
    photo: '/assets/sponsors/speaker-dinner.webp',
    alt: 'Speakers talking before the 2026 speaker dinner',
    position: '50% 32%',
  },
  {
    name: 'Social Party',
    when: 'September 21, evening',
    text: 'The evening after the SEO Mastermind and Matchmaking.',
    early: 5520,
    regular: 6000,
    spots: '1 sponsor',
    photo: '/assets/sponsors/social-party.webp',
    alt: 'A group talking at a 2026 evening party',
    position: '50% 40%',
  },
  {
    name: 'Opening Party',
    when: 'September 22, evening',
    text: 'Title sponsor of a party open to all attendees.',
    early: 9200,
    regular: 10000,
    spots: '1 sponsor',
    photo: '/assets/sponsors/opening-party.webp',
    alt: 'Guests at the rooftop opening party with the Shenzhen skyline, 2026',
    position: '50% 80%',
  },
  {
    name: 'Closing Party',
    when: 'September 23, evening',
    text: 'Title sponsor of the last party at the main conference.',
    early: 9200,
    regular: 10000,
    spots: '1 sponsor',
    photo: '/assets/sponsors/closing-party.webp',
    alt: 'The 2026 closing party on an open-air terrace at night',
    position: '50% 60%',
  },
  {
    name: 'VIP Networking Day',
    when: 'September 24',
    text: 'A two-minute introduction and 2 VIP passes at MGM Shenzhen.',
    early: 16560,
    regular: 18000,
    spots: '1 sponsor',
    photo: '/assets/sponsors/vip-day.webp',
    alt: 'VIP dinner outside MGM Shenzhen, 2026',
    position: '50% 60%',
  },
  {
    name: 'Registration',
    when: 'At check-in',
    text: 'Your logo on the check-in backdrop and signs.',
    early: 5520,
    regular: 6000,
    spots: '1 sponsor',
    photo: '/assets/sponsors/registration.webp',
    alt: 'Participants checking in at the 2026 registration backdrop',
    position: '50% 30%',
  },
  {
    name: 'Lanyards',
    when: 'All week',
    text: 'Your logo on the official lanyards everyone wears.',
    early: 5520,
    regular: 6000,
    spots: '1 sponsor',
    photo: '/assets/sponsors/lanyards.webp',
    alt: 'Official conference lanyards, 2026',
    position: '50% 50%',
  },
  {
    name: 'Refreshments',
    when: 'September 22–23',
    text: 'Your brand on 1,000 water bottle labels and 500 coasters.',
    early: 5520,
    regular: 6000,
    spots: '1 sponsor',
    photo: '/assets/sponsors/refreshments.webp',
    alt: 'Participants at a table with bottled water, 2026',
    position: '50% 100%',
  },
];
