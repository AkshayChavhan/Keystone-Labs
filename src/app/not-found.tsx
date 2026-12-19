import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from '@phosphor-icons/react/ssr';
import { FAST_MENU_PATH, RESTAURANT_SITES_PATH, SELLERS_PATH } from '@/lib/pages';
import { SITE, whatsappLink } from '@/lib/site';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';

export const metadata: Metadata = {
  title: 'Page not found',
  robots: { index: false },
};

const PLACES = [
  { label: 'QR menu for restaurants', href: FAST_MENU_PATH },
  { label: 'Restaurant websites', href: RESTAURANT_SITES_PATH },
  { label: 'Online store for Instagram sellers', href: SELLERS_PATH },
];

// Shown for any address that doesn't exist, and for the hidden /leads/ list pages.
export default function NotFound() {
  return (
    <section className="relative overflow-hidden pb-20 pt-32 sm:pb-28 sm:pt-40">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="relative mx-auto max-w-3xl px-4 sm:px-6">
        <p className="text-sm font-semibold text-ember-strong">Page not found</p>
        <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.1] tracking-tight text-ink sm:text-5xl">
          We couldn&apos;t find <span className="text-ember">that page</span>.
        </h1>
        <p className="mt-4 max-w-xl text-lg leading-relaxed text-body">
          The link may be old or typed wrong. If someone sent you a link, ask them for it again, or message us
          and we&apos;ll help.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/">Go to the home page</ButtonLink>
          <ButtonLink
            href={whatsappLink(`Hi ${SITE.name}, a link on your website didn't open.`)}
            external
            variant="secondary"
          >
            <WhatsAppIcon className="h-5 w-5" />
            WhatsApp us
          </ButtonLink>
        </div>
        <ul className="mt-12 border-t border-line">
          {PLACES.map((place) => (
            <li key={place.href} className="border-b border-line">
              <Link
                href={place.href}
                className="group flex items-center justify-between gap-4 py-4 font-semibold text-ink"
              >
                {place.label}
                <ArrowRight className="h-5 w-5 shrink-0 text-muted transition-transform duration-200 ease-out group-hover:text-ink motion-safe:group-hover:translate-x-1" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
