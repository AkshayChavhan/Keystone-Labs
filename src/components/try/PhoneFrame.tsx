import type { ReactNode } from 'react';

// A phone for the "try it yourself" demos, with a caption saying whose phone it is.
// The body stays dark in both themes, like a real handset; the screen inside is always light.
export function PhoneFrame({ caption, children, className = '' }: { caption: string; children: ReactNode; className?: string }) {
  return (
    <div className={className}>
      <p className="mb-3 text-center text-sm font-semibold text-ink">{caption}</p>
      <div className="rounded-[2rem] bg-[#1c1917] p-2 shadow-xl shadow-black/15 ring-1 ring-line">
        <div className="overflow-hidden rounded-[1.5rem] bg-white text-[#1c1917]">{children}</div>
      </div>
    </div>
  );
}
