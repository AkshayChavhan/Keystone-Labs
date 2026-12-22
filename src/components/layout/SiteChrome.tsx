'use client';

import type { ReactNode } from 'react';
import { usePathname } from 'next/navigation';

/** True on the sales-demo pages (/demo and everything under it). */
export const isDemoPath = (pathname: string) => pathname === '/demo' || pathname.startsWith('/demo/');

/** True on one sample store or restaurant website of ours, which looks like the owner's own. */
const isSampleStorePath = (pathname: string) => /^\/leads\/(insta-business|restaurants)\/(amravati|mumbai|lonavala|yavatmal|pune|nagpur)\/[^/]+/.test(pathname);

// The site's own navbar, footer and floating WhatsApp button. They are hidden on the demo pages,
// which are shown to a customer in a meeting and carry their own small header and next-step buttons,
// and on our sample stores and restaurant websites.
export function SiteChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  if (isDemoPath(pathname) || isSampleStorePath(pathname)) return null;
  return <>{children}</>;
}
