'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

import { KingswayPlayer } from './KingswayVideo';
import { SWIPE } from './sections';

export type ShortVideo = {
  /** The video's id at the place that hosts it. */
  id: string;
  host: 'kingsway' | 'youtube';
  cover: string;
  /** Who or what is in the video. Also the picture's alt text. */
  label: string;
  /** For example "0:54". */
  length?: string;
  /** Name and one line under the video. */
  title?: string;
  text?: string;
};

/**
 * Starts the Kingsway video as soon as its player exists, so one press on the
 * cover is enough. If the browser says no, the player shows its own play button.
 */
function KingswayAutoplay({ id, cover, label, ratio }: { id: string; cover: string; label: string; ratio: string }) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let tries = 0;
    const timer = setInterval(() => {
      const el = box.current?.querySelector('video');
      // Only once it has a picture: pressing play earlier makes the player pause itself.
      if (el && el.readyState >= 2) {
        clearInterval(timer);
        el.play().catch(() => {});
      } else if (++tries > 75) {
        clearInterval(timer);
      }
    }, 200);
    return () => clearInterval(timer);
  }, []);
  return (
    <div ref={box} className="h-full w-full">
      <KingswayPlayer playerId={id} poster={cover} label={label} ratio={ratio} className="h-full" />
    </div>
  );
}

/** One wide Kingsway video behind our own cover picture. */
export function WideVideo({ id, cover, label }: { id: string; cover: string; label: string }) {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="relative mx-auto aspect-video max-w-[960px] overflow-hidden rounded-[20px] bg-black">
      {playing ? (
        <KingswayAutoplay id={id} cover={cover} label={label} ratio="16 / 9" />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`Play video: ${label}`}
          className="group absolute inset-0 h-full w-full"
        >
          <Image src={cover} alt="" fill className="object-cover" sizes="(min-width: 1024px) 960px, 100vw" />
          <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[var(--red)] text-white transition-transform group-hover:scale-105 md:h-[78px] md:w-[78px]">
            <PlayIcon className="ml-1 h-8 w-8" />
          </span>
        </button>
      )}
    </div>
  );
}

function PlayIcon({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M8 5.5v13l11-6.5-11-6.5z" />
    </svg>
  );
}

/** Upright short videos side by side. One plays at a time, and nothing loads from the video host before a click. */
export function ShortVideos({ videos, className = '' }: { videos: ShortVideo[]; className?: string }) {
  const [playing, setPlaying] = useState<string | null>(null);
  return (
    <ul className={`${SWIPE} md:grid md:grid-cols-3 md:gap-5 ${className}`}>
      {videos.map((v) => (
        <li key={v.id} className="max-md:w-[70%] max-md:max-w-[300px] max-md:flex-none max-md:snap-start">
          <div className="relative aspect-[9/16] overflow-hidden rounded-[20px] bg-[#111]">
          {playing !== v.id ? (
            <button
              type="button"
              onClick={() => setPlaying(v.id)}
              aria-label={`Play video: ${v.label}`}
              className="group absolute inset-0 h-full w-full"
            >
              <Image src={v.cover} alt={v.label} fill className="object-cover" sizes="(min-width: 768px) 33vw, 300px" />
              {v.title ? (
                // These covers have words in the middle, so the button sits low.
                <span className="absolute left-1/2 top-[91%] flex h-[46px] w-[46px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[var(--red)] text-white transition-transform group-hover:scale-105">
                  <PlayIcon className="ml-0.5 h-5 w-5" />
                </span>
              ) : (
                <span className="absolute left-1/2 top-1/2 flex h-[68px] w-[68px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white/85 bg-black/45 text-white transition-transform group-hover:scale-105">
                  <PlayIcon className="ml-1 h-8 w-8" />
                </span>
              )}
              {v.length && (
                <span className="absolute bottom-3 right-3 rounded-md bg-black/60 px-2 py-[3px] text-[13px] font-semibold text-white">
                  {v.length}
                </span>
              )}
            </button>
          ) : v.host === 'youtube' ? (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&playsinline=1&rel=0`}
              title={v.label}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
              className="absolute inset-0 h-full w-full border-0"
            />
          ) : (
            <KingswayAutoplay id={v.id} cover={v.cover} label={v.label} ratio="9 / 16" />
          )}
          </div>
          {v.title && (
            <div className="mt-3.5">
              <div className="text-[15.5px] font-bold text-[#F9F9F9]">{v.title}</div>
              {v.text && <div className="mt-0.5 text-[14px] leading-[1.5] text-white/60">{v.text}</div>}
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}
