'use client';

import { useSyncExternalStore, type CSSProperties } from 'react';
import Image from 'next/image';
import { isChristmasSeason } from '@/lib/festive-season';
import styles from './FestiveNavbar.module.css';

// Worked out from the index, not Math.random(), so every render draws the same
// flakes. The negative delay means snow is already mid-air.
const FLAKES = Array.from({ length: 28 }, (_, i) => ({
  left: `${(i * 37 + 3) % 100}%`,
  '--size': `${2 + (i % 3)}px`,
  '--drift': `${((i % 5) - 2) * 6}px`,
  '--alpha': 0.45 + (i % 4) * 0.15,
  animationDuration: `${5 + (i % 5)}s`,
  animationDelay: `-${(i * 13) % 9}s`,
}));

// The date does not change under an open page often enough to watch for.
const subscribe = () => () => {};
// Never on the server: these pages are built ahead of time, which would freeze
// the answer at the date they were built.
const serverSnapshot = () => false;

/** Christmas scenery drawn behind the navbar: Santa's sleigh crossing right to
 *  left, falling snow, and a drift along the bottom edge. Purely decorative,
 *  and only there from 20 to 27 December (lib/festive-season.ts). */
export function FestiveNavbar() {
  const inSeason = useSyncExternalStore(subscribe, isChristmasSeason, serverSnapshot);

  if (!inSeason) return null;

  return (
    <div className={styles.scene} aria-hidden="true">
      {FLAKES.map((style) => (
        <span key={style.left} className={styles.flake} style={style as CSSProperties} />
      ))}
      <div className={styles.flight}>
        {/* Animated WebP: `unoptimized` keeps it from being re-encoded. */}
        <Image
          src="/festive/santa-sleigh.webp"
          alt=""
          width={254}
          height={144}
          className={styles.sleigh}
          loading="eager"
          fetchPriority="low"
          unoptimized
        />
      </div>
      <div className={styles.drift} />
    </div>
  );
}
