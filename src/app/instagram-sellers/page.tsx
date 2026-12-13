import type { Metadata } from 'next';
import {
  ArrowRight,
  Check,
  FilmSlate,
  CreditCard,
  FileText,
  Globe,
  GraduationCap,
  ChatCircle,
  ShoppingBag,
  Tag,
  Truck,
} from '@phosphor-icons/react/ssr';
import type { Icon as PhosphorIcon } from '@phosphor-icons/react';
import { projects } from '@/lib/content';
import { SELLERS_PATH, sellersPage } from '@/lib/pages';
import { whatsappLink } from '@/lib/site';
import { pageMetadata, serviceJsonLd } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { PageHero } from '@/components/page/PageHero';
import { FaqList } from '@/components/page/FaqList';
import { CtaBand } from '@/components/page/CtaBand';
import { ProjectGrid } from '@/components/page/ProjectGrid';
import { FeatureShowcase } from '@/components/page/FeatureShowcase';
import { ReelPlayer } from '@/components/page/ReelPlayer';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';

export const metadata: Metadata = pageMetadata({
  title: sellersPage.metaTitle,
  description: sellersPage.metaDescription,
  path: SELLERS_PATH,
});

// One icon per item in sellersPage.includes, in the same order.
const INCLUDE_ICONS: PhosphorIcon[] = [ShoppingBag, CreditCard, Truck, Globe, Tag, ChatCircle, FileText, GraduationCap, FilmSlate];

const previewLink = whatsappLink(sellersPage.whatsappMessage);
const featured = projects.filter((project) => project.id === 'saakie');

function PreviewButton({ label = 'Get a free preview' }: { label?: string }) {
  return (
    <ButtonLink href={previewLink} external>
      <WhatsAppIcon className="h-[18px] w-[18px]" />
      {label}
    </ButtonLink>
  );
}

export default function InstagramSellersPage() {
  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          name: 'Online stores for Instagram sellers',
          description: sellersPage.metaDescription,
          path: SELLERS_PATH,
        })}
      />
      <PageHero
        crumbs={[
          { name: 'Home', path: '/' },
          { name: 'Instagram sellers', path: SELLERS_PATH },
        ]}
        eyebrow={sellersPage.eyebrow}
        title={sellersPage.h1}
        intro={sellersPage.intro}
        actions={
          <>
            <PreviewButton label="Get a free preview with your products" />
            <ButtonLink href="#features" variant="secondary">
              See the features
              <ArrowRight className="h-4 w-4" />
            </ButtonLink>
            <ButtonLink href="#pricing" variant="ghost">
              See prices
            </ButtonLink>
          </>
        }
        media={
          <figure>
            <ReelPlayer src={sellersPage.reel.src} poster={sellersPage.reel.poster} label={sellersPage.reel.label} />
            <figcaption className="mt-4 max-w-3xl text-sm leading-relaxed text-muted">{sellersPage.reel.caption}</figcaption>
          </figure>
        }
      />

      <section className="border-t border-line bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">Is this you?</h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {sellersPage.pains.map((pain) => (
              <li key={pain} className="rounded-2xl border border-line bg-card p-5 leading-relaxed text-body">
                {pain}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">What you get</h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
            A complete store, set up for you. Nothing to install and nothing to learn before you start.
          </p>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {sellersPage.includes.map((item, i) => {
              const Icon = INCLUDE_ICONS[i] ?? Check;
              return (
                <li key={item.title} className="rounded-2xl border border-line bg-card p-6">
                  <Icon className="h-6 w-6 text-ember-strong" aria-hidden="true" />
                  <h3 className="mt-4 font-display text-lg font-semibold text-ink">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <FeatureShowcase
        intro={sellersPage.showcase.intro}
        note={sellersPage.showcase.note}
        imageDir="/images/sellers"
        groups={[
          {
            title: 'What your customers see',
            subtitle: 'On their phone, where they already shop.',
            frame: 'phone',
            items: sellersPage.showcase.shopper,
          },
          {
            title: 'What you manage',
            subtitle: 'Your own admin panel, on a laptop or a phone.',
            frame: 'laptop',
            items: sellersPage.showcase.admin,
          },
          {
            title: 'Know your visitors',
            subtitle: "See who visits your shop, where they come from and what they look at. Numbers are blurred here for our client's privacy.",
            frame: 'laptop',
            items: sellersPage.showcase.analytics,
          },
        ]}
      />

      <section className="border-t border-line bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">How it works</h2>
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {sellersPage.steps.map((step, i) => (
              <li key={step.title} className="rounded-2xl border border-line bg-card p-6">
                <span className="font-display text-sm font-semibold text-ember-strong">Step {i + 1}</span>
                <h3 className="mt-2 font-display text-lg font-semibold text-ink">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="pricing" className="scroll-mt-20 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">Fixed prices, no surprises</h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
            Pick the package that fits where your shop is today. You can move up later.
          </p>
          <ul className="mt-10 grid gap-6 lg:grid-cols-3">
            {sellersPage.packages.map((pack) => (
              <li key={pack.name} className="flex flex-col rounded-3xl border border-line bg-card p-7">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ember-strong">{pack.bestFor}</p>
                <h3 className="mt-3 font-display text-2xl font-semibold text-ink">{pack.name}</h3>
                <p className="mt-3 font-display text-4xl font-semibold tracking-tight text-ink">{pack.price}</p>
                <p className="mt-2 text-sm font-medium text-body">{pack.delivery}</p>
                <ul className="mt-6 flex-1 space-y-3 border-t border-line pt-6">
                  {pack.features.map((feature) => (
                    <li key={feature} className="flex gap-3 text-sm leading-relaxed text-body">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-ember-strong" aria-hidden="true" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <div className="mt-7 flex">
                  <ButtonLink href={previewLink} external variant="secondary" className="w-full">
                    <WhatsAppIcon className="h-[18px] w-[18px] text-[#25D366]" />
                    Ask about {pack.name}
                  </ButtonLink>
                </div>
              </li>
            ))}
          </ul>

          <ul className="mt-8 space-y-2 text-sm leading-relaxed text-muted">
            {sellersPage.pricingNotes.map((note) => (
              <li key={note} className="flex gap-3">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted" aria-hidden="true" />
                {note}
              </li>
            ))}
          </ul>

          <ul className="mt-12 grid gap-4 md:grid-cols-3">
            {sellersPage.extras.map((extra) => (
              <li key={extra.title} className="rounded-2xl border border-line bg-surface p-6">
                <h3 className="font-display text-lg font-semibold text-ink">{extra.title}</h3>
                <p className="mt-1 text-sm font-semibold text-ember-strong">{extra.price}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">{extra.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ProjectGrid projects={featured} title="A store we built" />
      <FaqList faqs={sellersPage.faqs} title="Questions sellers ask" />
      <CtaBand
        title="See your products in a store first."
        text="Send us your Instagram page on WhatsApp. We will build a free preview with a few of your products before you pay anything."
        whatsappMessage={sellersPage.whatsappMessage}
      />
    </>
  );
}
