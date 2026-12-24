import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowUpRight } from '@phosphor-icons/react/ssr';
import { projects, services } from '@/lib/content';
import { servicePages } from '@/lib/pages';
import { ORG_ID, absoluteUrl, pageMetadata } from '@/lib/seo';
import { SITE, WORK_PATH } from '@/lib/site';
import { JsonLd } from '@/components/seo/JsonLd';
import { Breadcrumbs } from '@/components/page/Breadcrumbs';
import { CtaBand } from '@/components/page/CtaBand';
import { ProjectGrid } from '@/components/page/ProjectGrid';
import { SafeImage } from '@/components/ui/SafeImage';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.id }));
}

const getProject = (slug: string) => projects.find((project) => project.id === slug);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  return pageMetadata({
    title: project.subtitle.trim() ? `${project.name}: ${project.subtitle}` : `${project.name}, a project by ${SITE.name}`,
    description: project.metaDescription ?? project.summary,
    path: `/work/${project.id}`,
    hideFromSearch: project.hideFromSearch,
  });
}

export default async function CaseStudyPage({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  const path = `/work/${project.id}`;
  // Services whose pages feature this project, for internal links back to the offer.
  const relatedServices = servicePages
    .filter((page) => page.projectIds.includes(project.id))
    .map((page) => services.find((service) => service.slug === page.slug))
    .filter((service) => service !== undefined);
  const more = projects.filter((other) => other.id !== project.id).slice(0, 3);
  const portrait = Array.isArray(project.cover);

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'CreativeWork',
          name: project.name,
          headline: `${project.name}: ${project.subtitle}`,
          description: project.description,
          url: absoluteUrl(path),
          image: project.images.map((src) => absoluteUrl(src)),
          creator: { '@id': ORG_ID },
          keywords: project.tech.join(', '),
        }}
      />
      <article>
        <header className="pt-28 pb-10 sm:pt-36">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Breadcrumbs
              crumbs={[
                { name: 'Home', path: '/' },
                { name: 'Our work', path: WORK_PATH },
                { name: project.name, path },
              ]}
            />
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ember-strong">{project.category}</p>
            <h1 className="mt-3 max-w-4xl font-display text-4xl font-semibold leading-[1.08] tracking-tight text-ink sm:text-5xl wrap-anywhere">
              {project.name}
              {project.subtitle.trim() && <span className="block text-muted">{project.subtitle}</span>}
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted">{project.summary}</p>
          </div>
        </header>

        <section className="pb-16">
          <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-[1.6fr_1fr]">
            <div>
              <h2 className="font-display text-2xl font-semibold text-ink">About the project</h2>
              <p className="mt-4 text-lg leading-relaxed text-body">{project.description}</p>
            </div>
            <aside className="space-y-6">
              <dl className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:grid-cols-1">
                {project.metrics.map((metric) => (
                  <div key={metric.label} className="rounded-2xl bg-surface p-4">
                    <dt className="text-xs uppercase tracking-wider text-muted">{metric.label}</dt>
                    <dd className="mt-1 font-semibold text-ink">{metric.value}</dd>
                  </div>
                ))}
              </dl>
              <div>
                <h2 className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-muted">Built with</h2>
                <ul className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <li key={tech} className="rounded-full border border-line px-3 py-1 text-xs font-medium text-body">
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
              {project.link ? (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-xl bg-ember-strong px-5 py-3 font-semibold text-on-ember transition-transform duration-150 ease-out motion-safe:hover:-translate-y-0.5"
                >
                  Visit live site
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              ) : (
                <p className="rounded-xl border border-dashed border-line px-5 py-3 text-center text-sm text-muted">
                  {project.status ?? 'Live demo available on request'}
                </p>
              )}
              {relatedServices.length > 0 && (
                <div>
                  <h2 className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-muted">Services</h2>
                  <ul className="space-y-2">
                    {relatedServices.map((service) => (
                      <li key={service.slug}>
                        <Link href={`/services/${service.slug}`} className="font-medium text-ember-strong underline-offset-4 hover:underline">
                          {service.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </aside>
          </div>
        </section>

        {project.images.length > 0 && (
          <section className="border-t border-line bg-surface py-16" aria-labelledby="screens-heading">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <h2 id="screens-heading" className="mb-8 font-display text-2xl font-semibold text-ink">Screens</h2>
              <ul className={`grid gap-5 ${portrait ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4' : 'grid-cols-1 md:grid-cols-2'}`}>
                {project.images.map((src, i) => (
                  <li key={src} className={`relative overflow-hidden rounded-2xl border border-line bg-card ${portrait ? 'aspect-[9/19]' : 'aspect-[16/10]'}`}>
                    <SafeImage
                      src={src}
                      alt={`${project.name}, screen ${i + 1}`}
                      fill
                      sizes={portrait ? '(max-width: 640px) 50vw, 25vw' : '(max-width: 768px) 100vw, 50vw'}
                      className="object-contain"
                    />
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}
      </article>

      <ProjectGrid projects={more} title="More work" />
      <CtaBand />
    </>
  );
}
