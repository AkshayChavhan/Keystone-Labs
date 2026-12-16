import { CaretDown, Check } from '@phosphor-icons/react/ssr';
import type { ShowcaseItem } from '@/lib/pages';
import { SafeImage } from '@/components/ui/SafeImage';

/** One titled row of screenshots: phone frames for what a customer sees, laptop frames for the owner. */
export interface ShowcaseGroup {
  title: string;
  subtitle: string;
  frame: 'phone' | 'laptop';
  items: ShowcaseItem[];
}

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

// Phone screenshots. A sideways-scrolling row on small screens (one card at a time, like swiping
// through a phone), a four-column grid on large ones.
function PhoneCard({ item, imageDir }: { item: ShowcaseItem; imageDir: string }) {
  return (
    <li className="w-[72%] max-w-[270px] shrink-0 snap-start lg:w-auto lg:max-w-none">
      {/* The phone body stays dark in both themes, like a real handset. */}
      <div className="rounded-[2rem] bg-[#1c1917] p-1.5 shadow-sm ring-1 ring-line">
        <div className="relative aspect-[750/1624] overflow-hidden rounded-[1.6rem] bg-surface">
          <SafeImage
            src={`${imageDir}/${item.image}`}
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

// Laptop screenshots, inside a simple browser frame.
function LaptopFrame({ item, imageDir, sizes }: { item: ShowcaseItem; imageDir: string; sizes: string }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-card shadow-sm">
      <div className="flex items-center gap-1.5 border-b border-line bg-surface px-4 py-2.5" aria-hidden="true">
        <span className="h-2.5 w-2.5 rounded-full bg-stone" />
        <span className="h-2.5 w-2.5 rounded-full bg-stone" />
        <span className="h-2.5 w-2.5 rounded-full bg-stone" />
      </div>
      <div className="relative aspect-[800/503] bg-surface">
        <SafeImage src={`${imageDir}/${item.image}`} alt={item.alt} fill sizes={sizes} className="object-cover object-top" />
      </div>
    </div>
  );
}

function LaptopCard({ item, imageDir }: { item: ShowcaseItem; imageDir: string }) {
  // A featured card spans the full row, with the screenshot beside the text on wide screens.
  if (item.featured) {
    return (
      <li className="rounded-3xl border border-ember/50 bg-ember-soft p-5 sm:p-7 md:col-span-2 md:grid md:grid-cols-[1.25fr_1fr] md:items-center md:gap-8">
        <LaptopFrame item={item} imageDir={imageDir} sizes="(max-width: 768px) 100vw, 640px" />
        <div className="md:[&>div]:mt-0">
          <CardText item={item} />
        </div>
      </li>
    );
  }
  return (
    <li>
      <LaptopFrame item={item} imageDir={imageDir} sizes="(max-width: 768px) 100vw, 560px" />
      <CardText item={item} />
    </li>
  );
}

interface FeatureShowcaseProps {
  heading?: string;
  intro: string;
  /** Small print under the section, e.g. what was hidden in the screenshots. */
  note: string;
  groups: ShowcaseGroup[];
  /** Folder under public/ that holds this page's screenshots, e.g. "/images/sellers". */
  imageDir: string;
}

/** How many screens show before "See all". */
const PREVIEW = 4;

function Screens({ items, frame, imageDir }: { items: ShowcaseItem[]; frame: ShowcaseGroup['frame']; imageDir: string }) {
  if (frame === 'laptop') {
    return (
      <ul className="mt-8 grid gap-x-8 gap-y-12 md:grid-cols-2">
        {items.map((item) => (
          <LaptopCard key={item.image} item={item} imageDir={imageDir} />
        ))}
      </ul>
    );
  }
  return (
    <>
      <ul className="-mx-4 mt-8 flex snap-x snap-mandatory scroll-px-4 gap-6 overflow-x-auto px-4 pb-6 sm:-mx-6 sm:scroll-px-6 sm:px-6 lg:mx-0 lg:grid lg:grid-cols-4 lg:gap-x-6 lg:gap-y-12 lg:overflow-visible lg:px-0 lg:pb-0">
        {items.map((item) => (
          <PhoneCard key={item.image} item={item} imageDir={imageDir} />
        ))}
      </ul>
      <p className="mt-1 text-xs text-muted lg:hidden">Swipe to see {items.length} screens.</p>
    </>
  );
}

function GroupHeading({ group }: { group: ShowcaseGroup }) {
  return (
    <>
      <h3 className="font-display text-2xl font-semibold text-ink">{group.title}</h3>
      <p className="mt-2 text-muted">{group.subtitle}</p>
    </>
  );
}

// The first four screens are always shown. The rest sit in a native <details>, so the page stays
// short while every screen is still in the HTML for search engines, and it works without JavaScript.
export function FeatureShowcase({ heading = 'See it working', intro, note, groups, imageDir }: FeatureShowcaseProps) {
  const [first, ...others] = groups;
  if (!first) return null;
  const total = groups.reduce((sum, group) => sum + group.items.length, 0);
  const rest = first.items.slice(PREVIEW);

  return (
    <section id="features" className="scroll-mt-20 border-t border-line py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">{heading}</h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">{intro}</p>

        <div className="mt-10">
          <GroupHeading group={first} />
          <Screens items={first.items.slice(0, PREVIEW)} frame={first.frame} imageDir={imageDir} />
        </div>

        {total > PREVIEW && (
          <details className="group mt-10">
            <summary className="mx-auto flex w-fit cursor-pointer list-none items-center gap-2 rounded-xl border border-line bg-card px-6 py-3.5 font-semibold text-ink transition-colors hover:border-ink/40 [&::-webkit-details-marker]:hidden">
              <span className="group-open:hidden">See all {total} screens</span>
              <span className="hidden group-open:inline">Show fewer screens</span>
              <CaretDown className="h-4 w-4 transition-transform duration-200 group-open:rotate-180" aria-hidden="true" />
            </summary>
            {rest.length > 0 && <Screens items={rest} frame={first.frame} imageDir={imageDir} />}
            {others.map((group) => (
              <div key={group.title} className="mt-16">
                <GroupHeading group={group} />
                <Screens items={group.items} frame={group.frame} imageDir={imageDir} />
              </div>
            ))}
          </details>
        )}

        <p className="mt-10 max-w-3xl text-xs leading-relaxed text-muted">{note}</p>
      </div>
    </section>
  );
}
