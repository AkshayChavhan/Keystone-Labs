import { Check } from 'lucide-react';
import type { ShowcaseItem } from '@/lib/pages';
import { SafeImage } from '@/components/ui/SafeImage';

const IMAGE_DIR = '/images/sellers';

function CardText({ item }: { item: ShowcaseItem }) {
  return (
    <div className="mt-5">
      <div className="flex flex-wrap items-center gap-2">
        <h4 className="font-display text-lg font-semibold text-ink">{item.title}</h4>
        {item.tag && (
          <span
            className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${item.featured ? 'bg-ember-strong text-on-ember' : 'bg-ember-soft text-ember-strong'}`}
          >
            {item.tag}
          </span>
        )}
      </div>
      <p className="mt-2 text-sm leading-relaxed text-body">
        <span className="font-semibold text-ember-strong">Solves: </span>
        {item.solves}
      </p>
      <ul className="mt-3 space-y-1.5">
        {item.points.map((point) => (
          <li key={point} className="flex gap-2 text-sm leading-relaxed text-muted">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-ember-strong" aria-hidden="true" />
            {point}
          </li>
        ))}
      </ul>
    </div>
  );
}

// Phone screenshots: what a shopper sees. A sideways-scrolling row on small screens (one card at a
// time, like swiping through a phone), a four-column grid on large ones.
function PhoneCard({ item }: { item: ShowcaseItem }) {
  return (
    <li className="w-[72%] max-w-[270px] shrink-0 snap-start lg:w-auto lg:max-w-none">
      {/* The phone body stays dark in both themes, like a real handset. */}
      <div className="rounded-[2rem] bg-[#1c1917] p-1.5 shadow-sm ring-1 ring-line">
        <div className="relative aspect-[750/1624] overflow-hidden rounded-[1.6rem] bg-surface">
          <SafeImage
            src={`${IMAGE_DIR}/${item.image}`}
            alt={item.alt}
            fill
            sizes="(max-width: 1024px) 270px, 25vw"
            className="object-cover object-top"
          />
        </div>
      </div>
      <CardText item={item} />
    </li>
  );
}

// Laptop screenshots: the owner's admin panel, inside a simple browser frame.
function LaptopFrame({ item, sizes }: { item: ShowcaseItem; sizes: string }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-card shadow-sm">
      <div className="flex items-center gap-1.5 border-b border-line bg-surface px-4 py-2.5" aria-hidden="true">
        <span className="h-2.5 w-2.5 rounded-full bg-stone" />
        <span className="h-2.5 w-2.5 rounded-full bg-stone" />
        <span className="h-2.5 w-2.5 rounded-full bg-stone" />
      </div>
      <div className="relative aspect-[800/503] bg-surface">
        <SafeImage src={`${IMAGE_DIR}/${item.image}`} alt={item.alt} fill sizes={sizes} className="object-cover object-top" />
      </div>
    </div>
  );
}

function LaptopCard({ item }: { item: ShowcaseItem }) {
  // A featured card spans the full row, with the screenshot beside the text on wide screens.
  if (item.featured) {
    return (
      <li className="rounded-3xl border border-ember/50 bg-ember-soft p-5 sm:p-7 md:col-span-2 md:grid md:grid-cols-[1.25fr_1fr] md:items-center md:gap-8">
        <LaptopFrame item={item} sizes="(max-width: 768px) 100vw, 640px" />
        <div className="md:[&>div]:mt-0">
          <CardText item={item} />
        </div>
      </li>
    );
  }
  return (
    <li>
      <LaptopFrame item={item} sizes="(max-width: 768px) 100vw, 560px" />
      <CardText item={item} />
    </li>
  );
}

interface FeatureShowcaseProps {
  intro: string;
  note: string;
  shopper: ShowcaseItem[];
  admin: ShowcaseItem[];
  analytics: ShowcaseItem[];
}

export function FeatureShowcase({ intro, note, shopper, admin, analytics }: FeatureShowcaseProps) {
  return (
    <section id="features" className="scroll-mt-20 border-t border-line py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">See it working</h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">{intro}</p>

        <h3 className="mt-12 font-display text-2xl font-semibold text-ink">What your customers see</h3>
        <p className="mt-2 text-muted">On their phone, where they already shop.</p>
        <ul className="-mx-4 mt-8 flex snap-x snap-mandatory gap-6 overflow-x-auto px-4 pb-6 sm:-mx-6 sm:px-6 lg:mx-0 lg:grid lg:grid-cols-4 lg:gap-x-6 lg:gap-y-12 lg:overflow-visible lg:px-0 lg:pb-0">
          {shopper.map((item) => (
            <PhoneCard key={item.image} item={item} />
          ))}
        </ul>
        <p className="mt-1 text-xs text-muted lg:hidden">Swipe to see all {shopper.length} screens.</p>

        <h3 className="mt-16 font-display text-2xl font-semibold text-ink">What you manage</h3>
        <p className="mt-2 text-muted">Your own admin panel, on a laptop or a phone.</p>
        <ul className="mt-8 grid gap-x-8 gap-y-12 md:grid-cols-2">
          {admin.map((item) => (
            <LaptopCard key={item.image} item={item} />
          ))}
        </ul>

        <h3 className="mt-16 font-display text-2xl font-semibold text-ink">Know your visitors</h3>
        <p className="mt-2 text-muted">
          See who visits your shop, where they come from and what they look at. Numbers are blurred here for our client&apos;s privacy.
        </p>
        <ul className="mt-8 grid gap-x-8 gap-y-12 md:grid-cols-2">
          {analytics.map((item) => (
            <LaptopCard key={item.image} item={item} />
          ))}
        </ul>

        <p className="mt-10 max-w-3xl text-xs leading-relaxed text-muted">{note}</p>
      </div>
    </section>
  );
}
