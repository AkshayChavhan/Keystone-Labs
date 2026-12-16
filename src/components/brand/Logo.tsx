import type { CSSProperties } from 'react';
import Image from 'next/image';
import { SITE } from '@/lib/site';

// The mark: a folded ribbon in the shape of an M, with a star. The same artwork is in
// src/app/icon.png (browser tab), apple-icon.png (phone home screen) and the share picture.
const MARK = '/images/brand/logo-mark.webp';
const WIDTH = 480;
const HEIGHT = 301;

/** The mark in full colour. */
export function LogoMark({ className = 'h-8 w-auto' }: { className?: string }) {
  return <Image src={MARK} alt="" width={WIDTH} height={HEIGHT} sizes="96px" loading="eager" className={className} />;
}

/** The mark's outline in one flat colour (the text colour), for quiet decoration and placeholders. */
export function LogoGlyph({ className = 'h-6' }: { className?: string }) {
  const mask = `url(${MARK}) center / contain no-repeat`;
  return (
    <span
      aria-hidden="true"
      className={`inline-block bg-current ${className}`}
      style={{ aspectRatio: `${WIDTH} / ${HEIGHT}`, mask, WebkitMask: mask } as CSSProperties}
    />
  );
}

export function Logo({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap text-ink ${className}`}>
      <LogoMark className="h-8 w-auto" />
      <span className="font-display text-[1.15rem] font-semibold tracking-tight">
        {SITE.shortName}
        <span className="font-normal text-muted"> {SITE.nameSuffix}</span>
      </span>
    </span>
  );
}
