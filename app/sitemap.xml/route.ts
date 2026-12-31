import { SPEAKER_PROFILES } from '@/lib/speaker-profiles';

// Paths are listed without a trailing slash because that is what the site
// actually serves: "/sponsors/" 308-redirects to "/sponsors", and a sitemap
// full of redirects wastes crawl budget.
//
// lastmod is the day a page's content last changed. Update it when you edit
// that page. /2027 is left out because it only redirects to the homepage.
const PAGES: { path: string; lastmod: string; changefreq: string; priority: string }[] = [
  { path: '/', lastmod: '2026-12-31', changefreq: 'weekly', priority: '1.0' },
  { path: '/agenda', lastmod: '2026-12-31', changefreq: 'weekly', priority: '0.9' },
  { path: '/speakers', lastmod: '2026-12-31', changefreq: 'weekly', priority: '0.9' },
  { path: '/sponsors', lastmod: '2026-12-31', changefreq: 'monthly', priority: '0.8' },
  { path: '/visit-shenzhen', lastmod: '2026-12-31', changefreq: 'monthly', priority: '0.7' },
  { path: '/press', lastmod: '2026-12-31', changefreq: 'monthly', priority: '0.6' },
  { path: '/2026', lastmod: '2026-12-31', changefreq: 'yearly', priority: '0.6' },
  { path: '/2026/speakers', lastmod: '2026-12-31', changefreq: 'yearly', priority: '0.6' },
  { path: '/2026/agenda', lastmod: '2026-12-31', changefreq: 'yearly', priority: '0.6' },
  { path: '/2026/sponsors', lastmod: '2026-12-31', changefreq: 'yearly', priority: '0.5' },
  { path: '/2025', lastmod: '2026-12-31', changefreq: 'yearly', priority: '0.5' },
  { path: '/2025/speakers', lastmod: '2026-12-31', changefreq: 'yearly', priority: '0.5' },
  { path: '/2025/agenda', lastmod: '2026-12-31', changefreq: 'yearly', priority: '0.5' },
  { path: '/2019', lastmod: '2026-12-31', changefreq: 'yearly', priority: '0.4' },
  { path: '/terms-conditions', lastmod: '2026-12-31', changefreq: 'yearly', priority: '0.3' },
  { path: '/privacy-policy', lastmod: '2026-12-31', changefreq: 'yearly', priority: '0.3' },
];

/** The day the speaker profile pages last changed. */
const PROFILES_LASTMOD = '2026-12-31';

export async function GET(request: Request) {
  const url = new URL(request.url);

  // Use production URL if available, otherwise fallback to request URL
  const productionUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://shenzhenseoconference.com';
  const baseUrl = process.env.NODE_ENV === 'production' ? productionUrl : `${url.protocol}//${url.host}`;

  const entries = [
    ...PAGES,
    // One entry per speaker profile page.
    ...SPEAKER_PROFILES.map((p) => ({
      path: `/speakers/${p.slug}`,
      lastmod: PROFILES_LASTMOD,
      changefreq: 'monthly',
      priority: '0.7',
    })),
  ];

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries
  .map(
    (e) => `  <url>
    <loc>${baseUrl}${e.path}</loc>
    <lastmod>${e.lastmod}</lastmod>
    <changefreq>${e.changefreq}</changefreq>
    <priority>${e.priority}</priority>
  </url>`,
  )
  .join('\n')}
</urlset>`;

  return new Response(sitemap, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  });
}
