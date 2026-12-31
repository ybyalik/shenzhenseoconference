// Single source of truth for sponsor logos: the 2026 lineup shown on /2026 and
// /2026/sponsors, and the 2027 sponsors shown on the home page and /sponsors.
// Add a new 2027 sponsor to SPONSORS_2027 at the bottom and both pages show it.
//
// About `h`: it is the rendered height in px, and it is NOT the same number for
// every logo in a tier. Logos are drawn at different scales inside their own
// files (some are cropped tight, some carry a lot of empty margin) and their
// letterforms differ in weight, so giving them all the same height makes some
// shout and others disappear. These values were set by measuring how much
// visible ink each logo actually puts on screen and scaling each one until the
// logos within a tier carry the same visual weight: platinum heaviest, then
// gold, then silver, then bronze. Re-measure rather than eyeball if a logo is
// swapped for a new file.

export type Logo = { src: string; alt: string; h: number; href?: string };

export const SPONSORS_2026: {
  platinum: Logo[];
  gold: Logo[];
  silver: Logo[];
  bronze: Logo[];
} = {
  platinum: [
    { src: '/assets/presswhiz.webp', alt: 'PressWhiz', h: 52, href: 'https://presswhizz.com/' },
  ],
  gold: [
    { src: '/assets/ahrefs-logo.webp', alt: 'Ahrefs', h: 42, href: 'https://ahrefs.com/' },
    { src: '/assets/swishdm.webp', alt: 'Swish', h: 37, href: 'https://swishdm.com/' },
    { src: '/assets/topgus.svg', alt: 'TopGus', h: 28, href: 'https://topgus.com/' },
  ],
  silver: [
    { src: '/assets/semrush-logo.webp', alt: 'Semrush', h: 22, href: 'https://www.semrush.com/' },
    { src: '/assets/serpapi-logo.webp', alt: 'SerpApi', h: 34, href: 'https://serpapi.com/' },
    { src: '/assets/notta-logo.webp', alt: 'Notta', h: 40, href: 'https://www.notta.ai/' },
    { src: '/figma-assets/sponsor-dynadot.png', alt: 'Dynadot', h: 35, href: 'https://www.dynadot.com/' },
    // Taller than its neighbours because this logo stacks the "blue ocean"
    // tagline under the wordmark, so the mark itself is only the top ~70%.
    { src: '/assets/odys-blue-ocean.webp', alt: 'Odys', h: 49, href: 'https://odys.global/' },
    // Taller than the wordmarks around it because this is an icon-only mark:
    // matching it on ink area alone would need ~80px and tower over the row,
    // so it is sized to sit at a comparable height instead.
    { src: '/assets/pod-queen.webp', alt: 'Pod Queen', h: 54, href: 'https://podqueen.com/' },
    { src: '/assets/eclicktech.webp', alt: 'eClickTech', h: 52, href: 'https://en.eclicktech.com.cn/' },
    { src: '/assets/meup.png', alt: 'MeUP', h: 25, href: 'https://meup.com/' },
    { src: '/assets/2025/sponsors/ecomexperts-white.webp', alt: 'EcomExperts', h: 46, href: 'https://ecomexperts.au/' },
    { src: '/figma-assets/sponsor-convertbetter.png', alt: 'Convert Better', h: 42, href: 'https://convertbetter.co/' },
    { src: '/assets/cloom-tech.webp', alt: 'Cloom Tech', h: 44, href: 'https://cloomtech.com/' },
  ],
  bronze: [
    { src: '/assets/advanced-web-ranking.webp', alt: 'Advanced Web Rankings', h: 29, href: 'https://www.advancedwebranking.com/' },
    { src: '/assets/outreacher-io.webp', alt: 'Outreacher.io', h: 32, href: 'https://outreacher.io/' },
    { src: '/assets/presshero-logo.webp', alt: 'PressHERO', h: 24, href: 'https://presshero.io/' },
    { src: '/assets/bridge-the-gap.webp', alt: 'Bridge the Gap', h: 30, href: 'https://bridgethegap.ai/' },
  ],
};

export const SPONSORS_2027: {
  tier: 'Platinum' | 'Gold' | 'Silver' | 'Bronze';
  logo: Logo;
  /** True shows that they also sponsored in 2026. */
  returning: boolean;
  /** Logo height in the homepage rows. */
  rowH: number;
  /** Logo height in the cards on /sponsors. */
  cardH: number;
}[] = [
  {
    tier: 'Gold',
    logo: { src: '/assets/swishdm.webp', alt: 'Swish', h: 42, href: 'https://swishdm.com/' },
    rowH: 50,
    cardH: 58,
    returning: true,
  },
  {
    tier: 'Silver',
    logo: { src: '/assets/meup.png', alt: 'MeUP', h: 30, href: 'https://meup.com/' },
    rowH: 32,
    cardH: 34,
    returning: true,
  },
  {
    tier: 'Silver',
    logo: { src: '/figma-assets/sponsor-dynadot.png', alt: 'Dynadot', h: 40, href: 'https://www.dynadot.com/' },
    rowH: 40,
    cardH: 42,
    returning: true,
  },
  {
    // Drawn with thin lines, so it needs more height than its neighbours.
    tier: 'Silver',
    logo: { src: '/assets/nozzle.webp', alt: 'Nozzle', h: 48, href: 'https://nozzle.io/' },
    rowH: 42,
    cardH: 46,
    returning: false,
  },
  {
    tier: 'Bronze',
    logo: { src: '/assets/cloom-tech.webp', alt: 'Cloom Tech', h: 44, href: 'https://cloomtech.com/' },
    rowH: 40,
    cardH: 46,
    returning: true,
  },
];
