import { NextResponse, type NextRequest } from 'next/server';

// Two jobs, because trailing slashes are handled here rather than by Next (skipTrailingSlashRedirect):
// 1. Everything under /leads is shown from the samples site (the restaurant-site repository), with the
//    address staying on our domain. No lead or sample is kept in this repository.
// 2. Everywhere else, /about/ redirects to /about, as Next did before.
const LEADS_PATH = '/leads';
const SAMPLES_ORIGIN = process.env.SAMPLES_ORIGIN ?? 'https://pune-restaurant-samples.netlify.app';
const OLD_NAGPUR_LIST = /^\/leads\/nagpur\/?$/;

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  if (pathname === LEADS_PATH || pathname.startsWith(`${LEADS_PATH}/`)) {
    if (OLD_NAGPUR_LIST.test(pathname)) {
      return NextResponse.redirect(new URL(`${LEADS_PATH}/restaurants/nagpur/`, request.url));
    }
    const rest = pathname.slice(LEADS_PATH.length);
    // Pages need their trailing slash: the samples use relative paths, and without it the samples
    // site would redirect to its own address.
    const isFile = /\.[^/]+$/.test(rest);
    if (rest && rest !== '/' && !rest.endsWith('/') && !isFile) {
      return NextResponse.redirect(new URL(`${pathname}/${search}`, request.url), 308);
    }
    const target = rest === '' || rest === '/' ? '/hub/' : rest;
    return NextResponse.rewrite(new URL(`${target}${search}`, SAMPLES_ORIGIN));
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
