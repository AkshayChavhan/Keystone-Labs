import Link from 'next/link';
import { Envelope, MapPin } from '@phosphor-icons/react/ssr';
import { services } from '@/lib/content';
import { PUNE_PATH, SELLERS_PATH, RESTAURANT_SITES_PATH } from '@/lib/pages';
import { SITE, WORK_PATH, whatsappLink } from '@/lib/site';
import { Logo } from '@/components/brand/Logo';
import { HomeLink } from '@/components/layout/HomeLink';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';

// The footer links every important page, which helps search engines find and weigh them.
const COMPANY_LINKS = [
  { label: 'Fast Menu for restaurants', href: '/fast-menu' },
  // The Fast Menu app, for restaurants that already use it.
  { label: 'Fast Menu sign in', href: `${SITE.fastMenu.appUrl}login` },
  { label: 'Restaurant websites', href: RESTAURANT_SITES_PATH },
  { label: 'Stores for Instagram sellers', href: SELLERS_PATH },
  { label: 'Our work', href: WORK_PATH },
  { label: 'Insights', href: '/insights' },
  { label: 'Web development in Pune', href: PUNE_PATH },
  { label: 'About', href: '/#about' },
  { label: 'Contact', href: '/#contact' },
];

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-x-6 gap-y-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.3fr_1fr_1fr_1.1fr]">
        <div className="col-span-2 lg:col-span-1">
          <HomeLink className="inline-block">
            <Logo />
          </HomeLink>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
            We build websites, online stores and software for businesses. Makers of{' '}
            <Link href="/fast-menu" className="font-medium text-ink underline-offset-4 hover:underline">
              Fast Menu
            </Link>
            .
          </p>
        </div>

        <nav aria-label="Services">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-muted">Services</p>
          <ul className="space-y-2.5 text-sm">
            {services.map((service) => (
              <li key={service.slug}>
                <Link href={`/services/${service.slug}`} className="text-body transition-colors hover:text-ink">
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Company">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-muted">Company</p>
          <ul className="space-y-2.5 text-sm">
            {COMPANY_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-body transition-colors hover:text-ink">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="col-span-2 lg:col-span-1">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-muted">Contact</p>
          <ul className="space-y-3 text-sm">
            <li>
              <a href={`mailto:${SITE.email}`} className="flex items-center gap-2.5 text-body hover:text-ink">
                <Envelope className="h-4 w-4 shrink-0 text-muted" />
                <span className="min-w-0 wrap-anywhere">{SITE.email}</span>
              </a>
            </li>
            <li>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-body hover:text-ink"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0 text-muted" />
                {SITE.phoneDisplay}
              </a>
            </li>
            <li className="flex items-center gap-2.5 text-body">
              <MapPin className="h-4 w-4 shrink-0 text-muted" />
              {SITE.location}
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>© {year} {SITE.name}. All rights reserved.</p>
          <p>Designed and built in-house.</p>
        </div>
      </div>
    </footer>
  );
}
