import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from '@phosphor-icons/react/ssr';
import { builtToOrder, projects, solutions, type Project, type Solution } from '@/lib/content';
import { Reveal } from '@/components/ui/Reveal';

// "a", "a and b", "a, b and c"
function inWords(items: string[]) {
  if (items.length < 2) return items.join('');
  return `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`;
}

interface SolutionsProps {
  items?: Solution[];
  allProjects?: Project[];
  toOrder?: string[];
}

export function Solutions({ items = solutions, allProjects = projects, toOrder = builtToOrder }: SolutionsProps = {}) {
  // A row is only shown when at least one of its projects exists, so it never claims work without a link.
  const rows = items
    .map((item) => ({
      ...item,
      projects: item.projectIds.flatMap((id) => allProjects.find((project) => project.id === id) ?? []),
    }))
    .filter((row) => row.projects.length > 0);

  if (rows.length === 0) return null;

  return (
    <section id="solutions" className="scroll-mt-20 border-t border-line py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <h2 className="font-display text-3xl font-semibold leading-[1.1] tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]">
              Recognise your business here?
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-muted">
              We have already built each of these. Open a project to see its screens and how it works.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.08}>
          <ul className="border-t border-line">
            {rows.map((row) => (
              <li key={row.audience} className="grid gap-x-8 gap-y-2 border-b border-line py-6 sm:grid-cols-[13rem_1fr]">
                <h3 className="font-display text-lg font-semibold leading-snug text-ink">{row.audience}</h3>
                <div>
                  <p className="leading-relaxed text-muted">{row.description}</p>
                  <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm">
                    {row.projects.map((project) => (
                      <Link
                        key={project.id}
                        href={`/work/${project.id}`}
                        className="inline-flex items-center gap-1 font-semibold text-ember-strong underline-offset-4 hover:underline"
                      >
                        {project.name}
                        <ArrowUpRight className="h-4 w-4" />
                      </Link>
                    ))}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col items-start justify-between gap-5 rounded-2xl bg-ink px-7 py-6 text-canvas sm:flex-row sm:items-center">
            <div>
              <p className="font-display text-lg font-medium">Need something that isn&apos;t on the list?</p>
              {toOrder.length > 0 && (
                <p className="mt-1 text-sm leading-relaxed text-canvas/70">
                  {inWords(toOrder)} systems are built to order.
                </p>
              )}
            </div>
            <Link
              href="/#contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-canvas px-5 py-2.5 text-sm font-semibold text-ink transition-transform duration-150 ease-out motion-safe:hover:-translate-y-0.5 active:scale-[0.97]"
            >
              Tell us what you need
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
