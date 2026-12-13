import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, MapPin } from '@phosphor-icons/react/ssr';
import { projects, services } from '@/lib/content';
import { PUNE_PATH, punePage } from '@/lib/pages';
import { SITE } from '@/lib/site';
import { pageMetadata, serviceJsonLd } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { PageHero } from '@/components/page/PageHero';
import { FaqList } from '@/components/page/FaqList';
import { CtaBand } from '@/components/page/CtaBand';
import { ProjectGrid } from '@/components/page/ProjectGrid';

export const metadata: Metadata = pageMetadata({
  title: punePage.metaTitle,
  description: punePage.metaDescription,
  path: PUNE_PATH,
});

const WHATSAPP_MESSAGE = `Hi ${SITE.name}, I'm in Pune and would like to talk about a project.`;
const featured = ['fast-menu', 'built-environment', 'saakie'].flatMap((id) => projects.filter((p) => p.id === id));

export default function PunePage() {
  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          name: 'Website and app development in Pune',
          description: punePage.metaDescription,
          path: PUNE_PATH,
          areaServed: [{ '@type': 'City', name: 'Pune' }, { '@type': 'City', name: 'Pimpri-Chinchwad' }],
        })}
      />
      <PageHero
        crumbs={[
          { name: 'Home', path: '/' },
          { name: 'Pune', path: PUNE_PATH },
        ]}
        eyebrow="Pune, Maharashtra"
        title={punePage.h1}
        intro={punePage.intro}
        whatsappMessage={WHATSAPP_MESSAGE}
      />

      <section className="border-t border-line bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">What we build for Pune businesses</h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <li key={service.slug}>
                  <Link href={`/services/${service.slug}`} className="group flex h-full flex-col rounded-2xl border border-line bg-card p-6 transition-colors hover:border-ember/50">
                    <Icon className="h-6 w-6 text-ember-strong" />
                    <h3 className="mt-4 font-display text-lg font-semibold text-ink">{service.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{service.description}</p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-ember-strong">
                      Learn more <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </Link>
                </li>
              );
            })}
            <li>
              <Link href="/fast-menu" className="group flex h-full flex-col rounded-2xl border border-line bg-card p-6 transition-colors hover:border-ember/50">
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-ember-strong">Our product</span>
                <h3 className="mt-3 font-display text-lg font-semibold text-ink">Fast Menu for restaurants</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                  QR digital menus for Pune restaurants, cafés and hotels, updated live from your phone.
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-ember-strong">
                  See Fast Menu <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            </li>
          </ul>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">Industries we work with</h2>
            <ul className="mt-8 space-y-4">
              {punePage.industries.map((industry) => (
                <li key={industry.title} className="rounded-2xl border border-line bg-card p-5">
                  <h3 className="font-semibold text-ink">{industry.title}</h3>
                  <p className="mt-1 text-sm text-muted">{industry.description}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">Across Pune</h2>
            <p className="mt-6 leading-relaxed text-body">
              We work with businesses all over Pune and Pimpri-Chinchwad, and with clients across India and abroad.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {punePage.areas.map((area) => (
                <li key={area} className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-sm text-body">
                  <MapPin className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
                  {area}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <ProjectGrid projects={featured} title="Recent work" />
      <FaqList faqs={punePage.faqs} />
      <CtaBand title="Building something in Pune?" whatsappMessage={WHATSAPP_MESSAGE} />
    </>
  );
}
