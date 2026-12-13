import type { Metadata } from 'next';
import { ArrowRight, ArrowUpRight, Check } from '@phosphor-icons/react/ssr';
import { fastMenuFeatures, fastMenuImages, fastMenuVideo } from '@/lib/content';
import { fastMenuPage } from '@/lib/pages';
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

const PATH = '/fast-menu';
const WHATSAPP_MESSAGE = `Hi ${SITE.name}, I'm interested in Fast Menu for my restaurant.`;

export const metadata: Metadata = pageMetadata({
  title: fastMenuPage.metaTitle,
  description: fastMenuPage.metaDescription,
  path: PATH,
  absoluteTitle: true,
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
      <PageHero
        crumbs={[
          { name: 'Home', path: '/' },
          { name: 'Fast Menu', path: PATH },
        ]}
        eyebrow="Our product"
        title={fastMenuPage.h1}
        intro={fastMenuPage.intro}
        actions={
          <>
            <ButtonLink href={SITE.fastMenu.demoUrl} external>
              Try the live demo
              <ArrowUpRight className="h-4 w-4" />
            </ButtonLink>
            <ButtonLink href={whatsappLink(WHATSAPP_MESSAGE)} external variant="secondary">
              <WhatsAppIcon className="h-[18px] w-[18px] text-[#25D366]" />
              Get it for your venue
            </ButtonLink>
            <ButtonLink href="#features" variant="ghost">
              See the features
              <ArrowRight className="h-4 w-4" />
            </ButtonLink>
          </>
        }
      />

      <section className="pb-16 sm:pb-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="overflow-hidden rounded-2xl border border-line bg-card shadow-2xl shadow-black/10">
            <div className="flex items-center gap-2 border-b border-line px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
              <span className="ml-3 truncate rounded-md bg-surface px-3 py-1 text-xs text-muted">
                {new URL(SITE.fastMenu.demoUrl).host}
              </span>
            </div>
            <ImageCarousel
              images={fastMenuImages}
              video={fastMenuVideo ?? undefined}
              alt="Fast Menu"
              autoPlayMs={5000}
              priority
              sizes="(max-width: 1024px) 100vw, 1024px"
              className="aspect-[16/10] bg-white"
            />
          </div>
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
            subtitle: 'Your dashboard, on a laptop or a phone.',
            frame: 'laptop',
            items: fastMenuPage.showcase.owner,
          },
        ]}
      />

      <section className="border-t border-line py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">Features</h2>
            <ul className="mt-8 divide-y divide-line">
              {fastMenuFeatures.map((feature) => {
                const Icon = feature.icon;
                return (
                  <li key={feature.title} className="flex gap-4 py-4 first:pt-0">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-ember-soft text-ember-strong">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-semibold text-ink">{feature.title}</h3>
                      <p className="mt-0.5 text-sm leading-relaxed text-muted">{feature.description}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
          <div>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Why restaurants switch to a QR menu
            </h2>
            <ul className="mt-8 space-y-4">
              {fastMenuPage.reasons.map((reason) => (
                <li key={reason.title} className="rounded-2xl border border-line bg-card p-6">
                  <h3 className="font-semibold text-ink">{reason.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{reason.description}</p>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-muted">
              Made for restaurants, cafés, bars and hotels of any size.
            </p>
          </div>
        </div>
      </section>

      <section id="pricing" className="scroll-mt-20 border-t border-line bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">Two plans, billed by the year</h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">{fastMenuPage.plans.trial}</p>
          <ul className="mt-10 grid gap-6 md:grid-cols-2">
            {fastMenuPage.plans.items.map((plan) => (
              <li key={plan.name} className="flex flex-col rounded-3xl border border-line bg-card p-7">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ember-strong">{plan.bestFor}</p>
                <h3 className="mt-3 font-display text-2xl font-semibold text-ink">{plan.name}</h3>
                <p className="mt-3 font-display text-4xl font-semibold tracking-tight text-ink">
                  {plan.price}
                  <span className="ml-2 text-base font-medium text-muted">{plan.period}</span>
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
                  <ButtonLink href={SITE.fastMenu.demoUrl} external variant="secondary" className="w-full">
                    Start the free trial
                    <ArrowUpRight className="h-4 w-4" />
                  </ButtonLink>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FaqList faqs={fastMenuPage.faqs} />
      <CtaBand
        title="Bring Fast Menu to your venue."
        text="Try the live demo, or message us and we'll set it up with your menu."
        whatsappMessage={WHATSAPP_MESSAGE}
      />
    </>
  );
}
