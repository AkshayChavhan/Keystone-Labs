import { processSteps } from '@/lib/content';
import { Reveal } from '@/components/ui/Reveal';

export function Process() {
  if (processSteps.length === 0) return null;
  return (
    <section id="process" className="scroll-mt-20 border-t border-line py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="mb-12 grid gap-5 sm:mb-14 lg:grid-cols-2 lg:items-end lg:gap-16">
          <h2 className="font-display text-3xl font-semibold leading-[1.1] tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]">
            A clear path from first call to launch.
          </h2>
          <p className="text-lg leading-relaxed text-muted">
            You always know what&apos;s being built, what it costs and when it ships.
          </p>
        </Reveal>

        {/* One ruled line with a marker per step, read left to right. No gap between columns, so the
            line stays unbroken; the padding on each step makes the space instead. */}
        <Reveal delay={0.08}>
          <ol className="grid gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, i) => (
              <li key={step.title} className="relative border-t border-stone pt-6 sm:pr-8">
                <span className="absolute -top-1 left-0 h-2 w-2 rotate-45 bg-ember" aria-hidden="true" />
                <p className="text-sm font-semibold text-ember-strong">Step {i + 1}</p>
                <h3 className="mt-2 font-display text-xl font-semibold text-ink">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{step.description}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
