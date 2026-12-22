/* eslint-disable @next/next/no-img-element -- sample photos come from the samples site and Unsplash */
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { LEADS_PATH, categoryBySlug, getLeadSites } from '@/lib/leads';
import { pageMetadata } from '@/lib/seo';
import { LeadsShell } from '@/components/leads/LeadsParts';

const category = categoryBySlug('restaurants')!;
const categoryPath = `${LEADS_PATH}/${category.slug}`;

export const revalidate = 3600;
export const dynamicParams = false;

export function generateStaticParams() {
  return category.cities.map((city) => ({ city: city.slug }));
}

type Props = { params: Promise<{ city: string }> };

function cityFor(slug: string) {
  return category.cities.find((c) => c.slug === slug);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const city = cityFor((await params).city);
  if (!city) return {};
  return pageMetadata({
    title: `Restaurant sample websites in ${city.label}`,
    description: `Restaurant websites we have made in ${city.label}.`,
    path: `${categoryPath}/${city.slug}`,
    hideFromSearch: true,
  });
}

export default async function RestaurantCityPage({ params }: Props) {
  const city = cityFor((await params).city);
  if (!city) notFound();
  const sites = await getLeadSites(city);
  return (
    <LeadsShell
      crumbs={[
        { name: 'Home', path: '/' },
        { name: 'Sample websites', path: LEADS_PATH },
        { name: category.title, path: categoryPath },
        { name: city.label, path: `${categoryPath}/${city.slug}` },
      ]}
      title={`Restaurant websites in ${city.label}`}
      intro={
        sites.length > 0
          ? `${sites.length} restaurants, each with ${sites[0].designs.length > 2 ? 'a few designs' : sites[0].designs.length > 1 ? 'two designs' : 'a sample'}. Open one to see it the way a customer would.`
          : 'The samples could not be loaded right now. Please try again in a minute.'
      }
    >
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {sites.map((site) => (
          <li key={site.designs[0]} className="flex flex-col overflow-hidden rounded-2xl border border-line bg-card">
            <a href={site.designs[0]} className="group block">
              <span className="block aspect-[16/10] overflow-hidden bg-surface">
                {site.image ? (
                  <img
                    src={site.image}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 ease-out motion-safe:group-hover:scale-[1.03]"
                  />
                ) : (
                  <span aria-hidden className="flex h-full items-center justify-center font-display text-6xl font-semibold text-muted">
                    {site.name.charAt(0)}
                  </span>
                )}
              </span>
              <span className="block px-5 pt-4">
                <span className="block font-semibold text-ink">{site.name}</span>
                <span className="mt-0.5 block text-sm text-muted">{site.detail}</span>
              </span>
            </a>
            <nav aria-label={`${site.name} designs`} className="mt-auto flex flex-wrap gap-2 px-5 pb-5 pt-4">
              {site.designs.map((href, i) => (
                <a
                  key={href}
                  href={href}
                  className="rounded-lg border border-line px-3 py-1.5 text-sm font-semibold text-body transition-colors hover:border-ember/60 hover:text-ink"
                >
                  Design {i + 1}
                </a>
              ))}
            </nav>
          </li>
        ))}
      </ul>
    </LeadsShell>
  );
}
