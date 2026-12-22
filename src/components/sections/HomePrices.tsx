import { ArrowRight, Check } from '@phosphor-icons/react/ssr';
import { PREVIEW_PRICE, RESTAURANT_SITES_PATH, SELLERS_PATH, WEBSITE_PRICE, fastMenuPage, sellersPage } from '@/lib/pages';
import { SITE, whatsappLink } from '@/lib/site';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';

// The starting prices and the preview, straight from the product pages, so they can never disagree.
const menu = fastMenuPage.plans.items[0];
const store = sellersPage.packages[0];

const OFFERS = [
  {
    name: 'Digital menu for your restaurant',
    price: menu.price,
    unit: menu.period,
    points: ['Guests scan a QR code and see photos', 'Change prices from your phone', 'No app for your guests to download'],
    link: { label: 'See restaurant prices', href: '/fast-menu#pricing' },
  },
  {
    name: 'Online store for Instagram sellers',
    price: store.price,
    unit: 'to set up',
    points: ['UPI, cards and cash on delivery', store.delivery, 'You keep selling on Instagram'],
    link: { label: 'See store prices', href: `${SELLERS_PATH}#pricing` },
  },
  {
    name: 'Website for your business',
    price: WEBSITE_PRICE,
    unit: 'to set up',
    points: ['Your services or menu, photos and timings', 'Call, WhatsApp and Directions buttons', 'Looks right on every phone'],
    link: { label: 'See website designs', href: RESTAURANT_SITES_PATH },
  },
];

export function HomePrices() {
  return (
    <section id="prices" className="scroll-mt-20 border-t border-line bg-surface py-12 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]">
          What it costs
        </h2>
        <ul className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {OFFERS.map((offer) => (
            <li key={offer.name} className="flex flex-col rounded-3xl border border-line bg-card p-6 sm:p-8">
              <h3 className="text-lg font-semibold text-ink">{offer.name}</h3>
              <p className="mt-3 text-body">
                Starts from{' '}
                <span className="font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">{offer.price}</span>{' '}
                {offer.unit}
              </p>
              <ul className="mt-5 flex-1 space-y-2.5 text-body">
                {offer.points.map((point) => (
                  <li key={point} className="flex gap-3">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-ember-strong" aria-hidden="true" />
                    {point}
                  </li>
                ))}
              </ul>
              <ButtonLink href={offer.link.href} variant="secondary" className="mt-7 w-full">
                {offer.link.label}
                <ArrowRight className="h-4 w-4" />
              </ButtonLink>
            </li>
          ))}
        </ul>
        <div className="mt-5 flex flex-col gap-5 rounded-3xl border-2 border-ember-strong bg-card p-6 sm:p-8 md:flex-row md:items-center md:justify-between">
          <div>
            <h3 className="font-display text-2xl font-semibold text-ink">See your business online first, for {PREVIEW_PRICE}</h3>
            <p className="mt-2 leading-relaxed text-body">
              We make a preview with your own name and photos, so you can see it before you decide.
            </p>
          </div>
          <ButtonLink
            href={whatsappLink(`Hi ${SITE.name}, I'd like a ${PREVIEW_PRICE} preview for my business.`)}
            external
            className="shrink-0"
          >
            <WhatsAppIcon className="h-5 w-5" />
            Get my preview
          </ButtonLink>
        </div>
        <p className="mt-6 leading-relaxed text-muted">
          Software and event invitations are priced after a free call.
        </p>
      </div>
    </section>
  );
}
