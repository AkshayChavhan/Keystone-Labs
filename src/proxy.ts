import { NextResponse, type NextRequest } from 'next/server';
import { LEAD_CATEGORY_SLUGS, LEADS_PATH, SAMPLES_ORIGIN, TRACKER_PAGES } from '@/lib/leads';

// Two jobs, because trailing slashes are handled here rather than by Next (skipTrailingSlashRedirect):
// 1. /leads/<slug>/ shows that sample from the samples site, with the address staying on our domain.
//    The samples need their trailing slash, since their styles and photos use relative paths.
//    Our own pages (/leads and /leads/<category>/…) are left to Next.
// 2. Everywhere else, /about/ redirects to /about, as Next did before.
const OWN_PAGE = new RegExp(`^${LEADS_PATH}(/(${LEAD_CATEGORY_SLUGS.join('|')})(/.*)?)?/?$`);
const OLD_NAGPUR_LIST = new RegExp(`^${LEADS_PATH}/nagpur/?$`);

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const isLeads = pathname === LEADS_PATH || pathname.startsWith(`${LEADS_PATH}/`);

  if (isLeads && OLD_NAGPUR_LIST.test(pathname)) {
    return NextResponse.redirect(new URL(`${LEADS_PATH}/restaurants/nagpur`, request.url));
  }

  if (TRACKER_PAGES[pathname]) {
    return NextResponse.rewrite(new URL(TRACKER_PAGES[pathname], request.url));
  }

  if (isLeads && !OWN_PAGE.test(pathname)) {
    return NextResponse.rewrite(new URL(`${pathname.slice(LEADS_PATH.length)}${search}`, SAMPLES_ORIGIN));
  }

  if (pathname.length > 1 && pathname.endsWith('/')) {
    const target = `${pathname.replace(/\/+$/, '') || '/'}${search}`;
    return NextResponse.redirect(new URL(target, request.url), 308);
  }

  return NextResponse.next();
}

export const config = {
  // Every /leads address, plus every page address (not Next's own files or files with a dot).
  matcher: ['/leads', '/leads/:path*', '/((?!_next/|api/|.*\\.).*)'],
};
