import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, Check } from '@phosphor-icons/react/ssr';
import { processSteps, projects, services } from '@/lib/content';
import { getServicePage, servicePages } from '@/lib/pages';
import { pageMetadata, serviceJsonLd } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { PageHero } from '@/components/page/PageHero';
import { FaqList } from '@/components/page/FaqList';
import { CtaBand } from '@/components/page/CtaBand';
import { ProjectGrid } from '@/components/page/ProjectGrid';
import { WebsiteSamples } from '@/components/page/WebsiteSamples';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return servicePages.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = getServicePage((await params).slug);
  if (!page) return {};
  return pageMetadata({ title: page.metaTitle, description: page.metaDescription, path: `/services/${page.slug}` });
}

export default async function ServicePage({ params }: Props) {
  const page = getServicePage((await params).slug);
  if (!page) notFound();

  const path = `/services/${page.slug}`;
  const related = page.projectIds.flatMap((id) => projects.filter((project) => project.id === id));
  const otherServices = services.filter((service) => service.slug !== page.slug);

  return (
    <>
      <JsonLd data={serviceJsonLd({ name: page.eyebrow, description: page.metaDescription, path })} />
      <PageHero
        crumbs={[
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/#services' },
          { name: page.eyebrow, path },
        ]}
        eyebrow={page.eyebrow}
        title={page.h1}
        intro={page.intro}
        whatsappMessage={`Hi, I'm interested in ${page.eyebrow.toLowerCase()}.`}
      />

      {page.websiteSamples && <WebsiteSamples />}

      <section className="border-t border-line bg-surface py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_2fr]">
          <div>
            <h2 className="font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">A good fit for</h2>
            <ul className="mt-6 space-y-3">
              {page.idealFor.map((item) => (
                <li key={item} className="flex items-start gap-3 text-body">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-teal" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">What&apos;s included</h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {page.includes.map((item) => (
                <li key={item.title} className="rounded-2xl border border-line bg-card p-6">
                  <h3 className="font-semibold text-ink">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="mb-8 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">How we work</h2>
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, i) => (
              <li key={step.title} className="rounded-2xl border border-line bg-card p-6">
                <span className="font-display text-3xl font-semibold text-ember/80">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-3 font-semibold text-ink">{step.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <ProjectGrid projects={related} title="Work we've done" />
      <FaqList faqs={page.faqs} />

      <section className="pb-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-muted">Other services</h2>
          <ul className="flex flex-wrap gap-3">
            {otherServices.map((service) => (
              <li key={service.slug}>
                <Link
                  href={`/services/${service.slug}`}
                  className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-ember"
                >
                  {service.title}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/fast-menu"
                className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-ember"
              >
                Fast Menu for restaurants
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </li>
          </ul>
        </div>
      </section>

      <CtaBand whatsappMessage={`Hi, I'm interested in ${page.eyebrow.toLowerCase()}.`} />
    </>
  );
}
