import type { Metadata } from 'next';

const SITE = 'https://shenzhenseoconference.com';

/** Share images. The main pages share one; each past year has its own. */
export const SHARE_IMAGES = {
  main: { url: `${SITE}/og-main-2027.jpg`, alt: 'Shenzhen SEO Conference, September 19–24, 2027, Shenzhen' },
  y2026: { url: `${SITE}/og-archive-2026.jpg`, alt: 'Shenzhen SEO Conference 2026' },
  y2025: { url: `${SITE}/og-archive-2025.jpg`, alt: 'Shenzhen SEO Conference 2025' },
  y2019: { url: `${SITE}/og-archive-2019.jpg`, alt: 'Shenzhen SEO Conference 2019' },
} as const;

/**
 * Title, description, canonical address and share card for one page. Setting
 * openGraph on a page replaces the parent's whole block, image included, so
 * every page goes through here and always carries its own full set.
 */
export function pageMeta({
  path,
  title,
  description,
  image = 'main',
}: {
  /** The page's address on the site, for example "/agenda". */
  path: string;
  title: string;
  description: string;
  image?: keyof typeof SHARE_IMAGES;
}): Metadata {
  const url = path === '/' ? SITE : `${SITE}${path}`;
  const img = SHARE_IMAGES[image];
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: 'website',
      siteName: 'Shenzhen SEO Conference',
      images: [{ url: img.url, width: 1200, height: 630, alt: img.alt }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [img.url] },
  };
}
