import Link from 'next/link';
import { projects } from '@/lib/content';
import { FAST_MENU_PATH, SELLERS_PATH, homeHero, EVENTS_PATH } from '@/lib/pages';
import { WORK_PATH } from '@/lib/site';
import { HeroScene } from './HeroScene';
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
          <Link href={WORK_PATH} className={proofLinkClass}>
            {remaining} more
          </Link>
        </>
      )}
      .
    </p>
  );
}

// Where the orange stone in the 3D picture goes. Events go to the invitations page.
const SCENE_LINKS = { restaurant: FAST_MENU_PATH, instagram: SELLERS_PATH, events: EVENTS_PATH };

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-24 pb-16 sm:pt-32 sm:pb-24">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        {/* No entrance animation on first paint: the heading and the photo tiles are there straight away. */}
        <HeroSwitcher
          title={homeHero.title}
          line={homeHero.line}
          general={homeHero.general}
          businesses={homeHero.businesses}
          proof={<RecentWork />}
          art={<HeroScene links={SCENE_LINKS} />}
        />
      </div>
    </section>
  );
}
