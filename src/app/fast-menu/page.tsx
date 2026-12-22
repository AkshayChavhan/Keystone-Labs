import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Check } from '@phosphor-icons/react/ssr';
import { fastMenuFeatures, fastMenuImages, fastMenuVideo } from '@/lib/content';
import { FAST_MENU_PATH, RESTAURANT_SITES_PATH, fastMenuPage, restaurantSitesBand, restaurantSitesPage } from '@/lib/pages';
import { SITE, whatsappLink } from '@/lib/site';
import { ORG_ID, absoluteUrl, pageMetadata } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { PageHero } from '@/components/page/PageHero';
import { FaqList } from '@/components/page/FaqList';
import { CtaBand } from '@/components/page/CtaBand';
import { FeatureShowcase } from '@/components/page/FeatureShowcase';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { ImageCarousel } from '@/components/ui/ImageCarousel';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { RestaurantTodayAfter } from '@/components/page/TodayAfter';
import { MenuDemo } from '@/components/try/MenuDemo';
import { DesignGallery } from '@/components/page/DesignGallery';

const PATH = FAST_MENU_PATH;
const WHATSAPP_MESSAGE = fastMenuPage.whatsappMessage;

export const metadata: Metadata = pageMetadata({
  title: fastMenuPage.metaTitle,
  description: fastMenuPage.metaDescription,
  path: PATH,
  absoluteTitle: true,
  image: `${PATH}/opengraph-image`,
});

// Offers are left out of the structured data; the plans and prices are shown in the Plans section below.
const softwareJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: SITE.fastMenu.name,
  url: absoluteUrl(PATH),
  applicationCategory: 'BusinessApplication',
  applicationSubCategory: 'QR digital menu',
  operatingSystem: 'Web browser',
  description: fastMenuPage.metaDescription,
  featureList: fastMenuFeatures.map((feature) => feature.title),
  screenshot: fastMenuImages.map((src) => absoluteUrl(src)),
  creator: { '@id': ORG_ID },
  publisher: { '@id': ORG_ID },
};

export default function FastMenuPage() {
  return (
    <>
      <JsonLd data={softwareJsonLd} />
      {/* Websites first: owners who come here for the menu often need a website as well. */}
      <section aria-labelledby="restaurant-sites" className="border-b border-line bg-surface pb-8 pt-24 sm:pt-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 id="restaurant-sites" className="font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                {restaurantSitesBand.title}
              </h2>
              <p className="mt-2 max-w-2xl leading-relaxed text-body">{restaurantSitesBand.text}</p>
            </div>
            <Link
              href={RESTAURANT_SITES_PATH}
              className="inline-flex shrink-0 items-center gap-1.5 font-semibold text-ember-strong underline-offset-4 hover:underline"
            >
              See all designs
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <DesignGallery designs={restaurantSitesPage.designs} layout="strip" />
        </div>
      </section>
      <PageHero
        belowBand
        crumbs={[
          { name: 'Home', path: '/' },
          { name: 'Fast Menu', path: PATH },
        ]}
        eyebrow="Our product"
        title={fastMenuPage.h1}
        intro={fastMenuPage.intro}
        actions={
          <>
            <ButtonLink href={SITE.fastMenu.appUrl} external>
              Try the live demo
              <ArrowUpRight className="h-4 w-4" />
            </ButtonLink>
            <ButtonLink href={whatsappLink(WHATSAPP_MESSAGE)} external variant="secondary">
              <WhatsAppIcon className="h-[18px] w-[18px] text-[#25D366]" />
              Get it for my restaurant
            </ButtonLink>
            <ButtonLink href="#pricing" variant="ghost">
              See prices
              <ArrowRight className="h-4 w-4" />
            </ButtonLink>
          </>
        }
      />

      <section id="try" className="scroll-mt-20 border-t border-line bg-surface py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="text-center font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Try it yourself
          </h2>
          <p className="mx-auto mb-10 mt-3 max-w-xl text-center text-lg leading-relaxed text-body">
            Change a price on your phone. Your guest sees it straight away.
          </p>
          <MenuDemo />
        </div>
      </section>

      <RestaurantTodayAfter />

      <section id="pricing" className="scroll-mt-20 border-t border-line py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">Three simple plans</h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">{fastMenuPage.plans.intro}</p>
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {fastMenuPage.plans.items.map((plan) => (
              <li key={plan.name} className="flex flex-col rounded-3xl border border-line bg-card p-7">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ember-strong">{plan.bestFor}</p>
                <h3 className="mt-3 font-display text-2xl font-semibold text-ink">{plan.name}</h3>
                <p className="mt-3 font-display text-4xl font-semibold tracking-tight text-ink">
                  {plan.price}
                  {plan.period && <span className="ml-2 text-base font-medium text-muted">{plan.period}</span>}
                </p>
                <ul className="mt-6 flex-1 space-y-3 border-t border-line pt-6">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex gap-3 text-sm leading-relaxed text-body">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-ember-strong" aria-hidden="true" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <div className="mt-7 flex">
                  <ButtonLink
                    href={whatsappLink(`Hi ${SITE.name}, I'm interested in the Fast Menu ${plan.name} plan.`)}
                    external
                    variant="secondary"
                    className="w-full"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    Choose {plan.name}
                  </ButtonLink>
                </div>
              </li>
            ))}
          </ul>
          <dl className="mt-10 grid gap-6 border-t border-line pt-8 sm:grid-cols-2">
            {fastMenuPage.plans.extras.map((extra) => (
              <div key={extra.title}>
                <dt className="font-semibold text-ink">{extra.title}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-body">{extra.description}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-8 text-sm text-muted">{fastMenuPage.plans.note}</p>
        </div>
      </section>

      <section className="border-t border-line bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">How it works</h2>
          <ol className="mt-8 grid gap-4 md:grid-cols-3">
            {fastMenuPage.steps.map((step, i) => (
              <li key={step.title} className="rounded-2xl border border-line bg-card p-7">
                <span className="font-display text-4xl font-semibold text-ember/80">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-4 font-display text-xl font-semibold text-ink">{step.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t border-line py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">What you get</h2>
          <ul className="mt-8 grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
            {fastMenuFeatures.map((feature) => {
              const Icon = feature.icon;
              return (
                <li key={feature.title} className="flex gap-3.5">
                  <Icon className="mt-0.5 h-6 w-6 shrink-0 text-ember-strong" aria-hidden="true" />
                  <div>
                    <h3 className="font-semibold text-ink">{feature.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{feature.description}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <FeatureShowcase
        intro={fastMenuPage.showcase.intro}
        note={fastMenuPage.showcase.note}
        imageDir="/images/fast-menu"
        groups={[
          {
            title: 'What your guests see',
            subtitle: 'On their own phone, straight from the QR code on the table.',
            frame: 'phone',
            items: fastMenuPage.showcase.guest,
          },
          {
            title: 'What your waiters use',
            subtitle: 'A simple app on their phone. Nothing to install.',
            frame: 'phone',
            items: fastMenuPage.showcase.waiter,
          },
          {
            title: 'What you manage',
            subtitle: 'Your own restaurant screen, on a laptop or a phone.',
            frame: 'laptop',
            items: fastMenuPage.showcase.owner,
          },
        ]}
      />

      <section className="border-t border-line py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <h2 className="mb-8 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">Watch the 30-second tour</h2>
          <div className="overflow-hidden rounded-2xl border border-line bg-card shadow-2xl shadow-black/10">
            <ImageCarousel
              images={fastMenuImages}
              video={fastMenuVideo ?? undefined}
              alt="Fast Menu"
              autoPlayMs={5000}
              sizes="(max-width: 1024px) 100vw, 1024px"
              className="aspect-[16/10] bg-white"
            />
          </div>
        </div>
      </section>

      <FaqList faqs={fastMenuPage.faqs} />
      <CtaBand
        title="Put your menu on every table."
        text="Try the live demo, or message us and we'll set it up with your menu."
        whatsappMessage={WHATSAPP_MESSAGE}
      />
    </>
  );
}
