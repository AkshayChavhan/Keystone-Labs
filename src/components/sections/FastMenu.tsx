import Link from 'next/link';
import { ArrowRight } from '@phosphor-icons/react/ssr';
import { FAST_MENU_PATH, RESTAURANT_SITES_PATH, fastMenuPage, restaurantSitesPage } from '@/lib/pages';
import { whatsappLink } from '@/lib/site';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { Reveal } from '@/components/ui/Reveal';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { MenuDemo } from '@/components/try/MenuDemo';
import { SafeImage } from '@/components/ui/SafeImage';

// The home page's taste of Fast Menu: try it, then read more. Screens, features and the video are on
// the product page.
export function FastMenu() {
  return (
    // The "dark" class keeps this band dark in both themes, so the product stands apart.
    <section id="fast-menu" className="dark scroll-mt-16 bg-canvas py-14 text-body sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="mx-auto mb-10 max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold text-ember">Fast Menu, our QR menu for restaurants</p>
          <h2 className="font-display text-3xl font-semibold leading-[1.1] tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]">
            Change a price. Every table sees it.
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-body">
            Guests scan a code at the table and see your menu with photos. Try it: you are the owner.
          </p>
        </Reveal>
        <Reveal>
          <MenuDemo />
        </Reveal>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href={whatsappLink(fastMenuPage.whatsappMessage)} external>
            <WhatsAppIcon className="h-5 w-5" />
            Get it for my restaurant
          </ButtonLink>
          <ButtonLink href={FAST_MENU_PATH} variant="secondary">
            See everything you get
            <ArrowRight className="h-4 w-4" />
          </ButtonLink>
        </div>

        {/* A full website is the next step up from a menu: three of the designs, linking to the gallery. */}
        <Link
          href={RESTAURANT_SITES_PATH}
          className="group mt-14 flex flex-col items-center gap-5 rounded-2xl border border-line bg-surface p-5 sm:flex-row sm:p-6"
        >
          <span className="flex shrink-0 -space-x-6" aria-hidden="true">
            {restaurantSitesPage.designs.slice(0, 3).map((design, i) => (
              <span
                key={design.id}
                className="relative block aspect-[16/10] w-28 overflow-hidden rounded-lg border border-line bg-canvas shadow-lg shadow-black/30 transition-transform duration-300 ease-out motion-safe:group-hover:-translate-y-1 sm:w-32"
                style={{ zIndex: 3 - i }}
              >
                <SafeImage src={design.desktop} alt="" fill sizes="128px" className="object-cover object-top" />
              </span>
            ))}
          </span>
          <span className="text-center sm:text-left">
            <span className="block font-display text-xl font-semibold text-ink">Want a full website too?</span>
            <span className="mt-1 inline-flex items-center gap-1.5 font-semibold text-ember">
              See restaurant website designs
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </span>
          </span>
        </Link>
      </div>
    </section>
  );
}
