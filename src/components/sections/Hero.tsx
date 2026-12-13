import Link from 'next/link';
import { projects } from '@/lib/content';
import { homeHero } from '@/lib/pages';
import { HeroArch } from './HeroArch';
import { HeroSwitcher } from './HeroSwitcher';

// Real projects stand in for a stats row: the first few by name, the rest as a count.
const NAMED_PROJECTS = 3;
const proofLinkClass = 'font-medium text-ink underline-offset-4 hover:underline';

function RecentWork() {
  const named = projects.slice(0, NAMED_PROJECTS);
  const remaining = projects.length - named.length;
  if (named.length === 0) return null;

  return (
    <p className="mt-10 max-w-lg border-t border-line pt-6 leading-relaxed text-muted">
      Recent work:{' '}
      {named.map((project, i) => (
        <span key={project.id}>
          {i > 0 && (i === named.length - 1 && remaining <= 0 ? ' and ' : ', ')}
          <Link href={`/work/${project.id}`} className={proofLinkClass}>
            {project.name}
          </Link>
        </span>
      ))}
      {remaining > 0 && (
        <>
          {' and '}
          <Link href="/#work" className={proofLinkClass}>
            {remaining} more
          </Link>
        </>
      )}
      .
    </p>
  );
}

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-24">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        {/* No entrance animation on first paint: the copy is visible straight away and the arch carries the motion. */}
        <HeroSwitcher
          general={homeHero.general}
          businesses={homeHero.businesses}
          proof={<RecentWork />}
          art={<HeroArch />}
        />
      </div>
    </section>
  );
}
