import Link from 'next/link';
import { ArrowUpRight } from '@phosphor-icons/react/ssr';
import type { Project } from '@/lib/content';
import { SafeImage } from '@/components/ui/SafeImage';

// Links to case-study pages. Portrait (phone) covers show their first screen centred.
export function ProjectGrid({ projects, title = 'Related work' }: { projects: Project[]; title?: string }) {
  if (projects.length === 0) return null;
  return (
    <section className="border-t border-line py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="mb-10 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">{title}</h2>
        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => {
            const cover = Array.isArray(project.cover) ? project.cover[0] : project.cover;
            const portrait = Array.isArray(project.cover);
            return (
              <li key={project.id}>
                <Link href={`/work/${project.id}`} className="group block">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-surface">
                    <SafeImage
                      src={cover}
                      alt=""
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className={`${portrait ? 'object-contain py-3' : 'object-cover object-top'} transition-transform duration-300 motion-safe:group-hover:scale-[1.03]`}
                    />
                  </div>
                  <p className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-ember-strong">{project.category}</p>
                  <h3 className="mt-1.5 flex items-start justify-between gap-3 font-display text-xl font-semibold text-ink wrap-anywhere">
                    {project.name}
                    <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{project.summary}</p>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
