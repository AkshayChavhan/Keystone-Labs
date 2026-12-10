import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Plus } from 'lucide-react';
import { DEMO_PATH, demoGroups, demos, presenterGuide, whyOnline } from '@/lib/demos';
import { FACTS } from '@/lib/demos/facts';
import type { Demo } from '@/lib/demos/types';
import { SITE } from '@/lib/site';
import { pageMetadata } from '@/lib/seo';
import { DemoCover } from '@/components/demo/DemoCover';
import { DemoHeader } from '@/components/demo/DemoHeader';

export const metadata: Metadata = pageMetadata({
  title: 'Product demos',
  description: `Guided walkthroughs of what ${SITE.name} builds for restaurants, shops, sellers, builders and schools, with real screens.`,
  path: DEMO_PATH,
});

const H2 = 'font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl';
const EYEBROW = 'text-xs font-semibold uppercase tracking-[0.18em] text-ember-strong';

function DemoCard({ demo }: { demo: Demo }) {
  const screens = demo.chapters.reduce((sum, chapter) => sum + chapter.screens.length, 0);
  return (
    <li>
      <Link
        href={`${DEMO_PATH}/${demo.slug}`}
        className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-card transition-[border-color,translate] duration-150 ease-out hover:border-ink/40 motion-safe:hover:-translate-y-0.5"
      >
        {/* The picture is cut off at the bottom on purpose: it is a glimpse, the demo shows the rest. */}
        <div className="h-52 overflow-hidden bg-surface px-6 pt-6" aria-hidden="true">
          {demo.cover ? (
            <DemoCover cover={demo.cover} />
          ) : (
            <div className="flex h-40 items-center justify-center rounded-2xl border border-dashed border-line text-sm font-medium text-muted">
              Screens coming soon
            </div>
          )}
        </div>
        <div className="flex flex-1 flex-col p-6">
          <p className={EYEBROW}>{demo.audience}</p>
          <h3 className="mt-2 font-display text-2xl font-semibold text-ink">{demo.name}</h3>
          <p className="mt-2 text-lg leading-relaxed text-body">{demo.cardLine}</p>
          <p className="mt-4 rounded-xl bg-surface px-4 py-3 text-[0.95rem] leading-relaxed text-body">
            <span className="font-semibold text-ink">Show this when: </span>
            {demo.useWhen}
          </p>
          <p className="mt-auto flex items-center justify-between gap-4 pt-6 text-sm text-muted">
            <span>{demo.status ?? `${screens} screens`}</span>
            <span className="inline-flex items-center gap-1.5 font-semibold text-ember-strong">
              Open demo
              <ArrowRight className="h-4 w-4 transition-transform duration-150 ease-out group-hover:translate-x-0.5" aria-hidden="true" />
            </span>
          </p>
        </div>
      </Link>
    </li>
  );
}

// The hub: the first screen our team opens in a meeting. It is organised by who the customer is,
// so the right demo is one tap away, and it carries the general case for going online for the
// customer who is not yet sure they need anything.
export default function DemoHubPage() {
  const groups = demoGroups
    .map((group) => ({ ...group, demos: demos.filter((demo) => demo.group === group.id) }))
    .filter((group) => group.demos.length > 0);

  return (
    <>
      <DemoHeader />

      <section className="relative overflow-hidden pb-10 pt-12 sm:pt-16">
        <div className="bg-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <p className={`flex items-center gap-3 ${EYEBROW}`}>
            <span className="h-px w-8 bg-ember" aria-hidden="true" />
            Product demos
          </p>
          <h1 className="mt-5 max-w-3xl font-display text-4xl font-semibold leading-[1.06] tracking-[-0.02em] text-ink sm:text-5xl lg:text-6xl">
            What kind of business do you run?
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
            Pick yours. Each demo walks through real screens, one at a time, and shows what changes for your business.
          </p>
          <nav aria-label="Types of business" className="mt-8">
            <ul className="flex flex-wrap gap-2.5">
              {groups.map((group) => (
                <li key={group.id}>
                  <a
                    href={`#${group.id}`}
                    className="inline-flex min-h-12 items-center rounded-2xl border border-line bg-card px-5 font-semibold text-ink transition-[border-color,scale] duration-150 ease-out hover:border-ink/40 active:scale-[0.97]"
                  >
                    {group.title}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#why-online"
                  className="inline-flex min-h-12 items-center rounded-2xl px-4 font-semibold text-ember-strong underline-offset-4 hover:underline"
                >
                  Not sure you need to be online?
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </section>

      {groups.map((group) => (
        <section key={group.id} id={group.id} className="scroll-mt-20 py-10 sm:py-12">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h2 className={H2}>{group.title}</h2>
            <p className="mt-2 text-lg text-muted">{group.description}</p>
            <ul className="mt-7 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {group.demos.map((demo) => (
                <DemoCard key={demo.slug} demo={demo} />
              ))}
            </ul>
          </div>
        </section>
      ))}

      <section id="why-online" className="mt-10 scroll-mt-20 border-t border-line bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className={H2}>{whyOnline.title}</h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">{whyOnline.intro}</p>

          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {whyOnline.factIds.map((id) => {
              const fact = FACTS[id];
              return (
                <li key={id} className="flex flex-col rounded-2xl border border-line bg-card p-6">
                  <p className="font-display text-4xl font-semibold tracking-tight text-ink">{fact.value}</p>
                  <p className="mt-2 flex-1 text-lg leading-relaxed text-body">{fact.label}</p>
                  <a
                    href={fact.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 text-xs leading-relaxed text-muted underline-offset-4 hover:text-ink hover:underline"
                  >
                    Source: {fact.source}
                  </a>
                </li>
              );
            })}
          </ul>

          <ol className="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {whyOnline.reasons.map((reason, i) => (
              <li key={reason.title} className="border-t-2 border-ember pt-4">
                <span className="font-display text-sm font-semibold text-ember-strong">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-1 font-display text-xl font-semibold text-ink">{reason.title}</h3>
                <p className="mt-2 text-lg leading-relaxed text-body">{reason.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          {/* For our own team. Closed by default, so a customer looking at the screen is not shown it. */}
          <details className="group rounded-3xl border border-line bg-card">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 px-6 py-5 [&::-webkit-details-marker]:hidden">
              <span>
                <span className="block font-display text-xl font-semibold text-ink">For the presenter: how to run a demo</span>
                <span className="mt-1 block text-muted">Nine habits that make these pages work in a meeting.</span>
              </span>
              <Plus className="h-5 w-5 shrink-0 text-muted transition-transform duration-200 group-open:rotate-45" aria-hidden="true" />
            </summary>
            <ol className="grid gap-x-10 gap-y-7 border-t border-line px-6 py-7 sm:grid-cols-2 lg:grid-cols-3">
              {presenterGuide.map((tip, i) => (
                <li key={tip.title}>
                  <span className="font-display text-sm font-semibold text-teal">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="mt-1 font-semibold text-ink">{tip.title}</h3>
                  <p className="mt-1.5 leading-relaxed text-muted">{tip.description}</p>
                </li>
              ))}
            </ol>
          </details>

          <p className="mt-10 text-sm text-muted">
            {SITE.name} · {SITE.location} · {SITE.phoneDisplay} ·{' '}
            <Link href="/" className="font-medium text-ink underline-offset-4 hover:underline">
              Main website
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
