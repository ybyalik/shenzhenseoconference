'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

import { KingswayPlayer } from './KingswayVideo';

export type ShortVideo = {
  /** The video's id at the place that hosts it. */
  id: string;
  host: 'kingsway' | 'youtube';
  cover: string;
  /** Who or what is in the video. Also the picture's alt text. */
  label: string;
  /** For example "0:54". */
  length?: string;
};

/**
 * Starts the Kingsway video as soon as its player exists, so one press on the
 * cover is enough. If the browser says no, the player shows its own play button.
 */
function KingswayShort({ video }: { video: ShortVideo }) {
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
      <KingswayPlayer playerId={video.id} poster={video.cover} label={video.label} ratio="9 / 16" className="h-full" />
    </div>
  );
}

/** Upright short videos side by side. One plays at a time, and nothing loads from the video host before a click. */
export function ShortVideos({ videos, className = '' }: { videos: ShortVideo[]; className?: string }) {
  const [playing, setPlaying] = useState<string | null>(null);
  return (
    <ul className={`grid gap-5 sm:grid-cols-3 ${className}`}>
      {videos.map((v) => (
        <li
          key={v.id}
          className="relative mx-auto aspect-[9/16] w-full max-w-[340px] overflow-hidden rounded-[20px] bg-[#111] sm:max-w-none"
        >
          {playing !== v.id ? (
            <button
              type="button"
              onClick={() => setPlaying(v.id)}
              aria-label={`Play video: ${v.label}`}
              className="group absolute inset-0 h-full w-full"
            >
              <Image src={v.cover} alt={v.label} fill className="object-cover" sizes="(min-width: 640px) 33vw, 340px" />
              <span className="absolute left-1/2 top-1/2 flex h-[68px] w-[68px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white/85 bg-black/45 text-white transition-transform group-hover:scale-105">
                <svg viewBox="0 0 24 24" className="ml-1 h-8 w-8" fill="currentColor" aria-hidden="true">
                  <path d="M8 5.5v13l11-6.5-11-6.5z" />
                </svg>
              </span>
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
            <KingswayShort video={v} />
          )}
        </li>
      ))}
    </ul>
  );
}
