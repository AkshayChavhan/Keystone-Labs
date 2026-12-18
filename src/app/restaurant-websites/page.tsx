import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowDown, ArrowRight, Check } from '@phosphor-icons/react/ssr';
import { processSteps } from '@/lib/content';
import { FAST_MENU_PATH, RESTAURANT_SITES_PATH, restaurantSitesPage as page } from '@/lib/pages';
import { whatsappLink } from '@/lib/site';
import { pageMetadata, serviceJsonLd } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { PageHero } from '@/components/page/PageHero';
import { DesignGallery } from '@/components/page/DesignGallery';
import { FaqList } from '@/components/page/FaqList';
import { CtaBand } from '@/components/page/CtaBand';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { SafeImage } from '@/components/ui/SafeImage';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';

export const metadata: Metadata = pageMetadata({
  title: page.metaTitle,
  description: page.metaDescription,
  path: RESTAURANT_SITES_PATH,
  image: `${RESTAURANT_SITES_PATH}/opengraph-image`,
});

// One design on a laptop, with its phone version in front.
function HeroDevices() {
  const design = page.designs.find((d) => d.id === 'lakeside') ?? page.designs[0];
  return (
    <div className="relative mx-auto w-full max-w-[560px] pb-8 pr-8" aria-hidden="true">
      <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-line bg-surface shadow-2xl shadow-black/20">
        <SafeImage src={design.desktop} alt="" fill preload sizes="(max-width: 1024px) 90vw, 560px" className="object-cover object-top" />
      </div>
      <div className="absolute bottom-0 right-0 w-[26%] rounded-[1.2rem] bg-[#1c1917] p-1.5 shadow-2xl shadow-black/40">
        <div className="relative aspect-[390/844] overflow-hidden rounded-[0.9rem] bg-surface">
          <SafeImage src={design.phone} alt="" fill sizes="150px" className="object-cover object-top" />
        </div>
      </div>
    </div>
  );
}

export default function RestaurantWebsitesPage() {
  return (
    <>
      <JsonLd
        data={serviceJsonLd({ name: 'Restaurant website design', description: page.metaDescription, path: RESTAURANT_SITES_PATH })}
      />
      <PageHero
        crumbs={[
          { name: 'Home', path: '/' },
          { name: 'Restaurant websites', path: RESTAURANT_SITES_PATH },
        ]}
        eyebrow={page.eyebrow}
        title={page.h1}
        intro={page.intro}
        actions={
          <>
            <ButtonLink href={whatsappLink(page.whatsappMessage)} external>
              <WhatsAppIcon className="h-5 w-5" />
              WhatsApp us
            </ButtonLink>
            <ButtonLink href="#designs" variant="secondary">
              See the designs
              <ArrowDown className="h-4 w-4" />
            </ButtonLink>
          </>
        }
        media={<HeroDevices />}
      />

      <section id="designs" className="scroll-mt-20 border-t border-line py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">Designs we have made</h2>
          <p className="mb-10 mt-4 max-w-2xl text-lg leading-relaxed text-muted">{page.galleryIntro}</p>
          <DesignGallery designs={page.designs} />
          <p className="mt-10 text-xs leading-relaxed text-muted">{page.galleryNote}</p>
        </div>
      </section>

      <section className="border-t border-line bg-surface py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">Every website includes</h2>
          <ul className="mt-8 grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
            {page.includes.map((item) => (
              <li key={item.title} className="flex gap-3">
                <Check className="mt-1 h-5 w-5 shrink-0 text-ember-strong" aria-hidden="true" />
                <div>
                  <h3 className="font-semibold text-ink">{item.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{item.description}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-col gap-4 rounded-2xl border border-line bg-card p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
            <div>
              <h3 className="font-display text-xl font-semibold text-ink">{page.fastMenuNote.title}</h3>
              <p className="mt-1 max-w-2xl leading-relaxed text-body">{page.fastMenuNote.text}</p>
            </div>
            <Link
              href={FAST_MENU_PATH}
              className="inline-flex shrink-0 items-center gap-1.5 font-semibold text-ember-strong underline-offset-4 hover:underline"
            >
              About Fast Menu
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-line py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">How it works</h2>
          <ol className="mt-8 grid gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, i) => (
              <li key={step.title} className="relative border-t border-stone pt-6 sm:pr-8">
                <span className="absolute -top-1 left-0 h-2 w-2 rotate-45 bg-ember" aria-hidden="true" />
                <p className="text-sm font-semibold text-ember-strong">Step {i + 1}</p>
                <h3 className="mt-2 font-display text-xl font-semibold text-ink">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <FaqList faqs={page.faqs} title="Questions restaurant owners ask" />
      <CtaBand
        title="Get your restaurant online."
        text="Tell us about your restaurant. The first call is free, and you get a price before any work starts."
        whatsappMessage={page.whatsappMessage}
      />
    </>
  );
}
