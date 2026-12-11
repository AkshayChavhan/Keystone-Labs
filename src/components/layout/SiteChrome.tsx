'use client';

import type { ReactNode } from 'react';
import { usePathname } from 'next/navigation';

/** True on the sales-demo pages (/demo and everything under it). */
export const isDemoPath = (pathname: string) => pathname === '/demo' || pathname.startsWith('/demo/');

// The site's own navbar, footer and floating WhatsApp button. They are hidden on the demo pages,
// which are shown to a customer in a meeting and carry their own small header and next-step buttons.
export function SiteChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  if (isDemoPath(pathname)) return null;
  return <>{children}</>;
}
