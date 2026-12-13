import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Check, Plus, X } from 'lucide-react';
import { assurances, demos, getDemo, groupOf } from '@/lib/demos';
import { FACTS } from '@/lib/demos/facts';
import { whatsappLink } from '@/lib/site';
import { absoluteUrl, pageMetadata } from '@/lib/seo';
import { DemoCover } from '@/components/demo/DemoCover';
import { DemoHeader } from '@/components/demo/DemoHeader';
import { DemoWalkthrough } from '@/components/demo/DemoWalkthrough';
import { PresenterNote } from '@/components/demo/PresenterNotes';
import { ShareDemo } from '@/components/demo/ShareDemo';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return demos.map((demo) => ({ slug: demo.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const demo = getDemo((await params).slug);
  if (!demo) return {};
  return pageMetadata({
    title: `${demo.name} demo: ${demo.audience}`,
    description: demo.intro,
    path: `/demo/${demo.slug}`,
  });
}

const H2 = 'font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl';
const EYEBROW = 'text-xs font-semibold uppercase tracking-[0.18em] text-ember-strong';

// The page follows the order of a good sales conversation: the result first, then the customer's
// own problems, then the product one screen at a time, then what changes, what it takes to start,
// the questions owners ask, and one clear next step. The walkthrough is the centre; everything
// after it is there so the meeting never ends on "so... what do you think?".
export default async function DemoPage({ params }: Props) {
  const demo = getDemo((await params).slug);
  if (!demo) notFound();

  const path = `/demo/${demo.slug}`;
  const group = groupOf(demo);
  const allScreens = demo.chapters.flatMap((chapter) => chapter.screens);
  const screens = allScreens.length;
  const quickScreens = allScreens.filter((screen) => screen.quick).length;
  const hasWalkthrough = screens > 0;
  // About 35 seconds a screen, which leaves room for the customer to talk.
  const minutes = (count: number) => Math.max(2, Math.round((count * 35) / 60));
  const length = hasWalkthrough
    ? `${screens} screens, about ${minutes(screens)} minutes` +
      (quickScreens >= 2 && screens - quickScreens >= 3 ? `. Quick tour: ${quickScreens} screens, about ${minutes(quickScreens)} minutes.` : '')
    : '';
  const startLink = whatsappLink(demo.close.whatsappMessage);
  const facts = demo.factIds.map((id) => FACTS[id]);

  const sections = [
    { label: 'Problems', href: '#problems' },
    { label: hasWalkthrough ? 'Walkthrough' : 'What it does', href: '#walkthrough' },
    { label: 'Results', href: '#results' },
    { label: 'Start', href: '#start' },
    { label: 'Questions', href: '#questions' },
    { label: 'Next step', href: '#next' },
  ];

  return (
    <>
      <DemoHeader title={demo.name} sections={sections} whatsappMessage={demo.close.whatsappMessage} />

      {/* 1. The result first: who it is for, what they get, and what it looks like. */}
      <section className="relative overflow-hidden pb-14 pt-10 sm:pb-20 sm:pt-14">
        <div className="bg-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.05fr_1fr]">
          <div>
            <Link href={`/demo#${group.id}`} className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-ink">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              All demos
            </Link>
            <p className={`flex items-center gap-3 ${EYEBROW}`}>
              <span className="h-px w-8 bg-ember" aria-hidden="true" />
              For: {demo.audience}
            </p>
            <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.06] tracking-[-0.02em] text-ink sm:text-5xl lg:text-6xl">
              {demo.promise}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">{demo.intro}</p>
            <ul className="mt-7 space-y-2.5">
              {demo.outcomes.map((outcome) => (
                <li key={outcome} className="flex gap-3 text-lg font-medium leading-snug text-ink">
                  <Check className="mt-1 h-5 w-5 shrink-0 text-ember-strong" aria-hidden="true" />
                  {outcome}
                </li>
              ))}
            </ul>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href="#walkthrough"
                className="inline-flex min-h-14 items-center justify-center gap-2 rounded-2xl bg-ember-strong px-7 text-lg font-semibold text-on-ember shadow-sm shadow-ember/20 transition-[scale] duration-150 ease-out active:scale-[0.97]"
              >
                {hasWalkthrough ? 'Start the walkthrough' : 'See how it helps'}
                <ArrowDown className="h-5 w-5" aria-hidden="true" />
              </a>
              {demo.live && (
                <a
                  href={demo.live.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-14 items-center justify-center gap-2 rounded-2xl border border-line bg-card px-6 font-semibold text-ink transition-[border-color,scale] duration-150 ease-out hover:border-ink/40 active:scale-[0.97]"
                >
                  {demo.live.label}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
            </div>
            <p className="mt-5 text-sm text-muted">
              {demo.name} · {demo.status ?? length}
            </p>
            <PresenterNote label="How to open" className="mt-6 max-w-xl">
              <p>{demo.opener}</p>
            </PresenterNote>
          </div>
          {demo.cover ? (
            <DemoCover cover={demo.cover} priority />
          ) : (
            // No screens yet: say so plainly instead of showing someone else's screenshot.
            <div className="rounded-3xl border border-dashed border-line bg-card p-8 sm:p-10">
              <p className={EYEBROW}>{demo.status}</p>
              <ul className="mt-6 space-y-4">
                {(demo.features ?? []).slice(0, 4).map((feature) => (
                  <li key={feature.title} className="flex gap-3 font-display text-xl font-semibold leading-snug text-ink">
                    <Check className="mt-1 h-5 w-5 shrink-0 text-ember-strong" aria-hidden="true" />
                    {feature.title}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      {/* 2. Their problems, in their words. The presenter asks; the customer talks. */}
      <section id="problems" className="scroll-mt-20 border-t border-line bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className={H2}>Does this happen in your business?</h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {demo.pains.map((pain) => (
              <li key={pain} className="rounded-2xl border border-line bg-card p-6 text-lg leading-relaxed text-body">
                {pain}
              </li>
            ))}
          </ul>
          <PresenterNote label="Ask first, then show" className="mt-8 max-w-3xl">
            <ul className="space-y-1.5">
              {demo.discovery.map((question) => (
                <li key={question} className="flex gap-2">
                  <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-teal" aria-hidden="true" />
                  {question}
                </li>
              ))}
            </ul>
          </PresenterNote>
        </div>
      </section>

      {/* 3. The product, one screen at a time. */}
      {!hasWalkthrough && demo.features && (
        <section id="walkthrough" className="scroll-mt-20 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h2 className={H2}>What it does</h2>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">{demo.status}</p>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {demo.features.map((feature) => (
                <li key={feature.title} className="rounded-2xl border border-line bg-card p-6">
                  <h3 className="font-display text-xl font-semibold text-ink">{feature.title}</h3>
                  <p className="mt-2 text-lg leading-relaxed text-muted">{feature.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
      {hasWalkthrough && (
        <section id="walkthrough" className="scroll-mt-16 py-16 sm:scroll-mt-20 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h2 className={H2}>See it working</h2>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
              Real screens, one at a time. Tap Next, swipe, or use the arrow keys. Tap any screen to zoom in.
            </p>
            <div className="mt-8">
              <DemoWalkthrough chapters={demo.chapters} afterHref="#results" afterLabel="What changes" />
            </div>
            {demo.screensNote && <p className="mt-5 max-w-3xl text-xs leading-relaxed text-muted">{demo.screensNote}</p>}
          </div>
        </section>
      )}

      {/* 4. What changes for the owner, and why now. */}
      <section id="results" className="scroll-mt-20 border-t border-line bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className={H2}>What changes for you</h2>
          <div className="mt-8 overflow-hidden rounded-3xl border border-line bg-card">
            <div className="hidden grid-cols-2 border-b border-line bg-surface text-xs font-semibold uppercase tracking-[0.16em] text-muted sm:grid">
              <p className="px-6 py-3">Today</p>
              <p className="border-l border-line px-6 py-3 text-ember-strong">With {demo.name}</p>
            </div>
            <ul className="divide-y divide-line">
              {demo.results.map((result) => (
                <li key={result.before} className="grid sm:grid-cols-2">
                  <p className="flex gap-3 px-5 pb-1 pt-5 leading-relaxed text-muted sm:px-6 sm:py-5">
                    <X className="mt-1 h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
                    <span>
                      <span className="sr-only">Today: </span>
                      {result.before}
                    </span>
                  </p>
                  <p className="flex gap-3 px-5 pb-5 pt-2 text-lg font-medium leading-relaxed text-ink sm:border-l sm:border-line sm:px-6 sm:py-5">
                    <Check className="mt-1.5 h-4 w-4 shrink-0 text-ember-strong" aria-hidden="true" />
                    <span>
                      <span className="sr-only">With {demo.name}: </span>
                      {result.after}
                    </span>
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {facts.length > 0 && (
            <>
              <h3 className="mt-14 font-display text-2xl font-semibold text-ink">Your customers are already on their phones</h3>
              <ul className="mt-6 grid gap-4 md:grid-cols-3">
                {facts.map((fact) => (
                  <li key={fact.label} className="flex flex-col rounded-2xl border border-line bg-card p-6">
                    <p className="font-display text-4xl font-semibold tracking-tight text-ink">{fact.value}</p>
                    <p className="mt-2 flex-1 leading-relaxed text-body">{fact.label}</p>
                    <a
                      href={fact.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 text-xs leading-relaxed text-muted underline-offset-4 hover:text-ink hover:underline"
                    >
                      Source: {fact.source}
                    </a>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </section>

      {/* 5. What it takes to start, and what it costs. */}
      <section id="start" className="scroll-mt-20 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className={H2}>How you get started</h2>
          <ol className={`mt-8 grid gap-4 sm:grid-cols-2 ${demo.steps.length > 4 ? 'lg:grid-cols-5' : 'lg:grid-cols-4'}`}>
            {demo.steps.map((step, i) => (
              <li key={step.title} className="rounded-2xl border border-line bg-card p-6">
                <span className="font-display text-3xl font-semibold text-ember/80">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-3 font-display text-lg font-semibold text-ink">{step.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{step.description}</p>
              </li>
            ))}
          </ol>

          <div className="mt-10 rounded-3xl border border-line bg-surface p-6 sm:p-8">
            <h3 className="font-display text-2xl font-semibold text-ink">{demo.pricing.title}</h3>
            <p className="mt-3 max-w-3xl text-lg leading-relaxed text-body">{demo.pricing.text}</p>
            {demo.pricing.plans && (
              <ul className={`mt-6 grid gap-4 ${demo.pricing.plans.length > 2 ? 'md:grid-cols-3' : 'md:grid-cols-2'}`}>
                {demo.pricing.plans.map((plan) => (
                  <li key={plan.name} className="rounded-2xl border border-line bg-card p-6">
                    <p className={EYEBROW}>{plan.name}</p>
                    <p className="mt-3 font-display text-4xl font-semibold tracking-tight text-ink">
                      {plan.price}
                      {plan.period && <span className="ml-2 text-base font-medium text-muted">{plan.period}</span>}
                    </p>
                    <p className="mt-2 leading-relaxed text-body">{plan.bestFor}</p>
                  </li>
                ))}
              </ul>
            )}
            {demo.pricing.note && <p className="mt-5 max-w-3xl text-sm leading-relaxed text-muted">{demo.pricing.note}</p>}
          </div>

          <h3 className="mt-14 font-display text-2xl font-semibold text-ink">What you can count on</h3>
          <ul className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
            {assurances.map((item) => (
              <li key={item.title} className="border-t-2 border-ember pt-4">
                <h4 className="font-semibold text-ink">{item.title}</h4>
                <p className="mt-1.5 leading-relaxed text-muted">{item.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 6. The questions owners ask. */}
      <section id="questions" className="scroll-mt-20 border-t border-line bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h2 className={H2}>Questions owners ask</h2>
          <div className="mt-8 divide-y divide-line border-y border-line">
            {demo.objections.map((item) => (
              <details key={item.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 font-semibold text-ink [&::-webkit-details-marker]:hidden">
                  <h3 className="text-lg sm:text-xl">{item.q}</h3>
                  <Plus className="mt-1 h-5 w-5 shrink-0 text-muted transition-transform duration-200 group-open:rotate-45" aria-hidden="true" />
                </summary>
                <p className="mt-3 text-lg leading-relaxed text-body">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 7. One clear next step, and a link the customer keeps. */}
      <section id="next" className="scroll-mt-20 px-4 py-16 sm:px-6 sm:py-20">
        <div className="dark mx-auto max-w-6xl rounded-3xl bg-surface px-6 py-12 text-center sm:px-12 sm:py-16">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-5xl">{demo.close.title}</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">{demo.close.text}</p>
          <div className="mt-8 flex justify-center">
            <a
              href={startLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-14 items-center justify-center gap-2.5 rounded-2xl bg-[#25D366] px-8 text-lg font-semibold text-[#06281a] transition-[scale] duration-150 ease-out active:scale-[0.97]"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Start on WhatsApp
            </a>
          </div>
        </div>

        <div className="mx-auto mt-10 max-w-6xl">
          <h3 className="font-display text-xl font-semibold text-ink">Keep this demo</h3>
          <p className="mt-2 max-w-2xl leading-relaxed text-muted">
            Send it to your own WhatsApp to look at again, or to show your partner or family.
          </p>
          <div className="mt-5">
            <ShareDemo url={absoluteUrl(path)} name={demo.name} />
          </div>
          <Link href="/demo" className="mt-10 inline-flex items-center gap-2 font-semibold text-ember-strong underline-offset-4 hover:underline">
            See the other demos
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
