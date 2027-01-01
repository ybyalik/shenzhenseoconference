'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';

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

/** True once the element is less than about one screen away. */
function useNear<T extends Element>() {
  const ref = useRef<T>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setNear(true);
        seen.disconnect();
      },
      { rootMargin: '600px 0px' },
    );
    seen.observe(ref.current);
    return () => seen.disconnect();
  }, []);
  return [ref, near] as const;
}

/**
 * A Kingsway video behind our own cover, started by one press.
 *
 * Browsers such as Safari only allow sound when play() runs inside the press
 * itself. So the player is built under the cover beforehand (`load`), and the
 * press starts it directly. The cover stays, with a loading ring, until the
 * picture moves. Otherwise the player's own play button shows up in between and
 * people press twice. If the browser still says no, the cover makes way for it.
 */
function KingswayOnePress({
  id,
  cover,
  label,
  ratio,
  load,
  active,
  onPress,
  children,
}: {
  id: string;
  cover: string;
  label: string;
  ratio: string;
  load: boolean;
  /** False when another video took over: this one stops and shows its cover again. */
  active: boolean;
  onPress: () => void;
  /** The cover. Gets true while the video is starting. */
  children: (starting: boolean) => ReactNode;
}) {
  const box = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setInterval>>();
  const [state, setState] = useState<'cover' | 'starting' | 'open'>('cover');

  const stopTrying = useCallback(() => clearInterval(timer.current), []);

  useEffect(() => stopTrying, [stopTrying]);

  useEffect(() => {
    if (active) return;
    stopTrying();
    box.current?.querySelector('video')?.pause();
    setState('cover');
  }, [active, stopTrying]);

  const press = () => {
    onPress();
    setState('starting');
    stopTrying();
    const open = () => {
      stopTrying();
      setState('open');
    };
    const started = Date.now();
    let asking = false;
    const attempt = () => {
      const video = box.current?.querySelector('video');
      if (video && !video.paused && video.currentTime > 0) return open();
      if (Date.now() - started > 20000) return open();
      // The player can pause itself while it is still loading, so ask again.
      if (!video || !video.paused || asking) return;
      asking = true;
      video
        .play()
        .catch((error: DOMException) => {
          if (error.name === 'NotAllowedError') open();
        })
        .finally(() => {
          asking = false;
        });
    };
    attempt();
    timer.current = setInterval(attempt, 150);
  };

  return (
    <>
      {(load || active) && (
        // React 18 only passes `inert` on as text. It keeps the Tab key out of the covered player.
        <div ref={box} className="absolute inset-0" {...(state === 'open' ? {} : { inert: '' as unknown as boolean })}>
          <KingswayPlayer playerId={id} poster={cover} label={label} ratio={ratio} className="h-full" />
        </div>
      )}
      {state !== 'open' && (
        <button
          type="button"
          onClick={press}
          aria-label={`Play video: ${label}`}
          aria-busy={state === 'starting'}
          className="group absolute inset-0 z-10 h-full w-full"
        >
          {children(state === 'starting')}
        </button>
      )}
    </>
  );
}

/** One wide Kingsway video behind our own cover picture. */
export function WideVideo({ id, cover, label }: { id: string; cover: string; label: string }) {
  const [ref, near] = useNear<HTMLDivElement>();
  const [playing, setPlaying] = useState(false);
  return (
    <div ref={ref} className="relative mx-auto aspect-video max-w-[960px] overflow-hidden rounded-[20px] bg-black">
      <KingswayOnePress
        id={id}
        cover={cover}
        label={label}
        ratio="16 / 9"
        load={near}
        active={playing}
        onPress={() => setPlaying(true)}
      >
        {(starting) => (
          <>
            <Image src={cover} alt="" fill className="object-cover" sizes="(min-width: 1024px) 960px, 100vw" />
            <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[var(--red)] text-white transition-transform group-hover:scale-105 md:h-[78px] md:w-[78px]">
              {starting ? <LoadingRing className="h-8 w-8" /> : <PlayIcon className="ml-1 h-8 w-8" />}
            </span>
          </>
        )}
      </KingswayOnePress>
    </div>
  );
}

function LoadingRing({ className }: { className: string }) {
  return (
    <span
      aria-hidden="true"
      className={`animate-spin rounded-full border-[3px] border-white/35 border-t-white ${className}`}
    />
  );
}

function PlayIcon({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M8 5.5v13l11-6.5-11-6.5z" />
    </svg>
  );
}

function ShortCover({ video: v, starting = false }: { video: ShortVideo; starting?: boolean }) {
  return (
    <>
      <Image src={v.cover} alt={v.label} fill className="object-cover" sizes="(min-width: 768px) 33vw, 300px" />
      {v.title ? (
        // These covers have words in the middle, so the button sits low.
        <span className="absolute left-1/2 top-[91%] flex h-[46px] w-[46px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[var(--red)] text-white transition-transform group-hover:scale-105">
          {starting ? <LoadingRing className="h-5 w-5" /> : <PlayIcon className="ml-0.5 h-5 w-5" />}
        </span>
      ) : (
        <span className="absolute left-1/2 top-1/2 flex h-[68px] w-[68px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white/85 bg-black/45 text-white transition-transform group-hover:scale-105">
          {starting ? <LoadingRing className="h-8 w-8" /> : <PlayIcon className="ml-1 h-8 w-8" />}
        </span>
      )}
      {v.length && (
        <span className="absolute bottom-3 right-3 rounded-md bg-black/60 px-2 py-[3px] text-[13px] font-semibold text-white">
          {v.length}
        </span>
      )}
    </>
  );
}

/** Upright short videos side by side. One plays at a time. */
export function ShortVideos({ videos, className = '' }: { videos: ShortVideo[]; className?: string }) {
  const [ref, near] = useNear<HTMLUListElement>();
  const [playing, setPlaying] = useState<string | null>(null);
  return (
    <ul ref={ref} className={`${SWIPE} md:grid md:grid-cols-3 md:gap-5 ${className}`}>
      {videos.map((v) => (
        <li key={v.id} className="max-md:w-[70%] max-md:max-w-[300px] max-md:flex-none max-md:snap-start">
          <div className="relative aspect-[9/16] overflow-hidden rounded-[20px] bg-[#111]">
            {v.host === 'kingsway' ? (
              <KingswayOnePress
                id={v.id}
                cover={v.cover}
                label={v.label}
                ratio="9 / 16"
                load={near}
                active={playing === v.id}
                onPress={() => setPlaying(v.id)}
              >
                {(starting) => <ShortCover video={v} starting={starting} />}
              </KingswayOnePress>
            ) : playing === v.id ? (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&playsinline=1&rel=0`}
                title={v.label}
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
                className="absolute inset-0 h-full w-full border-0"
              />
            ) : (
              <button
                type="button"
                onClick={() => setPlaying(v.id)}
                aria-label={`Play video: ${v.label}`}
                className="group absolute inset-0 h-full w-full"
              >
                <ShortCover video={v} />
              </button>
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
