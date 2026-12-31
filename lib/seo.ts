import type { Metadata } from 'next';

import text from './seo-text.json';
import { yearsText } from './speaker-years';

const SITE = 'https://shenzhenseoconference.com';

/** Share images. The main pages share one; each past year has its own. */
export const SHARE_IMAGES = {
  main: { url: `${SITE}/og-main-2027.jpg`, alt: 'Shenzhen SEO Conference, September 19–24, 2027, Shenzhen' },
  y2026: { url: `${SITE}/og-archive-2026.jpg`, alt: 'Shenzhen SEO Conference 2026' },
  y2025: { url: `${SITE}/og-archive-2025.jpg`, alt: 'Shenzhen SEO Conference 2025' },
  y2019: { url: `${SITE}/og-archive-2019.jpg`, alt: 'Shenzhen SEO Conference 2019' },
} as const;

/** Title and description of one page, by its address. They all live in lib/seo-text.json. */
export function seoText(path: string): { title: string; description: string } {
  const found = [...text.main_pages, ...text.speaker_profiles].find((p) => p.path === path);
  if (!found) throw new Error(`No title and description for ${path} in lib/seo-text.json`);
  return { title: found.title, description: found.description };
}

/**
 * Title of a speaker's profile page: the name and company from lib/seo-text.json,
 * with the years from lib/speaker-years.ts. JP's own title has no year in it.
 */
export function speakerTitle(slug: string): string {
  const { title } = seoText(`/speakers/${slug}`);
  return title.replace(/(\| Shenzhen SEO Conference) [\d,& ]+$/, `$1 ${yearsText(slug)}`);
}

/**
 * Title, description, canonical address and share card for one page. Setting
 * openGraph on a page replaces the parent's whole block, image included, so
 * every page goes through here and always carries its own full set.
 */
export function pageMeta({
  path,
  image = 'main',
}: {
  /** The page's address on the site, for example "/agenda". */
  path: string;
  image?: keyof typeof SHARE_IMAGES;
}): Metadata {
  const { title, description } = seoText(path);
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
