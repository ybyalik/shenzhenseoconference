import { BREAKOUT_2025, MAIN_STAGE_2025, PANEL_2025 } from '@/lib/conference-2025';
import { INDIVIDUAL_TICKETS, TEAM_TICKETS } from '@/lib/event-2027';
import { SPEAKER_PROFILES } from '@/lib/speaker-profiles';

/**
 * Event data for search engines. The homepage carries the series and the 2027
 * event with its ticket prices. The 2019, 2025 and 2026 events sit on their own
 * pages and point back to the series.
 */
const SITE = 'https://shenzhenseoconference.com';

const ORGANIZER = { '@type': 'Organization', name: 'Shenzhen SEO Conference', url: `${SITE}/` };

const FOUNDER = {
  '@type': 'Person',
  name: 'JP Zhang',
  alternateName: ['jiangpeng zhang', 'john zhang', '章江鹏', 'Jiangpeng (JP) Zhang'],
  sameAs: [
    'https://www.linkedin.com/in/jiangpengzhang',
    'https://about.me/jiangpengzhang',
    'https://x.com/jiangpengzhang',
  ],
  subjectOf: { '@type': 'WebPage', url: 'https://www.softwarehow.com/about/' },
};

const VENUE = {
  '@type': 'Place',
  name: 'The St. Regis Shenzhen',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'No. 5016 Shennan Road East, Luohu District',
    addressLocality: 'Shenzhen',
    postalCode: '518001',
    addressRegion: 'Guangdong',
    addressCountry: 'CN',
  },
};

const ICON = `${SITE}/assets/brand/icon-dark-multicolour.png`;

// The prices charged in 2026.
const PRICES_2026: [string, number][] = [
  ['Standard ticket', 600],
  ['Deluxe ticket', 900],
  ['VIP ticket', 1800],
];

const SERIES = {
  '@type': 'EventSeries',
  '@id': `${SITE}/#series`,
  name: 'Shenzhen SEO Conference',
  description: 'International SEO conference in Shenzhen, connecting Eastern and Western SEO professionals.',
  url: `${SITE}/`,
  image: ICON,
  sameAs: [
    'https://www.google.com/search?kgmid=/g/11zyz5dfq3',
    'https://profile.google.com/cp/Cg0vZy8xMXp5ejVkZnEz',
    'https://www.wikidata.org/wiki/Q141547012',
    'https://www.facebook.com/shenzhenseoconference',
    'https://www.instagram.com/shenzhenseoconference/',
    'https://www.linkedin.com/company/shenzhen-seo-conference/',
    'https://x.com/shenzhenseoconf',
  ],
  founder: FOUNDER,
  organizer: [ORGANIZER, { '@type': 'Person', name: 'JP Zhang', url: 'https://about.me/jiangpengzhang' }],
};

const IN_SERIES = {
  '@type': 'EventSeries',
  '@id': `${SITE}/#series`,
  name: 'Shenzhen SEO Conference',
  url: `${SITE}/`,
};

/** Homepage: the series, with the 2027 event inside it. */
export function homeSchema(earlyBird: boolean) {
  return {
    '@context': 'https://schema.org',
    ...SERIES,
    subEvent: [
      {
        '@type': 'BusinessEvent',
        '@id': `${SITE}/#event-2027`,
        name: 'Shenzhen SEO Conference 2027',
        description:
          'The largest international SEO event in China. Six days of talks, workshops, city tours, ' +
          'masterminds and matchmaking, September 19 to 24, 2027.',
        url: `${SITE}/`,
        image: [`${SITE}/og-main-2027.jpg`, ICON],
        startDate: '2027-09-19',
        endDate: '2027-09-24',
        eventStatus: 'https://schema.org/EventScheduled',
        eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
        location: VENUE,
        organizer: ORGANIZER,
        maximumAttendeeCapacity: 500,
        // The 2027 speakers are not announced yet; the founder hosts every edition.
        performer: { '@type': 'Person', name: 'JP Zhang', url: 'https://about.me/jiangpengzhang' },
        offers: [...INDIVIDUAL_TICKETS, ...TEAM_TICKETS].map((t, i) => ({
          '@type': 'Offer',
          name: i < INDIVIDUAL_TICKETS.length ? `${t.name} ticket` : `${t.name} bundle`,
          price: earlyBird ? t.early : t.regular,
          priceCurrency: 'USD',
          url: `${SITE}/#pricing`,
          availability: 'https://schema.org/InStock',
          ...(earlyBird ? {} : { validFrom: '2027-04-01' }),
          // Early Bird prices end with March 31, 2027 in Shenzhen.
          ...(earlyBird
            ? { validThrough: '2027-03-31T23:59:59+08:00', priceValidUntil: '2027-03-31' }
            : {}),
        })),
      },
    ],
  };
}

/** /2026: the finished event. */
export const event2026Schema = {
  '@context': 'https://schema.org',
  '@type': 'BusinessEvent',
  '@id': `${SITE}/2026#event`,
  name: 'Shenzhen SEO Conference 2026',
  description:
    'The 2026 conference brought 481 participants from 49 countries to Shenzhen, with 55 speakers and 19 sponsors.',
  url: `${SITE}/2026`,
  sameAs: 'https://www.google.com/search?kgmid=/g/11z7_8sq0j',
  image: [`${SITE}/og-archive-2026.jpg`, ICON],
  startDate: '2026-09-14T09:00:00+08:00',
  endDate: '2026-09-18T18:00:00+08:00',
  eventStatus: 'https://schema.org/EventScheduled',
  eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
  location: VENUE,
  organizer: ORGANIZER,
  superEvent: IN_SERIES,
  // The 55 speakers. The host has a profile page too, but is not one of them.
  performer: SPEAKER_PROFILES.filter((s) => s.slug !== 'jp-john-zhang').map((s) => ({
    '@type': 'Person',
    name: s.name,
    url: `${SITE}/speakers/${s.slug}`,
  })),
  // Nothing is for sale any more: the prices are kept as a record.
  offers: PRICES_2026.map(([name, price]) => ({
    '@type': 'Offer',
    name,
    price,
    priceCurrency: 'USD',
    url: `${SITE}/2026`,
    availability: 'https://schema.org/SoldOut',
  })),
};

/** A person in the event data, with their profile page if there is one. */
const person = (s: { name: string; profile?: string }) => ({
  '@type': 'Person',
  name: s.name,
  ...(s.profile ? { url: `${SITE}/speakers/${s.profile}` } : {}),
});

/** /2025: the finished event. */
export const event2025Schema = {
  '@context': 'https://schema.org',
  '@type': 'BusinessEvent',
  '@id': `${SITE}/2025#event`,
  name: 'Shenzhen SEO Conference 2025',
  description:
    'Four days of talks, panels, workshops, city tours and two parties in Shenzhen, with 503 participants, 57 speakers and 14 sponsors.',
  url: `${SITE}/2025`,
  image: [`${SITE}/og-archive-2025.jpg`, ICON],
  startDate: '2025-09-18T09:00:00+08:00',
  endDate: '2025-09-21T23:00:00+08:00',
  eventStatus: 'https://schema.org/EventScheduled',
  eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
  location: {
    '@type': 'Place',
    name: 'The Ritz-Carlton, Shenzhen',
    address: { '@type': 'PostalAddress', addressLocality: 'Shenzhen', addressRegion: 'Guangdong', addressCountry: 'CN' },
  },
  organizer: ORGANIZER,
  superEvent: IN_SERIES,
  performer: [...MAIN_STAGE_2025, ...BREAKOUT_2025, ...PANEL_2025].map(person),
};

/** /2019: the first conference. */
export const event2019Schema = {
  '@context': 'https://schema.org',
  '@type': 'BusinessEvent',
  '@id': `${SITE}/2019#event`,
  name: 'Shenzhen SEO Conference 2019',
  description:
    'The first Shenzhen SEO Conference: one Sunday afternoon with five talks and a panel, 9 speakers and 285 participants.',
  url: `${SITE}/2019`,
  image: [`${SITE}/og-archive-2019.jpg`, ICON],
  startDate: '2019-07-14',
  endDate: '2019-07-14',
  eventStatus: 'https://schema.org/EventScheduled',
  eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
  location: {
    '@type': 'Place',
    name: 'Kapok Hotel, Shenzhen Bay',
    address: { '@type': 'PostalAddress', addressLocality: 'Shenzhen', addressRegion: 'Guangdong', addressCountry: 'CN' },
  },
  organizer: ORGANIZER,
  superEvent: IN_SERIES,
  performer: [
    { name: 'Zac' },
    { name: 'Aleyda Solis' },
    { name: 'JP Zhang', profile: 'jp-john-zhang' },
    { name: 'Bowen Khong' },
    { name: 'Brian Zeng' },
    { name: 'Jason Swain' },
    { name: 'May Soon' },
    { name: 'Lebron Meng' },
    { name: 'Jason Lee' },
  ].map(person),
};

/** Breadcrumb trail for search engines. It starts at the homepage; add the pages after it as [name, path]. */
export function breadcrumbSchema(trail: [string, string][]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [['Home', '/'] as [string, string], ...trail].map(([name, path], i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name,
      item: `${SITE}${path}`,
    })),
  };
}
