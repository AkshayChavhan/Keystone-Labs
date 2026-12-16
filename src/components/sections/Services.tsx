import Link from 'next/link';
import { ArrowRight } from '@phosphor-icons/react/ssr';
import { builtToOrder, extraServices, services, type Service } from '@/lib/content';
import { Reveal } from '@/components/ui/Reveal';

const inWords = (items: string[]) =>
  items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`;

// One row per service, each linking to its own page.
export function Services({ items = services, extras = extraServices }: { items?: Service[]; extras?: string[] } = {}) {
  if (items.length === 0) return null;
  return (
    <section id="services" className="scroll-mt-20 border-t border-line py-12 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <Reveal>
          <h2 className="font-display text-3xl font-semibold leading-[1.1] tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]">
            Everything we can set up for you
          </h2>
        </Reveal>

        <Reveal delay={0.08}>
          <ul className="border-t border-line">
            {items.map((service) => {
              const Icon = service.icon;
              return (
                <li key={service.slug} className="border-b border-line">
                  <Link href={`/services/${service.slug}`} className="group flex items-center gap-4 py-5 sm:gap-6">
                    <Icon className="h-7 w-7 shrink-0 text-ember-strong" aria-hidden="true" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-display text-xl font-semibold text-ink">{service.title}</span>
                      <span className="mt-1 block leading-relaxed text-muted">{service.short}</span>
                    </span>
                    <ArrowRight className="h-5 w-5 shrink-0 text-muted transition-transform duration-200 ease-out group-hover:text-ink motion-safe:group-hover:translate-x-1" />
                  </Link>
                </li>
              );
            })}
          </ul>
          <p className="mt-6 text-sm leading-relaxed text-muted">
            {extras.length > 0 && <>We also {inWords(extras)}. </>}
            {builtToOrder.length > 0 && <>{inWords(builtToOrder)} systems are built to order.</>}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
