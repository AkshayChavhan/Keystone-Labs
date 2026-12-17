'use client';

import type { ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SITE } from '@/lib/site';

/** Sent when the logo is clicked on the home page itself, so the page can go back to its first state. */
export const GO_HOME_EVENT = 'go-home';

interface HomeLinkProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}

// The logo, wherever it appears, opens the home page. On the home page a plain link would do nothing,
// so there it goes back to the top with no business picked.
export function HomeLink({ children, className = '', onClick }: HomeLinkProps) {
  const pathname = usePathname();
  return (
    <Link
      href="/"
      aria-label={`${SITE.name}, home`}
      className={className}
      onClick={(e) => {
        onClick?.();
        // Leave "open in a new tab" clicks alone.
        if (pathname !== '/' || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        // Next's own navigation would cut the scroll short, so this only tidies the address.
        e.preventDefault();
        window.history.pushState(null, '', '/');
        window.dispatchEvent(new Event(GO_HOME_EVENT));
        // Straight to the top, like a page load. A smooth scroll over a long page gets cut short.
        window.scrollTo({ top: 0, behavior: 'instant' });
      }}
    >
      {children}
    </Link>
  );
}
