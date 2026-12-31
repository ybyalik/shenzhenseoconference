import Image from 'next/image';

import { CtaButton } from './blocks';

/**
 * Building blocks for the content pages (/agenda, /sponsors, /2025 and so on):
 * photo with caption, one-big-two-small photo group, short notes in columns,
 * ticket labels and the slim banner with one button.
 */

export type Photo = { src: string; alt: string; caption?: string; position?: string };

export const KICKER = 'text-[14px] font-bold leading-[150%] tracking-[0.05em] uppercase text-[#EB3030]';
export const H2 = 'display text-[28px] md:text-[36px] font-semibold uppercase leading-[120%] text-[#F9F9F9]';

/**
 * A row of cards that people swipe on phones, edge to edge, with part of the
 * next card in view. Wide screens keep the layout given next to it (md:...).
 */
export const SWIPE =
  'no-scrollbar max-md:-mx-6 max-md:flex max-md:snap-x max-md:snap-mandatory max-md:gap-4 max-md:overflow-x-auto max-md:scroll-px-6 max-md:px-6';
export const SWIPE_ITEM = 'max-md:w-[80%] max-md:flex-none max-md:snap-start';

/** Heading on the left, one or two sentences on the right. */
export function SplitHead({
  kicker,
  extra,
  title,
  text,
}: {
  kicker: string;
  /** Second, blue label next to the kicker. */
  extra?: string;
  title: React.ReactNode;
  text: string;
}) {
  return (
    <div className="grid gap-5 md:grid-cols-2 md:gap-14">
      <div>
        <p className={`${KICKER} mb-3`}>
          {kicker}
          {extra && <span className="ml-3 text-[#86DFF7]">{extra}</span>}
        </p>
        <h2 className={H2}>{title}</h2>
      </div>
      <p className="text-[17px] md:text-[19px] leading-[1.6] text-white/90">{text}</p>
    </div>
  );
}

/** Rounded photo that fills the height it is given, with an optional caption under it. */
export function PhotoFigure({
  photo,
  className = '',
  sizes = '(min-width: 768px) 50vw, 100vw',
}: {
  photo: Photo;
  /** Height or aspect ratio of the picture itself. */
  className?: string;
  sizes?: string;
}) {
  return (
    <figure className="flex h-full min-h-0 flex-col">
      <div className={`relative overflow-hidden rounded-[20px] bg-white/5 ${className}`}>
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes={sizes}
          className="object-cover"
          style={{ objectPosition: photo.position }}
        />
      </div>
      {photo.caption && <figcaption className="mt-2 text-[14px] text-white/65">{photo.caption}</figcaption>}
    </figure>
  );
}

/** One large photo with two smaller ones stacked beside it. */
export function PhotoTrio({ photos }: { photos: [Photo, Photo, Photo] }) {
  const [big, ...small] = photos;
  return (
    <div className="mt-7 grid gap-4 md:h-[536px] md:grid-cols-[1.9fr_1fr] md:grid-rows-2">
      <div className="min-h-0 md:row-span-2">
        <PhotoFigure photo={big} className="aspect-[3/2] md:aspect-auto md:flex-1" sizes="(min-width: 768px) 66vw, 100vw" />
      </div>
      {small.map((p) => (
        <div key={p.src} className="min-h-0">
          <PhotoFigure photo={p} className="aspect-[3/2] md:aspect-auto md:flex-1" sizes="(min-width: 768px) 34vw, 100vw" />
        </div>
      ))}
    </div>
  );
}

/** Three short notes under a thin blue line each. */
export function Notes({ items }: { items: [string, string][] }) {
  return (
    <div className="mt-7 grid gap-7 md:grid-cols-3 md:gap-8">
      {items.map(([title, text]) => (
        <div key={title} className="border-t-2 border-[#1c8fb3] pt-3.5">
          <h3 className="text-[18px] font-bold text-white">{title}</h3>
          <p className="mt-1.5 text-[16px] leading-[1.6] text-white/75">{text}</p>
        </div>
      ))}
    </div>
  );
}

/** Which tickets include something, with an optional remark after the labels. */
export function TicketLabels({ labels, note, className = 'mt-6' }: { labels: string[]; note?: string; className?: string }) {
  return (
    <div className={`flex flex-wrap items-center gap-x-5 gap-y-3 ${className}`}>
      <ul className="flex flex-wrap gap-2">
        {labels.map((l) => (
          <li
            key={l}
            className="inline-flex items-center rounded-full border border-white/40 px-3 py-[7px] text-[12px] md:text-[11px] font-bold uppercase tracking-[0.06em] text-white"
          >
            {l}
          </li>
        ))}
      </ul>
      {note && <p className="text-[15px] md:text-[16px] text-white/75">{note}</p>}
    </div>
  );
}

/** Slim banner between sections: a line of text and one button. */
export function SlimBanner({ title, text, button, href = '/#pricing' }: { title: string; text: string; button: string; href?: string }) {
  return (
    <section className="bg-[#03060d]">
      <div className="container pt-3 pb-11">
        <div
          className="flex flex-col gap-6 rounded-3xl p-7 md:flex-row md:items-center md:justify-between md:gap-8 md:px-9"
          style={{ background: 'linear-gradient(120deg, #114555, #06222d)' }}
        >
          <div>
            <h2 className="display text-[20px] md:text-[24px] font-semibold uppercase text-white">{title}</h2>
            <p className="mt-2 text-[16px] md:text-[17px] text-white/80">{text}</p>
          </div>
          <CtaButton href={href} className="shrink-0">
            {button}
          </CtaButton>
        </div>
      </div>
    </section>
  );
}
