import Link from 'next/link';
import { ArrowRight, Buildings, Scissors, ShoppingBag, ForkKnife, Wrench } from '@phosphor-icons/react/ssr';
import type { Icon as PhosphorIcon } from '@phosphor-icons/react';
import { homePage, type BusinessPick } from '@/lib/pages';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';

const ICONS: Record<BusinessPick['id'], PhosphorIcon> = {
  restaurant: ForkKnife,
  instagram: ShoppingBag,
  'local-service': Scissors,
  builder: Buildings,
  other: Wrench,
};

// Sends each owner straight to the page written for their kind of business, with a starting price.
export function BusinessPicker({ items = homePage.picker }: { items?: BusinessPick[] } = {}) {
  if (items.length === 0) return null;
  return (
    <section id="for-you" className="scroll-mt-20 border-t border-line py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Find what fits"
          title="What kind of business do you run?"
          intro="Pick the one closest to yours to see what we build for it and what it costs."
        />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((pick, i) => {
            const Icon = ICONS[pick.id];
            return (
              <Reveal as="li" key={pick.id} delay={(i % 3) * 0.06}>
                <Link
                  href={pick.href}
                  className="group flex h-full flex-col rounded-3xl border border-line bg-card p-7 transition-[translate,border-color,box-shadow] duration-300 motion-safe:hover:-translate-y-1 hover:border-ember/40 hover:shadow-xl hover:shadow-ember/5"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-ember-soft text-ember-strong">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 font-display text-xl font-semibold tracking-tight text-ink">{pick.who}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{pick.offer}</p>
                  <div className="mt-auto flex flex-wrap items-end justify-between gap-x-4 gap-y-2 pt-6">
                    <span className="text-sm font-semibold text-ink">{pick.price}</span>
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-ember-strong">
                      {pick.cta}
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 motion-safe:group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
