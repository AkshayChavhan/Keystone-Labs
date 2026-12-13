'use client';

import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from '@phosphor-icons/react/ssr';

interface ReelPlayerProps {
  src: string;
  poster: string;
  /** Describes the video for screen readers. */
  label: string;
}

// A silent promo reel that starts on its own and loops. It stays on its poster for visitors who
// asked their device for less motion, and anyone can pause it with the button.
export function ReelPlayer({ src, poster, label }: ReelPlayerProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    // Autoplay can be refused (e.g. iOS Low Power Mode); the poster and the play button remain.
    el.play().catch(() => {});
  }, []);

  const toggle = () => {
    const el = ref.current;
    if (!el) return;
    if (el.paused) el.play().catch(() => {});
    else el.pause();
  };

  return (
    <div className="relative aspect-video overflow-hidden rounded-3xl border border-line bg-surface shadow-sm">
      <video
        ref={ref}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={label}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="h-full w-full object-cover"
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? 'Pause video' : 'Play video'}
        className="absolute bottom-3 right-3 flex h-11 w-11 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur transition-[background-color,scale] duration-150 ease-out hover:bg-black/70 active:scale-[0.97] sm:bottom-4 sm:right-4"
      >
        {playing ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5 translate-x-px" />}
      </button>
    </div>
  );
}
